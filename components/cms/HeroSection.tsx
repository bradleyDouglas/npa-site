import type { ReactNode } from 'react';
import { Button } from '@/components/cms/Button';
import { CourtCalculator } from '@/components/cms/CourtCalculator';
import { Scorecard } from '@/components/cms/Scorecard';
import type { CmsCta, CmsTone } from '@/lib/cms';
import type { HOST_CLUBS_QUERY_RESULT } from '@/sanity.types';

type HeroSectionProps = {
  heading?: string | null;
  lead?: string | null;
  ctas?: CmsCta[] | null;
  layout?: 'banner' | 'centered' | 'split' | null;
  widget?: string | null;
  tone?: CmsTone;
  withCourt?: boolean;
  hostClub?: HOST_CLUBS_QUERY_RESULT[number] | null;
  children?: ReactNode;
};

export function HeroSection({
  heading,
  lead,
  ctas,
  layout = 'centered',
  widget,
  tone,
  withCourt = false,
  hostClub,
  children,
}: HeroSectionProps) {
  if (widget === 'resultsTabs') {
    return (
      <section id="standings" className="bg-npa-charcoal px-[clamp(20px,2.2cqw,32px)] pt-[clamp(136px,11.4cqw,164px)] text-npa-cream">
        {children}
      </section>
    );
  }

  if (widget === 'courtCalculator' || tone === 'charcoal') {
    return (
      <section className="relative overflow-hidden bg-npa-charcoal px-[clamp(20px,2.2cqw,32px)] pt-[clamp(136px,12.4cqw,178px)] pb-[clamp(64px,7.2cqw,104px)] text-npa-cream">
        <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full fill-none stroke-[#383838] stroke-2">
          <path d="M48 -10H1392V760H48Z" />
        </svg>
        <div className="relative mx-auto grid max-w-[1216px] items-center gap-[clamp(44px,6cqw,88px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div>
            {heading ? (
              <h1 className="m-0 text-balance font-heading text-[clamp(50px,6.6cqw,96px)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
                {heading}
              </h1>
            ) : null}
            {lead ? <p className="mt-6 mb-0 max-w-[540px] text-[21px] leading-[1.5] text-pretty text-[#D5CFC2]">{lead}</p> : null}
            {ctas?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {ctas.map((cta, index) => (
                  <Button key={cta._key ?? index} cta={cta} />
                ))}
              </div>
            ) : null}
            {hostClub?.name ? (
              <p className="mt-7 mb-0 text-[17px] text-[#C9C3B6]">
                Host club: <strong className="font-semibold text-npa-cream">{hostClub.name}</strong>
                {hostClub.city ? `, ${hostClub.city}` : null}
              </p>
            ) : null}
          </div>
          {widget === 'courtCalculator' ? <CourtCalculator /> : children}
        </div>
      </section>
    );
  }

  if (widget === 'map') {
    return (
      <section id="districts" className="bg-npa-cream px-[clamp(20px,2.2cqw,32px)] pt-[clamp(136px,11.4cqw,164px)] pb-[clamp(56px,6cqw,88px)]">
        <div className="mx-auto max-w-[1216px]">{children}</div>
      </section>
    );
  }

  if (widget === 'joinForm' || (tone === 'cream' && layout === 'banner')) {
    return (
      <section className="bg-npa-cream px-[clamp(20px,2.2cqw,32px)] pt-[clamp(136px,11.4cqw,164px)] pb-[clamp(64px,7.2cqw,104px)]">
        <div className="mx-auto max-w-[1216px]">
          {heading ? (
            <h1 className="m-0 font-heading text-[clamp(50px,6.9cqw,100px)] font-bold uppercase leading-[0.94] tracking-[-0.01em] text-npa-ink">
              {heading}
            </h1>
          ) : null}
          {lead ? <p className="mt-5 mb-0 max-w-[640px] text-[21px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          {children}
        </div>
      </section>
    );
  }

  if (widget === 'nextTournament') {
    return (
      <section className="bg-npa-red px-[clamp(20px,2.2cqw,32px)] pt-[clamp(132px,12cqw,176px)] pb-[clamp(64px,6.6cqw,96px)] text-white">
        <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div>
            {heading ? (
              <h1 className="m-0 text-balance font-heading text-[clamp(52px,7.2cqw,104px)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
                {heading}
              </h1>
            ) : null}
            {lead ? <p className="mt-6 mb-0 max-w-[560px] text-[20px] leading-[1.5] text-pretty text-[#FBEDEF]">{lead}</p> : null}
            {ctas?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {ctas.map((cta, index) => (
                  <Button key={cta._key ?? index} cta={cta} />
                ))}
              </div>
            ) : null}
          </div>
          {children}
        </div>
      </section>
    );
  }

  if (layout === 'split' || widget === 'scorecard' || tone === 'red') {
    return (
      <section className="relative overflow-hidden bg-npa-red px-[clamp(20px,2.2cqw,32px)] pt-[clamp(136px,12.4cqw,178px)] pb-[clamp(64px,7.2cqw,104px)] text-white">
        <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <path d="M48 -10H1392V850H48Z" fill="#A81029" stroke="#C64257" strokeWidth="3" />
        </svg>
        <div className="relative mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          <div>
            {heading ? (
              <h1 className="m-0 text-balance font-heading text-[clamp(50px,6.9cqw,100px)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
                {heading}
              </h1>
            ) : null}
            {lead ? <p className="mt-6 mb-0 max-w-[520px] text-[21px] leading-[1.5] text-pretty text-[#FBEDEF]">{lead}</p> : null}
            {ctas?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {ctas.map((cta, index) => (
                  <Button key={cta._key ?? index} cta={cta} />
                ))}
              </div>
            ) : null}
          </div>
          {widget === 'scorecard' ? <Scorecard /> : null}
        </div>
      </section>
    );
  }

  return (
    <div id="top" className={`relative px-[clamp(16px,2.2cqw,32px)] pt-[clamp(56px,6.6cqw,96px)] ${withCourt ? '' : 'pb-[clamp(56px,6.6cqw,96px)]'}`}>
      {withCourt ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 860"
          preserveAspectRatio="xMidYMin slice"
          className="absolute top-[-84px] left-0 z-0 h-[860px] w-full fill-none stroke-[#EDE7DA] stroke-2"
        >
          <path d="M176 -10H1264V800H176Z" fill="#FCFAF5" />
          <path d="M48 -10H1392V800H48ZM48 420H176M1264 420H1392" />
        </svg>
      ) : null}
      <div className="relative mx-auto max-w-[1000px] text-center">
        {heading ? (
          <h1 className="m-0 text-balance font-heading text-[clamp(52px,8cqw,116px)] font-bold uppercase leading-[0.94] tracking-[-0.01em] text-npa-ink">
            {heading}
          </h1>
        ) : null}
        {lead ? <p className="mx-auto mt-6 max-w-[720px] text-[20px] leading-[1.5] text-npa-muted">{lead}</p> : null}
        {ctas?.length ? (
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {ctas.map((cta, index) => (
              <Button key={cta._key ?? index} cta={cta} />
            ))}
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}
