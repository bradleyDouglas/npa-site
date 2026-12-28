import { Button } from '@/components/cms/Button';
import type { CmsCta, CmsTone } from '@/lib/cms';

type CtaBannerSectionProps = {
  heading?: string | null;
  lead?: string | null;
  ctas?: CmsCta[] | null;
  anchorId?: string | null;
  tone?: CmsTone;
  look?: 'standard' | 'feature' | null;
};

export function CtaBannerSection({ heading, lead, ctas, anchorId, tone, look }: CtaBannerSectionProps) {
  const dark = tone === 'charcoal' || tone === 'red';
  const feature = look === 'feature';
  return (
    <section
      id={anchorId ?? undefined}
      className={`px-[clamp(20px,2.2cqw,32px)] ${feature ? 'py-[clamp(72px,7.2cqw,104px)]' : 'py-[clamp(64px,6cqw,88px)]'} ${tone === 'red' ? 'bg-npa-red text-white' : dark ? 'bg-npa-charcoal text-npa-cream' : ''}`}
    >
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-x-16 gap-y-7">
        <div className={`${feature ? 'max-w-none flex-[1_1_420px]' : 'max-w-[720px] flex-[1_1_480px]'}`}>
          {heading ? (
            <h2 className={`m-0 text-balance font-heading font-bold uppercase ${feature ? 'text-[clamp(44px,5.6cqw,80px)] leading-[0.96]' : 'text-[clamp(38px,4.2cqw,60px)] leading-none'} ${dark ? (tone === 'red' ? 'text-white' : 'text-npa-cream') : 'text-npa-ink'}`}>
              {heading}
            </h2>
          ) : null}
          {lead ? <p className={`mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty ${dark ? 'text-[#D5CFC2]' : 'text-npa-muted'}`}>{lead}</p> : null}
        </div>
        {ctas?.map((cta, index) => <Button key={cta._key ?? index} cta={cta} />)}
      </div>
    </section>
  );
}
