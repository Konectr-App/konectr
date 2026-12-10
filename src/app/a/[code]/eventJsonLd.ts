// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import type { SharedActivity } from '@/lib/supabase';

// schema.org Event so search and AI answer engines can cite the plan. Plan
// facts only: no starter name, photo or coordinates (plans, never people), and
// no `description`: the note is the starter's own words to whoever opens the
// page, so it isn't handed to search engines.
export function eventJsonLd(activity: SharedActivity, code: string) {
  const url = `https://konectr.app/a/${code}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: activity.title,
    startDate: activity.start_time,
    endDate: activity.end_time,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: activity.venue_name,
      address: { '@type': 'PostalAddress', addressCountry: 'MY' },
    },
    offers: {
      '@type': 'Offer',
      url,
      price: 0,
      priceCurrency: 'MYR',
      availability: 'https://schema.org/InStock',
    },
    organizer: { '@type': 'Organization', name: 'Konectr', url: 'https://konectr.app' },
    url,
  };
}
