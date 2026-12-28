import 'server-only';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { sanityFetch } from '@/sanity/lib/live';
import { todayInNebraska } from '@/lib/site';
import type { ChromeData } from '@/lib/chrome';
import {
  DISTRICTS_QUERY,
  FOOTER_QUERY,
  HOME_PAGE_QUERY,
  HOST_CLUBS_QUERY,
  LEAGUE_SETTINGS_QUERY,
  LEGAL_PAGE_QUERY,
  NAVIGATION_QUERY,
  PAGE_QUERY,
  SITEMAP_QUERY,
  SITE_SETTINGS_QUERY,
  TOURNAMENT_MENU_QUERY,
  TOURNAMENTS_QUERY,
} from '@/sanity/lib/queries';

const published = { stega: false as const, perspective: 'published' as const };
const drafts = { stega: false as const, perspective: 'drafts' as const };

async function previewing() {
  if (!process.env.SANITY_API_READ_TOKEN) return false;
  const { draftMode } = await import('next/headers');
  return (await draftMode()).isEnabled;
}

export const getHomePage = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: HOME_PAGE_QUERY, ...drafts })
    : await sanityFetch({ query: HOME_PAGE_QUERY, ...published });
  if (!data) notFound();
  return data;
});

export const getPage = cache(async (slug: string) => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: PAGE_QUERY, params: { slug }, ...drafts })
    : await sanityFetch({ query: PAGE_QUERY, params: { slug }, ...published });
  if (!data) notFound();
  return data;
});

export const getLegalPage = cache(async (slug: string) => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: LEGAL_PAGE_QUERY, params: { slug }, ...drafts })
    : await sanityFetch({ query: LEGAL_PAGE_QUERY, params: { slug }, ...published });
  if (!data) notFound();
  return data;
});

export const getSiteSettings = cache(async () => {
  const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY, ...published });
  return data;
});

export const getNavigation = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: NAVIGATION_QUERY, ...drafts })
    : await sanityFetch({ query: NAVIGATION_QUERY, ...published });
  return data;
});

export const getFooter = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: FOOTER_QUERY, ...drafts })
    : await sanityFetch({ query: FOOTER_QUERY, ...published });
  return data;
});

export const getLeagueSettings = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: LEAGUE_SETTINGS_QUERY, ...drafts })
    : await sanityFetch({ query: LEAGUE_SETTINGS_QUERY, ...published });
  return data;
});

export const getDistricts = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: DISTRICTS_QUERY, ...drafts })
    : await sanityFetch({ query: DISTRICTS_QUERY, ...published });
  return data ?? [];
});

export const getTournaments = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: TOURNAMENTS_QUERY, ...drafts })
    : await sanityFetch({ query: TOURNAMENTS_QUERY, ...published });
  return data ?? [];
});

export const getHostClubs = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: HOST_CLUBS_QUERY, ...drafts })
    : await sanityFetch({ query: HOST_CLUBS_QUERY, ...published });
  return data ?? [];
});

export const getTournamentMenu = cache(async () => {
  const { data } = (await previewing())
    ? await sanityFetch({ query: TOURNAMENT_MENU_QUERY, ...drafts })
    : await sanityFetch({ query: TOURNAMENT_MENU_QUERY, ...published });
  return data;
});

export const getSitemap = cache(async () => {
  const { data } = await sanityFetch({ query: SITEMAP_QUERY, ...published });
  return data;
});

export const getChrome = cache(async (): Promise<ChromeData> => {
  const [navigation, footer, settings, league, tournaments, menu] = await Promise.all([
    getNavigation(),
    getFooter(),
    getSiteSettings(),
    getLeagueSettings(),
    getTournaments(),
    getTournamentMenu(),
  ]);
  return {
    navigation,
    footer,
    settings,
    league,
    tournaments,
    tournamentGroups: menu?.groups ?? null,
    today: todayInNebraska(),
  };
});

export const getHomePageSeo = cache(async () => {
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY, ...published });
  if (!data) notFound();
  return data;
});

export const getPageSeo = cache(async (slug: string) => {
  const { data } = await sanityFetch({ query: PAGE_QUERY, params: { slug }, ...published });
  if (!data) notFound();
  return data;
});

export const getLegalPageSeo = cache(async (slug: string) => {
  const { data } = await sanityFetch({ query: LEGAL_PAGE_QUERY, params: { slug }, ...published });
  if (!data) notFound();
  return data;
});
