import type { Metadata } from 'next';
import { PageBuilder } from '@/components/cms/PageBuilder';
import { PageShell } from '@/components/cms/PageShell';
import { metadataFromSeo } from '@/lib/cms-seo';
import { todayInNebraska } from '@/lib/site';
import { getDistricts, getLeagueSettings, getPage, getPageSeo, getTournaments } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSeo('tournaments');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/tournaments',
  });
}

// Rebuild hourly so finished tournaments move to the past list on their own.
export const revalidate = 3600;

export default async function Page() {
  const [page, districts, league, tournaments] = await Promise.all([
    getPage('tournaments'),
    getDistricts(),
    getLeagueSettings(),
    getTournaments(),
  ]);
  return (
    <PageShell page="tournaments" overlay>
      <PageBuilder
        hero={page.listingTemplate?.hero}
        body={page.listingTemplate?.body}
        districts={districts}
        league={league}
        tournaments={tournaments}
        today={todayInNebraska()}
      />
    </PageShell>
  );
}
