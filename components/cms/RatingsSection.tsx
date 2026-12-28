import { portableParagraphs } from '@/lib/cms';
import type { RichText } from '@/sanity.types';

const SCALE = ['#4A4A4A', '#626970', '#878D99', '#B4BAC1', 'var(--npa-gold)', '#C85A22', 'var(--npa-red)', '#7F0E1E'];
const MARKS = ['2.0', '2.5', '3.0', '3.5', '4.0', '4.5', '5.0', '5.5', '6.0'];
const STEPS = [
  { when: 'Before the season', title: 'Start with a number' },
  { when: 'During the season', title: 'Your rating stays put' },
  { when: 'Season end', title: 'Your new rating lands' },
];

export function RatingsSection({
  heading,
  body,
  anchorId,
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
}) {
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0];
  const note = paragraphs[1];
  const steps = paragraphs.slice(2, 5);

  return (
    <section id={anchorId ?? undefined} className="bg-npa-cream px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto max-w-[1216px]">
        <div className="max-w-[760px]">
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
        </div>
        <div role="img" aria-label="Rating scale from 2.0 to 6.0. Players above 5.5 are not eligible." className="mt-12">
          <div className="flex gap-[3px] overflow-hidden rounded-[10px]">
            {SCALE.map((color) => (
              <span key={color} className="h-7 flex-1" style={{ background: color }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-heading text-[clamp(17px,1.8cqw,24px)] font-bold">
            {MARKS.map((mark) => (
              <span key={mark}>{mark}</span>
            ))}
          </div>
        </div>
        {note ? <p className="mt-2.5 mb-0 text-[16px] text-npa-muted">{note}</p> : null}
        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-8">
          {STEPS.map((step, index) => (
            <div key={step.title} className="border-t border-[#D5CBB6] pt-[18px]">
              <span className="font-semibold text-npa-red-dark">{step.when}</span>
              <h3 className="mt-0.5 mb-1 text-[21px] font-semibold text-npa-ink">{step.title}</h3>
              {steps[index] ? <p className="m-0 text-npa-muted">{steps[index]}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
