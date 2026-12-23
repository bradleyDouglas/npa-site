'use client';

import { useEffect } from 'react';

// Escape closes an open phone menu on every page, including the converted views.
export default function KeyboardNav() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const button = document.querySelector('button[aria-label="Menu"][aria-expanded="true"]');
      if (button instanceof HTMLButtonElement) button.click();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return null;
}
