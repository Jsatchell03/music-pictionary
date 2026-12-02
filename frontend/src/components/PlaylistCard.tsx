import type { Icon } from 'phosphor-react-native';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/packages/tokens';

import { Text } from './Text';

type PlaylistCardProps = {
  name: string;
  songCount: number;
  icon: Icon;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export function PlaylistCard({ name, songCount, icon: IconComponent, onPress, style }: PlaylistCardProps) {
  const { colors, space, radius, shadow, scheme } = useTheme();
  const songs = `${songCount} ${songCount === 1 ? 'song' : 'songs'}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${songs}`}
      onPress={onPress}
      style={({ pressed }) => [
        {
          padding: space[4],
          gap: space[4],
          borderRadius: radius.lg,
          backgroundColor: pressed ? colors.surfaceSunken : colors.surfaceRaised,
          borderWidth: 1,
          borderColor: colors.line,
        },
        scheme === 'light' && { boxShadow: shadow.card },
        style,
      ]}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: radius.md,
          backgroundColor: colors.grapeSoft,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <IconComponent size={24} weight="bold" color={colors.grape} />
      </View>
      <View style={{ gap: space[1] }}>
        <Text variant="heading" numberOfLines={1}>
          {name}
        </Text>
        <Text variant="bodyS" color="inkMuted" tabular>
          {songs}
        </Text>
      </View>
    </Pressable>
  );
}
