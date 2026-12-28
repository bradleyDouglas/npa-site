import PathCards from '@/components/league/PathCards';

type TimelineItem = {
  _key?: string;
  title?: string | null;
  text?: string | null;
  label?: string | null;
};

export function TimelineSection({
  heading,
  lead,
  items,
  look,
  tone,
  anchorId,
}: {
  heading?: string | null;
  lead?: string | null;
  items?: TimelineItem[] | null;
  look?: 'path' | 'steps' | null;
  tone?: 'plain' | 'cream' | 'pale' | 'charcoal' | 'red' | null;
  anchorId?: string | null;
}) {
  const steps = look === 'steps';
  const dark = steps && tone === 'charcoal';

  return (
    <section
      id={anchorId ?? undefined}
      className={`px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] ${dark ? 'bg-npa-charcoal text-npa-cream' : ''}`}
    >
      <div className="mx-auto max-w-[1216px]">
        <div className={steps ? '' : 'max-w-[760px]'}>
          {heading ? (
            <h2 className={`m-0 text-balance font-heading text-[clamp(38px,4.2cqw,60px)] font-bold uppercase leading-none ${dark ? 'text-npa-cream' : 'text-npa-ink'}`}>
              {heading}
            </h2>
          ) : null}
          {lead ? <p className={`mt-[18px] mb-0 text-[20px] leading-[1.5] text-pretty ${dark ? 'text-[#C9C3B6]' : 'text-npa-muted'}`}>{lead}</p> : null}
        </div>
        {steps ? (
          <ol className="mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-6 gap-y-8 p-0">
            {(items ?? []).map((item, index) => (
              <li key={item._key ?? item.title ?? index} className={`border-t-[3px] pt-[18px] ${dark ? 'border-npa-gold' : 'border-npa-red'}`}>
                <strong className={`font-heading text-[40px] leading-none ${dark ? 'text-[#E5B53C]' : 'text-npa-red'}`}>{item.label ?? String(index + 1)}</strong>
                {item.title ? <h3 className={`mt-2.5 mb-1 text-[20px] font-semibold ${dark ? 'text-npa-cream' : 'text-npa-ink'}`}>{item.title}</h3> : null}
                {item.text ? <p className={`m-0 ${dark ? 'text-[#C9C3B6]' : 'text-npa-muted'}`}>{item.text}</p> : null}
              </li>
            ))}
          </ol>
        ) : (
          <PathCards items={items} />
        )}
      </div>
    </section>
  );
}
