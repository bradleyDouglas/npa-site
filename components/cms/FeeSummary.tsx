'use client';

import { useState } from 'react';
import type { LEAGUE_SETTINGS_QUERY_RESULT } from '@/sanity.types';

const REACH = ['Districts', 'Sectionals', 'State'] as const;

function money(value?: number | null, fallback = 0) {
  return `$${value ?? fallback}`;
}

export function FeeSummary({
  heading,
  lead,
  anchorId,
  league,
}: {
  heading?: string | null;
  lead?: string | null;
  anchorId?: string | null;
  league: LEAGUE_SETTINGS_QUERY_RESULT;
}) {
  const [reach, setReach] = useState(0);
  const membership = league?.membershipFee ?? 20;
  const leagueFee = league?.leagueFee ?? 45;
  const sectionals = league?.sectionalsFee ?? 30;
  const state = league?.stateFee ?? 30;
  const total = membership + leagueFee + (reach >= 1 ? sectionals : 0) + (reach >= 2 ? state : 0);

  return (
    <aside
      id={anchorId ?? undefined}
      aria-label="What it costs"
      className="box-border min-w-0 flex-[1_1_360px] rounded-[24px] bg-npa-charcoal p-[clamp(22px,2.4cqw,34px)] text-npa-cream"
    >
      {heading ? <h2 className="m-0 text-[21px] font-semibold leading-[1.3]">{heading}</h2> : null}
      <p className="mt-3.5 mb-2 text-[16px] text-[#C9C3B6]">If your team plays through</p>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,.8fr)] gap-1 rounded-xl bg-[#3A3A3A] p-1">
        {REACH.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={reach === index}
            onClick={() => setReach(index)}
            className={`min-h-11 cursor-pointer rounded-lg border-0 px-0.5 text-[16px] font-semibold ${reach === index ? 'bg-npa-cream text-npa-ink' : 'bg-transparent text-npa-cream'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-3.5">
        <div className="flex justify-between gap-4 border-b border-[#4B4B4B] py-3.5">
          <span className="leading-[1.35]">
            <strong className="font-semibold">NPA membership</strong>
            <br />
            <span className="text-[16px] text-[#C9C3B6]">Good for a year</span>
          </span>
          <strong className="font-heading text-[28px] font-bold leading-[1.1]">{money(membership, 20)}</strong>
        </div>
        <div className="flex justify-between gap-4 border-b border-[#4B4B4B] py-3.5">
          <span className="leading-[1.35]">
            <strong className="font-semibold">League</strong>
            <br />
            <span className="text-[16px] text-[#C9C3B6]">The 7-week district season, for each team</span>
          </span>
          <strong className="font-heading text-[28px] font-bold leading-[1.1]">{money(leagueFee, 45)}</strong>
        </div>
        {reach >= 1 ? (
          <div className="flex justify-between gap-4 border-b border-[#4B4B4B] py-3.5">
            <span className="leading-[1.35]">
              <strong className="font-semibold">Sectionals</strong>
              <br />
              <span className="text-[16px] text-[#C9C3B6]">May 15-16</span>
            </span>
            <strong className="font-heading text-[28px] font-bold leading-[1.1]">{money(sectionals, 30)}</strong>
          </div>
        ) : null}
        {reach >= 2 ? (
          <div className="flex justify-between gap-4 border-b border-[#4B4B4B] py-3.5">
            <span className="leading-[1.35]">
              <strong className="font-semibold">State Championship</strong>
              <br />
              <span className="text-[16px] text-[#C9C3B6]">May 29-30, Omaha</span>
            </span>
            <strong className="font-heading text-[28px] font-bold leading-[1.1]">{money(state, 30)}</strong>
          </div>
        ) : null}
      </div>
      <div aria-live="polite" className="flex items-end justify-between pt-5">
        <span className="font-semibold">Per player</span>
        <span className="font-heading text-[76px] font-bold leading-[0.85] text-[#E5B53C]">${total}</span>
      </div>
      {lead ? <p className="mt-5 mb-0 text-[16px] leading-[1.5] text-[#C9C3B6]">{lead}</p> : null}
    </aside>
  );
}
