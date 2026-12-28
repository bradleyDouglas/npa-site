import { PortableBody } from '@/components/cms/PortableBody';
import type { RichText } from '@/sanity.types';

type Faq = {
  _id?: string;
  question?: string | null;
  answer?: RichText | null;
};

export function FaqListSection({
  heading,
  layout,
  faqs,
  anchorId,
}: {
  heading?: string | null;
  layout?: 'split' | 'stacked' | null;
  faqs?: Faq[] | null;
  anchorId?: string | null;
}) {
  const items = (faqs ?? []).filter((faq) => faq.question);
  if (!items.length) return null;
  const split = layout !== 'stacked';

  return (
    <section id={anchorId ?? undefined} className="border-t border-[#EDE7DA] px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className={`mx-auto max-w-[1216px] ${split ? 'flex flex-wrap gap-x-[72px] gap-y-10' : ''}`}>
        {heading ? (
          <h2 className={`m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink ${split ? 'flex-[1_1_300px]' : ''}`}>
            {heading}
          </h2>
        ) : null}
        <div className={split ? 'min-w-0 flex-[999_1_560px]' : 'mt-8'}>
          {items.map((faq, index) => (
            <details key={faq._id ?? faq.question} open={index === 0} className="border-t border-npa-line py-5">
              <summary className="flex min-h-8 items-center justify-between gap-6 text-[20px] font-semibold text-npa-ink">
                {faq.question}
                <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#736E65" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <PortableBody value={faq.answer} className="mt-2 mr-12 text-npa-muted [&_p]:mt-0 [&_p]:text-[18px]" />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
