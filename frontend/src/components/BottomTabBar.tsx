import type { BottomTabBarProps } from 'expo-router/build/layouts/Tabs';
import { Pressable, View } from 'react-native';

import { useTheme } from '@/packages/tokens';

import { Text } from './Text';

const MAX_CONTENT_WIDTH = 480;

/**
 * The app's bottom tab bar (Home, Leaderboard, Profile). Rendered by us rather than the library so
 * it has one token-driven layout everywhere: icon above label, same spacing on iOS, phone browsers
 * and desktop. The library switches to beside-icon labels on wide screens and uses its own padding.
 */
export function BottomTabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { colors, space, type } = useTheme();

  return (
    <View
      style={{
        backgroundColor: colors.surfaceRaised,
        borderTopWidth: 1,
        borderTopColor: colors.line,
        paddingTop: space[2],
        paddingBottom: space[2] + insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <View
        role="tablist"
        style={{ flexDirection: 'row', width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const focused = index === state.index;
          const label = options.title ?? route.name;
          const color = focused ? colors.grape : colors.inkMuted;

          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };

          return (
            <Pressable
              key={route.key}
              role="tab"
              aria-selected={focused}
              accessibilityLabel={label}
              onPress={onPress}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              style={({ pressed }) => ({
                flex: 1,
                minHeight: 48,
                alignItems: 'center',
                justifyContent: 'center',
                gap: space[1],
                opacity: pressed ? 0.6 : 1,
              })}
            >
              {options.tabBarIcon?.({ focused, color, size: 24 })}
              <Text
                variant="caption"
                numberOfLines={1}
                style={{ color, fontFamily: type.bodyStrong.fontFamily }}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
