import type { ReactNode } from 'react';
import { SiteLink } from '@/components/cms/SiteLink';
import type { CmsCta } from '@/lib/cms';

const base =
  'inline-flex min-h-[52px] items-center justify-center rounded-lg px-[22px] text-[18px] font-semibold no-underline';

const looks = {
  primary:
    `${base} cms-primary bg-npa-red text-white shadow-[inset_0_0_0_1px_rgba(0,0,0,.18),inset_0_-2px_0_rgba(0,0,0,.08),0_1px_2px_rgba(0,0,0,.08)] hover:bg-[#980F27]`,
  secondary:
    `${base} cms-secondary bg-white text-[#33302D] shadow-[inset_0_0_0_1px_#D9D2C4,inset_0_-2px_0_rgba(0,0,0,.05),0_1px_2px_rgba(0,0,0,.05)] hover:bg-npa-pale`,
  outline:
    `${base} cms-outline bg-transparent text-white shadow-[inset_0_0_0_1px_#E79AA7] hover:bg-white/10`,
};

export function Button({ cta }: { cta: CmsCta }) {
  const look = cta.look === 'secondary' || cta.look === 'outline' ? cta.look : 'primary';
  return <SiteLink className={looks[look]} link={cta.link} />;
}

export function ButtonRow({ ctas, children }: { ctas?: CmsCta[] | null; children?: ReactNode }) {
  if (!ctas?.length && !children) return null;
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      {ctas?.map((cta, index) => <Button key={cta._key ?? index} cta={cta} />)}
      {children}
    </div>
  );
}

export const textLinkClass = 'font-semibold text-npa-red underline-offset-4 hover:text-npa-red-dark';
