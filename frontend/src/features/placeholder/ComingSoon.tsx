import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/packages/tokens';
import { Button } from '@/src/components/Button';
import { Text } from '@/src/components/Text';

/** Temporary stand-in for screens that haven't been built yet, so navigation from Home works end to end. */
export function ComingSoon({ title, showBack = true }: { title: string; showBack?: boolean }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { space } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        maxWidth: 480,
        alignSelf: 'center',
        paddingTop: insets.top + space[6],
        paddingHorizontal: space[4],
        gap: space[3],
      }}
    >
      <Text variant="title" accessibilityRole="header">
        {title}
      </Text>
      <Text color="inkMuted">This screen is on its way.</Text>
      {showBack && (
        <Button
          variant="ghost"
          label="Back to home"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
        />
      )}
    </View>
  );
}
