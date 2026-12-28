'use client';

import Link from 'next/link';
import { useDistrictsPage } from '@/components/cms/DistrictsPage';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const sections = ['Northeast', 'Southeast', 'Central', 'West'] as const;
const sectionLook: Record<(typeof sections)[number], string> = {
  Northeast: 'bg-npa-red text-white',
  Southeast: 'bg-npa-blue text-white',
  Central: 'bg-npa-gold text-npa-ink',
  West: 'bg-npa-green text-white',
};

export function DistrictDirectoryTables({
  heading,
  lead,
  note,
  anchorId,
  districts,
}: {
  heading?: string | null;
  lead?: string | null;
  note?: string | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  const { setDist, setSection } = useDistrictsPage();

  const pick = (number: number) => {
    setDist(number);
    setSection(0);
  };

  return (
    <section id={anchorId ?? undefined} className="border-t border-[#EDE7DA] bg-npa-pale px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="max-w-[760px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
        </div>
        <div className="mt-10 flex flex-col gap-7">
          {sections.map((section) => (
            <div key={section} className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_var(--npa-line)]">
              <h3 className={`m-0 px-[clamp(16px,2.2cqw,28px)] py-3.5 font-heading text-[32px] font-bold leading-[1.1] ${sectionLook[section]}`}>{section}</h3>
              <div className="px-[clamp(16px,2.2cqw,28px)] pt-1 pb-2">
                <table className="t">
                  <thead>
                    <tr>
                      <th scope="col" className="w-[44%] py-3.5 pr-3 text-[15px] font-semibold leading-[1.35] text-[#6B665D]">District</th>
                      <th scope="col" className="hd w-[16%] py-3.5 pr-3 text-right text-[15px] font-semibold leading-[1.35] text-[#6B665D]">Population</th>
                      <th scope="col" className="w-[12%] py-3.5 pr-3 text-right text-[15px] font-semibold leading-[1.35] text-[#6B665D]">Spots</th>
                      <th scope="col" className="w-[28%] py-3.5 pl-[clamp(8px,4cqw,56px)] text-[15px] font-semibold leading-[1.35] text-[#6B665D]">Host club</th>
                    </tr>
                  </thead>
                  <tbody>
                    {districts
                      .filter((item) => item.section === section)
                      .map((item) => (
                        <tr key={item._id}>
                          <th scope="row" className="py-3.5 pr-3 align-top leading-[1.35]">
                            {item.number ? (
                              <a
                                href="#map"
                                className="cms-ink text-[19px] font-semibold no-underline"
                                onClick={() => pick(item.number as number)}
                              >
                                {`${item.number}. ${item.name}`}
                              </a>
                            ) : (
                              item.name
                            )}
                            <br />
                            <span className="text-[16px] font-normal text-npa-muted">{item.cities}</span>
                          </th>
                          <td className="hd py-3.5 pr-3 text-right align-top leading-[1.35]">
                            {item.population != null ? item.population.toLocaleString('en-US') : ''}
                          </td>
                          <td className="py-3.5 pr-3 text-right align-top font-semibold leading-[1.35]">{item.sectionalSpots ?? ''}</td>
                          <td className="py-3.5 pl-[clamp(8px,4cqw,56px)] align-top leading-[1.35]">
                            {item.hostClub?.name ? (
                              <strong className="font-semibold">{item.hostClub.name}</strong>
                            ) : (
                              <Link href="/facilities" className="whitespace-nowrap">Host here</Link>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
        {note ? <p className="mt-5 mb-0 text-[15px] text-[#6B665D]">{note}</p> : null}
      </div>
    </section>
  );
}
