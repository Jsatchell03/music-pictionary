import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useTheme, type ColorTokens, type TypeStyle } from '@/packages/tokens';

export type TextProps = RNTextProps & {
  variant?: TypeStyle;
  color?: keyof ColorTokens;
  /** Tabular numbers for scores, times and ranks so they don't jitter. */
  tabular?: boolean;
};

/** Text set in one of the Design.md type styles, colored from a token. */
export function Text({ variant = 'body', color = 'ink', tabular, style, ...rest }: TextProps) {
  const theme = useTheme();
  return (
    <RNText
      style={[
        theme.type[variant],
        { color: theme.colors[color] },
        variant === 'overline' && { textTransform: 'uppercase' },
        tabular && { fontVariant: ['tabular-nums'] },
        style,
      ]}
      {...rest}
    />
  );
}
