import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';
import { publicRequestUrl, resolveProxyRedirect } from '@/lib/auth/proxy-redirect';
import { isAllowedWrite } from '@/lib/auth/same-origin';
import { internalTokenMatches, syncTokenMatches } from '@/lib/auth/tokens';
import { authEnv } from '@/lib/env';

const PUBLIC_API = new Set(['/api/basket/sync']);

// Optimistic cookie-presence check, like the portal's middleware. Session
// validity and the analytics Acceso are read per request in requireSession /
// getSessionUser, so every API route still gates itself.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Sync POST is protected by x-sync-token header, not session; the route
  // refuses every POST when SYNC_TOKEN is unset.
  if (pathname.startsWith('/api/basket/sync')) return NextResponse.next();
  if (PUBLIC_API.has(pathname)) return NextResponse.next();

  // Automation bypass for /api/sync: the route authenticates the same header
  // itself, so this only lets the request reach it. A session is equally
  // sufficient — this is an extra door, not the only one. The internal token
  // is the smoke scripts' and is never honoured in production.
  if (syncTokenMatches(req.headers) || internalTokenMatches(req.headers)) {
    return NextResponse.next();
  }

  const requestUrl = publicRequestUrl({ requestUrl: req.url, host: req.headers.get('host') });
  const writeAllowed = isAllowedWrite({
    method: req.method,
    origin: req.headers.get('origin'),
    secFetchSite: req.headers.get('sec-fetch-site'),
    requestUrl,
  });
  if (pathname.startsWith('/api/') && !writeAllowed) {
    return NextResponse.json({ error: 'forbidden_origin' }, { status: 403 });
  }
  const decision = resolveProxyRedirect({
    hasSessionCookie: Boolean(getSessionCookie(req)),
    requestUrl,
    portalUrl: authEnv.portalUrl,
  });
  if (decision?.kind === 'unauthorized') {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (decision?.kind === 'redirect') return NextResponse.redirect(decision.to);

  // Pages need the URL they were asked for to build their own login redirect.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-url', requestUrl);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    '/',
    '/basket/:path*',
    '/partidos/:path*',
    '/financiero/:path*',
    '/api/basket/:path*',
    '/api/partidos/:path*',
    // /financiero guards itself with requireDashboard, but its API did not and
    // is not under /api/basket — so it answered 200 with the whole Economía DTO
    // to anyone who asked. The page being protected says nothing about the
    // endpoint behind it.
    '/api/financiero/:path*',
    // Sync writes to the mirror and consumes an Upload; it must not be
    // reachable unauthenticated. /api/basket/sync stays exempt above for the
    // token-authenticated automation, /api/sync deliberately is not.
    '/api/sync',
    '/api/sync/:path*',
  ],
};
