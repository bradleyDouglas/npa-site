import type { ReactNode } from 'react';

export function Soon({ children = 'Coming soon' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center whitespace-nowrap rounded-[14px] bg-[#FBE6B4] px-3 text-[15px] font-semibold text-npa-ink">
      {children}
    </span>
  );
}
