/**
 * Which recent days have no Mercado Pago ALLReport.
 *
 * MP's scheduled ALLReport is named after the day it is generated
 * (`ALLReport-2026-12-01-021207.csv`) and covers the day before. MP never
 * retries a missed upload, so a lost file is a lost day until someone asks for
 * it again. A day also counts as covered when movements released on it are in
 * the database: that is how a manual backfill (`ALLReport-manual-…`, any range)
 * shows up. A day whose file arrived with no movements is covered.
 */

const SCHEDULED_FILE = /^ALLReport-(\d{4}-\d{2}-\d{2})-\d{6}\.csv$/;

/** The upload lands around 06:15 UTC; the 12:00 UTC sync has ingested it. */
const DUE_HOUR_UTC = 12;

export interface AllReportCoverageInput {
  /** File names found in the SFTP inbox and its `done/` folder. */
  fileNames: readonly string[];
  /** Buenos Aires days (YYYY-MM-DD) with at least one released MP movement. */
  releasedDays: ReadonlySet<string>;
  now: Date;
  /** How many due days to look back over. */
  lookbackDays: number;
}

/** Missing days, oldest first, as YYYY-MM-DD. */
export function missingAllReportDays(input: AllReportCoverageInput): string[] {
  const covered = new Set(input.releasedDays);
  for (const name of input.fileNames) {
    const generatedOn = SCHEDULED_FILE.exec(name)?.[1];
    if (generatedOn) covered.add(addDays(generatedOn, -1));
  }

  const latestDue = latestDueDay(input.now);
  const missing: string[] = [];
  for (let back = input.lookbackDays - 1; back >= 0; back--) {
    const day = addDays(latestDue, -back);
    if (!covered.has(day)) missing.push(day);
  }
  return missing;
}

function latestDueDay(now: Date): string {
  const today = now.toISOString().slice(0, 10);
  return addDays(today, now.getUTCHours() >= DUE_HOUR_UTC ? -1 : -2);
}

function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
