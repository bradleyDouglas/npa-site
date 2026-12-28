import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { draftMode } from 'next/headers';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { VisualEditing } from 'next-sanity/visual-editing';
import KeyboardNav from '@/components/site/KeyboardNav';
import { DisableDraftMode } from '@/components/site/DisableDraftMode';
import { metadataFromSeo } from '@/lib/cms-seo';
import { siteUrl } from '@/lib/site';
import { getSiteSettings } from '@/sanity/lib/fetch';
import { SanityLive } from '@/sanity/lib/live';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-barlow' });
const heading = Barlow_Condensed({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-barlow-condensed' });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const defaults = metadataFromSeo({
    seo: settings?.seo,
    fallbackTitle: 'Nebraska Pickleball Association',
    fallbackDescription:
      'The statewide home for organized pickleball in Nebraska. One membership connects you to leagues, tournaments, a skill rating and statewide rankings.',
    canonical: '/',
    absoluteTitle: true,
  });
  const siteName = settings?.seo?.title || 'Nebraska Pickleball Association';
  return {
    metadataBase: new URL(siteUrl),
    title: { default: siteName, template: `%s | ${siteName}` },
    description: defaults.description,
    openGraph: { siteName, type: 'website', locale: 'en_US' },
    twitter: { card: 'summary_large_image' },
    robots: defaults.robots,
  };
}

export const viewport: Viewport = { themeColor: '#2B2B2B' };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const preview = process.env.SANITY_API_READ_TOKEN ? (await draftMode()).isEnabled : false;

  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <KeyboardNav />
        {children}
        <SanityLive />
        {preview ? (
          <>
            <DisableDraftMode />
            <VisualEditing />
          </>
        ) : null}
        <Analytics />
      </body>
    </html>
  );
}
