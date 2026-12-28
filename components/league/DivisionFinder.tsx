'use client';

import { useState } from 'react';
import { portableParagraphs } from '@/lib/cms';
import { addRatings, divisions, findDivision, type Kind } from '@/lib/divisions';
import type { RichText } from '@/sanity.types';

const KINDS: { id: Kind; label: string }[] = [
  { id: 'standard', label: "Men's or Women's" },
  { id: 'fifty', label: '50+' },
  { id: 'open', label: 'Open' },
];

const NOTE_LABELS = ['Example.', 'Playing 50+.', 'Where divisions run.'];
const FALLBACK_LEAD = 'Add up the NPA ratings of your top four. Nobody on the team can be rated more than 0.5 above the division average.';
const FALLBACK_NOTES = [
  'On an NPA 14 team the top four average 3.5, and nobody is rated above 4.0.',
  'Players must turn 50 or older by December 31, 2027.',
  'Any district can offer any division. The NPA fields teams wherever enough players sign up.',
];

export default function DivisionFinder({
  heading = 'Which division is your team?',
  body,
  anchorId = 'divisions',
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
}) {
  const [ratings, setRatings] = useState([3.7, 3.6, 3.4, 3.2]);
  const [kind, setKind] = useState<Kind>('standard');
  const { division, note } = findDivision(ratings, kind);
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0] || FALLBACK_LEAD;
  const notes = (paragraphs.length > 1 ? paragraphs.slice(1) : FALLBACK_NOTES).map((text, index) => ({
    label: NOTE_LABELS[index] ?? '',
    text,
  }));

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="max-w-[760px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p>
        </div>
        <div className="mt-11 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div className="flex flex-col gap-2.5 rounded-[20px] bg-npa-pale p-[clamp(20px,2.6cqw,36px)] shadow-[0_0_0_1px_var(--npa-line-soft)]">
            <h3 className="m-0 mb-1.5 text-[21px] font-semibold text-npa-ink">Your top four</h3>
            <div role="group" aria-label="Type of division" className="mb-1.5 flex gap-1 rounded-xl bg-npa-cream p-1">
              {KINDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setKind(item.id)}
                  aria-pressed={kind === item.id}
                  className={`min-h-11 flex-[1_1_auto] cursor-pointer rounded-[9px] border-0 px-2.5 text-[16px] font-semibold ${kind === item.id ? 'bg-npa-charcoal text-white' : 'bg-transparent text-[#4A4641]'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {ratings.map((rating, i) => (
              <label key={i} className="grid min-h-12 grid-cols-[84px_minmax(0,1fr)_48px] items-center gap-3.5 font-semibold">
                <span>{`Player ${i + 1}`}</span>
                <input type="range" min="2" max="5.5" step="0.05" value={rating} onChange={(event) => setRatings(ratings.map((old, j) => (j === i ? Number(event.target.value) : old)))} />
                <span className="text-right">{rating.toFixed(2)}</span>
              </label>
            ))}
            <div aria-live="polite" className="mt-3 border-t border-npa-line pt-5">
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-semibold">NPA Total</span>
                <span className="font-heading text-[52px] font-bold leading-none text-npa-red">{addRatings(ratings).toFixed(2)}</span>
              </span>
              <p className="mt-2.5 mb-0 min-h-14 text-npa-muted">{note}</p>
            </div>
          </div>
          <ul aria-label="Divisions" className="m-0 flex list-none flex-col justify-between gap-2.5 p-0">
            {divisions.map((d) => {
              const on = division === d;
              return (
                <li
                  key={d.id}
                  aria-current={on || undefined}
                  className={`grid flex-[1_1_auto] grid-cols-[minmax(0,1fr)_auto_auto_auto] items-center gap-x-[clamp(12px,2cqw,24px)] gap-y-1 rounded-[14px] px-[clamp(14px,1.8cqw,22px)] py-3 ${on ? 'bg-npa-red text-white shadow-[0_10px_24px_-12px_rgba(142,14,37,.6)]' : 'bg-white text-npa-charcoal shadow-[0_0_0_1px_#E3DCCE]'}`}
                >
                  <span className="leading-[1.25]">
                    <strong className="block font-heading text-[30px] font-bold leading-none">{d.name}</strong>
                    <span className="text-[16px]">{d.who}</span>
                  </span>
                  <span className="text-[16px] leading-[1.3]">Average<br /><strong className="text-[19px] font-semibold">{d.average.toFixed(1)}</strong></span>
                  <span className="text-[16px] leading-[1.3]">Cap<br /><strong className="text-[19px] font-semibold">{d.cap.toFixed(1)}</strong></span>
                  <span className="text-[16px] leading-[1.3]">Total<br /><strong className="text-[19px] font-semibold">{d.total.toFixed(1)}</strong></span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-5 text-npa-muted">
          {notes.map((item) => (
            <p key={item.label || item.text} className="m-0">
              {item.label ? <strong className="font-semibold text-npa-ink">{item.label} </strong> : null}
              {item.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
