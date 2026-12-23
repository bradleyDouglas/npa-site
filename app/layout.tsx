import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import KeyboardNav from '@/components/site/KeyboardNav';
import { siteUrl } from '@/lib/site';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-barlow' });
const heading = Barlow_Condensed({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-barlow-condensed' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Nebraska Pickleball Association', template: '%s | Nebraska Pickleball Association' },
  description: 'Nebraska Team Pickleball is a statewide team league, sorted by skill level. Play in your district, qualify for Sectionals, and chase a State Championship.',
  openGraph: { siteName: 'Nebraska Pickleball Association', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#2B2B2B' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <KeyboardNav />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
