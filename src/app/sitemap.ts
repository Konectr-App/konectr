// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getAllPosts } from "@/lib/notion";
import { allPosts as staticPosts } from "@/content/blog";
import { getIndexablePlans, getPublicHubSlugs } from "@/lib/supabase";

// Plans come and go hourly; rebuild the sitemap instead of freezing it at deploy.
export const revalidate = 3600;

const baseUrl = "https://konectr.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Same dual source as the blog pages: Notion first, static fallback —
  // a Notion-only post must appear here, not just on the rendered index.
  let posts = await getAllPosts();
  if (posts.length === 0) {
    posts = staticPosts;
  }

  // The day each page's content last changed. Search engines ignore lastmod when
  // it moves on every fetch, so update a date here when you edit that page.
  const staticPages: Record<string, string> = {
    "": "2026-11-29",
    "/about": "2026-11-13",
    "/how-it-works": "2026-12-27",
    "/safety": "2026-12-27",
    "/gamification": "2026-11-13",
    "/contact": "2026-11-13",
    "/blog": "2026-11-13",
    "/faq": "2026-12-09",
    "/feedback": "2026-10-15",
    "/terms": "2026-11-10",
    "/privacy": "2026-12-09",
    "/delete-account": "2026-11-07",
    "/child-safety": "2026-08-29",
  };

  // Generate entries for all locales and static pages
  const staticEntries = Object.entries(staticPages).flatMap(([page, changed]) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: changed,
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [loc, `${baseUrl}/${loc}${page}`])
        ),
      },
    }))
  );

  // Generate entries for all blog posts across all locales; post dates are
  // human-formatted strings, so leave lastmod out when unparseable.
  const blogEntries = posts.flatMap((post) => {
    const parsed = new Date(post.date);
    const lastModified = isNaN(parsed.getTime()) ? undefined : parsed;
    return locales.map((locale) => ({
      url: `${baseUrl}/${locale}/blog/${post.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [loc, `${baseUrl}/${loc}/blog/${post.slug}`])
        ),
      },
    }));
  });

  // Non-locale campaign / standalone routes (excluded from next-intl routing)
  const standaloneEntries = [
    {
      url: `${baseUrl}/hyrox`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: "2026-10-06",
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  // No lastmod: the feed has no change date. Upcoming public plans, so answer engines can cite a joinable /a/ page.
  const planEntries = (await getIndexablePlans()).map((plan) => ({
    url: `${baseUrl}/a/${plan.share_code}`,
    changeFrequency: "hourly" as const,
    priority: 0.7,
  }));

  // Live Konectr Hubs (PF-45); same predicate as the /h/ page, so no 404s.
  const hubEntries = (await getPublicHubSlugs()).map((hub) => ({
    url: `${baseUrl}/h/${hub.slug}`,
    lastModified: new Date(hub.updated_at),
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...standaloneEntries, ...planEntries, ...hubEntries];
}
