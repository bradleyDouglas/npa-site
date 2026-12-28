import type { Metadata } from 'next';
import { PageBuilder } from '@/components/cms/PageBuilder';
import { PageShell } from '@/components/cms/PageShell';
import { metadataFromSeo } from '@/lib/cms-seo';
import { getDistricts, getHomePage, getHomePageSeo, getLeagueSettings } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePageSeo();
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/',
    absoluteTitle: true,
  });
}

export default async function Page() {
  const [page, districts, league] = await Promise.all([getHomePage(), getDistricts(), getLeagueSettings()]);
  return (
    <PageShell page="home">
      <PageBuilder
        hero={page.marketingTemplate?.hero}
        body={page.marketingTemplate?.body}
        districts={districts}
        league={league}
      />
    </PageShell>
  );
}
