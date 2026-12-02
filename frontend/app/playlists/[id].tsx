import { useLocalSearchParams } from 'expo-router';

import { ComingSoon } from '@/src/features/placeholder/ComingSoon';

export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ComingSoon title={`Playlist ${id}`} />;
}
