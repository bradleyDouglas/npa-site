type InPageNavItem = {
  _key?: string;
  label?: string | null;
  anchorId?: string | null;
};

export function InPageNav({ items }: { items?: InPageNavItem[] | null }) {
  const links = (items ?? []).filter((item) => item.label && item.anchorId);
  if (!links.length) return null;

  return (
    <nav aria-label="On this page" className="border-b border-[#EDE7DA] px-[clamp(12px,2.2cqw,32px)] py-2.5">
      <div className="mx-auto flex max-w-[1216px] flex-wrap justify-center gap-1 text-[16px] font-semibold">
        {links.map((item) => (
          <a
            key={item._key ?? item.anchorId}
            className="jl inline-flex min-h-11 items-center px-4"
            href={`#${item.anchorId}`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
