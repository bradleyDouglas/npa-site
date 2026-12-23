import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

const routes = ['', '/league', '/districts', '/join', '/facilities', '/standings', '/rankings', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${siteUrl}${route}` }));
}
