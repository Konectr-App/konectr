// © Konectr 2026. All rights reserved.
// "Bring a friend" on /a/[code] (Konectr-App/konectr-mvp#1230, the January friends pilot).

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ rpc: vi.fn() }) }));

import {
  BRING_FRIEND_DAYS, canBringFriend, friendTokenFor, friendUrl, friendUtm, readFriendToken, withoutFriendToken,
} from '@/lib/friendLink';
import ChattingScreen, { type ChattingScreenProps } from '../redesign/ChattingScreen';
import ClaimScreen, { type ClaimScreenProps } from '../redesign/ClaimScreen';
import { resolveVibe } from '../redesign/vibes';

const noop = () => {};
const GUEST = 'ab'.repeat(32);
const MONDAY = Date.parse('2027-01-04T10:00:00+08:00');
const plan = (startTime: string | null, inviteOnly = false) => ({ startTime, inviteOnly });

describe('which plans get the button', () => {
  it('a plan on a "bring someone" weekend, by the date in Kuala Lumpur', () => {
    expect(canBringFriend(plan('2027-01-09T11:00:00+08:00'), MONDAY)).toBe(true);
    // 07:30 on Saturday in KL is still Friday in UTC.
    expect(canBringFriend(plan('2027-01-08T23:30:00Z'), MONDAY)).toBe(true);
    // 00:30 on Monday in KL is still Sunday in UTC.
    expect(canBringFriend(plan('2027-01-10T16:30:00Z'), MONDAY)).toBe(false);
  });

  it('not an ordinary weekend, a started plan, an invite-only plan or a plan with no time', () => {
    expect(canBringFriend(plan('2027-01-16T11:00:00+08:00'), MONDAY)).toBe(false);
    const start = '2027-01-09T11:00:00+08:00';
    expect(canBringFriend(plan(start), Date.parse(start))).toBe(false);
    expect(canBringFriend(plan(start, true), MONDAY)).toBe(false);
    expect(canBringFriend(plan(null), MONDAY)).toBe(false);
    expect(canBringFriend(plan('soon'), MONDAY)).toBe(false);
  });

  it('none when the list of days is empty: that is the switch', () => {
    expect(canBringFriend(plan('2027-01-09T11:00:00+08:00'), MONDAY, [])).toBe(false);
    expect(BRING_FRIEND_DAYS).toHaveLength(7);
  });
});

describe('the link', () => {
  it('is one-way, stable, and the one the server can work out', async () => {
    const token = await friendTokenFor(GUEST);
    expect(token).toBe(createHash('sha256').update(`konectr-friend:${GUEST}`).digest('hex').slice(0, 16));
    expect(await friendTokenFor(GUEST)).toBe(token);
    expect(await friendTokenFor('cd'.repeat(32))).not.toBe(token);
    const url = friendUrl('https://konectr.app', '934F2729', token);
    expect(url).toBe(`https://konectr.app/a/934F2729?f=${token}`);
    expect(url).not.toContain(GUEST.slice(0, 8));
    expect(readFriendToken(new URL(url).search)).toBe(token);
  });

  it('ignores anything that is not a token', () => {
    for (const bad of ['', '?f=', '?f=abc', '?f=<script>', `?f=${'A'.repeat(16)}`, `?f=${'a'.repeat(17)}`, '?g=aaaaaaaaaaaaaaaa']) {
      expect(readFriendToken(bad)).toBeNull();
    }
  });

  it('is stored in the fields an RSVP already has, over an ad source', () => {
    const token = 'a'.repeat(16);
    expect({ utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'x', ...friendUtm(token) })
      .toEqual({ utm_source: 'friend_link', utm_medium: 'web', utm_campaign: token });
    expect({ utm_source: 'google', ...friendUtm(null) }).toEqual({ utm_source: 'google' });
  });

  it("leaves an ordinary share: one guest's shares never count for another", () => {
    expect(withoutFriendToken(`https://konectr.app/a/934F2729?f=${'a'.repeat(16)}&x=1`)).toBe('https://konectr.app/a/934F2729?x=1');
    const page = readFileSync(join(__dirname, '..', 'ActivityRsvpPage.tsx'), 'utf8');
    expect(page).toContain('const url = withoutFriendToken(window.location.href);');
    expect(page).toContain('...getUtmFields(), ...friendUtm(invitedBy)');
    expect(page).toContain('onBringFriend={myFriendToken && !isFull ? handleBringFriend : undefined}');
  });
});

const shared = {
  vibe: resolveVibe('chill'), photo: '/images/email/cafe-friends.jpg', heading: 'Saturday coffee', venueName: 'Mont Kiara',
  purpose: null, timeLabel: '11:00 AM', dayLabel: 'Saturday', venueShort: 'Mont Kiara', crewNames: ['Ken'], crewTotal: 1,
};
const chatting = (p: Partial<ChattingScreenProps> = {}) =>
  renderToStaticMarkup(<ChattingScreen {...shared} guestName="Mei" chat={<p>chat</p>} {...p} />);
const claim = (p: Partial<ClaimScreenProps> = {}) =>
  renderToStaticMarkup(
    <ClaimScreen
      {...shared}
      spotsLeft={3} appCta={<p>stores</p>} fullSlot={<p>full</p>}
      form={{
        name: '', onName: noop, countryCode: '+60', onCountryCode: noop, countryCodes: [], phone: '', onPhone: noop,
        showPhone: false, onShowPhone: noop, email: '', onEmail: noop, onEmailBlur: noop, isReturning: false,
        onEdit: noop, canSubmit: false, isSubmitting: false, onSubmit: noop,
      }}
      {...p}
    />
  );

describe('what people see', () => {
  it('after "I\'m in": one button under calendar and share, or nothing at all', () => {
    const html = chatting({ onBringFriend: noop });
    expect(html.match(/Bring a friend/g)).toHaveLength(1);
    expect(html.indexOf('aria-label="Share"')).toBeLessThan(html.indexOf('Bring a friend'));
    expect(chatting({ onBringFriend: noop, friendLinkCopied: true })).toContain('Link copied');
    expect(chatting()).not.toContain('Bring a friend');
  });

  it('the friend: "A friend invited you", with the same form, and no line on an ordinary visit', () => {
    const html = claim({ invitedByFriend: true });
    expect(html).toContain('A friend invited you');
    expect(html).toContain('<input');
    expect(claim()).not.toContain('invited you');
  });
});
