import { sectionColor, sections, districts } from '@/lib/district-list';

const plain = { background: '#fff', color: 'var(--npa-muted)', boxShadow: '0 0 0 1px var(--npa-line), 0 1px 3px rgba(43,43,43,.05)' };

type PathItem = {
  title?: string | null;
  text?: string | null;
  label?: string | null;
};

const FALLBACK: PathItem[] = [
  {
    label: 'March 8 to April 25',
    title: 'District season',
    text: 'Weekly matches against teams from your own district. The top 1 to 3 teams in each division advance, based on district population.',
  },
  {
    label: 'May 15-16',
    title: 'Sectionals',
    text: 'Eight teams per division in each section, in two pools of four. Pool play is on day 1, and the semifinals and final are on day 2. Both finalists move on.',
  },
  {
    label: 'May 29-30, Omaha',
    title: 'State Championship',
    text: 'Eight teams per division, two from each section, in the same format.',
  },
];

function dotsFor(index: number) {
  if (index === 0) return { dots: districts.map((d) => sectionColor[d.section]), square: true };
  if (index === 1) return { dots: Array.from({ length: 32 }, (_, i) => sectionColor[sections[Math.floor(i / 8)]]), square: false };
  return { dots: Array.from({ length: 8 }, () => 'var(--npa-cream)'), square: false };
}

export default function PathCards({ items }: { items?: PathItem[] | null }) {
  const stages = items?.length ? items : FALLBACK;

  return (
    <>
      <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {stages.map((stage, index) => {
          const final = index === stages.length - 1;
          const { dots, square } = dotsFor(index);
          return (
            <div
              key={stage.title ?? index}
              className="flex flex-col gap-[22px] rounded-[20px] p-7"
              style={final ? { background: 'var(--npa-red)', color: '#FBEDEF' } : plain}
            >
              <div aria-hidden="true" className="flex h-[104px] flex-wrap content-end gap-2" style={{ maxWidth: square ? 188 : 210 }}>
                {dots.map((color, i) => (
                  <span key={i} className="h-[18px] w-[18px]" style={{ borderRadius: square ? 4 : '50%', background: color }} />
                ))}
              </div>
              <div>
                {stage.label ? <span className={`font-semibold ${final ? 'text-[#FBE6B4]' : 'text-npa-red'}`}>{stage.label}</span> : null}
                {stage.title ? (
                  <h3 className={`mt-0.5 mb-2 font-heading text-[34px] font-bold leading-[1.05] ${final ? 'text-white' : 'text-npa-ink'}`}>{stage.title}</h3>
                ) : null}
                {stage.text ? <p className="m-0">{stage.text}</p> : null}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 mb-0 text-[16px] text-[#6B665D]">Circles show the teams still playing in one division.</p>
    </>
  );
}
