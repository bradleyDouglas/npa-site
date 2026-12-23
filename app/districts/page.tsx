import type { Metadata } from 'next';
import DistrictsView from '@/components/pages/DistrictsView';

export const metadata: Metadata = {
  title: 'Districts',
  description: 'Find your pickleball district. Search by city or pick from a map of 21 districts across Nebraska.',
  alternates: { canonical: '/districts' },
};

export default function Page() {
  return <DistrictsView />;
}
