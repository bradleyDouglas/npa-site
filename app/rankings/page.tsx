import type { Metadata } from 'next';
import StandingsView from '@/components/pages/StandingsView';
import { daysToSeason, seasonPhase } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Player rankings',
  description: 'Statewide Nebraska pickleball player rankings by level, over the last 12 months.',
  alternates: { canonical: '/rankings' },
};

// Rebuild hourly so the countdown stays right.
export const revalidate = 3600;

export default function Page() {
  return <StandingsView mode={seasonPhase} startTab="players" days={daysToSeason()} />;
}
