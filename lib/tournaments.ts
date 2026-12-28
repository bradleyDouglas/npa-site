import { showTournamentPoints } from '@/lib/site';

// NPA-sanctioned tournaments only.
//
// To open registration, paste the registration page address into `url`. Until
// then the site shows "Coming soon" and the tournament cannot be clicked.
// A tournament moves to "Past tournaments" by itself the day after `ends`.

export type Tournament = {
  name: string;
  /** How the dates read on the site, or null when not set yet. */
  dates: string | null;
  /** First and last day, as YYYY-MM-DD. */
  starts: string | null;
  ends: string | null;
  location: string;
  url: string | null;
};

export type TournamentGroup = {
  id: 'majors' | 'sectional' | 'district';
  title: string;
  points: number;
  about: string;
  events: Tournament[];
};

const MPC = 'Midwest Pickleball Club, Papillion';

export const tournamentGroups: TournamentGroup[] = [
  {
    id: 'majors',
    title: 'Majors',
    points: 150,
    about: 'The biggest events of the year. Four NPA Opens, one in each section of Nebraska.',
    events: ['West', 'Central', 'Southeast', 'Northeast'].map((section) => ({
      name: `${section} Open`,
      dates: null,
      starts: null,
      ends: null,
      location: `${section} section`,
      url: null,
    })),
  },
  {
    id: 'sectional',
    title: 'Sectional Tournaments',
    points: 100,
    about: 'NPA-sanctioned multi-day events.',
    events: [{ name: '2027 events to be announced', dates: null, starts: null, ends: null, location: '', url: null }],
  },
  {
    id: 'district',
    title: 'District Tournaments',
    points: 50,
    about: 'The four MPC Circuit Series stops at Midwest Pickleball Club in Papillion.',
    events: [
      // TODO: add the four PB Tournaments registration links.
      { name: 'MPC Circuit Series #1', dates: 'Feb 12–14', starts: '2027-02-12', ends: '2027-02-14', location: MPC, url: null },
      { name: 'MPC Circuit Series #2', dates: 'Apr 9–11', starts: '2027-04-09', ends: '2027-04-11', location: MPC, url: null },
      { name: 'MPC Circuit Series #3', dates: 'Aug 27–29', starts: '2027-08-27', ends: '2027-08-29', location: MPC, url: null },
      { name: 'MPC Circuit Series #4', dates: 'Oct 8–10', starts: '2027-10-08', ends: '2027-10-10', location: MPC, url: null },
    ],
  },
];

export function groupTitle(group: TournamentGroup) {
  return showTournamentPoints ? `${group.title} · ${group.points} points` : group.title;
}

const isPast = (event: Tournament, today: string) => event.ends !== null && event.ends < today;

export const upcoming = (group: TournamentGroup, today: string) => group.events.filter((event) => !isPast(event, today));

export function pastTournaments(today: string) {
  return tournamentGroups
    .flatMap((group) => group.events)
    .filter((event) => isPast(event, today))
    .sort((a, b) => (b.ends ?? '').localeCompare(a.ends ?? ''));
}

export function nextTournament(today: string) {
  return tournamentGroups
    .flatMap((group) => group.events)
    .filter((event) => event.starts !== null && !isPast(event, today))
    .sort((a, b) => (a.starts ?? '').localeCompare(b.starts ?? ''))[0];
}
