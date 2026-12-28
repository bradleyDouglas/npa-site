import { ButtonRow, textLinkClass } from '@/components/cms/Button';
import { NebraskaSilhouette } from '@/components/cms/NebraskaSilhouette';
import { PortableBody } from '@/components/cms/PortableBody';
import { SeasonDates } from '@/components/cms/SeasonDates';
import { SiteLink } from '@/components/cms/SiteLink';
import type { CmsCta, CmsTone } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

type SplitContentSectionProps = {
  eyebrow?: string | null;
  heading?: string | null;
  body?: RichText | null;
  media?: 'image' | 'map' | 'widget' | null;
  mediaSide?: 'left' | 'right' | null;
  widget?: string | null;
  ctas?: CmsCta[] | null;
  anchorId?: string | null;
  tone?: CmsTone;
  framed?: boolean;
  registrationClose?: string | null;
  seasonStart?: string | null;
};

export function SplitContentSection({
  eyebrow,
  heading,
  body,
  media,
  mediaSide = 'right',
  widget,
  ctas,
  anchorId,
  tone,
  framed = false,
  registrationClose,
  seasonStart,
}: SplitContentSectionProps) {
  const dark = tone === 'charcoal' || tone === 'red';
  const headingClass = dark ? 'text-npa-cream' : 'text-npa-ink';
  const bodyClass = dark ? 'text-[#D5CFC2]' : 'text-npa-muted';
  const mediaFirst = mediaSide === 'left';

  const copy = (
    <div>
      {eyebrow ? <span className="font-semibold text-[#E5B53C]">{eyebrow}</span> : null}
      {heading ? (
        <h2
          className={`m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none ${headingClass} ${eyebrow ? 'mt-2.5 text-[clamp(42px,5cqw,72px)] leading-[0.98]' : ''}`}
        >
          {heading}
        </h2>
      ) : null}
      <PortableBody value={body} className={bodyClass} />
      {framed && ctas?.[0] ? (
        <p className="mt-5 mb-0">
          <SiteLink className={`${textLinkClass} cms-link-light`} link={ctas[0].link} />
        </p>
      ) : (
        <ButtonRow ctas={ctas} />
      )}
    </div>
  );

  let mediaNode = null;
  if (media === 'map') mediaNode = <NebraskaSilhouette />;
  if (media === 'widget' && widget === 'seasonDates') {
    mediaNode = <SeasonDates registrationClose={registrationClose} seasonStart={seasonStart} />;
  }

  const grid = (
    <div
      className={`mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))] ${mediaFirst ? '' : ''}`}
    >
      {mediaFirst ? mediaNode : null}
      {copy}
      {mediaFirst ? null : mediaNode}
    </div>
  );

  if (framed) {
    return (
      <section
        id={anchorId ?? undefined}
        className="relative mx-auto mt-[clamp(48px,5cqw,72px)] max-w-[1248px] rounded-[28px] bg-[#3A3A3A] p-2 shadow-[0_0_0_1px_#4B4B4B,0_24px_48px_-20px_rgba(43,43,43,.4)]"
      >
        <div className="rounded-[21px] bg-npa-charcoal px-[clamp(28px,4.4cqw,64px)] py-[clamp(28px,4.4cqw,64px)] text-npa-cream">
          {grid}
        </div>
      </section>
    );
  }

  const toneClass =
    tone === 'charcoal'
      ? 'bg-npa-charcoal text-npa-cream'
      : tone === 'red'
        ? 'bg-npa-red text-white'
        : tone === 'pale'
          ? 'border-t border-[#EDE7DA] bg-npa-pale'
          : tone === 'cream'
            ? 'bg-npa-cream'
            : '';

  return (
    <section id={anchorId ?? undefined} className={`px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] ${toneClass}`}>
      {grid}
    </section>
  );
}
