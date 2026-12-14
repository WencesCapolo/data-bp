const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

// CSRF guard for cookie-authenticated writes, like cashflow's exigirMismoOrigen:
// a write must come from a page of this app. Browsers always send Origin on a
// cross-origin or non-GET fetch and set Sec-Fetch-Site themselves; a request
// with neither is not from a browser page and is refused too.
export function isAllowedWrite(input: {
  method: string;
  origin: string | null;
  secFetchSite: string | null;
  requestUrl: string;
}): boolean {
  if (SAFE_METHODS.has(input.method.toUpperCase())) return true;
  if (input.origin) return input.origin === new URL(input.requestUrl).origin;
  return input.secFetchSite === 'same-origin';
}
