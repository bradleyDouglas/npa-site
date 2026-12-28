import type { Metadata } from 'next';
import { PageBuilder } from '@/components/cms/PageBuilder';
import { PageShell } from '@/components/cms/PageShell';
import { metadataFromSeo } from '@/lib/cms-seo';
import { daysUntilSeason } from '@/lib/site';
import { getDistricts, getLeagueSettings, getPage, getPageSeo } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSeo('standings');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/standings',
  });
}

// Rebuild hourly so the countdown stays right.
export const revalidate = 3600;

export default async function Page() {
  const [page, districts, league] = await Promise.all([getPage('standings'), getDistricts(), getLeagueSettings()]);
  return (
    <PageShell page="rankings" overlay>
      <PageBuilder
        hero={page.dataTemplate?.hero}
        body={page.dataTemplate?.body}
        districts={districts}
        league={league}
        days={daysUntilSeason(league?.seasonStart)}
        startTab="teams"
      />
    </PageShell>
  );
}
