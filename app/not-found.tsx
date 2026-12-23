import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="content" style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', justifyItems: 'start', gap: 20, padding: 24, color: 'var(--npa-cream)' }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontSize: 'clamp(48px, 9vw, 96px)', lineHeight: 1, textTransform: 'uppercase' }}>
        Out of bounds
      </h1>
      <p style={{ margin: 0, fontSize: 20 }}>We couldn&apos;t find that page.</p>
      <Link className="bp" href="/" style={{ padding: '12px 18px', borderRadius: 8, fontWeight: 600, textDecoration: 'none' }}>
        Go to the home page
      </Link>
    </main>
  );
}
