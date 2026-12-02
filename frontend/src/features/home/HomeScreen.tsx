import { useRouter } from 'expo-router';
import { Crown, Guitar, Microphone, Play, Sparkle, Users, VinylRecord, type Icon } from 'phosphor-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { formatTimeLeft, msUntil } from '@/packages/game/format';
import { useTheme } from '@/packages/tokens';
import { AvatarChip } from '@/src/components/AvatarChip';
import { Button } from '@/src/components/Button';
import { DailyCard } from '@/src/components/DailyCard';
import { PlaylistCard } from '@/src/components/PlaylistCard';
import { LEDGE_DEPTH } from '@/src/components/press';
import { Text } from '@/src/components/Text';

import { countryName } from './countryName';
import { mockDailies, mockMe, mockPlaylists, type MockDaily, type MockPlaylist } from './mockHome';
import { useNow } from './useNow';

const playlistIcons: Record<MockPlaylist['icon'], Icon> = {
  sparkle: Sparkle,
  vinyl: VinylRecord,
  microphone: Microphone,
  guitar: Guitar,
};

const dailyLabel = (daily: MockDaily) =>
  daily.scope === 'global' ? 'Global daily' : `${countryName(daily.countryCode ?? '')} daily`;

const MAX_CONTENT_WIDTH = 480;

export function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { space } = useTheme();
  const now = useNow(30_000);

  const soonestReset = Math.min(...mockDailies.map((d) => msUntil(d.resetsAt, now)));
  const playlistRows = pairs(mockPlaylists);

  return (
    <ScrollView
      contentContainerStyle={{
        width: '100%',
        maxWidth: MAX_CONTENT_WIDTH,
        alignSelf: 'center',
        paddingTop: insets.top + space[6],
        paddingBottom: space[6],
        paddingHorizontal: space[4],
        gap: space[6],
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Wordmark />
        <AvatarChip
          playerId={mockMe.id}
          nickname={mockMe.nickname}
          accessibilityLabel={`Your profile, ${mockMe.nickname}`}
          onPress={() => router.navigate('/profile')}
        />
      </View>

      <View style={{ gap: space[3] }}>
        <View style={{ flexDirection: 'row', gap: space[3] }}>
          <Button
            label="Start a party"
            icon={Crown}
            onPress={() => router.push('/party/new')}
            style={{ flex: 1, paddingHorizontal: space[2] }}
          />
          <Button
            variant="secondary"
            label="Join a party"
            icon={Users}
            onPress={() => router.push('/join')}
            style={{ flex: 1, paddingHorizontal: space[2] }}
          />
        </View>
        <Button variant="secondary" label="Play solo" icon={Play} onPress={() => router.push('/solo')} />
      </View>

      <Section
        title="Daily songs"
        accessory={
          <Text variant="caption" color="inkMuted" tabular>
            Resets in {formatTimeLeft(soonestReset)}
          </Text>
        }
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -space[4] }}
          contentContainerStyle={{
            gap: space[3],
            paddingHorizontal: space[4],
            paddingBottom: LEDGE_DEPTH,
          }}
        >
          {mockDailies.map((daily) => (
            <DailyCard
              key={daily.id}
              label={dailyLabel(daily)}
              songNumber={daily.songNumber}
              streakDays={daily.streakDays}
              onPress={() => router.push({ pathname: '/daily/[id]', params: { id: daily.id } })}
            />
          ))}
        </ScrollView>
      </Section>

      <Section title="Playlists" accessory={<SeeAll onPress={() => router.push('/playlists')} />}>
        <View style={{ gap: space[3] }}>
          {playlistRows.map((row) => (
            <View key={row[0].id} style={{ flexDirection: 'row', gap: space[3] }}>
              {row.map((playlist) => (
                <PlaylistCard
                  key={playlist.id}
                  name={playlist.name}
                  songCount={playlist.songCount}
                  icon={playlistIcons[playlist.icon]}
                  onPress={() =>
                    router.push({ pathname: '/playlists/[id]', params: { id: playlist.id } })
                  }
                  style={{ flex: 1 }}
                />
              ))}
              {row.length === 1 && <View style={{ flex: 1 }} />}
            </View>
          ))}
        </View>
      </Section>
    </ScrollView>
  );
}

function Wordmark() {
  const { type } = useTheme();
  const style = { ...type.title, fontFamily: type.displayL.fontFamily };
  return (
    <Text accessibilityRole="header" accessibilityLabel="WhatSongDis?" style={style}>
      WhatSongDis
      <Text color="grape" style={style}>
        ?
      </Text>
    </Text>
  );
}

function Section({ title, accessory, children }: { title: string; accessory?: ReactNode; children: ReactNode }) {
  const { space } = useTheme();
  return (
    <View style={{ gap: space[3] }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
        {accessory}
      </View>
      {children}
    </View>
  );
}

/** Ghost-style text link sized to the section header; keeps a 48px tall touch target via hitSlop. */
function SeeAll({ onPress }: { onPress: () => void }) {
  const { type } = useTheme();
  return (
    <Pressable accessibilityRole="link" onPress={onPress} hitSlop={12}>
      {({ pressed }) => (
        <Text color="grape" style={[type.bodyS, { fontFamily: type.button.fontFamily }, pressed && { opacity: 0.6 }]}>
          See all
        </Text>
      )}
    </Pressable>
  );
}

function pairs<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}
