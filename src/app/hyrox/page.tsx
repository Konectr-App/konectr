// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import { cache } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getActiveCampaign,
  getVenuesByTag,
  getPublicActivitiesByTag,
} from '@/lib/supabase';
import { klWallClock } from '@/lib/datetime';
import { APP_STORE_ID, SHARE_OG_IMAGE } from '@/lib/metadata';
import HyroxContent from './HyroxContent';

// ISR: gym directory + upcoming sessions are slow-moving. 5-minute revalidation
// absorbs Threads/IG click bursts and keeps the countdown honest to the day.
export const revalidate = 300;

// Dedup the campaign fetch across generateMetadata + the page (one round-trip
// per request under ISR). The active instance (city/dates/tags/copy) lives in
// the `campaigns` DB row — no hardcoded "KL Dec 2026" literals here.
const getCampaign = cache(getActiveCampaign);

// Whole days from "now" (KL date) to event day. Server-computed under ISR 300,
// so day granularity is stable between revalidations.
//
// BOTH sides must go through klWallClock. Reading the race instant with plain
// getFullYear/getMonth/getDate uses the SERVER's timezone: a race starting
// Dec 10 00:00 MYT is Dec 9 16:00 UTC, so on Vercel (UTC) the raw getters
// resolved it to Dec 9 and the countdown rendered a day short — correct on a
// KL laptop, wrong in production.
function daysUntilEvent(eventStartIso: string): number {
  const klNow = klWallClock();
  const todayKL = new Date(klNow.getFullYear(), klNow.getMonth(), klNow.getDate());
  const race = klWallClock(new Date(eventStartIso));
  const raceKL = new Date(race.getFullYear(), race.getMonth(), race.getDate());
  const ms = raceKL.getTime() - todayKL.getTime();
  return Math.max(0, Math.round(ms / (24 * 60 * 60 * 1000)));
}

// Once the race weekend is over the page drops the race and stays up as a gym and
// training-partner directory, until a new `campaigns` row takes its place.
function isRaceOver(eventEndIso: string): boolean {
  return Date.now() > new Date(eventEndIso).getTime();
}

const PAGE_URL = 'https://konectr.app/hyrox';

export async function generateMetadata(): Promise<Metadata> {
  const campaign = await getCampaign();
  if (!campaign) return {};

  const country = campaign.country ?? 'Malaysia';
  const raceOver = isRaceOver(campaign.event_end);
  const label = raceOver ? 'HYROX' : campaign.short_label;
  const title = `${label} Training Partners & Gyms in ${country} | Konectr`;
  const description =
    `Training for ${raceOver ? 'HYROX' : `${campaign.race_name} (${campaign.date_label})`}? ` +
    `Find HYROX certified and HYROX-style gyms in ${country}, and people to train with.`;
  const ogTitle = `${label} — Find Your Training Partner | Konectr`;

  return {
    title,
    description,
    alternates: {
      canonical: PAGE_URL,
    },
    itunes: { appId: APP_STORE_ID },
    openGraph: {
      title: ogTitle,
      description,
      type: 'website',
      url: PAGE_URL,
      // Absolute URL on purpose: this route is outside the [locale] layout
      // that sets metadataBase, and chat apps drop relative og:images.
      images: [SHARE_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
    },
  };
}

export default async function HyroxPage() {
  const campaign = await getCampaign();
  if (!campaign) notFound();

  const [sessions, certifiedGyms, styleGyms] = await Promise.all([
    getPublicActivitiesByTag(campaign.tag_name),
    getVenuesByTag(campaign.certified_tag ?? 'hyrox-certified'),
    getVenuesByTag(campaign.style_tag ?? 'hyrox-style'),
  ]);

  // Outside [locale], so none of the site-wide structured data reaches this page.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Konectr', item: 'https://konectr.app/en' },
      { '@type': 'ListItem', position: 2, name: 'HYROX training partners and gyms', item: PAGE_URL },
    ],
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
    <HyroxContent
      campaign={campaign}
      raceOver={isRaceOver(campaign.event_end)}
      countdownDays={daysUntilEvent(campaign.event_start)}
      sessions={sessions}
      certifiedGyms={certifiedGyms}
      styleGyms={styleGyms}
    />
    </>
  );
}
