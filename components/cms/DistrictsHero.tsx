'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { DistrictsMap } from '@/components/cms/DistrictsMap';
import { useDistrictsPage } from '@/components/cms/DistrictsPage';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const SECTIONS = [
  { name: 'All', bg: '#2B2B2B', fg: '#fff' },
  { name: 'Northeast', bg: '#B3122E', fg: '#fff' },
  { name: 'Southeast', bg: '#1F5FA6', fg: '#fff' },
  { name: 'Central', bg: '#D9A21B', fg: '#1F1E1D' },
  { name: 'West', bg: '#2F7D55', fg: '#fff' },
] as const;

const sectionColor: Record<string, string> = {
  Northeast: '#B3122E',
  Southeast: '#1F5FA6',
  Central: '#D9A21B',
  West: '#2F7D55',
};

function cityList(districts: DISTRICTS_QUERY_RESULT) {
  return districts.flatMap((district) =>
    (district.cities ?? '')
      .split(',')
      .map((city) => city.trim())
      .filter(Boolean)
      .map((city) => ({ city, district: district.name ?? '', number: district.number ?? 0 })),
  );
}

export function DistrictsHero({
  heading,
  districts,
}: {
  heading?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  const { dist, setDist, section, setSection } = useDistrictsPage();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const current = districts.find((item) => item.number === dist) ?? districts[0];
  const places = useMemo(() => cityList(districts), [districts]);
  const key = query.trim().toLowerCase();
  const starts = places.filter((place) => place.city.toLowerCase().indexOf(key) === 0);
  const inside = places.filter(
    (place) => place.city.toLowerCase().indexOf(key) > 0 || (place.city.toLowerCase().indexOf(key) !== 0 && place.district.toLowerCase().indexOf(key) === 0),
  );
  const hits = key ? starts.concat(inside).slice(0, 5) : [];

  const choose = (number: number, city?: string) => {
    const next = districts.find((item) => item.number === number);
    const nextSection = SECTIONS.findIndex((item) => item.name === next?.section);
    setDist(number);
    if (section !== 0 && nextSection !== section) setSection(0);
    setOpen(false);
    if (city) setQuery(city);
  };

  const pickSection = (index: number) => {
    setSection(index);
    if (!index) return;
    const name = SECTIONS[index]?.name;
    if (current?.section === name) return;
    const first = districts.find((item) => item.section === name);
    if (first?.number) setDist(first.number);
  };

  if (!current) return null;

  const host = current.hostClub?.name
    ? [current.hostClub.name, current.hostClub.city].filter(Boolean).join(', ')
    : 'Looking for host clubs';

  return (
    <>
      <div className="grid items-end gap-8 [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))] [column-gap:clamp(40px,5cqw,72px)]">
        {heading ? (
          <h1 className="m-0 text-balance font-heading text-[clamp(50px,6.9cqw,100px)] font-bold uppercase leading-[0.94] tracking-[-0.01em] text-npa-ink">
            {heading}
          </h1>
        ) : null}
        <div className="relative">
          <label className="flex flex-col gap-2 text-[18px] font-semibold">
            Type your city
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setOpen(true);
              }}
              autoComplete="off"
              placeholder="Kearney, Papillion, Chadron"
              className="box-border min-h-[60px] w-full rounded-xl border-2 border-npa-charcoal bg-white px-[18px] text-[21px] text-npa-charcoal"
            />
          </label>
          {open && key ? (
            <div className="absolute top-full right-0 left-0 z-[5] mt-2 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_#D9D2C4,0_20px_40px_-16px_rgba(43,43,43,.35)]">
              {hits.map((hit) => (
                <button
                  key={`${hit.city}-${hit.number}`}
                  type="button"
                  className="jl flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-[18px] py-2 text-left text-[18px]"
                  onClick={() => choose(hit.number, hit.city)}
                >
                  <strong className="font-semibold">{hit.city}</strong>
                  <span className="text-[16px] text-npa-muted">{hit.district} district</span>
                </button>
              ))}
              {hits.length === 0 ? (
                <p className="m-0 px-[18px] py-3.5 text-npa-muted">We don&apos;t have that town listed yet. Pick your area on the map instead.</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <div role="group" aria-label="Show a section" className="mt-9 flex flex-wrap gap-1.5">
        {SECTIONS.map((item, index) => {
          const on = section === index;
          return (
            <button
              key={item.name}
              type="button"
              className="sg"
              aria-pressed={on}
              onClick={() => pickSection(index)}
              style={{ background: on ? item.bg : '#FFFFFF', color: on ? item.fg : '#33302D' }}
            >
              {item.name}
            </button>
          );
        })}
      </div>
      <DistrictsMap
        selected={dist}
        onPick={(number) => choose(number)}
        opacity={(number) => {
          if (section === 0) return 1;
          const item = districts.find((district) => district.number === number);
          return item?.section === SECTIONS[section]?.name ? 1 : 0.5;
        }}
      />
      <div className="mt-2 flex justify-between gap-6 text-[15px] text-npa-muted">
        <span>Draft boundaries. Districts follow county lines.</span>
        <span className="hd inline-flex items-center gap-2">
          <svg width="18" height="18" viewBox="-11 -11 22 22" aria-hidden="true">
            <path d="M0 -10L2.9 -3.6L9.8 -2.9L4.6 1.7L6.2 8.5L0 4.9L-6.2 8.5L-4.6 1.7L-9.8 -2.9L-2.9 -3.6Z" fill="#D9A21B" stroke="#1F1E1D" strokeWidth="1.6" />
          </svg>
          City with an NPA host club
        </span>
      </div>
      <div
        aria-live="polite"
        className="mt-7 grid items-center gap-8 rounded-[24px] bg-npa-charcoal p-[clamp(22px,2.8cqw,40px)] text-npa-cream [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))] [column-gap:clamp(32px,4cqw,64px)]"
      >
        <div>
          <span className="inline-flex items-center gap-2.5 font-semibold">
            <span className="h-3.5 w-3.5 rounded" style={{ background: sectionColor[current.section ?? ''] }} />
            <span>{`District ${current.number}, ${current.section}`}</span>
          </span>
          <h2 className="mt-2 mb-0 text-balance font-heading text-[clamp(42px,4.8cqw,68px)] font-bold uppercase leading-[0.98]">{current.name}</h2>
          <p className="mt-3 mb-0 text-[19px] text-[#D5CFC2]">{current.cities}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a className="cms-primary inline-flex min-h-[50px] items-center rounded-lg bg-npa-red px-5 text-[17px] font-semibold text-white no-underline" href="#join">
              Play in this district
            </a>
            <Link className="cms-secondary inline-flex min-h-[50px] items-center rounded-lg bg-white px-5 text-[17px] font-semibold text-[#33302D] no-underline" href="/facilities">
              Host here
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="border-t border-[#4B4B4B] pt-3.5">
            <span className="block text-[16px] text-[#C9C3B6]">Sectional spots per division</span>
            <strong className="font-heading text-[38px] font-bold leading-[1.1]">{current.sectionalSpots ?? ''}</strong>
          </div>
          <div className="border-t border-[#4B4B4B] pt-3.5">
            <span className="block text-[16px] text-[#C9C3B6]">Population, 2024</span>
            <strong className="font-heading text-[38px] font-bold leading-[1.1]">
              {current.population != null ? current.population.toLocaleString('en-US') : ''}
            </strong>
          </div>
          <div className="col-span-2 border-t border-[#4B4B4B] pt-3.5">
            <span className="block text-[16px] text-[#C9C3B6]">Host clubs</span>
            <strong className="text-[20px] font-semibold">{host}</strong>
          </div>
        </div>
      </div>
    </>
  );
}
