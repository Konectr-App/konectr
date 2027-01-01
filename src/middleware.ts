// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { locales, defaultLocale } from './i18n/config';

const intl = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: true
});

export default function middleware(request: NextRequest) {
  // A mail app's own Unsubscribe button posts to the link in the email (RFC 8058).
  // A page can't answer a POST, so the API route does.
  if (request.nextUrl.pathname === '/unsubscribe') {
    return request.method === 'POST'
      ? NextResponse.rewrite(new URL(`/api/unsubscribe${request.nextUrl.search}`, request.url))
      : NextResponse.next();
  }
  return intl(request);
}

export const config = {
  matcher: [
    '/unsubscribe', // only to send a mail app's POST to the API route
    // Match all pathnames except for
    // - /api routes
    // - /_next (Next.js internals)
    // - /_vercel (Vercel internals)
    // - /a (activity share links - no locale prefix)
    // - /r (referral links - no locale prefix)
    // - /venue-interview (hidden form - no locale prefix)
    // - /unsubscribe (email unsub handler - no locale prefix)
    // - /thanks (Tally waitlist redirect / conversion page - no locale prefix)
    // - /cookies (cookie policy linked from the consent banner - no locale prefix)
    // - /hyrox (HYROX KL campaign hub - no locale prefix)
    // - /get (store redirect for the landing page QR code - no locale prefix)
    // - /c (campaign hub landings /c/[key] - no locale prefix)
    // - /h (Konectr Hub public pages /h/[slug] - no locale prefix)
    // - Static files (images, etc.)
    '/((?!api|_next|_vercel|a/|r/|c/|h/|venue-interview|unsubscribe|thanks|cookies|hyrox|get$|.*\\..*).*)'
  ]
};
