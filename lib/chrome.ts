import type {
  FOOTER_QUERY_RESULT,
  LEAGUE_SETTINGS_QUERY_RESULT,
  NAVIGATION_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
  TOURNAMENT_MENU_QUERY_RESULT,
  TOURNAMENTS_QUERY_RESULT,
} from '@/sanity.types';

export type HeaderPage =
  | 'home'
  | 'league'
  | 'tournaments'
  | 'districts'
  | 'rankings'
  | 'join'
  | 'facilities'
  | 'default';

export type ChromeData = {
  navigation: NAVIGATION_QUERY_RESULT;
  footer: FOOTER_QUERY_RESULT;
  settings: SITE_SETTINGS_QUERY_RESULT;
  league: LEAGUE_SETTINGS_QUERY_RESULT;
  tournaments: TOURNAMENTS_QUERY_RESULT;
  tournamentGroups: NonNullable<TOURNAMENT_MENU_QUERY_RESULT>['groups'];
  today: string;
};

export function pageFromHref(href?: string | null): HeaderPage | undefined {
  if (!href) return undefined;
  if (href === '/league') return 'league';
  if (href === '/tournaments') return 'tournaments';
  if (href === '/districts') return 'districts';
  if (href === '/rankings' || href === '/standings') return 'rankings';
  if (href === '/join') return 'join';
  if (href === '/facilities') return 'facilities';
  if (href === '/') return 'home';
  return undefined;
}
