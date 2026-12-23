import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StandingsView from '@/components/pages/StandingsView';

export const metadata: Metadata = { title: 'In-season preview', robots: { index: false, follow: false } };

// The in-season design with made-up results. Hidden on the live site.
export default function Page() {
  if (process.env.SITE_LIVE === 'true') notFound();
  return <StandingsView mode="season" startTab="teams" days={0} />;
}
