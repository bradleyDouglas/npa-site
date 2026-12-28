// The divisions and the rule for which one a team plays in.

export type Division = { id: string; name: string; who: string; average: number; cap: number; total: number };

export const divisions: Division[] = [
  { id: 'open', name: 'NPA 20', who: 'Open, men and women together', average: 5, cap: 5.5, total: 20 },
  { id: '18', name: 'NPA 18', who: "Men's and Women's", average: 4.5, cap: 5, total: 18 },
  { id: '18-50', name: 'NPA 18', who: "Men's and Women's 50+", average: 4.5, cap: 5, total: 18 },
  { id: '16', name: 'NPA 16', who: "Men's and Women's", average: 4, cap: 4.5, total: 16 },
  { id: '14', name: 'NPA 14', who: "Men's and Women's", average: 3.5, cap: 4, total: 14 },
  { id: '12', name: 'NPA 12', who: "Men's and Women's", average: 3, cap: 3.5, total: 12 },
];

export type Kind = 'standard' | 'fifty' | 'open';

const allowed: Record<Kind, string[]> = { standard: ['12', '14', '16', '18'], fifty: ['18-50'], open: ['open'] };

/** Adds without floating-point crumbs: ratings carry two decimals. */
export const addRatings = (ratings: number[]) => ratings.reduce((sum, rating) => sum + Math.round(rating * 100), 0) / 100;

/** The lowest division where both the total and every player fit. */
export function findDivision(ratings: number[], kind: Kind): { division: Division | null; note: string } {
  const total = addRatings(ratings);
  const top = Math.max(...ratings);
  const options = allowed[kind].map((id) => divisions.find((d) => d.id === id)!);
  const label = (d: Division) => (kind === 'open' ? 'the Open division' : kind === 'fifty' ? '50+ NPA 18' : d.name);
  const fits = options.find((d) => total <= d.total && top <= d.cap);
  if (fits) {
    const byTotal = options.find((d) => total <= d.total)!;
    const note =
      byTotal === fits
        ? `You would play in ${label(fits)}. Every player is at or under the ${fits.cap.toFixed(1)} cap.`
        : `You would play in ${label(fits)}. Your total fits ${byTotal.name}, but a ${top.toFixed(2)} is over its ${byTotal.cap.toFixed(1)} player cap.`;
    return { division: fits, note };
  }
  const last = options[options.length - 1];
  const why = total > last.total ? `Your total is over ${last.total.toFixed(1)}` : `A ${top.toFixed(2)} is over the ${last.cap.toFixed(1)} player cap`;
  if (kind === 'open') return { division: null, note: `${why}, so this team cannot play in the Open division.` };
  const open = findDivision(ratings, 'open').division;
  const where = kind === 'fifty' ? '50+ NPA 18' : `${last.name}, the highest men's and women's division`;
  return { division: null, note: `${why} for ${where}.${open ? ' This team would fit in the Open division.' : ''}` };
}
