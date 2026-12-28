import Link from 'next/link';
import { DistrictDirectoryTables } from '@/components/cms/DistrictDirectoryTables';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const sections = ['Northeast', 'Southeast', 'Central', 'West'] as const;
const sectionLook: Record<(typeof sections)[number], string> = {
  Northeast: 'bg-npa-red text-white',
  Southeast: 'bg-npa-blue text-white',
  Central: 'bg-npa-gold text-npa-ink',
  West: 'bg-npa-green text-white',
};

export function DistrictDirectorySection({
  heading,
  lead,
  note,
  look,
  anchorId,
  districts,
}: {
  heading?: string | null;
  lead?: string | null;
  note?: string | null;
  look?: 'compact' | 'tables' | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  if (look === 'tables') {
    return (
      <DistrictDirectoryTables
        heading={heading}
        lead={lead}
        note={note}
        anchorId={anchorId}
        districts={districts}
      />
    );
  }

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] pb-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        {heading ? <h3 className="mt-16 mb-5 text-[22px] font-semibold text-npa-ink">{heading}</h3> : null}
        {lead ? <p className="mt-0 mb-5 rounded-[14px] bg-npa-cream px-[22px] py-[18px] font-semibold text-npa-ink">{lead}</p> : null}
        <p className="mt-0 mb-5">
          <Link href="/districts" className="font-semibold">See the district map</Link>
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] items-start gap-5">
          {sections.map((section) => (
            <div key={section} className="overflow-hidden rounded-[18px] shadow-[0_0_0_1px_var(--npa-line)]">
              <h3 className={`m-0 px-5 py-3 font-heading text-[28px] font-bold leading-[1.1] ${sectionLook[section]}`}>{section}</h3>
              <div className="px-5 pt-1.5 pb-2.5">
                <table className="t">
                  <thead>
                    <tr>
                      <th scope="col" className="w-[74%] py-[11px] text-[15px] font-semibold leading-[1.35] text-[#6B665D]">District</th>
                      <th scope="col" className="w-[26%] py-[11px] text-right text-[15px] font-semibold leading-[1.35] text-[#6B665D]">Spots</th>
                    </tr>
                  </thead>
                  <tbody>
                    {districts
                      .filter((item) => item.section === section)
                      .map((item) => (
                        <tr key={item._id}>
                          <th scope="row" className="py-[11px] leading-[1.35]">{item.name}</th>
                          <td className="py-[11px] text-right font-semibold leading-[1.35]">{item.sectionalSpots ?? ''}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
