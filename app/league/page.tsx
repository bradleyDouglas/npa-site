import type { Metadata } from 'next';
import { PageBuilder } from '@/components/cms/PageBuilder';
import { PageShell } from '@/components/cms/PageShell';
import { metadataFromSeo } from '@/lib/cms-seo';
import { getDistricts, getLeagueSettings, getPage, getPageSeo } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSeo('league');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/league',
  });
}

export default async function Page() {
  const [page, districts, league] = await Promise.all([getPage('league'), getDistricts(), getLeagueSettings()]);
  return (
    <PageShell page="league" overlay>
      <PageBuilder
        hero={page.marketingTemplate?.hero}
        body={page.marketingTemplate?.body}
        districts={districts}
        league={league}
      />
    </PageShell>
  );
}
