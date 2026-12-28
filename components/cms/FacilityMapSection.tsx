import { SHAPES } from '@/lib/district-map';
import { portableParagraphs } from '@/lib/cms';
import type { DISTRICTS_QUERY_RESULT, HOST_CLUBS_QUERY_RESULT, RichText } from '@/sanity.types';

const FILLS = [
  '#B3122E',
  '#C4465C',
  '#960F27',
  '#BB2C45',
  '#1F5FA6',
  '#5082BA',
  '#1A508B',
  '#3871B0',
  '#6792C2',
  '#D9A21B',
  '#E1B64D',
  '#B68817',
  '#DDAC34',
  '#E5C064',
  '#CA9719',
  '#2F7D55',
  '#5D9A7A',
  '#276947',
  '#468B68',
  '#72A78B',
  '#2C744F',
];

function titledItem(text: string) {
  const split = text.indexOf(': ');
  if (split === -1) return { title: text, detail: '' };
  return { title: text.slice(0, split), detail: text.slice(split + 2) };
}

export function FacilityMapSection({
  heading,
  body,
  anchorId,
  clubs,
  districts,
}: {
  heading?: string | null;
  body?: RichText | null;
  anchorId?: string | null;
  clubs: HOST_CLUBS_QUERY_RESULT;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  const paragraphs = portableParagraphs(body);
  const lead = paragraphs[0];
  const items = paragraphs.slice(1).map(titledItem);
  const club = clubs[0];
  const district = districts.find((item) => item.hostClub?._id === club?._id);

  return (
    <section id={anchorId ?? undefined} className="bg-npa-cream px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)]">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none text-npa-ink">{heading}</h2> : null}
          {lead ? <p className="mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty text-npa-muted">{lead}</p> : null}
          {items.length ? (
            <div className="mt-8 flex flex-col gap-5">
              {items.map((item) => (
                <div key={item.title} className="border-t border-[#D5CBB6] pt-[18px]">
                  <h3 className="m-0 text-[20px] font-semibold text-npa-ink">{item.title}</h3>
                  {item.detail ? <p className="mt-1 mb-0 text-npa-muted">{item.detail}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex flex-col gap-[18px] rounded-[24px] bg-white p-[clamp(18px,2.2cqw,28px)] shadow-[0_0_0_1px_#DDD5C4,0_24px_48px_-24px_rgba(43,43,43,.25)]">
          <div className="flex items-baseline justify-between gap-4">
            <strong className="text-[20px] font-semibold text-npa-ink">Find a facility</strong>
            <span className="text-[15px] text-[#6B665D]">Preview</span>
          </div>
          <svg viewBox="22 118 902 433" role="img" aria-label={club?.city ? `Nebraska district map with a pin on ${club.city}` : 'Nebraska district map'} className="block h-auto w-full">
            {FILLS.map((fill, index) => (
              <path key={fill + index} d={(SHAPES as Record<string, string>)[`p${index + 1}`]} fill={fill} stroke="#fff" strokeWidth="1.6" />
            ))}
            <g transform="translate(841.7 387.6)">
              <path d="M0 0C-26 -34 -34 -46 -34 -64A34 34 0 0 1 34 -64C34 -46 26 -34 0 0Z" fill="#1F1E1D" stroke="#fff" strokeWidth="5" />
              <circle cy="-64" r="13" fill="#F4EEE1" />
            </g>
          </svg>
          {club?.name ? (
            <div className="flex items-center justify-between gap-4 rounded-xl px-[18px] py-4 shadow-[0_0_0_1px_var(--npa-line)]">
              <span>
                <strong className="block font-semibold">{club.name}</strong>
                <span className="text-[16px] text-npa-muted">
                  {[club.city, district?.name ? `${district.name} district` : null].filter(Boolean).join(', ')}
                </span>
              </span>
              <span className="flex-none rounded-lg bg-[#FBEDEF] px-2.5 py-1 text-[15px] font-semibold text-npa-red-dark">Host club</span>
            </div>
          ) : null}
          <a
            href="#host"
            className="cms-slot flex min-h-[58px] items-center gap-3 rounded-xl border-2 border-dashed border-[#CFC2A6] px-[18px] py-3 font-semibold no-underline"
          >
            <svg width="22" height="22" viewBox="0 0 20 20" stroke="#B3122E" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="flex-none">
              <path d="M4 10h12M10 4v12" />
            </svg>
            Your facility here
          </a>
        </div>
      </div>
    </section>
  );
}
