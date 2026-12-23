import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

// Search engines are kept out until SITE_LIVE is "true".
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_LIVE !== 'true') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${siteUrl}/sitemap.xml` };
}
