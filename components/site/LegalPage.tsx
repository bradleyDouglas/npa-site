import type { ReactNode } from 'react';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import { getChrome } from '@/sanity/lib/fetch';

export default async function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  const chrome = await getChrome();
  return (
    <div data-page="" style={{ containerType: 'inline-size', position: 'relative', background: '#FFFFFF', color: 'var(--npa-charcoal)', fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.55, WebkitFontSmoothing: 'antialiased' }}>
      <Header chrome={chrome} />
      <main id="content" style={{ padding: 'clamp(48px, 6cqw, 80px) clamp(20px, 2.2cqw, 32px) clamp(64px, 7cqw, 96px)' }}>
        <article style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--npa-muted)' }}>Draft for lawyer review. Updated {updated}.</p>
          <h1 style={{ margin: '12px 0 0', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(42px, 6cqw, 72px)', lineHeight: 0.94, letterSpacing: '-.01em', textTransform: 'uppercase', color: 'var(--npa-ink)' }}>{title}</h1>
          <div className="legal">{children}</div>
        </article>
      </main>
      <Footer chrome={chrome} />
    </div>
  );
}
