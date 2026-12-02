import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { fontSources } from './fontSources';

SplashScreen.preventAutoHideAsync();

/** Native: hold the splash screen until the fonts are loaded (or fail), then render. */
export function useAppFonts(): boolean {
  const [loaded, error] = useFonts(fontSources);
  const ready = loaded || error != null;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  return ready;
}
