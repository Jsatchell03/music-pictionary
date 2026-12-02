import { Pressable, View } from 'react-native';

import { useTheme, type ColorTokens } from '@/packages/tokens';

import { Text } from './Text';

type AvatarChipProps = {
  playerId: string;
  nickname: string;
  /** Small label after the name: "host", "web", "you". */
  tag?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
};

const avatarFills = [
  { bg: 'grape', fg: 'onGrape' },
  { bg: 'sun', fg: 'onSun' },
  { bg: 'mint', fg: 'onMint' },
  { bg: 'coral', fg: 'onCoral' },
] as const satisfies readonly { bg: keyof ColorTokens; fg: keyof ColorTokens }[];

/** Stable avatar color per player, so the same player looks the same on every phone. */
const fillFor = (playerId: string) => {
  let hash = 0;
  for (let i = 0; i < playerId.length; i++) hash = (hash * 31 + playerId.charCodeAt(i)) | 0;
  return avatarFills[Math.abs(hash) % avatarFills.length];
};

const initials = (nickname: string) => {
  const capitals = nickname.match(/[A-Z]/g);
  if (capitals && capitals.length >= 2) return capitals.slice(0, 2).join('');
  return nickname.slice(0, 2).toUpperCase();
};

export function AvatarChip({ playerId, nickname, tag, onPress, accessibilityLabel }: AvatarChipProps) {
  const { colors, space, radius, type } = useTheme();
  const fill = fillFor(playerId);

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel ?? nickname}
      style={{
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: space[2],
        paddingLeft: space[1],
        paddingRight: space[3],
        borderRadius: radius.pill,
        backgroundColor: colors.surfaceRaised,
        borderWidth: 1,
        borderColor: colors.line,
      }}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: radius.pill,
          backgroundColor: colors[fill.bg],
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text variant="bodyS" color={fill.fg} style={{ fontFamily: type.displayL.fontFamily }}>
          {initials(nickname)}
        </Text>
      </View>
      <Text variant="bodyS" style={{ fontFamily: type.bodyStrong.fontFamily }} numberOfLines={1}>
        {nickname}
      </Text>
      {tag && (
        <Text variant="overline" color="inkMuted" style={{ textTransform: 'none', letterSpacing: 0 }}>
          {tag}
        </Text>
      )}
    </Pressable>
  );
}
