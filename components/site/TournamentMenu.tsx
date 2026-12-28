"use client";

import { sortGroupEvents, upcomingTournaments } from '@/lib/cms-tournaments';
import type { ChromeData } from '@/lib/chrome';

export default function TournamentMenu({
  name,
  groups,
  tournaments,
  today,
  showPoints,
}: {
  name: string;
  groups: ChromeData['tournamentGroups'];
  tournaments: ChromeData['tournaments'];
  today: string;
  showPoints?: boolean | null;
}) {
  const grouped = groups?.filter((group) => group.group && group.title) ?? [];
  return (
    <div>
      {grouped.map((group) => {
        const title =
          showPoints && group.points != null ? `${group.title} · ${group.points} points` : group.title;
        const events = upcomingTournaments(
          sortGroupEvents(
            group.group,
            tournaments.filter((event) => event.group === group.group),
          ),
          today,
        );
        return (
          <details key={group._key} name={name} className="tg">
            <summary>
              {title}
              <svg className="ch-down" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 7.5l5 5 5-5" />
              </svg>
            </summary>
            <ul>
              {events.map((event) => {
                const label = event.datesLabel ? `${event.name} · ${event.datesLabel}` : event.name;
                return (
                  <li key={event._id}>
                    {event.registrationUrl ? (
                      <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                        {label}
                        <span className="sr"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span>
                        {label}
                        <small>Coming soon</small>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
