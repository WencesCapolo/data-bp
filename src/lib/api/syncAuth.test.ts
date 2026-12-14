import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { rejectWithoutSyncToken } from '@/lib/api/syncAuth';

const post = (headers: Record<string, string> = {}) =>
  new NextRequest('https://analytics.basket-app.com/api/basket/sync', { method: 'POST', headers });

describe('rejectWithoutSyncToken', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('refuses every request with 503 when SYNC_TOKEN is unset', () => {
    vi.stubEnv('SYNC_TOKEN', '');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(rejectWithoutSyncToken(post())?.status).toBe(503);
    expect(rejectWithoutSyncToken(post({ 'x-sync-token': '' }))?.status).toBe(503);
  });

  it('answers 401 to a missing or wrong token', () => {
    vi.stubEnv('SYNC_TOKEN', 's3cret');
    expect(rejectWithoutSyncToken(post())?.status).toBe(401);
    expect(rejectWithoutSyncToken(post({ 'x-sync-token': 'nope' }))?.status).toBe(401);
  });

  it('lets the right token through', () => {
    vi.stubEnv('SYNC_TOKEN', 's3cret');
    expect(rejectWithoutSyncToken(post({ 'x-sync-token': 's3cret' }))).toBeNull();
  });
});
