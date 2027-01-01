// © Konectr 2026. All rights reserved.
// A Bar hopping link on /a/[code] (Konectr-App/konectr-mvp#1219): the page says "21 and over" and gives the app link. It never
// shows the plan or an RSVP form.

import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ rpc }) }));

import { getPlanClosedReason } from '@/lib/supabase';
import ActivityRsvpPage from '../ActivityRsvpPage';
import { buildShareMetadata } from '../shareMetadata';

describe('a Bar hopping link', () => {
  it('says why, links to the app, and has no form', () => {
    const html = renderToStaticMarkup(<ActivityRsvpPage activity={null} shareCode="ABC123" closedReason="21" />);
    expect(html).toContain('This plan is 21 and over');
    expect(html).toContain('href="konectr://activity/ABC123"');
    expect(html).not.toContain('<input');
    expect(html).not.toContain('Activity not found');
  });

  it('leaves an unknown link as it was', () => {
    const html = renderToStaticMarkup(<ActivityRsvpPage activity={null} shareCode="ABC123" />);
    expect(html).toContain('Activity not found');
    expect(html).not.toContain('21 and over');
    expect(html).not.toContain('konectr://');
  });

  it('keeps the preview card and search clean', () => {
    const meta = buildShareMetadata(null, 'ABC123', '21');
    expect(meta.openGraph?.title).toBe('This plan is 21 and over');
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect(buildShareMetadata(null, 'ABC123').title).toBe('Activity Not Found - Konectr');
  });

  it('reads as "not found" while the function is not live', async () => {
    rpc.mockResolvedValueOnce({ data: '21', error: null });
    expect(await getPlanClosedReason('ABC123')).toBe('21');
    rpc.mockResolvedValueOnce({ data: null, error: { message: 'Could not find the function' } });
    expect(await getPlanClosedReason('ABC123')).toBeNull();
    rpc.mockRejectedValueOnce(new Error('offline'));
    expect(await getPlanClosedReason('ABC123')).toBeNull();
  });
});
