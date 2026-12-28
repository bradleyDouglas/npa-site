import { ButtonRow, textLinkClass } from '@/components/cms/Button';
import { SiteLink } from '@/components/cms/SiteLink';
import { splitOfferText, type CmsCard, type CmsCta } from '@/lib/cms';

type MembershipOfferSectionProps = {
  heading?: string | null;
  lead?: string | null;
  cards?: CmsCard[] | null;
  ctas?: CmsCta[] | null;
  look?: 'prices' | 'benefits' | null;
  anchorId?: string | null;
};

const tones = [
  { bg: 'bg-npa-red', fg: 'text-white', sub: 'text-[#FBEDEF]' },
  { bg: 'bg-npa-charcoal', fg: 'text-npa-cream', sub: 'text-[#D5CFC2]' },
  { bg: 'bg-white shadow-[0_0_0_1px_var(--npa-line)]', fg: 'text-npa-ink', sub: 'text-npa-muted' },
];

function CheckIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-px flex-none">
      <circle cx="12" cy="12" r="11" fill="#FBEDEF" />
      <path d="M7.5 12.5l3 3 6-6.5" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MembershipOfferSection({ heading, lead, cards, ctas, look, anchorId }: MembershipOfferSectionProps) {
  const primary = ctas?.filter((cta) => cta.look !== 'secondary') ?? [];
  const secondary = ctas?.filter((cta) => cta.look === 'secondary') ?? [];

  if (look === 'benefits') {
    return (
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
        <div className="mx-auto flex max-w-[1216px] flex-wrap gap-x-[72px] gap-y-10">
          <div className="flex-[1_1_360px]">
            {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
            {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          </div>
          <ul className="m-0 min-w-0 flex-[2_1_520px] list-none p-0">
            {(cards ?? []).map((card, index) => (
              <li key={card._key ?? card.title ?? index} className="flex gap-3.5 border-t border-npa-line py-5">
                <CheckIcon />
                <span>
                  {card.title ? <strong className="text-[20px] font-semibold text-npa-ink">{card.title}</strong> : null}
                  {card.text ? (
                    <>
                      <br />
                      <span className="text-npa-muted">{card.text}</span>
                    </>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id={anchorId ?? undefined} className="border-t border-[#EDE7DA] bg-npa-pale px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          <ButtonRow ctas={primary}>
            {secondary.map((cta, index) => (
              <SiteLink key={cta._key ?? index} className={textLinkClass} link={cta.link} />
            ))}
          </ButtonRow>
        </div>
        <ul aria-label="Membership prices" className="m-0 flex list-none flex-col gap-2.5 p-0">
          {(cards ?? []).map((card, index) => {
            const tone = tones[index] ?? tones[2];
            const offer = splitOfferText(card.text);
            return (
              <li key={card._key ?? card.title ?? index} className={`flex items-center justify-between gap-5 rounded-[14px] px-6 py-[18px] ${tone.bg} ${tone.fg}`}>
                <span className="leading-[1.35]">
                  <strong className="text-[20px] font-semibold">{card.title}</strong>
                  {offer.note ? (
                    <>
                      <br />
                      <span className={`text-[17px] ${tone.sub}`}>{offer.note}</span>
                    </>
                  ) : null}
                </span>
                <strong className="font-heading text-[52px] font-bold leading-none">{offer.price}</strong>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
