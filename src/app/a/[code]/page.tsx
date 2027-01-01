// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import { Metadata } from 'next';
import { headers } from 'next/headers';
import { after } from 'next/server';
import { getActivityByShareCode, getIndexablePlans, getPlanClosedReason, getUpcomingPublicPlans } from '@/lib/supabase';
import { recordShareLinkView } from '@/lib/shareLinkTelemetry';
import { isLateWithdrawal } from '@/lib/datetime';
import ActivityRsvpPage from './ActivityRsvpPage';
import { buildShareMetadata } from './shareMetadata';
import { eventJsonLd } from './eventJsonLd';
import { isPlanOver } from './planStatus';

type Props = {
  params: Promise<{ code: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const activity = await getActivityByShareCode(code);
  return buildShareMetadata(activity, code, activity ? null : await getPlanClosedReason(code));
}

export default async function ActivityPreviewPage({ params }: Props) {
  const { code } = await params;
  const activity = await getActivityByShareCode(code);

  const closedReason = activity ? null : await getPlanClosedReason(code);

  // FI-41 platform telemetry. Deliberately in the page component, NOT in
  // generateMetadata — Next calls that separately and we would double-count every
  // visit. `after()` runs this once the response has been sent, so it costs the
  // visitor nothing; recordShareLinkView swallows its own errors so telemetry can
  // never break the conversion path.
  const headerList = await headers();
  const userAgent = headerList.get('user-agent');
  const referrer = headerList.get('referer');
  after(() => recordShareLinkView({ shareCode: code, userAgent, referrer }));

  // Late-withdrawal prediction for the withdraw copy (computed server-side to keep
  // the client render pure; the cancel_web_rsvp RPC is the authoritative gate).
  // A redacted women-only plan has no start_time here; the client works it out
  // once the guest's plan is unlocked.
  const isLate = activity?.start_time ? isLateWithdrawal(activity.start_time) : false;

  // Dead-end states (23% of human views landed on an ended plan, 30d to
  // 2026-09-23) get the next few joinable plans. Same "over" rule as the client.
  const isOver = !activity || isPlanOver(activity.status, activity.end_time);
  const upcomingPlans = isOver ? await getUpcomingPublicPlans(code) : [];
  // No Event JSON-LD for a women-only plan, whatever the indexable list says.
  const indexable =
    !isOver &&
    !activity?.women_only &&
    (await getIndexablePlans()).some((p) => p.share_code.toUpperCase() === code.toUpperCase());

  return (
    <>
      {indexable && activity && (
        <script
          type="application/ld+json"
          // The title is user-written: escape `<` so it can't close the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(eventJsonLd(activity, code)).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <ActivityRsvpPage
        activity={activity}
        shareCode={code}
        isLate={isLate}
        upcomingPlans={upcomingPlans}
        closedReason={closedReason}
      />
    </>
  );
}
