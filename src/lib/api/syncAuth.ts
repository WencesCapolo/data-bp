import { NextResponse, type NextRequest } from 'next/server';
import { addFields } from 'basket-tv-telemetry/log';
import { syncTokenMatches } from '@/lib/auth/tokens';

/**
 * The gate of the token-only sync endpoints: null when the request carries
 * SYNC_TOKEN, the response to send otherwise. Without SYNC_TOKEN configured no
 * request gets through.
 */
export function rejectWithoutSyncToken(req: NextRequest): NextResponse | null {
  if (!process.env.SYNC_TOKEN) {
    console.error('SYNC_TOKEN is not set: token-authenticated sync endpoints refuse every request');
    addFields({ reason: 'sync_token_unset' });
    return NextResponse.json({ error: 'sync_unavailable' }, { status: 503 });
  }
  if (!syncTokenMatches(req.headers)) {
    addFields({ reason: 'unauthorized' });
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  return null;
}
