'use client';

import { useFacilityPlanner } from '@/components/cms/FacilityPlanner';

export function CourtCalculator() {
  const planner = useFacilityPlanner();

  return (
    <div className="rounded-[28px] bg-[#3A3A3A] p-2 shadow-[0_0_0_1px_#4B4B4B]">
      <div className="flex flex-col gap-[22px] rounded-[21px] bg-white p-[clamp(20px,2.4cqw,32px)] text-npa-charcoal">
        <h2 className="m-0 text-[21px] font-semibold leading-[1.3] text-npa-ink">What a season could mean for you</h2>
        <label className="flex flex-col gap-1 font-semibold">
          <span className="flex justify-between gap-4">
            <span>Matches you host each week</span>
            <span>{planner.matches}</span>
          </span>
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={planner.matches}
            onChange={(event) => planner.setMatches(Number(event.target.value))}
          />
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          <span className="flex justify-between gap-4">
            <span>Your fee per court, per hour</span>
            <span>{`$${planner.rate}`}</span>
          </span>
          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={planner.rate}
            onChange={(event) => planner.setRate(Number(event.target.value))}
          />
        </label>
        <div aria-live="polite" className="rounded-[14px] bg-npa-cream p-[22px]">
          <span className="block font-semibold text-npa-muted">Court fees over 7 weeks</span>
          <span className="block font-heading text-[84px] font-bold leading-none text-npa-red">{planner.total}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="border-t border-npa-line pt-3.5">
            <strong className="block font-heading text-[36px] leading-none">{planner.hours}</strong>
            <span className="text-[16px] text-npa-muted">court hours booked</span>
          </div>
          <div className="border-t border-npa-line pt-3.5">
            <strong className="block font-heading text-[36px] leading-none">{planner.visits}</strong>
            <span className="text-[16px] text-npa-muted">player visits, at most</span>
          </div>
        </div>
        <p className="m-0 text-[15px] leading-[1.5] text-[#6B665D]">
          An estimate from your numbers. Each match uses 2 courts for 2 hours and brings up to 16 players.
        </p>
      </div>
    </div>
  );
}
