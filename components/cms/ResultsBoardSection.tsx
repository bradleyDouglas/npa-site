'use client';

import { SiteLink } from '@/components/cms/SiteLink';
import { useResultsPage } from '@/components/cms/ResultsPage';
import { textLinkClass } from '@/components/cms/Button';
import type { CmsCta } from '@/lib/cms';
import type { DISTRICTS_QUERY_RESULT, ResultsBoard } from '@/sanity.types';

export function ResultsBoardSection({
  heading,
  lead,
  board,
  orderHeading,
  orderItems,
  asideHeading,
  asideLead,
  asideCtas,
  anchorId,
  districts,
  preseason,
}: {
  heading?: string | null;
  lead?: string | null;
  board?: ResultsBoard['board'];
  orderHeading?: string | null;
  orderItems?: ResultsBoard['orderItems'];
  asideHeading?: string | null;
  asideLead?: string | null;
  asideCtas?: CmsCta[] | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
  preseason: boolean;
}) {
  const { tab, dist, setDist } = useResultsPage();
  const kind = board === 'rankings' ? 'players' : 'teams';
  if (tab !== kind) return null;

  if (!preseason) {
    return (
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(56px,5.6cqw,80px)]">
        <div className="mx-auto max-w-[1216px]">
          <p className="m-0 text-[20px] text-npa-muted">
            {kind === 'teams' ? 'Team standings are not available yet.' : 'Player rankings are not available yet.'}
          </p>
        </div>
      </section>
    );
  }

  const selected = districts.find((district) => district.number === dist) ?? districts[1] ?? districts[0];
  const spots = selected?.sectionalSpots ?? 0;
  const spotNote =
    selected?.name && selected.section
      ? `${spots === 1 ? 'team' : 'teams'} per division will go from ${selected.name} to the ${selected.section} Sectional on May 15-16.`
      : null;

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] pt-14 pb-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto grid max-w-[1216px] items-start gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? (
            <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">
              {heading}
            </h2>
          ) : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          {kind === 'teams' ? (
            <div className="mt-7 rounded-[20px] bg-npa-cream p-[clamp(20px,2.4cqw,32px)]">
              <label className="flex flex-col gap-1.5 text-[17px] font-semibold">
                Your district
                <select
                  value={selected?.number ?? dist}
                  onChange={(event) => setDist(Number(event.target.value))}
                  className="min-h-[50px] w-full rounded-lg border border-[#CFC7B7] bg-white px-3 text-[18px] text-npa-charcoal"
                >
                  {districts.map((district) => (
                    <option key={district._id} value={district.number ?? undefined}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </label>
              {spots ? (
                <div aria-live="polite" className="mt-[22px] flex items-center gap-5">
                  <strong className="font-heading text-[100px] font-bold leading-[0.8] text-npa-red">{spots}</strong>
                  {spotNote ? <span className="text-[19px] leading-[1.4]">{spotNote}</span> : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
        {kind === 'teams' ? (
          <div>
            {orderHeading ? <h3 className="mt-0 mb-[18px] text-[22px] font-semibold text-npa-ink">{orderHeading}</h3> : null}
            <ol className="m-0 list-none p-0">
              {(orderItems ?? []).map((item, index) => (
                <li key={item._key} className="flex gap-5 border-t border-npa-line py-[18px]">
                  <strong className="w-[26px] flex-none font-heading text-[40px] font-bold leading-none text-npa-red">{index + 1}</strong>
                  <span>
                    <strong className="text-[20px] font-semibold text-npa-ink">{item.title}</strong>
                    {item.text ? (
                      <>
                        <br />
                        <span className="text-npa-muted">{item.text}</span>
                      </>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="rounded-[20px] bg-npa-cream p-[clamp(24px,3cqw,40px)]">
            {asideHeading ? (
              <h3 className="m-0 font-heading text-[38px] font-bold leading-none text-npa-ink">{asideHeading}</h3>
            ) : null}
            {asideLead ? <p className="mt-3.5 mb-0 text-[20px] leading-[1.5] text-npa-muted">{asideLead}</p> : null}
            {asideCtas?.length ? (
              <p className="mt-5 mb-0 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                {asideCtas.map((cta, index) => (
                  <SiteLink key={cta._key ?? index} className={textLinkClass} link={cta.link} />
                ))}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
