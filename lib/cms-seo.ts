import type { Metadata } from 'next';
import type { Seo } from '@/sanity.types';

export function metadataFromSeo({
  seo,
  fallbackTitle,
  fallbackDescription,
  canonical,
  absoluteTitle = false,
}: {
  seo?: Seo | null;
  fallbackTitle?: string | null;
  fallbackDescription?: string | null;
  canonical: string;
  absoluteTitle?: boolean;
}): Metadata {
  const title = seo?.title || fallbackTitle || undefined;
  const description = seo?.description || fallbackDescription || undefined;
  return {
    title: absoluteTitle && title ? { absolute: title } : title,
    description,
    alternates: { canonical },
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}
