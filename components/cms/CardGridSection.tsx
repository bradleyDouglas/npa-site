import { SiteLink } from '@/components/cms/SiteLink';
import { Soon } from '@/components/cms/Soon';
import { textLinkClass } from '@/components/cms/Button';
import type { CmsCard, CmsTone } from '@/lib/cms';

type CardGridSectionProps = {
  heading?: string | null;
  lead?: string | null;
  look?: 'featured' | 'standard' | 'facts' | 'rules' | 'duties' | null;
  cards?: CmsCard[] | null;
  anchorId?: string | null;
  tone?: CmsTone;
};

function FeaturedCard({ card, index }: { card: CmsCard; index: number }) {
  const look = index === 0 ? 'red' : index === 1 ? 'dark' : 'plain';
  const bg = look === 'red' ? 'bg-npa-red text-white' : look === 'dark' ? 'bg-npa-charcoal text-white' : 'bg-white text-npa-ink shadow-[0_0_0_1px_var(--npa-line),0_1px_3px_rgba(43,43,43,.05)]';
  const sub = look === 'red' ? 'text-[#FBEDEF]' : look === 'dark' ? 'text-[#D5CFC2]' : 'text-npa-muted';
  const titleClass = look === 'plain' ? 'text-[34px] normal-case' : 'text-[clamp(40px,4cqw,56px)] uppercase';

  return (
    <div className={`flex min-h-[200px] flex-col gap-3 rounded-[20px] p-[clamp(22px,2.4cqw,32px)] ${look === 'plain' ? '' : 'min-h-[250px]'} ${bg}`}>
      {card.title ? <h3 className={`m-0 font-heading font-bold leading-none ${titleClass}`}>{card.title}</h3> : null}
      {card.text ? <p className={`m-0 max-w-[460px] text-pretty ${sub}`}>{card.text}</p> : null}
      <span className="mt-auto pt-2">
        {card.comingSoon ? <Soon /> : null}
        {card.link ? (
          <SiteLink className={`${textLinkClass} inline-flex min-h-8 items-center ${look === 'plain' ? '' : 'cms-link-light'}`} link={card.link} />
        ) : null}
      </span>
    </div>
  );
}

export function CardGridSection({ heading, lead, look, cards, anchorId, tone }: CardGridSectionProps) {
  const items = cards ?? [];
  const facts = look === 'facts' || tone === 'charcoal';
  const rules = look === 'rules';
  const duties = look === 'duties';

  if (duties) {
    const [yours, ours] = items;
    const lines = (text?: string | null) =>
      (text ?? '')
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
    return (
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
        <div className="mx-auto max-w-[1216px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          <div className="mt-11 flex flex-wrap gap-6">
            {yours ? (
              <div className="box-border flex-[1_1_320px] rounded-[20px] p-[clamp(24px,2.6cqw,36px)] shadow-[0_0_0_1px_var(--npa-line),0_1px_3px_rgba(43,43,43,.05)]">
                {yours.title ? <h3 className="mt-0 mb-3.5 text-[22px] font-semibold text-npa-ink">{yours.title}</h3> : null}
                <ul className="m-0 list-none p-0">
                  {lines(yours.text).map((line, index, all) => (
                    <li key={line} className={`border-t border-npa-line-soft py-3.5 ${index === all.length - 1 ? 'pb-0' : ''}`}>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {ours ? (
              <div className="box-border min-w-0 flex-[2_1_480px] rounded-[20px] bg-npa-charcoal p-[clamp(24px,2.6cqw,36px)] text-npa-cream">
                {ours.title ? <h3 className="mt-0 mb-3.5 text-[22px] font-semibold">{ours.title}</h3> : null}
                <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-9 p-0">
                  {lines(ours.text).map((line) => (
                    <li key={line} className="border-t border-[#4B4B4B] py-3.5">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (facts) {
    return (
      <section id={anchorId ?? undefined} className="bg-npa-charcoal px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] text-npa-cream">
        <div className="mx-auto max-w-[1216px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(48px,6.4cqw,92px)] font-bold uppercase leading-[0.94] text-npa-cream">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 max-w-[640px] text-[20px] leading-[1.5] text-pretty text-[#D5CFC2]">{lead}</p> : null}
          <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-7">
            {items.map((card, index) => (
              <div key={card._key ?? card.title ?? index} className="border-t border-[#4B4B4B] pt-[18px]">
                {card.title ? <h3 className="m-0 text-[20px] font-semibold">{card.title}</h3> : null}
                {card.text ? <p className="mt-1 mb-0 text-[#C9C3B6]">{card.text}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (rules) {
    return (
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
        <div className="mx-auto max-w-[1216px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 gap-y-9">
            {items.map((card, index) => (
              <div key={card._key ?? card.title ?? index} className="border-t-[3px] border-npa-red pt-4">
                {card.title ? <h3 className="m-0 font-heading text-[32px] font-bold leading-[1.05] text-npa-ink">{card.title}</h3> : null}
                {card.text ? <p className="mt-2 mb-0 text-npa-muted">{card.text}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (look !== 'featured' && items.length === 2) {
    const [first, second] = items;
    return (
      <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
        <div className="mx-auto grid max-w-[1216px] items-start gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div>
            {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
            {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
            {first?.comingSoon ? (
              <p className="mt-5 mb-0">
                <Soon>{first.text || 'Coming soon'}</Soon>
              </p>
            ) : null}
          </div>
          <div className="rounded-[20px] bg-npa-cream p-[clamp(24px,3cqw,40px)]">
            {second?.title ? <h3 className="m-0 font-heading text-[38px] font-bold leading-none text-npa-ink">{second.title}</h3> : null}
            {second?.text ? <p className="mt-3.5 mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{second.text}</p> : null}
            {second?.link ? (
              <p className="mt-5 mb-0">
                <SiteLink className={textLinkClass} link={second.link} />
              </p>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={anchorId ?? undefined} className="px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
        {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
        <div className="what mt-10">
          {items.map((card, index) => (
            <FeaturedCard key={card._key ?? card.title ?? index} card={card} index={look === 'featured' ? index : 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
