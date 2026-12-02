# WhatSongDis? — Frontend CLAUDE.md
 
The frontend is **one Expo app written in TypeScript + React (React Native)** that ships to two targets with the same features:
 
| Target | How it ships | Notes |
|---|---|---|
| **iOS** (Android later) | EAS → TestFlight | Native audio, haptics, contacts |
| **Web** | Expo web build (react-native-web), static files served from the VPS | Full app in the browser: solo modes, hosting parties, accounts, leaderboards, playlists |
 
**Web is not a lite version.** Anything a player can do on iOS, they can do on the web: play Daily and Endless, host a party (the browser is the speaker), join one, sign in, add friends, see leaderboards, build and import playlists. A feature that can't work the same way in a browser needs a web fallback (see "Platform differences"), never a missing screen.
 
Read the root `CLAUDE.md` first for the product overview and the cross-cutting invariants. This file covers how the client is built.
 
**Visual design lives in `docs/Design.md`** (brand, tokens, component specs). Read it before writing any UI. If this file and Design.md disagree on a visual detail, Design.md wins.
 
---
 
## Layout
 
```
frontend/
├─ app/              Expo Router routes (file-based), shared by iOS and web
├─ src/
│  ├─ components/    Design.md components (Button, PlayButton, StageMeter, …)
│  ├─ features/      Screens and logic by area: round, party, daily, endless, social, playlists, account
│  └─ platform/      Platform-specific modules: audio, haptics, contacts, QR scanning, storage
│                    (`foo.ts` for native, `foo.web.ts` for web, same exported interface)
└─ packages/
   ├─ tokens/        Design tokens → `theme.ts`, generated from Design.md's JSON block
   ├─ api/           TypeScript types GENERATED from the backend's API/WebSocket schema + typed REST and WebSocket clients
   └─ game/          Pure TS logic: round/stage helpers, formatting (times, scores), party state reducer
```
 
> Adjust if the layout changes. Screens and components are written once for both targets. Platform differences live only in `src/platform/`, never as `Platform.OS` checks scattered through screens.
 
---
 
## Ground rules
 
1. **One codebase, two targets.** Every feature works on iOS and web. Test both before calling a feature done.
2. **The server is the authority.** Clients never decide whether a guess is correct, compute official scores, or decide when a round ends. They send guesses and render what the server says. Local values (score count-up, timers) are display only.
3. **Clients never know the answer before the reveal.** The client gets an opaque clip reference and a signed preview URL, nothing else. Don't log, persist or display preview URLs, and never show artwork or any hint before the reveal.
4. **Never hand-write API types.** Everything the backend sends or accepts comes from `packages/api`, generated from the backend's schema. If a type is missing, regenerate it. If the schema is wrong, the fix belongs in the backend.
5. **Nothing is hard-coded that the server provides:** countries (names shown with `Intl.DisplayNames` in the device locale), stage lists and points, rules presets, reset times. Never assume six stages or two countries.
6. **Tokens, not literals.** Colors, spacing, radius, type and shadows come from `packages/tokens`. The only literal color allowed is the white QR tile.
7. **Use the component names in Design.md exactly:** `Button`, `PlayButton`, `StageMeter`, `GuessInput`, `FeedbackBanner`, `DailyCard`, `PartyCode`, `LeaderboardRow`, `Tabs`, `AvatarChip`. Build them once and reuse them. Don't make one-off variants on screens.
---
 
## Platform differences
 
All of these sit behind one interface in `src/platform/`, with a native and a web implementation.
 
| Capability | iOS | Web |
|---|---|---|
| **Audio** | Native player, iOS audio session set to playback (plays with the silent switch on) | Web Audio API. Browsers block sound until a user gesture, so unlock audio on the player's first tap (e.g. "Play solo", "Join party", "Start") and keep the context alive |
| **Keep screen awake while hosting** | `expo-keep-awake` | Screen Wake Lock API, re-acquired when the tab becomes visible again |
| **Haptics** | `expo-haptics` | Vibration API where supported; silently do nothing elsewhere (iOS Safari) |
| **QR scanning** | Camera via Expo | Camera via `getUserMedia` + a JS QR decoder. Typing the 4-letter code is always offered too |
| **Find friends from contacts** | Contacts permission | Contact Picker API where supported; otherwise hide the contacts option and show invite link / nickname#tag instead |
| **Share** | Native share sheet | Web Share API, falling back to copy-to-clipboard |
| **Device identity (anonymous account)** | Secure storage | `localStorage` token. Make it clear in settings that clearing browser data loses an anonymous account (an account fixes this) |
 
When adding a feature that touches the device, add it here and in `src/platform/`.
 
---
 
## Audio
 
Audio speed is a core feature. Treat this section as hard requirements on both targets.
 
- **Only the speaker plays audio:** the player's own device in solo modes, the host's device in a party (phone or browser). Guest devices never play song audio during a party.
- **Preload before the round starts.** The server sends a fresh signed Deezer preview URL for each clip just before the round. Start downloading and decoding it immediately, so playback starts **≤ 300 ms** after a stage begins.
- **Signed URLs expire.** Use them right away and never store them. If playback fails, ask the server for a fresh URL rather than retrying the old one.
- **Stage playback** plays only the current stage's window (e.g. the first 0.5s of the clip window), then stops. Replaying the current stage is allowed. The clip window offset comes from the server. On web, decode the clip into an audio buffer so stage start and stop times are exact.
- **Audio first, animation second.** Never wait for an animation, a font or a network call to start sound. No UI sound effects while a clip plays.
- **Unknowns to settle in the audio spikes:** which native library to use (expo-audio vs react-native-track-player), whether Deezer's preview CDN allows the cross-origin fetch the Web Audio API needs (if not, fall back to an `<audio>` element and measure its latency), and real start latency on iOS Safari and Chrome.
---
 
## Party mode (real-time)
 
- **One WebSocket per party**, through the typed client in `packages/api`. Party state is a reducer in `packages/game` driven by server events, so it's shared by both targets and unit-tested.
- **Clock sync:** the client answers the server's time-sync pings immediately (no batching, no awaiting other work) and attaches its local timestamp to every guess. The server corrects for the offset. Never "fix" timing on the client.
- **Reconnect** within 5s automatically, then rebuild the screen from the server's state snapshot. Never trust stale local state after a reconnect. On web, also reconnect when the tab returns to the foreground.
- **Private feedback:** correct/wrong appears only on the guesser's own device. Every device shows *who* has answered (AvatarChip answered state), never what or whether it was right.
- **Host transfer:** any player, on iOS or web, can be host. The host can change at any time (host left, dropped for 30s, or handed off with "Make host").
  - On a host-change event, every device shows "<name> is now the host" and moves the crown.
  - The new host's device switches to the host screens, takes over audio and starts preloading. On web, if audio hasn't been unlocked yet, show a one-tap "Tap to start the music" prompt first.
  - If the change happened mid-round, the server restarts the round. Follow its state; don't continue the old round locally.
  - While the host is dropped, show "Waiting for host…" for up to 30s.
  - "Make host" appears only on the current host's device.
- **Hosting from a browser:** keep the screen awake, and warn the host that switching tabs or locking the phone can pause the music.
- **Party Mix:** in the lobby, a player with no songs is prompted to add as many songs as there are rounds. Only songs the server marks as playable can be added.
---
 
## Onboarding & accounts
 
- **First open → playing in ≤ 30s,** on iOS and web. First launch creates the anonymous account silently. The first screen is Home, led by "Start a party" / "Join a party" / "Play solo". No permission prompts, sign-up prompts or tutorials before that.
- **Join links** (`whatsongdis.<domain>/p/ABCD`) open the iOS app if it's installed, otherwise the web app straight to a nickname field and then the lobby, in **≤ 15s** from a QR scan. Keep the `p/:code` route stable.
- **Camera permission** is requested only when the player taps the QR scanner.
- **Account prompts** (phone + SMS) appear only when a player taps something that needs an account: adding a friend, opening a leaderboard, Friends Daily, creating or importing a playlist. After verifying, finish the action they were doing automatically. The same account works on iOS and web.
- **Anonymous players** see a "Create an account to compete with friends" card where a leaderboard would be, never an empty list.
- **Contacts** are read only after explicit permission, and only for "Find friends from contacts".
---
 
## Guessing & autocomplete
 
- Suggestions come from the server's search over the **full catalog**, never just the current playlist.
- Start after 2 characters and debounce lightly (~100–150 ms). Cancel stale requests so old results never overwrite new ones.
- Show up to 5 "Song — Artist" rows above the input. Titles and artists only, no artwork.
- Submitting sends the selected track ID. The server decides correctness, including alternate versions of the same song.
- On web: `inputmode="search"`, `enterkeyhint="go"`, and full keyboard support (arrow keys move through suggestions, Enter submits).
---
 
## Web specifics
 
- **Phone-first, but works on desktop:** single column, max content width 480, centered. No hover-only interactions. Visible 3px focus ring for keyboard users.
- **Fast first load:** people open it on party Wi-Fi. Keep the initial bundle small, split routes, and load fonts with `display=swap`.
- **No install prompts that block anything.** A small, dismissible "Get the iOS app" link is fine.
- Browser back/forward and refresh must work on every route, including mid-party (refresh reconnects to the party).
---
 
## Accessibility & motion
 
Follow Design.md §8–§10. In short: 48×48 minimum targets, 4.5:1 contrast, an `accessibilityLabel` on every icon-only button, announcements for correct/wrong and host changes, Dynamic Type up to 1.3× on game screens (browser zoom on web), and Reduce Motion (`prefers-reduced-motion` on web) drops confetti, shakes and bounces. Use `react-native-reanimated` for animation.
 
---
 
## Testing
 
- **Unit (Jest):** everything in `packages/game` (party reducer, stage helpers, formatting), the `src/platform/` interfaces with mocked implementations, and component logic.
- **Components (React Native Testing Library):** `GuessInput`, `StageMeter`, `FeedbackBanner`, `AvatarChip` states, host-change handling.
- **Web end-to-end (Playwright):** join link → nickname → lobby → guess; host a party from the browser → start → reveal; host change from web to web, against a local backend.
- **On real devices, every release:** an iPhone (app), iOS Safari and Chrome (web). Run the 30s first-open stopwatch test and measure audio start latency on each. Simulators and desktop browsers lie about audio timing.
---
 
## Builds & releases
 
- **iOS:** EAS → TestFlight. TestFlight builds expire after 90 days, so ship at least monthly.
- **Web:** `expo export` for web → static files deployed to the VPS by the same CI pipeline as the backend. Web updates ship on every deploy, so they can run ahead of the iOS build. Keep the API backward-compatible with the latest TestFlight build.
- Environment config (API base URL, WebSocket URL) comes from Expo config / env variables per environment. No secrets ship in either bundle.
---
 
## Copy
 
The name is always **WhatSongDis?**. UI copy is short, friendly, sentence case, verb-first buttons, at most one exclamation mark per screen (only on a win), and never blames the player. Examples and tone are in Design.md §2.
 