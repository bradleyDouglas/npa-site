import type { TOURNAMENTS_QUERY_RESULT } from '@/sanity.types';

export type CmsTournament = TOURNAMENTS_QUERY_RESULT[number];

const MAJOR_ORDER = ['West Open', 'Central Open', 'Southeast Open', 'Northeast Open'];

const isPast = (event: CmsTournament, today: string) => event.ends !== null && event.ends < today;

export function upcomingTournaments(events: CmsTournament[], today: string) {
  return events.filter((event) => !isPast(event, today));
}

export function pastTournaments(events: CmsTournament[], today: string) {
  return events
    .filter((event) => isPast(event, today))
    .sort((a, b) => (b.ends ?? '').localeCompare(a.ends ?? ''));
}

export function nextTournament(events: CmsTournament[], today: string) {
  return (
    events
      .filter((event) => event.starts !== null && !isPast(event, today))
      .sort((a, b) => (a.starts ?? '').localeCompare(b.starts ?? ''))[0] ?? null
  );
}

export function sortGroupEvents(group: string | null | undefined, events: CmsTournament[]) {
  if (group === 'majors') {
    return [...events].sort((a, b) => {
      const ai = MAJOR_ORDER.indexOf(a.name ?? '');
      const bi = MAJOR_ORDER.indexOf(b.name ?? '');
      if (ai === -1 && bi === -1) return (a.name ?? '').localeCompare(b.name ?? '');
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
  }
  return [...events].sort(
    (a, b) => (a.starts ?? '').localeCompare(b.starts ?? '') || (a.name ?? '').localeCompare(b.name ?? ''),
  );
}

export function tournamentHeroLead(lead?: string | null, showPoints?: boolean | null) {
  if (!lead) return lead;
  const sentence = 'Points shown are for first place.';
  if (showPoints) return lead.includes(sentence) ? lead : `${lead} ${sentence}`;
  return lead.replace(/\s*Points shown are for first place\./, '');
}
