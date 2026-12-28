import type { ReactNode } from 'react';
import Footer from '@/components/site/Footer';
import Header from '@/components/site/Header';
import type { HeaderPage } from '@/lib/chrome';
import { getChrome } from '@/sanity/lib/fetch';

export async function PageShell({
  page,
  overlay = false,
  children,
}: {
  page: HeaderPage;
  overlay?: boolean;
  children: ReactNode;
}) {
  const chrome = await getChrome();
  return (
    <div
      data-page=""
      className="@container relative bg-white font-sans text-[18px] leading-[1.55] text-npa-charcoal antialiased"
    >
      <Header page={page} overlay={overlay} chrome={chrome} />
      <main id="content">{children}</main>
      <Footer chrome={chrome} />
    </div>
  );
}
