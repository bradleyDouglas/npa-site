import { Soon } from '@/components/cms/Soon';
import type { CmsTournament } from '@/lib/cms-tournaments';

export function NextTournamentCard({ event }: { event: CmsTournament | null }) {
  if (!event) return null;

  return (
    <div className="rounded-[20px] bg-white p-[clamp(22px,2.8cqw,36px)] text-npa-charcoal shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)]">
      <h2 className="m-0 text-[18px] font-semibold text-npa-muted">Next up</h2>
      {event.datesLabel ? (
        <strong className="mt-2 block font-heading text-[clamp(56px,7cqw,100px)] font-bold uppercase leading-[0.95] text-npa-red">
          {event.datesLabel}
        </strong>
      ) : null}
      <p className="mt-4 mb-0 leading-[1.4]">
        <strong className="text-[21px] font-semibold text-npa-ink">{event.name}</strong>
        {event.location ? (
          <>
            <br />
            {event.location}
          </>
        ) : null}
      </p>
      <p className="mt-5 mb-0">
        {event.registrationUrl ? (
          <a
            className="cms-primary inline-flex min-h-[52px] items-center justify-center rounded-lg bg-npa-red px-[22px] text-[18px] font-semibold text-white no-underline shadow-[inset_0_0_0_1px_rgba(0,0,0,.18),inset_0_-2px_0_rgba(0,0,0,.08),0_1px_2px_rgba(0,0,0,.08)] hover:bg-[#980F27]"
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register
            <span className="sr"> (opens in a new tab)</span>
          </a>
        ) : (
          <Soon>Registration coming soon</Soon>
        )}
      </p>
    </div>
  );
}
