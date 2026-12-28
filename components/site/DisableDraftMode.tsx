'use client';

import { useVisualEditingEnvironment } from 'next-sanity/hooks';

export function DisableDraftMode() {
  const environment = useVisualEditingEnvironment();
  if (environment === 'presentation-iframe') return null;

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed right-4 bottom-4 z-50 rounded-lg bg-white px-4 py-2 text-[16px] font-semibold text-npa-ink shadow-[0_0_0_1px_var(--npa-line)]"
    >
      Disable preview
    </a>
  );
}
