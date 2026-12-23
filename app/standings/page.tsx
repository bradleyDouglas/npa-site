import type { Metadata } from 'next';
import StandingsView from '@/components/pages/StandingsView';
import { daysToSeason, seasonPhase } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Standings',
  description: 'Team standings for every Nebraska Team Pickleball district and division.',
  alternates: { canonical: '/standings' },
};

// Rebuild hourly so the countdown stays right.
export const revalidate = 3600;

export default function Page() {
  return <StandingsView mode={seasonPhase} startTab="teams" days={daysToSeason()} />;
}
