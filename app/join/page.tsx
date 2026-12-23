import type { Metadata } from 'next';
import JoinView from '@/components/pages/JoinView';

export const metadata: Metadata = {
  title: 'Join the league',
  description: 'Sign up for the 2027 Nebraska Team Pickleball season with a team or on your own. See what it costs and what happens next.',
  alternates: { canonical: '/join' },
};

export default function Page() {
  return <JoinView />;
}
