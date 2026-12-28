import type { CSSProperties, ReactNode } from 'react';

// Small shared pieces for new sections, matching the converted pages.

export const sectionPad = 'clamp(72px, 7.2cqw, 104px) clamp(20px, 2.2cqw, 32px)';

export const h2Style: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--font-heading)',
  fontWeight: 700,
  fontSize: 'clamp(38px, 4.2cqw, 60px)',
  lineHeight: 1,
  textTransform: 'uppercase',
  color: 'var(--npa-ink)',
  textWrap: 'balance',
};

export const leadStyle: CSSProperties = {
  margin: '18px 0 0',
  fontSize: 20,
  lineHeight: 1.5,
  color: 'var(--npa-muted)',
  textWrap: 'pretty',
};

export const bigButton: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 52,
  boxSizing: 'border-box',
  padding: '0 22px',
  borderRadius: 8,
  fontSize: 18,
  fontWeight: 600,
  textDecoration: 'none',
};

export const textLink: CSSProperties = { fontWeight: 600, textUnderlineOffset: 4 };

export const wrap: CSSProperties = { maxWidth: 1216, margin: '0 auto' };

export const twoColumns: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))',
  gap: 'clamp(40px, 5cqw, 72px)',
};

export const pageStyle: CSSProperties = {
  containerType: 'inline-size',
  position: 'relative',
  background: '#FFFFFF',
  color: 'var(--npa-charcoal)',
  fontFamily: 'var(--font-body)',
  fontSize: 18,
  lineHeight: 1.55,
  WebkitFontSmoothing: 'antialiased',
};

export function Soon({ children = 'Coming soon' }: { children?: ReactNode }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', minHeight: 28, padding: '0 12px', borderRadius: 14, background: '#FBE6B4', color: 'var(--npa-ink)', fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

export function Question({ q, open, children }: { q: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} style={{ borderTop: '1px solid var(--npa-line)', padding: '20px 0' }}>
      <summary style={{ display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'center', minHeight: 32, fontSize: 20, fontWeight: 600, color: 'var(--npa-ink)' }}>
        {q}
        <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flex: 'none' }}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <p style={{ margin: '8px 48px 0 0', color: 'var(--npa-muted)' }}>{children}</p>
    </details>
  );
}
