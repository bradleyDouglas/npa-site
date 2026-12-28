import type { ReactNode } from 'react';
import Link from 'next/link';
import { hrefFromLink, isExternalHref, type CmsLink } from '@/lib/cms';

type SiteLinkProps = {
  link?: CmsLink | null;
  className?: string;
  children?: ReactNode;
};

export function SiteLink({ link, className, children }: SiteLinkProps) {
  const href = hrefFromLink(link);
  const label = children ?? link?.label;
  if (!href || !label) return null;

  if (isExternalHref(href) || href.startsWith('#')) {
    return (
      <a className={className} href={href} rel={isExternalHref(href) ? 'noopener noreferrer' : undefined}>
        {label}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {label}
    </Link>
  );
}
