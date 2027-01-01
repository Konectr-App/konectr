// © Konectr 2026. All rights reserved.
// The Unsubscribe link in our emails opens here. The page asks why (optional), and only the button
// unsubscribes: it posts to /api/unsubscribe, which returns here with ?result=.

import type { ReactNode } from 'react';
import Link from 'next/link';
import { TOKEN_PATTERN, UNSUBSCRIBE_REASONS } from './reasons';

export const metadata = {
  title: 'Unsubscribe · Konectr',
  description: 'Manage your Konectr email preferences.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

const TITLE = 'font-heading text-2xl font-bold text-foreground mb-2';
const TEXT = 'text-base leading-relaxed text-foreground/80';

function Done() {
  return (
    <>
      <h1 className={TITLE}>You&apos;re unsubscribed</h1>
      <p className={TEXT}>We won&apos;t send you marketing emails anymore.</p>
      <p className={`${TEXT} mt-4`}>Changed your mind? Turn email on again in the app: You, Settings, Notifications.</p>
    </>
  );
}

function Invalid() {
  return (
    <>
      <h1 className={TITLE}>This link doesn&apos;t work</h1>
      <p className={TEXT}>
        Turn email off in the app: You, Settings, Notifications. Or write to{' '}
        <a href="mailto:hello@konectr.app" className="underline">hello@konectr.app</a>.
      </p>
    </>
  );
}

function AskWhy({ token, failed }: { token: string; failed: boolean }) {
  return (
    <form method="post" action="/api/unsubscribe">
      <input type="hidden" name="token" value={token} />
      <fieldset>
        <legend className={TITLE}>Before you go, why?</legend>
        <p className={`${TEXT} mb-5`}>Optional. It helps us send better emails.</p>
        {Object.entries(UNSUBSCRIBE_REASONS).map(([key, label]) => (
          <label
            key={key}
            className="mb-2.5 flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border px-4 text-foreground has-checked:border-primary has-checked:bg-primary/10"
          >
            <input type="radio" name="reason" value={key} className="size-4.5 accent-primary" />
            {label}
          </label>
        ))}
      </fieldset>
      {failed && <p role="alert" className="mt-4 text-sm text-destructive">That didn&apos;t work. Please try again.</p>}
      <button type="submit" className="mt-4 h-13 w-full cursor-pointer rounded-xl bg-primary font-bold text-primary-foreground">
        Unsubscribe
      </button>
      <Link href="/" className="mt-4 block text-center text-sm text-foreground/80 underline">Keep my emails</Link>
    </form>
  );
}

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[]; result?: string | string[] }>;
}) {
  const { token, result } = await searchParams;

  let content: ReactNode = <Invalid />;
  if (result === 'done') content = <Done />;
  else if (typeof token === 'string' && TOKEN_PATTERN.test(token)) content = <AskWhy token={token} failed={result === 'error'} />;

  return (
    <main className="min-h-screen bg-background flex items-start justify-center px-5 pt-16 pb-10">
      <div className="w-full max-w-[440px] bg-card rounded-2xl px-6 py-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-border/50">
        {content}
      </div>
    </main>
  );
}
