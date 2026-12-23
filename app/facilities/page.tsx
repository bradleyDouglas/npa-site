import type { Metadata } from 'next';
import FacilitiesView from '@/components/pages/FacilitiesView';

export const metadata: Metadata = {
  title: 'For facilities',
  description: 'Host Nebraska Team Pickleball at your courts from March 8 to May 2. You set the court fees. We run the league.',
  alternates: { canonical: '/facilities' },
};

export default function Page() {
  return <FacilitiesView />;
}
