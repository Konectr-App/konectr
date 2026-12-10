// © Konectr 2026. All rights reserved.
// The starter's note on /a/[code] is for whoever opens the page, not for
// search engines: it stays out of the Event data and out of search snippets.
// Rendered to static markup, like coverViewer.test.tsx (the suite runs in node).

import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ rpc: vi.fn() }) }));

import { MIXED_SHARE_ROW } from '@/lib/__tests__/fixtures/women-only';
import { eventJsonLd } from '../eventJsonLd';
import { HereFor } from '../redesign/KineticUI';

const NOTE = 'Slow Saturday coffee, bring a book';

describe('the plan note and search engines', () => {
  it('is not in the Event data, whichever field carries it', () => {
    const event = eventJsonLd(
      { ...MIXED_SHARE_ROW, details: NOTE, description: NOTE },
      'ABC123',
    );
    expect(event).not.toHaveProperty('description');
    expect(JSON.stringify(event)).not.toContain(NOTE);
  });

  it('keeps the plan facts in the Event data', () => {
    const event = eventJsonLd(MIXED_SHARE_ROW, 'ABC123');
    expect(event.name).toBe('Coffee Chat');
    expect(event.startDate).toBe(MIXED_SHARE_ROW.start_time);
    expect(event.location.name).toBe('Kenny Hills Bakers');
    expect(event.url).toBe('https://konectr.app/a/ABC123');
  });

  // Google ignores data-nosnippet on any element but a div, span or section.
  it('still shows on the page, inside a div marked data-nosnippet', () => {
    const html = renderToStaticMarkup(<HereFor text={NOTE} />);
    expect(html).toMatch(new RegExp(`<div data-nosnippet="true"[^>]*><p[^>]*>${NOTE}</p>`));
  });
});
