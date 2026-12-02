import { FontDisplay, useFonts } from 'expo-font';

import { fontSources } from './fontSources';

const swapSources = Object.fromEntries(
  Object.entries(fontSources).map(([name, uri]) => [name, { uri, display: FontDisplay.SWAP }]),
);

/** Web: render immediately with fallback fonts and swap them in when loaded, for a fast first paint. */
export function useAppFonts(): boolean {
  useFonts(swapSources);
  return true;
}
