import type { Metadata } from 'next';
import HomeView from '@/components/pages/HomeView';

export const metadata: Metadata = {
  description: 'Nebraska Team Pickleball is a statewide team league, sorted by skill level. Play in your district, qualify for Sectionals, and chase a State Championship.',
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomeView />;
}
