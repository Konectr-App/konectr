// © Konectr 2026. All rights reserved.
// POST /api/unsubscribe turns marketing email off. Two callers:
//   the form on /unsubscribe: form fields token and (optional) reason, answered with a redirect;
//   a mail app's own Unsubscribe button (RFC 8058): POST /unsubscribe?token=… with
//   List-Unsubscribe=One-Click, which the middleware rewrites here. It gets a plain 200.
// Opening the link (GET) never unsubscribes: mail scanners open links.

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { TOKEN_PATTERN, UNSUBSCRIBE_REASONS } from '@/app/unsubscribe/reasons';

type Outcome = 'done' | 'invalid' | 'error';

async function unsubscribe(token: string, reason: string | null): Promise<Outcome> {
  const call = (args: Record<string, string>) => supabase.rpc('unsubscribe_by_token', args);
  let { data, error } = await call(reason ? { p_token: token, p_reason: reason } : { p_token: token });
  // A problem with the reason must never stop the unsubscribe.
  if (error && reason) ({ data, error } = await call({ p_token: token }));
  if (error) {
    console.error('unsubscribe_by_token failed', error.code);
    return 'error';
  }
  return (data as { success?: boolean } | null)?.success ? 'done' : 'invalid';
}

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const field = (name: string) => {
    const value = form?.get(name);
    return typeof value === 'string' ? value : '';
  };
  const token = field('token') || new URL(request.url).searchParams.get('token') || '';
  const reason = Object.hasOwn(UNSUBSCRIBE_REASONS, field('reason')) ? field('reason') : null;
  const outcome: Outcome = TOKEN_PATTERN.test(token) ? await unsubscribe(token, reason) : 'invalid';

  if (!field('token')) {
    return new NextResponse(null, { status: outcome === 'done' ? 200 : outcome === 'invalid' ? 400 : 500 });
  }
  const query = new URLSearchParams({ result: outcome });
  if (outcome === 'error') query.set('token', token); // so the person can try again
  return new NextResponse(null, { status: 303, headers: { Location: `/unsubscribe?${query}` } });
}
