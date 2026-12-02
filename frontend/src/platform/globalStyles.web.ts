import { useEffect } from 'react';

import type { ColorTokens } from '@/packages/tokens';

const STYLE_ID = 'wsd-global';

// Keyboard focus ring from Design.md §10: 3px `focus` ring with a 2px gap. Mouse and touch focus stay clean.
const css = `
html, body { background: var(--wsd-surface); }
:focus { outline: none; }
:focus-visible { outline: 3px solid var(--wsd-focus); outline-offset: 2px; }
`;

/** Web: page background and focus ring follow the active token set. */
export function useGlobalStyles(colors: ColorTokens): void {
  useEffect(() => {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = css;
      document.head.appendChild(style);
    }
    const root = document.documentElement.style;
    root.setProperty('--wsd-surface', colors.surface);
    root.setProperty('--wsd-focus', colors.focus);
  }, [colors]);
}
