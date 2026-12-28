'use client';

import { useState } from 'react';

const LINES = [
  { label: 'Line 1', pair: 'A + B' },
  { label: 'Line 2', pair: 'C + D' },
  { label: 'Line 3', pair: 'A + C' },
  { label: 'Line 4', pair: 'B + D' },
  { label: 'Line 5', pair: 'A + D' },
  { label: 'Line 6', pair: 'B + C' },
];

type Mark = 0 | 1 | null;

export function Scorecard() {
  const [lines, setLines] = useState<Mark[]>([1, 1, 0, 1, 0, null, null]);

  const mark = (index: number, value: 0 | 1) => {
    setLines((current) => {
      const next = current.slice() as Mark[];
      next[index] = next[index] === value ? null : value;
      if (index < 6) next[6] = null;
      return next;
    });
  };

  const six = lines.slice(0, 6);
  const won = six.filter((value) => value === 1).length;
  const lost = six.filter((value) => value === 0).length;
  const left = 6 - won - lost;
  const tied = won === 3 && lost === 3;
  const us = won + (tied && lines[6] === 1 ? 1 : 0);
  const them = lost + (tied && lines[6] === 0 ? 1 : 0);
  const verdict =
    us >= 4
      ? 'You win the match'
      : them >= 4
        ? 'They win the match'
        : tied
          ? 'All square. Play the Dreambreaker.'
          : left === 1
            ? 'One line to play'
            : `${left} lines to play`;

  const row = (index: number, label: string, pair: string) => {
    const value = lines[index];
    return (
      <div key={label} className="grid grid-cols-[minmax(0,1fr)_76px_76px] items-center gap-1.5 border-t border-[#EDE7DA] py-1.5">
        <span className="font-semibold leading-[1.25]">
          {label}{' '}
          <span className="whitespace-nowrap font-normal text-npa-muted">{pair}</span>
        </span>
        <button
          type="button"
          onClick={() => mark(index, 1)}
          aria-pressed={value === 1}
          aria-label={`${label}: we won`}
          className={`min-h-11 cursor-pointer rounded-lg border-0 text-[16px] font-semibold ${value === 1 ? 'bg-npa-red text-white' : 'bg-npa-cream text-[#4A4641]'}`}
        >
          Us
        </button>
        <button
          type="button"
          onClick={() => mark(index, 0)}
          aria-pressed={value === 0}
          aria-label={`${label}: they won`}
          className={`min-h-11 cursor-pointer rounded-lg border-0 text-[16px] font-semibold ${value === 0 ? 'bg-npa-charcoal text-white' : 'bg-npa-cream text-[#4A4641]'}`}
        >
          Them
        </button>
      </div>
    );
  };

  return (
    <div className="rounded-[28px] bg-npa-red-dark p-2">
      <div className="rounded-[21px] bg-white p-[clamp(18px,2.2cqw,28px)] text-npa-charcoal">
        <div className="flex items-end justify-between gap-4 pb-4">
          <div aria-live="polite">
            <h2 className="m-0 text-[20px] font-semibold leading-[1.3] text-npa-ink">Your scorecard</h2>
            <span className="text-[17px] text-npa-muted">{verdict}</span>
          </div>
          <span className="whitespace-nowrap font-heading text-[72px] font-bold leading-[0.85] text-npa-red">{`${us}-${them}`}</span>
        </div>
        {LINES.map((line, index) => row(index, line.label, line.pair))}
        {tied ? row(6, 'Dreambreaker', 'to 21') : null}
      </div>
    </div>
  );
}
