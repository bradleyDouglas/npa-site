// The three membership prices, shown on Home.
const TIERS = [
  { who: 'First 250 members', price: 'Free', note: 'for the first year', color: 'var(--npa-red)', fg: '#fff', sub: '#FBEDEF' },
  { who: 'Members 251 to 500', price: '$10', note: 'for the first year', color: 'var(--npa-charcoal)', fg: 'var(--npa-cream)', sub: '#D5CFC2' },
  { who: 'Everyone after that', price: '$20', note: 'a year', color: '#fff', fg: 'var(--npa-ink)', sub: 'var(--npa-muted)' },
];

export default function LaunchOffer() {
  return (
    <ul aria-label="Membership prices" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {TIERS.map((tier) => (
        <li key={tier.who} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: '18px 24px', borderRadius: 14, background: tier.color, color: tier.fg, boxShadow: tier.color === '#fff' ? '0 0 0 1px var(--npa-line)' : undefined }}>
          <span style={{ lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 600, fontSize: 20 }}>{tier.who}</strong>
            <br />
            <span style={{ fontSize: 17, color: tier.sub }}>{tier.note}</span>
          </span>
          <strong style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 52, lineHeight: 1 }}>{tier.price}</strong>
        </li>
      ))}
    </ul>
  );
}
