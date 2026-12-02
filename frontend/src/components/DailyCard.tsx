import { Fire } from 'phosphor-react-native';
import { Pressable, View } from 'react-native';

import { useTheme } from '@/packages/tokens';

import { ledgeStyle } from './press';
import { Text } from './Text';

type DailyCardProps = {
  /** e.g. "Global daily", "Spain daily". Shown as an uppercase overline. */
  label: string;
  songNumber: number;
  streakDays: number;
  onPress: () => void;
};

export const DAILY_CARD_WIDTH = 168;

/** Unplayed daily: a bright `sun` card. Played and locked states come with the Daily flow. */
export function DailyCard({ label, songNumber, streakDays, onPress }: DailyCardProps) {
  const { colors, space, radius, shadow, type } = useTheme();
  const streak = streakDays > 0 ? `${streakDays}-day streak` : 'Start a streak';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}, song ${songNumber}, ${streak}`}
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: DAILY_CARD_WIDTH,
          minHeight: 136,
          padding: space[5],
          borderRadius: radius.lg,
          backgroundColor: colors.sun,
          justifyContent: 'space-between',
          gap: space[4],
        },
        ledgeStyle(pressed, shadow.press),
      ]}
    >
      <View style={{ gap: space[1] }}>
        <Text variant="overline" color="onSun">
          {label}
        </Text>
        <Text
          color="onSun"
          tabular
          style={{ fontFamily: type.displayL.fontFamily, fontSize: 24, lineHeight: 28 }}
        >
          Song #{songNumber}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[1] }}>
        <Fire size={20} weight="bold" color={colors.onSun} />
        <Text variant="bodyS" color="onSun" style={{ fontFamily: type.bodyStrong.fontFamily }}>
          {streak}
        </Text>
      </View>
    </Pressable>
  );
}
