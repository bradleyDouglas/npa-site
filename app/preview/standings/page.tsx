import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StandingsView from '@/components/pages/StandingsView';
import { getChrome } from '@/sanity/lib/fetch';

export const metadata: Metadata = { title: 'In-season preview', robots: { index: false, follow: false } };

// The in-season design with made-up results. Hidden on the live site.
export default async function Page() {
  if (process.env.SITE_LIVE === 'true') notFound();
  const chrome = await getChrome();
  return <StandingsView mode="season" startTab="teams" days={0} chrome={chrome} />;
}
