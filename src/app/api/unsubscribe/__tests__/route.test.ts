// © Konectr 2026. All rights reserved.
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@/lib/supabase', () => ({ supabase: { rpc } }));

import { POST } from '../route';

const TOKEN = '550e8400-e29b-41d4-a716-446655440000';
const post = (fields: Record<string, string>, query = '') =>
  POST(new Request(`http://localhost/api/unsubscribe${query}`, {
    method: 'POST',
    body: new URLSearchParams(fields),
  }) as unknown as Parameters<typeof POST>[0]);

beforeEach(() => {
  rpc.mockReset();
  rpc.mockResolvedValue({ data: { success: true }, error: null });
});

describe('POST /api/unsubscribe', () => {
  it('saves the reason from the form', async () => {
    const res = await post({ token: TOKEN, reason: 'too_many' });
    expect(rpc).toHaveBeenCalledWith('unsubscribe_by_token', { p_token: TOKEN, p_reason: 'too_many' });
    expect([res.status, res.headers.get('location')]).toEqual([303, '/unsubscribe?result=done']);
  });

  it('works without a reason, and drops an unknown one', async () => {
    await post({ token: TOKEN });
    await post({ token: TOKEN, reason: 'toString' });
    expect(rpc.mock.calls).toEqual([
      ['unsubscribe_by_token', { p_token: TOKEN }],
      ['unsubscribe_by_token', { p_token: TOKEN }],
    ]);
  });

  it('still unsubscribes when the reason cannot be saved', async () => {
    rpc.mockResolvedValueOnce({ data: null, error: { code: 'PGRST202' } });
    const res = await post({ token: TOKEN, reason: 'other' });
    expect(rpc).toHaveBeenLastCalledWith('unsubscribe_by_token', { p_token: TOKEN });
    expect(res.headers.get('location')).toBe('/unsubscribe?result=done');
  });

  it("answers a mail app's one-click request without a redirect", async () => {
    const res = await post({ 'List-Unsubscribe': 'One-Click' }, `?token=${TOKEN}`);
    expect(rpc).toHaveBeenCalledWith('unsubscribe_by_token', { p_token: TOKEN });
    expect(res.status).toBe(200);
  });

  it('keeps the token for another try after an error, and refuses a bad token', async () => {
    rpc.mockResolvedValue({ data: null, error: { code: '500' } });
    expect((await post({ token: TOKEN })).headers.get('location')).toBe(`/unsubscribe?result=error&token=${TOKEN}`);
    rpc.mockClear();
    expect((await post({ token: 'nope' })).headers.get('location')).toBe('/unsubscribe?result=invalid');
    expect(rpc).not.toHaveBeenCalled();
  });
});
