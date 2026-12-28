import { portableParagraphs } from '@/lib/cms';
import type { DISTRICTS_QUERY_RESULT, RichText } from '@/sanity.types';

const sections = ['Northeast', 'Southeast', 'Central', 'West'] as const;
const barColor: Record<(typeof sections)[number], string> = {
  Northeast: 'bg-npa-red',
  Southeast: 'bg-npa-blue',
  Central: 'bg-npa-gold',
  West: 'bg-npa-green',
};

export function SpotShareSection({
  heading,
  body,
  anchorId,
  districts,
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  const paragraphs = portableParagraphs(body).filter((text) => !text.startsWith('Population:'));
  const lead = paragraphs[0];
  const note = paragraphs[1];

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="max-w-[760px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
        </div>
        <div className="mt-11 flex flex-col gap-8">
          {sections.map((section) => (
            <div key={section}>
              <h3 className="mt-0 mb-2.5 text-[20px] font-semibold text-npa-ink">{section}</h3>
              <div className="flex items-start gap-[clamp(8px,1.2cqw,16px)]">
                {districts
                  .filter((item) => item.section === section)
                  .map((item) => {
                    const spots = item.sectionalSpots ?? 0;
                    return (
                      <div key={item._id} className="min-w-0" style={{ flex: `${spots} ${spots} 0` }}>
                        <div className="flex gap-1">
                          {Array.from({ length: spots }, (_, index) => (
                            <span key={index} className={`h-[clamp(40px,5cqw,64px)] flex-1 rounded-lg ${barColor[section]}`} />
                          ))}
                        </div>
                        <div className="mt-2 text-[15px] leading-[1.25]">
                          <strong className="font-bold">{item.number}</strong>
                          <span className="hd">{` ${item.name}`}</span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
        {note ? <p className="mt-7 mb-0 text-[16px] text-npa-muted">{note}</p> : null}
      </div>
    </section>
  );
}
