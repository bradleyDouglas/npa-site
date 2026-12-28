import { Soon } from '@/components/cms/Soon';
import {
  pastTournaments,
  sortGroupEvents,
  upcomingTournaments,
  type CmsTournament,
} from '@/lib/cms-tournaments';
import type { TournamentList, TOURNAMENTS_QUERY_RESULT } from '@/sanity.types';

function EventRow({ event, past }: { event: CmsTournament; past?: boolean }) {
  return (
    <li className="ev">
      <span
        className={`font-heading text-[28px] font-bold leading-[1.1] ${event.datesLabel ? 'text-npa-red' : 'text-[#6B665D]'}`}
      >
        {event.datesLabel ?? 'Date to come'}
      </span>
      <span className="leading-[1.4]">
        <strong className="text-[20px] font-semibold text-npa-ink">{event.name}</strong>
        {event.location ? (
          <>
            <br />
            <span className="text-[17px] text-npa-muted">{event.location}</span>
          </>
        ) : null}
      </span>
      {past ? null : event.registrationUrl ? (
        <a
          className="cms-primary inline-flex min-h-11 items-center justify-center rounded-lg bg-npa-red px-[18px] text-[16px] font-semibold text-white no-underline shadow-[inset_0_0_0_1px_rgba(0,0,0,.18),inset_0_-2px_0_rgba(0,0,0,.08),0_1px_2px_rgba(0,0,0,.08)] hover:bg-[#980F27]"
          href={event.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Register
          <span className="sr">{` for ${event.name} (opens in a new tab)`}</span>
        </a>
      ) : (
        <Soon />
      )}
    </li>
  );
}

export function TournamentListSection({
  heading,
  lead,
  groups,
  anchorId,
  tournaments,
  today,
  showPoints,
}: {
  heading?: string | null;
  lead?: string | null;
  groups?: TournamentList['groups'];
  anchorId?: string | null;
  tournaments: TOURNAMENTS_QUERY_RESULT;
  today: string;
  showPoints?: boolean | null;
}) {
  const past = pastTournaments(tournaments, today);
  const grouped = groups?.filter((group) => group.group && group.title) ?? [];

  return (
    <>
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
        <div className="mx-auto flex max-w-[1216px] flex-col gap-5">
          {heading ? (
            <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">
              {heading}
            </h2>
          ) : null}
          {lead ? <p className="m-0 max-w-[640px] text-npa-muted">{lead}</p> : null}
          {grouped.length
            ? grouped.map((group) => {
                const events = upcomingTournaments(
                  sortGroupEvents(
                    group.group,
                    tournaments.filter((event) => event.group === group.group),
                  ),
                  today,
                );
                return (
                  <details
                    key={group._key}
                    id={group.group ?? undefined}
                    open
                    className="scroll-mt-[100px] rounded-[20px] px-[clamp(18px,2.6cqw,36px)] shadow-[0_0_0_1px_var(--npa-line),0_1px_3px_rgba(43,43,43,.05)]"
                  >
                    <summary className="flex items-center gap-x-5 gap-y-2 py-6">
                      <span className="flex min-w-0 flex-[1_1_auto] flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                        <h2 className="m-0 font-heading text-[clamp(32px,3.4cqw,48px)] font-bold uppercase leading-none text-npa-ink">
                          {group.title}
                        </h2>
                        {showPoints && group.points != null ? (
                          <strong className="text-[20px] font-semibold text-npa-red">{`${group.points} points`}</strong>
                        ) : null}
                      </span>
                      <svg
                        className="ch-down"
                        width="28"
                        height="28"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#57534C"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 7.5l5 5 5-5" />
                      </svg>
                    </summary>
                    {group.about ? <p className="mt-[-8px] mb-5 max-w-[640px] text-npa-muted">{group.about}</p> : null}
                    {events.length ? (
                      <ul className="m-0 list-none p-0 pb-2">
                        {events.map((event) => (
                          <EventRow key={event._id} event={event} />
                        ))}
                      </ul>
                    ) : (
                      <p className="m-0 border-t border-npa-line py-[18px] pb-7">No more of these this year.</p>
                    )}
                  </details>
                );
              })
            : null}
        </div>
      </section>
      {past.length ? (
        <section id="past" className="border-t border-[#EDE7DA] bg-npa-pale px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
          <div className="mx-auto max-w-[1216px]">
            <h2 className="m-0 font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">
              Past tournaments
            </h2>
            <ul className="mt-8 mb-0 list-none p-0">
              {past.map((event) => (
                <EventRow key={event._id} event={event} past />
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
