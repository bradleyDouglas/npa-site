'use client';

import { useResultsPage } from '@/components/cms/ResultsPage';

export function ResultsHero({
  heading,
  days,
  preseason,
}: {
  heading?: string | null;
  days: number;
  preseason: boolean;
}) {
  const { tab, setTab } = useResultsPage();

  return (
    <div className="mx-auto max-w-[1216px]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
        {heading ? (
          <h1 className="m-0 min-w-0 flex-[1_1_420px] text-balance font-heading text-[clamp(50px,6.9cqw,100px)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
            {heading}
          </h1>
        ) : null}
        {preseason ? (
          <div className="text-left">
            <span className="block font-heading text-[clamp(90px,9cqw,132px)] font-bold leading-[0.8] text-[#E5B53C]">{days}</span>
            <span className="mt-3.5 block text-[20px]">days until the first matches on March 8</span>
          </div>
        ) : (
          <div className="text-left">
            <span className="block text-[#C9C3B6]">2027 district season</span>
          </div>
        )}
      </div>
      <div role="group" aria-label="Choose a table" className="mt-9 flex gap-1.5">
        <button
          type="button"
          aria-pressed={tab === 'teams'}
          onClick={() => setTab('teams')}
          className={`min-h-[60px] cursor-pointer rounded-t-xl border-0 px-[clamp(18px,2.4cqw,34px)] text-[20px] font-semibold ${tab === 'teams' ? 'bg-white text-npa-ink' : 'bg-[#3A3A3A] text-npa-cream'}`}
        >
          Team standings
        </button>
        <button
          type="button"
          aria-pressed={tab === 'players'}
          onClick={() => setTab('players')}
          className={`min-h-[60px] cursor-pointer rounded-t-xl border-0 px-[clamp(18px,2.4cqw,34px)] text-[20px] font-semibold ${tab === 'players' ? 'bg-white text-npa-ink' : 'bg-[#3A3A3A] text-npa-cream'}`}
        >
          Player rankings
        </button>
      </div>
    </div>
  );
}
