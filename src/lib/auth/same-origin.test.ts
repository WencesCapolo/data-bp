import { describe, expect, it } from 'vitest';
import { isAllowedWrite } from '@/lib/auth/same-origin';

const URL_ = 'https://analytics.basket-app.com/api/sync';

describe('isAllowedWrite', () => {
  it('lets reads through whatever their origin', () => {
    expect(isAllowedWrite({ method: 'GET', origin: 'https://evil.example', secFetchSite: 'cross-site', requestUrl: URL_ })).toBe(true);
  });

  it('accepts a write from this app', () => {
    expect(isAllowedWrite({ method: 'POST', origin: 'https://analytics.basket-app.com', secFetchSite: 'same-origin', requestUrl: URL_ })).toBe(true);
  });

  it('refuses a write from another origin, a sibling subdomain included', () => {
    expect(isAllowedWrite({ method: 'POST', origin: 'https://evil.example', secFetchSite: 'cross-site', requestUrl: URL_ })).toBe(false);
    expect(isAllowedWrite({ method: 'DELETE', origin: 'https://portal.basket-app.com', secFetchSite: 'same-site', requestUrl: URL_ })).toBe(false);
  });

  it('refuses an opaque origin', () => {
    expect(isAllowedWrite({ method: 'POST', origin: 'null', secFetchSite: 'cross-site', requestUrl: URL_ })).toBe(false);
  });

  it('falls back to Sec-Fetch-Site without Origin', () => {
    expect(isAllowedWrite({ method: 'POST', origin: null, secFetchSite: 'same-origin', requestUrl: URL_ })).toBe(true);
    expect(isAllowedWrite({ method: 'POST', origin: null, secFetchSite: null, requestUrl: URL_ })).toBe(false);
  });
});
