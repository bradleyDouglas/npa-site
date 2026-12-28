import { ButtonRow, textLinkClass } from '@/components/cms/Button';
import { SiteLink } from '@/components/cms/SiteLink';
import { portableParagraphs, type CmsCta } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

export function StandingsSection({
  heading,
  body,
  ctas,
  anchorId,
}: {
  heading?: string | null;
  body?: RichText | null;
  ctas?: CmsCta[] | null;
  anchorId?: string | null;
}) {
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0];
  const order = paragraphs.slice(1, 6).map((item) => item.replace(/^\d+\.\s*/, ''));
  const rankings = paragraphs.slice(6);
  const rankingLead = rankings[0]?.replace(/^Player rankings:\s*/i, '') ?? '';
  const rankingMore = rankings.slice(1);

  return (
    <section id={anchorId ?? undefined} className="border-t border-[#EDE7DA] bg-npa-pale px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto grid max-w-[1216px] items-start gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          <ol className="mt-7 mb-0 list-none p-0">
            {order.map((item, index) => {
              const [title, detail] = item.split(': ');
              return (
                <li key={item} className="flex items-center gap-[18px] border-t border-npa-line py-3.5">
                  <strong className="w-6 font-heading text-[34px] font-bold leading-none text-npa-red">{index + 1}</strong>
                  <span className="text-[20px] font-semibold leading-[1.35]">
                    {title}
                    {detail ? (
                      <>
                        <br />
                        <span className="text-[17px] font-normal text-npa-muted">{detail}</span>
                      </>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">Player rankings</h2>
          {rankingLead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{rankingLead}</p> : null}
          {rankingMore.map((item) => (
            <p key={item} className="mt-[18px] mb-0 text-npa-muted">{item}</p>
          ))}
          {ctas?.length ? (
            <p className="mt-5 mb-0 flex flex-wrap gap-x-6 gap-y-2">
              {ctas.map((cta, index) => (
                <SiteLink key={cta._key ?? index} className={textLinkClass} link={cta.link} />
              ))}
            </p>
          ) : (
            <ButtonRow ctas={ctas} />
          )}
        </div>
      </div>
    </section>
  );
}
