import { afterEach, describe, expect, it, vi } from 'vitest';
import { internalTokenMatches, syncTokenMatches, tokenEquals } from '@/lib/auth/tokens';

describe('tokenEquals', () => {
  it('accepts the expected token', () => {
    expect(tokenEquals('s3cret', 's3cret')).toBe(true);
  });

  it('rejects a different token, including a prefix of it', () => {
    expect(tokenEquals('s3cre', 's3cret')).toBe(false);
    expect(tokenEquals('other', 's3cret')).toBe(false);
  });

  it('rejects everything when no token is configured', () => {
    expect(tokenEquals('', undefined)).toBe(false);
    expect(tokenEquals('', '')).toBe(false);
    expect(tokenEquals(null, undefined)).toBe(false);
  });

  it('rejects a missing header', () => {
    expect(tokenEquals(null, 's3cret')).toBe(false);
  });
});

describe('syncTokenMatches', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('fails closed when SYNC_TOKEN is unset', () => {
    vi.stubEnv('SYNC_TOKEN', '');
    expect(syncTokenMatches(new Headers())).toBe(false);
    expect(syncTokenMatches(new Headers({ 'x-sync-token': '' }))).toBe(false);
  });

  it('matches the x-sync-token header against SYNC_TOKEN', () => {
    vi.stubEnv('SYNC_TOKEN', 's3cret');
    expect(syncTokenMatches(new Headers({ 'x-sync-token': 's3cret' }))).toBe(true);
    expect(syncTokenMatches(new Headers({ 'x-sync-token': 'nope' }))).toBe(false);
  });
});

describe('internalTokenMatches', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('is never honoured in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('INTERNAL_API_TOKEN', 'smoke');
    expect(internalTokenMatches(new Headers({ 'x-internal-token': 'smoke' }))).toBe(false);
  });

  it('matches outside production', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('INTERNAL_API_TOKEN', 'smoke');
    expect(internalTokenMatches(new Headers({ 'x-internal-token': 'smoke' }))).toBe(true);
  });
});
