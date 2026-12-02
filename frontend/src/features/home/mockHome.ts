// PLACEHOLDER data for building the UX before the backend exists. These shapes are stand-ins:
// once the API schema exists, replace them with the generated types from packages/api.

export type MockDaily = {
  id: string;
  scope: 'global' | 'country';
  /** ISO 3166 region code, only for country dailies. */
  countryCode?: string;
  songNumber: number;
  streakDays: number;
  resetsAt: string;
};

export type MockPlaylist = {
  id: string;
  name: string;
  songCount: number;
  icon: 'sparkle' | 'vinyl' | 'microphone' | 'guitar';
};

const nextUtcMidnight = (offsetHours = 0) => {
  const d = new Date();
  d.setUTCHours(24 + offsetHours, 0, 0, 0);
  return d.toISOString();
};

export const mockMe = { id: 'player_maya', nickname: 'MayaK' };

export const mockDailies: MockDaily[] = [
  { id: 'global-312', scope: 'global', songNumber: 312, streakDays: 5, resetsAt: nextUtcMidnight() },
  {
    id: 'us-104',
    scope: 'country',
    countryCode: 'US',
    songNumber: 104,
    streakDays: 0,
    resetsAt: nextUtcMidnight(5),
  },
];

export const mockPlaylists: MockPlaylist[] = [
  { id: 'pop-classics', name: 'Pop Classics', songCount: 50, icon: 'sparkle' },
  { id: '2000s-hits', name: '2000s Hits', songCount: 40, icon: 'vinyl' },
  { id: 'hip-hop-rnb', name: 'Hip-Hop & R&B', songCount: 35, icon: 'microphone' },
  { id: '90s-rock', name: '90s Rock', songCount: 45, icon: 'guitar' },
];
