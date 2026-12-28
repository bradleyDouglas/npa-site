'use client';

import { useState, type CSSProperties } from 'react';
import { portableParagraphs } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

const ROUNDS = [
  { name: 'Round 1', who: 'A + B and C + D' },
  { name: 'Round 2', who: 'A + C and B + D' },
  { name: 'Round 3', who: 'A + D and B + C' },
  { name: 'Tied 3-3?', who: 'Singles Dreambreaker to 21' },
];
const SPOTS = [72, 172, 348, 448];
const LINEUPS = [[0, 1, 2, 3], [0, 2, 1, 3], [0, 2, 3, 1], [1, 1, 2, 3]];
const NOTE_TITLES = ['More than four on your roster?', 'Hurt before the match?', 'The official ball'];
const FALLBACK_LEAD = 'Every match runs the same way: two courts, 2 hours, two lines per round. The first 15 minutes are warm-up. Every match is played to the finish.';
const FALLBACK_NOTES = [
  'A, B, C and D are positions. Each player plays only one position a night, but teammates can share a position in different rounds, so up to 8 can play.',
  "Report any injury before lineups are submitted. After that, lineups can't change and there is no more on-court warm-up.",
  'The Life Time LT Pro 48, supplied by the NPA.',
];

export default function MatchNight({
  heading = 'Three rounds, three partners',
  body,
  anchorId = 'match',
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
}) {
  const [round, setRound] = useState(0);
  const dream = round === 3;
  const line = round * 2 + 1;
  const player = (i: number): CSSProperties => ({ transform: `translate(${SPOTS[LINEUPS[round][i]]}px, 422px)`, opacity: dream && i > 0 ? 0 : 1 });
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0] || FALLBACK_LEAD;
  const notes = (paragraphs.length > 1 ? paragraphs.slice(1) : FALLBACK_NOTES).map((text, index) => ({
    title: NOTE_TITLES[index] ?? '',
    text,
  }));

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="grid items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div>
            {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
            <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p>
            <div className="mt-7 flex flex-col gap-2.5">
              {ROUNDS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setRound(i)}
                  aria-pressed={round === i}
                  className={`grid min-h-[52px] cursor-pointer grid-cols-[110px_1fr] items-center gap-4 rounded-[10px] border-0 px-[18px] text-left text-[18px] text-npa-charcoal ${round === i ? 'bg-npa-cream shadow-[inset_0_0_0_2px_#2B2B2B]' : 'bg-white shadow-[inset_0_0_0_1px_#E3DCCE]'}`}
                >
                  <strong className="font-semibold">{item.name}</strong>
                  <span>{item.who}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] bg-npa-cream p-[clamp(18px,2.6cqw,36px)]">
            <svg viewBox="0 0 520 510" role="img" aria-label={dream ? 'One court set up for the singles Dreambreaker' : `Two courts showing which teammates are paired in round ${round + 1}`} className="block h-auto w-full">
              {[0, 276].map((x) => (
                <g key={x} transform={`translate(${x} 0)`} opacity={x && dream ? 0.18 : 1}>
                  <rect y="36" width="244" height="474" rx="10" fill="#B3122E" />
                  <rect x="22" y="195" width="200" height="156" fill="#8E0E25" />
                  <path d="M22 55H222V491H22ZM22 195H222M22 351H222M122 55V195M122 351V491" fill="none" stroke="#F4EEE1" strokeWidth="3" />
                  <path d="M8 273H236" stroke="#1F1E1D" strokeWidth="4" />
                </g>
              ))}
              <text y="20" fontSize="19" fontWeight="600" fill="#2B2B2B">{dream ? 'Dreambreaker, to 21' : `Line ${line}`}</text>
              <text x="276" y="20" fontSize="19" fontWeight="600" fill="#2B2B2B">{dream ? '' : `Line ${line + 1}`}</text>
              <g fill="#2B2B2B" stroke="#F4EEE1" strokeWidth="2.5">
                {SPOTS.map((x, i) => <circle key={x} cx={x} cy="120" r="20" opacity={dream && i > 0 ? 0 : 1} />)}
              </g>
              {['A', 'B', 'C', 'D'].map((letter, i) => (
                <g key={letter} className="pl" style={player(i)}>
                  <circle r="25" fill="#F4EEE1" />
                  <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#1F1E1D">{letter}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
        <div className="mt-[clamp(48px,5cqw,72px)] grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-7">
          {notes.map((note) => (
            <div key={note.title || note.text} className="border-t border-npa-line pt-5">
              {note.title ? <h3 className="m-0 text-[20px] font-semibold text-npa-ink">{note.title}</h3> : null}
              <p className="mt-1 mb-0 text-npa-muted">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
