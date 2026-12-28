// One place for facts that repeat across the site.

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3001';

// TODO before launch: replace the name and phone.
export const contact = {
  name: '[NAME]',
  email: 'nebraska@americanpickleballfederation.com',
  phone: '[PHONE]',
};

// 'preseason' shows the countdown. 'season' shows tables, which hold made-up
// sample data until the real feed is connected (step 5 of PLAN.md).
export const seasonPhase: 'preseason' | 'season' = 'preseason';

// First match day of the 2027 season.
export const seasonStart = { year: 2027, month: 3, day: 8 };

// Whole days until the season starts, counted on Nebraska's (Central) calendar.
export function daysToSeason(now = new Date()) {
  return daysUntilSeason(null, now);
}

export function daysUntilSeason(seasonStartIso?: string | null, now = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' })
    .format(now)
    .split('-')
    .map(Number);
  const [year, month, day] = (seasonStartIso ?? '')
    .split('-')
    .map(Number);
  const start = year && month && day
    ? Date.UTC(year, month - 1, day)
    : Date.UTC(seasonStart.year, seasonStart.month - 1, seasonStart.day);
  return Math.max(0, Math.round((start - Date.UTC(y, m - 1, d)) / 86_400_000));
}

// Tournament titles show the points for first place. The NPA has not confirmed
// the final values, so set this to false to take every number off the site.
export const showTournamentPoints = true;

// Today's date in Nebraska (Central time), as YYYY-MM-DD.
export function todayInNebraska(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(now);
}
