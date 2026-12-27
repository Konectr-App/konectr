// © Konectr 2026. All rights reserved.
// An invite-only plan on /a/[code] (Konectr-App/konectr-mvp#1140): the page offers "Ask in the app" and the stores,
// never the RSVP form. The suite runs in node (no DOM), so the claim screen renders to static markup.

import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ rpc: vi.fn() }) }));

import ClaimScreen, { type ClaimScreenProps } from '../redesign/ClaimScreen';
import { resolveVibe } from '../redesign/vibes';

const noop = () => {};
const props: ClaimScreenProps = {
  vibe: resolveVibe('active'), photo: '/images/activities/padel.jpg', heading: 'Pickleball', venueName: 'Bukit Kiara',
  purpose: null, timeLabel: '8:00 AM', dayLabel: 'Saturday', venueShort: 'Bukit Kiara', crewNames: ['Ken'], crewTotal: 1,
  spotsLeft: 3, openInAppHref: 'konectr://activity/ABC123', appCta: <p>stores</p>, fullSlot: <p>full</p>,
  form: {
    name: '', onName: noop, countryCode: '+60', onCountryCode: noop, countryCodes: [], phone: '', onPhone: noop,
    showPhone: false, onShowPhone: noop, email: '', onEmail: noop, onEmailBlur: noop, isReturning: false, onEdit: noop,
    canSubmit: false, isSubmitting: false, onSubmit: noop,
  },
};
const render = (p: Partial<ClaimScreenProps> = {}) => renderToStaticMarkup(<ClaimScreen {...props} {...p} />);

describe('invite-only plan', () => {
  it('shows Ask in the app and the stores, and no form', () => {
    const html = render({ inviteOnly: true });
    expect(html).toContain('Ask in the app');
    expect(html).toContain('href="konectr://activity/ABC123"');
    expect(html).toContain('stores');
    expect(html).not.toContain('<input');
    expect(html).not.toContain('RSVP');
    expect(html).not.toContain('Grab a spot');
  });

  it('shows the full state when the plan is full', () => {
    const html = render({ inviteOnly: true, isFull: true });
    expect(html).toContain('full');
    expect(html).not.toContain('Ask in the app');
  });

  it('leaves an ordinary plan as it was', () => {
    const html = render();
    expect(html).toContain('<input');
    expect(html).toContain('No app? RSVP on web');
    expect(html).not.toContain('Ask in the app');
  });
});
