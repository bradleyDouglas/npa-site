import { PortableText, type PortableTextComponents } from 'next-sanity';
import type { RichText } from '@/sanity.types';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="m-0 mt-[18px] text-[20px] leading-[1.5] text-pretty">{children}</p>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === 'string' ? value.href : '';
      const external = href.startsWith('http');
      return (
        <a href={href} rel={external ? 'noopener noreferrer' : undefined}>
          {children}
        </a>
      );
    },
  },
};

export function PortableBody({ value, className }: { value?: RichText | null; className?: string }) {
  if (!value?.length) return null;
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}
