import type { Metadata } from 'next';
import LeagueView from '@/components/pages/LeagueView';

export const metadata: Metadata = {
  title: 'The league',
  description: 'How Nebraska Team Pickleball works: teams, scoring, divisions, ratings, and the path from your district to State.',
  alternates: { canonical: '/league' },
};

export default function Page() {
  return <LeagueView />;
}
