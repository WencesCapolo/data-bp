import { createHash, timingSafeEqual } from 'node:crypto';

// Hashing first gives both sides the same length, so the comparison time says
// nothing about the expected token's length either.
export function tokenEquals(got: string | null, expected: string | undefined): boolean {
  if (!expected || got === null) return false;
  const digest = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(digest(got), digest(expected));
}

export function syncTokenMatches(headers: Headers): boolean {
  return tokenEquals(headers.get('x-sync-token'), process.env.SYNC_TOKEN);
}

/**
 * Honoured only outside production and only when INTERNAL_API_TOKEN is set.
 * Used by the smoke scripts, and deliberately NOT a second production credential.
 */
export function internalTokenMatches(headers: Headers): boolean {
  return (
    process.env.NODE_ENV !== 'production' &&
    tokenEquals(headers.get('x-internal-token'), process.env.INTERNAL_API_TOKEN)
  );
}
