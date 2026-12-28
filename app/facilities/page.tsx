import type { Metadata } from 'next';
import { PageBuilder } from '@/components/cms/PageBuilder';
import { PageShell } from '@/components/cms/PageShell';
import { metadataFromSeo } from '@/lib/cms-seo';
import { getDistricts, getHostClubs, getLeagueSettings, getPage, getPageSeo, getSiteSettings } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSeo('facilities');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/facilities',
  });
}

export default async function Page() {
  const [page, districts, league, clubs, settings] = await Promise.all([
    getPage('facilities'),
    getDistricts(),
    getLeagueSettings(),
    getHostClubs(),
    getSiteSettings(),
  ]);
  return (
    <PageShell page="facilities" overlay>
      <PageBuilder
        hero={page.marketingTemplate?.hero}
        body={page.marketingTemplate?.body}
        districts={districts}
        league={league}
        clubs={clubs}
        settings={settings}
      />
    </PageShell>
  );
}
