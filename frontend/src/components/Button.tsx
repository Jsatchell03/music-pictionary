import type { Icon } from 'phosphor-react-native';
import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme, type ColorTokens } from '@/packages/tokens';

import { ledgeStyle } from './press';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'reward' | 'danger' | 'ghost';

type ButtonProps = {
  variant?: Variant;
  size?: 'm' | 's';
  label: string;
  icon?: Icon;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const fills: Record<Variant, { bg: keyof ColorTokens | null; fg: keyof ColorTokens }> = {
  primary: { bg: 'grape', fg: 'onGrape' },
  secondary: { bg: 'surfaceRaised', fg: 'ink' },
  reward: { bg: 'sun', fg: 'onSun' },
  danger: { bg: 'coral', fg: 'onCoral' },
  ghost: { bg: null, fg: 'grape' },
};

export function Button({
  variant = 'primary',
  size = 'm',
  label,
  icon: IconComponent,
  onPress,
  disabled = false,
  loading = false,
  style,
}: ButtonProps) {
  const { colors, space, radius, shadow } = useTheme();
  const fill = fills[variant];
  const fg: keyof ColorTokens = disabled ? 'inkMuted' : fill.fg;
  const hasLedge = variant !== 'ghost' && !disabled;
  const height = variant === 'ghost' ? 48 : size === 's' ? 44 : 56;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        {
          height,
          paddingHorizontal: size === 's' || variant === 'ghost' ? space[4] : space[6],
          borderRadius: radius.md,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: space[2],
          backgroundColor: disabled
            ? colors.surfaceSunken
            : fill.bg
              ? colors[fill.bg]
              : 'transparent',
        },
        variant === 'secondary' && !disabled && { borderWidth: 2, borderColor: colors.lineStrong },
        hasLedge && ledgeStyle(pressed, shadow.press),
        style,
      ]}
    >
      {loading ? (
        <View style={{ minWidth: 24 }}>
          <ActivityIndicator color={colors[fg]} />
        </View>
      ) : (
        <>
          {IconComponent && <IconComponent size={24} weight="bold" color={colors[fg]} />}
          <Text variant="button" color={fg} style={size === 's' && { fontSize: 16 }}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}
