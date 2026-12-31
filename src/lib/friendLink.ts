// © Konectr 2026. All rights reserved.
// Proprietary and confidential.
//
// "Bring a friend" after a web RSVP (Konectr-App/konectr-mvp#1230, the January
// friends pilot). A guest shares their own copy of the plan link; an RSVP made
// through it is stored with that link's token in the utm fields the RSVP
// already has, so the database needs nothing new.
//
// The token is one-way: the first 16 hex characters of SHA-256 over a prefix
// and the guest's own credential. It names nobody and opens nothing. On the
// server the sender is found again with
//   left(encode(sha256(convert_to('konectr-friend:' || token, 'UTF8')), 'hex'), 16)
// over web_rsvp_guest_tokens.

import type { UtmFields } from './attribution';

/**
 * The switch. The button shows only on plans that start on one of these days
 * (Kuala Lumpur). Empty the list to turn it off. The other January weekends
 * run as usual, for comparison.
 */
export const BRING_FRIEND_DAYS: readonly string[] = [
  '2027-01-09', '2027-01-10',
  '2027-01-22', '2027-01-23', '2027-01-24', // Thaipusam, read on its own
  '2027-01-30', '2027-01-31',
];

export const FRIEND_PARAM = 'f';
export const FRIEND_UTM_SOURCE = 'friend_link';
const TOKEN = /^[0-9a-f]{16}$/;

const klDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function canBringFriend(
  plan: { startTime: string | null; inviteOnly: boolean },
  now: number,
  days: readonly string[] = BRING_FRIEND_DAYS
): boolean {
  if (!plan.startTime || plan.inviteOnly) return false;
  const start = Date.parse(plan.startTime);
  if (Number.isNaN(start) || start <= now) return false;
  return days.includes(klDay.format(start));
}

export async function friendTokenFor(guestToken: string): Promise<string> {
  const bytes = new TextEncoder().encode(`konectr-friend:${guestToken}`);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(hash.slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** The token on the URL a friend opened, or null. Anything else is ignored. */
export function readFriendToken(search: string): string | null {
  const value = new URLSearchParams(search).get(FRIEND_PARAM);
  return value && TOKEN.test(value) ? value : null;
}

/** Wins over any ad attribution on the visit: the friend is why they are here. */
export function friendUtm(token: string | null): UtmFields {
  return token
    ? { utm_source: FRIEND_UTM_SOURCE, utm_medium: 'web', utm_campaign: token }
    : {};
}

/** The page's own link, without the friend token someone else sent. */
export function withoutFriendToken(href: string): string {
  const url = new URL(href);
  url.searchParams.delete(FRIEND_PARAM);
  return url.toString();
}

export function friendUrl(origin: string, shareCode: string, token: string): string {
  return `${origin}/a/${encodeURIComponent(shareCode)}?${FRIEND_PARAM}=${token}`;
}
