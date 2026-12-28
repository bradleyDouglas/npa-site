'use client';

import Link from 'next/link';
import DistrictMap from '@/components/site/DistrictMap';
import { textLinkClass } from '@/components/cms/Button';
import { useHomeDistrict } from '@/components/cms/HomeDistrict';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const sectionColor: Record<string, string> = {
  Northeast: 'var(--npa-red)',
  Southeast: 'var(--npa-blue)',
  Central: 'var(--npa-gold)',
  West: 'var(--npa-green)',
};

const sections = ['Northeast', 'Southeast', 'Central', 'West'] as const;

type DistrictFinderSectionProps = {
  heading?: string | null;
  lead?: string | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
};

export function DistrictFinderSection({ heading, lead, anchorId, districts }: DistrictFinderSectionProps) {
  const { dist, setDist, setKind } = useHomeDistrict();
  const current = districts.find((item) => item.number === dist) ?? districts[0];
  if (!current) return null;

  return (
    <section id={anchorId ?? undefined} className="border-t border-[#EDE7DA] bg-npa-pale px-[clamp(16px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1248px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-1 pb-7">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          <Link className={textLinkClass} href="/districts">Search by city</Link>
        </div>
        <div className="rounded-[28px] bg-npa-cream p-2 shadow-[0_0_0_1px_#DDD5C4,0_24px_48px_-20px_rgba(43,43,43,.22)]">
          <div className="flex flex-wrap overflow-hidden rounded-[21px] bg-white shadow-[0_0_0_1px_var(--npa-line-soft)]">
            <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-3.5 p-[clamp(18px,2.2cqw,28px)]">
              {lead ? <span className="text-[16px] text-[#6B665D]">{lead}</span> : null}
              <DistrictMap selected={dist} onPick={setDist} />
              <span className="text-[14px] text-[#6B665D]">Draft boundaries. Districts follow county lines.</span>
            </div>
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px] bg-npa-pale p-[clamp(18px,2.2cqw,28px)] shadow-[0_0_0_1px_var(--npa-line-soft)]">
              <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-[#4A4641]">
                Your district
                <select
                  value={dist}
                  onChange={(event) => setDist(Number(event.target.value))}
                  className="min-h-12 w-full rounded-lg border border-[#CFC7B7] bg-white px-3.5 text-[17px] text-npa-charcoal"
                >
                  {sections.map((section) => (
                    <optgroup key={section} label={section}>
                      {districts.map((item) =>
                        item.section === section && item.number && item.name ? (
                          <option key={item._id} value={item.number}>{`${item.number}. ${item.name}`}</option>
                        ) : null,
                      )}
                    </optgroup>
                  ))}
                </select>
              </label>
              <div aria-live="polite" className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-npa-muted">
                  <span className="h-3 w-3 rounded-[3px]" style={{ background: sectionColor[current.section ?? ''] }} />
                  {`${current.section} section`}
                </span>
                <span className="text-balance font-heading text-[40px] font-bold uppercase leading-none text-npa-ink">{current.name}</span>
                <span className="text-[17px] leading-[1.45] text-npa-muted">{current.cities}</span>
              </div>
              <div className="mt-auto flex flex-col gap-2.5">
                {current.name === 'Sandhills' ? (
                  <span className="text-[16px] leading-[1.45] text-npa-muted">No pickleball facility is mapped here yet. Know a gym with room for two courts?</span>
                ) : null}
                <a
                  className="cms-primary flex min-h-12 items-center justify-center rounded-lg bg-npa-red text-center text-[17px] font-semibold text-white no-underline"
                  href="#contact"
                  onClick={() => setKind('player')}
                >
                  Play in this district
                </a>
                <a
                  className="cms-secondary flex min-h-12 items-center justify-center rounded-lg bg-white text-center text-[17px] font-semibold text-[#33302D] no-underline shadow-[inset_0_0_0_1px_#D9D2C4]"
                  href="#contact"
                  onClick={() => setKind('facility')}
                >
                  Host in this district
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
