-- MercadoPago movements broken down into gross, commission and withholding, and
-- basket_v_cashflow_credits publishing the breakdown of each release day.
-- See docs/adr/0009-cashflow-reads-published-views.md.
--
-- Idempotent: ADD COLUMN IF NOT EXISTS, and CREATE OR REPLACE VIEW that only
-- appends columns. Grants survive.
--
--   pnpm sql:apply migrations/sql/0033_cashflow_credits_breakdown.sql
--
-- Why: cashflow's PyG carries income net of IVA, and IVA is a share of what the
-- subscriber paid (cashflow-bp#352). The credit is the net MercadoPago released:
-- gross minus its commission and the tax it withholds, so the IVA can't be
-- recovered from it. The ALLReport states each part on every movement.
--
-- Backfill: rows stored before this migration keep NULL until their ALLReport
-- is ingested again (the inbox's done/ folder). Re-reading a file fills the
-- breakdown and changes nothing else.

ALTER TABLE basket_gateway_movements ADD COLUMN IF NOT EXISTS gross_amount NUMERIC(14, 2);
ALTER TABLE basket_gateway_movements ADD COLUMN IF NOT EXISTS fee_amount NUMERIC(14, 2);
ALTER TABLE basket_gateway_movements ADD COLUMN IF NOT EXISTS tax_amount NUMERIC(14, 2);

COMMENT ON COLUMN basket_gateway_movements.gross_amount IS
  'What the payer paid, coupons applied, signed (a refund is negative). gross - fee - tax = net. NULL where the Provider gives no breakdown.';
COMMENT ON COLUMN basket_gateway_movements.fee_amount IS
  'Commission charged, positive; negative when a reversal credits it back.';
COMMENT ON COLUMN basket_gateway_movements.tax_amount IS
  'Tax withheld at source, positive; negative when it comes back.';

-- ============================================================================
-- basket_v_cashflow_credits, 0025's rows and columns, plus for MercadoPago:
--
--   gross_amount  what subscribers paid that day, IVA included, refunds negative
--   fee_amount    MercadoPago's commission
--   tax_amount    withheld at source (IIBB)
--
-- gross_amount - fee_amount - tax_amount = amount. A day with any movement not
-- broken down yet (stored before this migration) has NULL in all three rather
-- than a partial sum. Stripe rows are NULL: its credit is a payout.
-- ============================================================================
CREATE OR REPLACE VIEW basket_v_cashflow_credits AS
SELECT
  p.platform,
  (p.arrival_date AT TIME ZONE 'UTC')::date AS credit_date,
  p.currency,
  p.amount,
  p.payout_id,
  p.status,
  NULL::numeric(14, 2) AS gross_amount,
  NULL::numeric(14, 2) AS fee_amount,
  NULL::numeric(14, 2) AS tax_amount
FROM basket_gateway_payouts p
WHERE p.platform = 4
  AND p.arrival_date IS NOT NULL
UNION ALL
SELECT
  m.platform,
  d.credit_date,
  m.currency,
  SUM(m.net_amount)::numeric(14, 2) AS amount,
  'mp:' || d.credit_date::text || ':' || m.currency AS payout_id,
  CASE
    WHEN d.credit_date < (NOW() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date THEN 'paid'
    ELSE 'pending'
  END AS status,
  CASE WHEN COUNT(m.gross_amount) = COUNT(*) THEN SUM(m.gross_amount) END::numeric(14, 2) AS gross_amount,
  CASE WHEN COUNT(m.gross_amount) = COUNT(*) THEN SUM(m.fee_amount) END::numeric(14, 2) AS fee_amount,
  CASE WHEN COUNT(m.gross_amount) = COUNT(*) THEN SUM(m.tax_amount) END::numeric(14, 2) AS tax_amount
FROM basket_gateway_movements m
CROSS JOIN LATERAL (
  SELECT (m.available_at AT TIME ZONE 'America/Argentina/Buenos_Aires')::date AS credit_date
) d
WHERE m.platform = 0
  AND m.available_at IS NOT NULL
  -- Spent from the balance: an expense the Excel already carries.
  AND NOT (m.type = 'SETTLEMENT' AND m.net_amount < 0)
GROUP BY m.platform, d.credit_date, m.currency;
