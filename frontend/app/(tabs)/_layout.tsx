import { Tabs } from 'expo-router';
import { House, Trophy, User, type Icon } from 'phosphor-react-native';

import { useTheme } from '@/packages/tokens';
import { BottomTabBar } from '@/src/components/BottomTabBar';

export default function TabLayout() {
  const { colors } = useTheme();
  const tabIcon =
    (IconComponent: Icon) =>
    ({ focused }: { focused: boolean }) => (
      <IconComponent size={24} weight="bold" color={focused ? colors.grape : colors.inkMuted} />
    );

  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.surface } }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon(House) }} />
      <Tabs.Screen name="leaderboard" options={{ title: 'Leaderboard', tabBarIcon: tabIcon(Trophy) }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tabIcon(User) }} />
    </Tabs>
  );
}
