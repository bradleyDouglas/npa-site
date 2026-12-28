import { portableParagraphs } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

const TIMES = ['6:00', '6:30', '7:00', '7:30', '8:00', '8:30', '9:00', '9:30'];

function Match({ rows }: { rows: string }) {
  return (
    <div
      className="flex flex-col justify-between rounded-lg bg-npa-red p-3 text-white"
      style={{ gridColumn: '2 / 4', gridRow: rows }}
    >
      <strong className="text-[16px] font-semibold">Team match</strong>
      <span>
        Up to 16 players
        <br />
        2 hours
      </span>
    </div>
  );
}

export default function CourtSheet({
  heading,
  body,
  anchorId,
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
}) {
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0];
  const note = paragraphs[1];
  const noteSplit = note?.indexOf('. ') ?? -1;
  const noteTitle = !note ? '' : noteSplit === -1 ? note : note.slice(0, noteSplit + 1);
  const noteRest = !note || noteSplit === -1 ? '' : note.slice(noteSplit + 2);

  return (
    <section id={anchorId ?? 'courts'} className="border-y border-[#EDE7DA] bg-npa-pale px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? (
            <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2>
          ) : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          {note ? (
            <p className="mt-6 mb-0 border-t border-npa-line pt-5">
              <strong className="font-semibold text-npa-ink">{noteTitle}</strong>
              {noteRest ? ` ${noteRest}` : null}
            </p>
          ) : null}
        </div>
        <div className="rounded-[20px] bg-white p-[clamp(16px,2cqw,24px)] shadow-[0_0_0_1px_var(--npa-line),0_20px_40px_-20px_rgba(43,43,43,.2)]">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <strong className="text-[19px] font-semibold">A league night on your court sheet</strong>
            <span className="text-[15px] text-[#6B665D]">Example</span>
          </div>
          <div className="grid grid-cols-[52px_repeat(4,minmax(0,1fr))] grid-rows-[32px_repeat(8,40px)] gap-1 text-[14px] leading-[1.25]">
            {[1, 2, 3, 4].map((court) => (
              <span key={court} className="text-center font-semibold" style={{ gridColumn: court + 1, gridRow: 1 }}>
                {`Court ${court}`}
              </span>
            ))}
            {TIMES.map((time, index) => (
              <span key={time} className="text-[#6B665D]" style={{ gridColumn: 1, gridRow: index + 2 }}>
                {time}
              </span>
            ))}
            <Match rows="2 / 6" />
            <Match rows="6 / 10" />
            <div className="rounded-lg bg-npa-cream p-3 text-npa-muted" style={{ gridColumn: '4 / 6', gridRow: '2 / 10' }}>
              Yours to book as usual
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
