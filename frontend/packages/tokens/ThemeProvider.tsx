import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { colors, radius, shadow, space, type, type ColorScheme, type ColorTokens } from './theme';

export type Theme = {
  scheme: ColorScheme;
  colors: ColorTokens;
  space: typeof space;
  radius: typeof radius;
  shadow: typeof shadow;
  type: typeof type;
};

const buildTheme = (scheme: ColorScheme): Theme => ({
  scheme,
  colors: colors[scheme],
  space,
  radius,
  shadow,
  type,
});

const ThemeContext = createContext<Theme>(buildTheme('light'));

/** Picks the light or dark token set from the device setting. A manual override comes with settings. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = useMemo(() => buildTheme(scheme), [scheme]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
