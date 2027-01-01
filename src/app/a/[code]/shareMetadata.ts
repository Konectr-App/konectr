// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import type { Metadata } from 'next';
import type { SharedActivity } from '@/lib/supabase';
import { planCoverUrl } from '@/lib/planCover';
import { SHARE_OG_IMAGE } from '@/lib/metadata';
import { formatWeekdayDate, formatTime } from '@/lib/datetime';

// PF-46: previews get forwarded, so a women-only plan's card never carries the
// title, venue, time or starter. Same for <title> and the meta description.
export const WOMEN_ONLY_SHARE_TITLE = 'A women-only activity on Konectr';
export const WOMEN_ONLY_SHARE_DESCRIPTION = 'Open to women only. RSVP to see when and where.';

export const AGE_CLOSED_TITLE = 'This plan is 21 and over';
export const AGE_CLOSED_DESCRIPTION = 'See it in the Konectr app.';

// Metadata for /a/[code]. Pure (no fetch) so it can be tested on the RPC's
// exact payloads; page.tsx's generateMetadata fetches and calls this.
export function buildShareMetadata(
  activity: SharedActivity | null,
  code: string,
  closedReason: '21' | null = null,
): Metadata {
  // konectr-mvp#1219: a Bar hopping link says only that it is 21 and over. No title, place, time or starter.
  if (!activity && closedReason === '21') {
    return {
      title: `${AGE_CLOSED_TITLE} - Konectr`,
      description: AGE_CLOSED_DESCRIPTION,
      robots: { index: false, follow: false },
      openGraph: {
        title: AGE_CLOSED_TITLE,
        description: AGE_CLOSED_DESCRIPTION,
        url: `https://konectr.app/a/${code}`,
        type: 'website',
        images: [SHARE_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: AGE_CLOSED_TITLE,
        description: AGE_CLOSED_DESCRIPTION,
        images: [SHARE_OG_IMAGE.url],
      },
    };
  }

  // A dead or mistyped share code still gets pasted into WhatsApp, so this
  // branch needs the preview card too.
  if (!activity) {
    return {
      title: 'Activity Not Found - Konectr',
      description: 'This activity could not be found.',
      openGraph: {
        title: 'Konectr',
        description: 'This activity could not be found.',
        url: `https://konectr.app/a/${code}`,
        type: 'website',
        images: [SHARE_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Konectr',
        description: 'This activity could not be found.',
        images: [SHARE_OG_IMAGE.url],
      },
    };
  }

  // Keyed on women_only, not redacted: even a payload that came back unredacted
  // must not put the plan into a forwardable preview. noindex keeps the page
  // out of search; the sitemap already excludes it server-side.
  if (activity.women_only || activity.redacted) {
    return {
      title: WOMEN_ONLY_SHARE_TITLE,
      description: WOMEN_ONLY_SHARE_DESCRIPTION,
      robots: { index: false, follow: false },
      alternates: {
        canonical: `https://konectr.app/a/${code}`,
      },
      openGraph: {
        title: WOMEN_ONLY_SHARE_TITLE,
        description: WOMEN_ONLY_SHARE_DESCRIPTION,
        url: `https://konectr.app/a/${code}`,
        type: 'website',
        images: [SHARE_OG_IMAGE],
      },
      twitter: {
        card: 'summary_large_image',
        title: WOMEN_ONLY_SHARE_TITLE,
        description: WOMEN_ONLY_SHARE_DESCRIPTION,
        images: [SHARE_OG_IMAGE.url],
      },
    };
  }

  // A plan with a Captain's cover previews with it (#736); others keep the
  // brand card.
  const cover = planCoverUrl(activity.cover_path);
  const ogImage = cover ? { url: cover, alt: activity.title ?? SHARE_OG_IMAGE.alt } : SHARE_OG_IMAGE;

  const venueName = activity.venue_name || 'TBD';
  const currentParticipants = Number(activity.current_participants);
  // Spots framing matches the landing page + share message ("X spots left"), not
  // "joined/cap" — "0/10 spots" read as if the activity were empty/unavailable.
  const spotsLeft = Math.max(0, activity.max_participants - currentParticipants);
  const spotsText = activity.max_participants > 0
    ? (spotsLeft === 0 ? 'Full' : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`)
    : `${activity.current_participants} joined`;
  // A mixed plan always has a start time; the guard only keeps a malformed row
  // from rendering "Invalid Date".
  const when = activity.start_time
    ? `${formatWeekdayDate(activity.start_time)}, ${formatTime(activity.start_time)} at `
    : 'At ';
  const richDescription = `${when}${venueName} · ${spotsText} · Join ${activity.creator_name} on Konectr`;

  // People search by venue name, so <title> carries it; the preview card already
  // has it in the description.
  const namesVenue =
    !activity.venue_name ||
    (activity.title ?? '').toLowerCase().includes(activity.venue_name.toLowerCase());
  const pageTitle = namesVenue ? activity.title : `${activity.title} at ${activity.venue_name}`;

  return {
    title: `${pageTitle} - Join on Konectr`,
    description: richDescription,
    alternates: {
      canonical: `https://konectr.app/a/${code}`,
    },
    openGraph: {
      title: `${activity.title} - Konectr`,
      description: richDescription,
      url: `https://konectr.app/a/${code}`,
      type: 'website',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${activity.title} - Konectr`,
      description: richDescription,
      images: [ogImage.url],
    },
  };
}
