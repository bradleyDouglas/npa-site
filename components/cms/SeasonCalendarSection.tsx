'use client';

import { PortableBody } from '@/components/cms/PortableBody';
import { useFacilityPlanner } from '@/components/cms/FacilityPlanner';
import { portableParagraphs } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

function noteParts(text: string) {
  const split = text.indexOf('. ');
  if (split === -1) return { title: text, detail: '' };
  return { title: text.slice(0, split), detail: text.slice(split + 2) };
}

export function SeasonCalendarSection({
  heading,
  body,
  anchorId,
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
}) {
  const planner = useFacilityPlanner();
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0];
  const notes = paragraphs.slice(1);

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="max-w-[720px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : <PortableBody value={body} className="text-npa-muted" />}
        </div>
        <div className="mt-11 rounded-[20px] bg-npa-pale p-[clamp(16px,2.6cqw,36px)] shadow-[0_0_0_1px_var(--npa-line-soft)]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <span className="font-semibold">{planner.perWeek}</span>
            <div className="flex gap-2">
              <button
                type="button"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg border-0 bg-white shadow-[inset_0_0_0_1px_#D9D2C4,inset_0_-2px_0_rgba(0,0,0,.05),0_1px_2px_rgba(0,0,0,.05)]"
                onClick={planner.fewer}
                aria-label="One fewer match each week"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 10h12" />
                </svg>
              </button>
              <button
                type="button"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg border-0 bg-white shadow-[inset_0_0_0_1px_#D9D2C4,inset_0_-2px_0_rgba(0,0,0,.05),0_1px_2px_rgba(0,0,0,.05)]"
                onClick={planner.more}
                aria-label="One more match each week"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" stroke="#2B2B2B" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 10h12M10 4v12" />
                </svg>
              </button>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-7 gap-[clamp(5px,1cqw,14px)]">
            {planner.weeks.map((week) => (
              <div key={`${week.month}-${week.day}`} className="flex flex-col gap-2.5">
                <div className="flex h-[236px] flex-col justify-end gap-[5px] border-b-2 border-npa-charcoal pb-[5px]" aria-hidden="true">
                  {week.filled.map((filled, index) => (
                    <span
                      key={index}
                      className="box-border h-6 rounded-[5px] border"
                      style={{ background: filled ? '#B3122E' : '#FFFFFF', borderColor: filled ? '#B3122E' : '#E3DCCE' }}
                    />
                  ))}
                </div>
                <span className="text-center leading-[1.2]">
                  <span className="block text-[15px] text-[#6B665D]">{week.month}</span>
                  <strong className="text-[20px] font-semibold">{week.day}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
        {notes.length ? (
          <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-6">
            {notes.map((note) => {
              const { title, detail } = noteParts(note);
              return (
                <div key={note}>
                  <strong className="font-semibold text-npa-ink">{title}</strong>
                  {detail ? <p className="mt-1 mb-0 text-[17px] text-npa-muted">{detail}</p> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
