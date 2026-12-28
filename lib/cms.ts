export type CmsLink = {
  label?: string | null;
  kind?: 'internal' | 'path' | 'external' | null;
  path?: string | null;
  href?: string | null;
};

export type CmsCta = {
  _key?: string;
  look?: 'primary' | 'secondary' | 'outline' | null;
  link?: CmsLink | null;
};

export type CmsCard = {
  _key?: string;
  title?: string | null;
  text?: string | null;
  link?: CmsLink | null;
  comingSoon?: boolean | null;
};

export type CmsTone = 'plain' | 'cream' | 'pale' | 'charcoal' | 'red' | null | undefined;

export function hrefFromLink(link?: CmsLink | null) {
  if (!link) return null;
  if (link.kind === 'external') return link.href ?? null;
  return link.path ?? link.href ?? null;
}

export function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function shortDate(iso?: string | null) {
  if (!iso) return null;
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function portableParagraphs(value?: { children?: { text?: string | null }[] | null }[] | null) {
  return (value ?? [])
    .map((block) => (block.children ?? []).map((child) => child.text ?? '').join('').trim())
    .filter(Boolean);
}

export function splitOfferText(text?: string | null) {
  const value = text?.trim() ?? '';
  if (value.startsWith('Free')) {
    return { price: 'Free', note: value.slice(4).trim() };
  }
  const match = value.match(/^(\$\d+)\s+(.*)$/);
  if (match) return { price: match[1], note: match[2] };
  return { price: value, note: '' };
}
