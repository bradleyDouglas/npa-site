import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { getSitemap } from '@/sanity/lib/fetch';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSitemap();
  const entries: MetadataRoute.Sitemap = [];

  if (data?.home && !data.home.noIndex) {
    entries.push({ url: siteUrl, lastModified: data.home._updatedAt });
  }

  for (const page of data?.pages ?? []) {
    entries.push({ url: `${siteUrl}/${page.slug}`, lastModified: page._updatedAt });
  }

  for (const page of data?.legal ?? []) {
    entries.push({ url: `${siteUrl}/${page.slug}`, lastModified: page._updatedAt });
  }

  return entries;
}
