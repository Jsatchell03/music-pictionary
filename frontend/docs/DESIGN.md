# WhatSongDis? — Design.md
 
> Hand-off doc for any AI or developer building the WhatSongDis? frontend. Read top to bottom before writing UI code. Never hard-code a value that exists as a token.
 
# Part 1 — Brand book
 
 
WhatSongDis? is a social song-guessing game: a clip plays in stages (0.5s → 1s → 2s → 4s → 7s → 10s), you type the song, and the faster you get it the more you score. It is played solo (Daily, Endless) and in Party mode, where the host's device (phone or browser) is the speaker and everyone else guesses on their own device. Any player, on the iOS app or the web, can be host.
 
**The feel: clean and playful.** Think a bright game you can pick up in five seconds — cream backgrounds, chunky rounded type, candy-bright solid colors, buttons that physically press down, and little bursts of celebration when you get one right. Light theme is the default; a dark theme exists for late-night parties and must look just as good.
 
This part is the brand book. Exact token values are in **Part 2** and component rules in **Part 3**. Live previews of every component: https://claude.ai/artifact/Uuu9Vg5TZGL1rBHvcUaLKU
 
---
 
## 1. Principles
 
1. **Instantly playable.** The first screen leads with three big choices (Start a party / Join a party / Play solo). Nothing on screen should need explaining. If a screen needs a tooltip, redesign it.
2. **The clip is the hero.** During a round the play button, the stage meter and the guess box are the only things that matter. Everything else gets quieter.
3. **Speed is visible.** The stage meter, timer bar and score always show how fast you are going. Earlier stages = bigger, louder rewards.
4. **Celebrate, never shame.** Correct gets confetti, a score pop and a haptic. Wrong is a quick shake and "Not it — next clip unlocked", never a scary red screen.
5. **Private answers, shared fun.** In a party, a player's correct/wrong feedback appears only on their own phone. Every phone (host and guests) shows *who* has answered, never *what* or whether it was right.
6. **Big targets.** Players are typing fast, often standing up, at a party. Minimum touch target 48×48; primary buttons 56 tall.
## 2. Voice & copy
 
- Short, friendly, a little cheeky. Sentence case everywhere ("Join a party", not "Join A Party").
- Talk like a friend hosting game night: "Got it in 1 second. Show-off." / "Not it — here's a bit more." / "So close." / "Alex is now the host."
- Buttons start with a verb: "Play solo", "Join party", "Skip", "Share result", "Add everyone", "Make host".
- Numbers are the punchline: lead with the time and score ("0.5s · +1,000").
- No exclamation-mark spam: at most one per screen, and only on a win.
- Never blame the player for errors: "That code didn't work — check it and try again."
- The game name is always written **WhatSongDis?** — one word, capital W, S and D, question mark included.
## 3. Color
 
Values are in Part 2. Roles:
 
| Role | Tokens | Rule |
|---|---|---|
| Ground | `surface`, `surface-raised`, `surface-sunken` | Screens are `surface`; cards and inputs `surface-raised`; wells and tracks `surface-sunken`. |
| Text | `ink`, `ink-muted` | Titles and song names in `ink`; artist, time and meta in `ink-muted`. |
| Brand / action | `grape`, `grape-soft`, `on-grape` | One grape primary button per screen. The play button is always grape. |
| Reward | `sun`, `on-sun` | Current stage, streaks, Daily cards, 1st place, score pops. |
| Correct | `mint`, `mint-soft`, `on-mint`, `correct-ink` | Only for correct guesses and success. |
| Wrong | `coral`, `coral-soft`, `on-coral`, `wrong-ink` | Only for wrong guesses, lost lives, errors and Leave party. |
| Time | `sky` | Timer bar and playback progress. Never text. |
| Podium | `sun`, `silver`, `bronze` | Ranks 1–3. |
 
Rules:
- **Solid fills only.** No gradients, no glassmorphism, no glow effects.
- Text on a colored fill always uses its `on-*` token. Never put white text on `sun` or `mint`.
- Correct vs wrong is **never color alone**: mint always comes with a check icon + "Correct", coral with an X icon + a word. (Red/green color blindness is common.)
- Colorful elements are limited: a screen should show at most grape + one other accent, plus state colors when they fire.
- Dark theme: every token has a dark value. Switch the theme by swapping the whole token set, never by inverting colors. Album artwork is never tinted.
## 4. Typography
 
Two Google Fonts:
- **Fredoka** (`display` family) — rounded, chunky, friendly. Titles, buttons, scores, the party code, the stage labels. Weights 600 and 700.
- **Figtree** (`body` family) — clean and readable. Song titles in lists, body text, inputs, captions. Weights 500 and 700.
In React Native load them with `@expo-google-fonts/fredoka` and `@expo-google-fonts/figtree` (`useFonts`), and hold the splash screen until loaded.
 
Scale (exact values in Part 2): `display-xl` 56 (score on reveal, podium), `display-l` 40 (screen hero), `party-code` 48 letter-spaced (the 4-letter code), `title` 28, `heading` 20, `button` 18, `body` 17, `body-strong` 17, `body-s` 15, `caption` 13, `overline` 12 uppercase.
 
Rules:
- Scores, times and ranks use tabular numbers (`fontVariant: ['tabular-nums']`) so they don't jitter while counting up.
- Song names never truncate mid-word on the reveal screen; wrap to two lines. In lists, truncate with an ellipsis at one line.
- Respect Dynamic Type up to 1.3× (`maxFontSizeMultiplier={1.3}`) on game screens; uncapped on settings and lists.
## 5. Layout, spacing & shape
 
- **4-pt grid.** Use only the `space-*` tokens. Phone side margin `space-4` (16).
- **Shapes are soft.** Buttons and inputs `radius-md`, cards `radius-lg`, sheets and hero artwork `radius-xl`, stage pills / tabs / play button `radius-pill`. No sharp corners anywhere.
- **Chunky depth.** Primary and secondary buttons have a solid ledge underneath (`shadow-press`); on press the button moves down 4px and the ledge disappears. Cards use `shadow-card` in light theme and a 1px `line` border in dark.
- **One column.** Every screen is a single column on phones. Max content width 480 on the web, centered.
- **Thumb zone.** During a round, the guess input and Skip live in the bottom third of the screen, above the keyboard. The play button and stage meter sit in the top half.
- Safe areas are always respected (`react-native-safe-area-context`).
## 6. Iconography
 
- Use **Phosphor Icons** (`phosphor-react-native`), weight **bold**, 24px default, 20px inside chips, 32px for hero actions. Color comes from the text color token of where the icon sits.
- Core set: Play, Pause, SkipForward, Check, X, Heart (lives), Fire (streak), Trophy, Users (friends), Globe (global), MapPin (country), QrCode, ShareNetwork, MusicNotes, Crown (host).
- No emoji in UI chrome. Emoji appear only in the shareable result grid (🟩🟨⬛-style squares).
## 7. Logo
 
There is no logo yet. Until one exists, the wordmark is **WhatSongDis?** set in Fredoka 700 in `ink`, with the question mark in `grape`. Do not invent a symbol or mascot.
 
## 8. Motion
 
Motion makes the game feel alive, but never slows it down. Use `react-native-reanimated`.
 
| Moment | Motion | Duration |
|---|---|---|
| Button press | translateY 4px, ledge to 0 | 80ms in / 120ms out |
| Stage unlock | next pill fills left→right, small scale bounce 1 → 1.08 → 1 | 220ms, spring |
| Clip playing | `sky` progress fills the current pill in real time; play button pulses gently | live |
| Correct | mint banner slides up, score counts up, confetti burst (12–20 pieces in grape/sun/mint) | 400ms + 900ms confetti |
| Wrong | guess input shakes horizontally (3 shakes, 6px) and flashes `coral-soft` | 300ms |
| Reveal | artwork scales from 0.9 and fades in, then title, then points | staggered 60ms |
| Leaderboard change | rows reorder with a layout transition | 250ms |
| Host change | Crown icon moves to the new host's chip, toast "Alex is now the host" | 250ms |
| Screen change | native stack push / sheet slide; no custom page transitions | native |
 
- Default easing: `Easing.out(Easing.cubic)`; springs `damping: 14, stiffness: 180`.
- **Never animate anything that delays audio.** Sound starts the instant a stage begins; animation follows.
- Respect Reduce Motion (`useReducedMotion`): drop confetti, shakes and bounces; keep fades.
## 9. Sound & haptics
 
- Use `expo-haptics`. Correct → `notificationAsync(Success)`; wrong → `impactAsync(Light)`; stage unlock → `selectionAsync()`; podium → `notificationAsync(Success)` twice.
- UI sound effects are off by default (the song is the sound). Never play a UI sound while a clip is playing.
## 10. Accessibility
 
- Text contrast 4.5:1 minimum in both themes (3:1 for 24px+ text, icons and control borders). Every pair in Part 2 follows this; keep it that way when adding colors.
- Every icon-only button has an `accessibilityLabel` ("Play clip", "Skip to next stage").
- The stage meter announces "Stage 3 of 6, 2 seconds" to screen readers.
- Correct/wrong are announced with `AccessibilityInfo.announceForAccessibility`. So is a host change ("You're now the host").
- Focus ring on web: 3px `focus` ring with a 2px `surface` gap.
## 11. Key screens (what to build first)
 
1. **Home / first open** — top to bottom, one scrolling column:
   - Header row: wordmark on the left, the player's AvatarChip on the right (opens Profile).
   - Action buttons: "Start a party" (primary, Crown icon) and "Join a party" (secondary, Users icon) side by side at equal width, then "Play solo" (secondary, Play icon) full width below. `space-3` between buttons.
   - **Daily songs** section: `heading` title, with "Resets in 6h 14m" in `caption` / `ink-muted` on the right (the soonest reset among the dailies shown, tabular numbers). Below it a horizontal scroll row of DailyCards (Global, Country, Friends once live) that bleeds to the screen edges.
   - **Playlists** section: `heading` title with a "See all" text link in `grape` on the right. Below it a two-column grid of PlaylistCards, `space-3` gaps.
   - Sections are `space-6` apart. The bottom tab bar sits below (see Tabs).
2. **Round** — top: stage meter + round/score header; middle: the big play button inside the clip panel; bottom: guess input with autocomplete + Skip.
3. **Reveal** — artwork (`radius-xl`), song + artist, points in `display-xl`, time taken, "Listen on Deezer" link (following Deezer's trademark guidelines), Next.
4. **Party lobby (host)** — party code in `party-code`, QR, share link, live player list with avatar chips, rules preset chips, Start. Tapping any player's chip opens a sheet with "Make host".
5. **Party round (host screen)** — big stage meter, play state, "who has answered" avatars (no answers shown), running scoreboard.
6. **Party round (guest screen)** — the normal round layout plus a compact "who has answered" AvatarChip row under the stage meter. Guests never see the PlayButton; the host's device plays the audio.
7. **Podium** — 1st/2nd/3rd blocks in `sun`/`silver`/`bronze`, full scoreboard below, "Add everyone" and "Play again".
8. **Leaderboard** — tabs Friends / Country / Global, your row highlighted in `grape-soft`, sticky at the bottom if you're off-screen.
**Host change:** when host passes to another player (the host left, or handed off), every phone shows a toast "Alex is now the host" and the Crown moves to their chip. The new host's device (app or web) switches to the host screens (lobby controls, or the host round screen with automatic playback). On the web, if audio isn't unlocked yet, it first shows a one-tap "Tap to start the music" prompt. While waiting for a dropped host, every phone shows "Waiting for host…" in a `surface-sunken` banner for up to 30s.
 
## 12. Implementation notes (one Expo app for iOS and web)
 
- Build a single `theme.ts` exporting `light` and `dark` objects generated from the tokens in Part 2 (colors, `space`, `radius`, `type` styles). Choose with `useColorScheme()`, with a manual override in settings.
- Components take colors from the theme, never literals. Shadows: iOS `shadow*` props; Android `elevation` (for the press ledge, render a solid `View` underneath instead of a shadow so it looks the same on both).
- The web build is the same Expo app via react-native-web, so it uses the same `theme.ts` tokens and the same components. It is phone-first, with no hover-only interactions. Web players can host, so the web shows the host screens and "Make host" exactly like iOS.
- Name components exactly as in this guide: `Button`, `PlayButton`, `StageMeter`, `GuessInput`, `FeedbackBanner`, `DailyCard`, `PlaylistCard`, `PartyCode`, `LeaderboardRow`, `Tabs`, `AvatarChip`.
## 13. Don'ts
 
- No gradients, neon glows, or purple-to-blue backgrounds.
- No more than one primary (grape) button per screen.
- No red full-screen failure states.
- No answer hints anywhere before the reveal (no artwork blur, no letter counts).
- No tiny text under 13px.
- No custom fonts beyond Fredoka and Figtree.
---
 
# Part 2 — Tokens
 
## Color (light / dark)
 
| Token | Light | Dark | Usage |
|---|---|---|---|
| `surface` | `#FFF8EE` | `#17141F` | App background behind every screen. Warm cream in light, deep plum-black in dark. |
| `surface-raised` | `#FFFFFF` | `#221E2D` | Cards, sheets, the guess input, leaderboard rows. |
| `surface-sunken` | `#F4EBDD` | `#110E18` | Wells inside cards: locked stage pills track, empty states, tab bar track. |
| `line` | `#E7DCCB` | `#383146` | Hairlines, card borders, locked stage pills. Decorative only — never the only border on a control. |
| `line-strong` | `#8F8499` | `#7A7090` | Borders on inputs and secondary buttons (3:1+ on surface and surface-raised in both themes). |
| `ink` | `#1F1A2E` | `#F6F1FF` | Primary text and icons on surface, surface-raised and surface-sunken. |
| `ink-muted` | `#5E5670` | `#B3AAC6` | Secondary text: artist names, timestamps, captions. Legible (4.5:1+) on surface and surface-raised in both themes. |
| `grape` | `#7C4DFF` | `#9B7BFF` | Brand and primary action: primary buttons, the play button, unlocked stage pills, active tab, links. Text on it is on-grape. |
| `grape-soft` | `#ECE4FF` | `#2E2450` | Selected rows, the highlighted autocomplete suggestion, your own row on a leaderboard. |
| `on-grape` | `#FFFFFF` | `#14092E` | Text and icons on a grape fill. Never use plain white in dark theme. |
| `sun` | `#FFC83D` | `#FFC83D` | Highlight and reward: the current stage pill, streak flame, gold podium, Daily cards, score pops. Text on it is on-sun. |
| `on-sun` | `#2A1E00` | `#2A1E00` | Text and icons on a sun fill. |
| `mint` | `#22C993` | `#2ED9A1` | Correct-guess fill: the correct banner, check badges, a solved stage. Always paired with a check icon and the word Correct. Text on it is on-mint. |
| `on-mint` | `#062B1E` | `#062B1E` | Text and icons on a mint fill. |
| `mint-soft` | `#DDF8EE` | `#12352B` | Background for inline correct feedback. |
| `correct-ink` | `#0A7A55` | `#5BE3B5` | Correct-state text on surface, surface-raised or mint-soft. |
| `coral` | `#FF5C5C` | `#FF6B6B` | Wrong-guess and destructive fill: wrong banner, lost life, Leave party. Always paired with an X icon and a word. Text on it is on-coral. |
| `on-coral` | `#2E0505` | `#2E0505` | Text and icons on a coral fill. |
| `coral-soft` | `#FFE3E3` | `#3A1A1F` | Background for inline wrong feedback and error messages. |
| `wrong-ink` | `#C21F2E` | `#FF8A8A` | Wrong-state and error text on surface, surface-raised or coral-soft. |
| `sky` | `#3DB4FF` | `#4DBBFF` | Time and info: the round timer bar, the playback progress inside the current stage, info notes. Non-text only. |
| `silver` | `#C9C3D6` | `#8C849F` | Second place on the podium and rank badge 2. |
| `bronze` | `#E39A5B` | `#C98149` | Third place on the podium and rank badge 3. |
| `focus` | `#7C4DFF` | `#B79CFF` | Keyboard / web focus ring: 3px ring with a 2px surface gap. |
| `scrim` | `rgba(31,26,46,0.45)` | `rgba(0,0,0,0.6)` | Behind bottom sheets and modals. |
 
## Type
 
Fonts (Google Fonts): `display` = Fredoka, SF Pro Rounded, system-ui, sans-serif · `body` = Figtree, system-ui, -apple-system, sans-serif
 
| Style | Family | Size / line | Weight | Letter-spacing |
|---|---|---|---|---|
| `display-xl` | display | 56px / 56px | 700 | — |
| `display-l` | display | 40px / 44px | 700 | — |
| `party-code` | display | 48px / 52px | 700 | 0.12em |
| `title` | display | 28px / 32px | 600 | — |
| `heading` | display | 20px / 26px | 600 | — |
| `button` | display | 18px / 22px | 600 | — |
| `body` | body | 17px / 24px | 500 | — |
| `body-strong` | body | 17px / 24px | 700 | — |
| `body-s` | body | 15px / 20px | 500 | — |
| `caption` | body | 13px / 18px | 600 | — |
| `overline` | body | 12px / 16px | 700 | 0.08em |
 
## Spacing
 
| Token | Value | Usage |
|---|---|---|
| `space-1` | `4px` | Icon-to-label gap, gap between stage pills. |
| `space-2` | `8px` | Inside chips and badges, between stacked lines of a row. |
| `space-3` | `12px` | Between list rows, between buttons in a group. |
| `space-4` | `16px` | Card padding, screen side margin on phones. |
| `space-5` | `20px` | Padding inside large cards and sheets. |
| `space-6` | `24px` | Between sections on a screen. |
| `space-8` | `32px` | Above and below hero elements (play button, score). |
| `space-12` | `48px` | Top breathing room on reveal and podium screens. |
 
## Radius
 
| Token | Value | Usage |
|---|---|---|
| `radius-sm` | `8px` | Badges, small chips, autocomplete suggestion highlight. |
| `radius-md` | `14px` | Inputs, buttons, leaderboard rows. |
| `radius-lg` | `20px` | Cards and the clip panel. |
| `radius-xl` | `28px` | Bottom sheets (top corners), hero cards, album artwork on reveal. |
| `radius-pill` | `999px` | Stage pills, tabs, avatar chips, the play button. |
 
## Shadow
 
| Token | Value | Usage |
|---|---|---|
| `shadow-press` | `0 4px 0 0 rgba(31,26,46,0.22)` | The chunky ledge under primary and secondary buttons. On press it drops to 0 and the button moves down 4px. |
| `shadow-card` | `0 1px 0 rgba(31,26,46,0.06), 0 8px 24px rgba(31,26,46,0.08)` | Raised cards and the guess input on light theme. In dark theme use a 1px line border instead. |
| `shadow-sheet` | `0 -8px 32px rgba(31,26,46,0.18)` | Bottom sheets and the autocomplete dropdown. |
 
### Machine-readable tokens
 
```json
{
  "name": "WhatSongDis?",
  "version": 1,
  "color": {
    "themes": [
      {
        "id": "light",
        "name": "Light"
      },
      {
        "id": "dark",
        "name": "Dark"
      }
    ],
    "tokens": [
      {
        "name": "surface",
        "value": {
          "light": "#FFF8EE",
          "dark": "#17141F"
        },
        "usage": "App background behind every screen. Warm cream in light, deep plum-black in dark."
      },
      {
        "name": "surface-raised",
        "value": {
          "light": "#FFFFFF",
          "dark": "#221E2D"
        },
        "usage": "Cards, sheets, the guess input, leaderboard rows."
      },
      {
        "name": "surface-sunken",
        "value": {
          "light": "#F4EBDD",
          "dark": "#110E18"
        },
        "usage": "Wells inside cards: locked stage pills track, empty states, tab bar track."
      },
      {
        "name": "line",
        "value": {
          "light": "#E7DCCB",
          "dark": "#383146"
        },
        "usage": "Hairlines, card borders, locked stage pills. Decorative only — never the only border on a control."
      },
      {
        "name": "line-strong",
        "value": {
          "light": "#8F8499",
          "dark": "#7A7090"
        },
        "usage": "Borders on inputs and secondary buttons (3:1+ on surface and surface-raised in both themes)."
      },
      {
        "name": "ink",
        "value": {
          "light": "#1F1A2E",
          "dark": "#F6F1FF"
        },
        "usage": "Primary text and icons on surface, surface-raised and surface-sunken."
      },
      {
        "name": "ink-muted",
        "value": {
          "light": "#5E5670",
          "dark": "#B3AAC6"
        },
        "usage": "Secondary text: artist names, timestamps, captions. Legible (4.5:1+) on surface and surface-raised in both themes."
      },
      {
        "name": "grape",
        "value": {
          "light": "#7C4DFF",
          "dark": "#9B7BFF"
        },
        "usage": "Brand and primary action: primary buttons, the play button, unlocked stage pills, active tab, links. Text on it is on-grape."
      },
      {
        "name": "grape-soft",
        "value": {
          "light": "#ECE4FF",
          "dark": "#2E2450"
        },
        "usage": "Selected rows, the highlighted autocomplete suggestion, your own row on a leaderboard."
      },
      {
        "name": "on-grape",
        "value": {
          "light": "#FFFFFF",
          "dark": "#14092E"
        },
        "usage": "Text and icons on a grape fill. Never use plain white in dark theme."
      },
      {
        "name": "sun",
        "value": {
          "light": "#FFC83D",
          "dark": "#FFC83D"
        },
        "usage": "Highlight and reward: the current stage pill, streak flame, gold podium, Daily cards, score pops. Text on it is on-sun."
      },
      {
        "name": "on-sun",
        "value": {
          "light": "#2A1E00",
          "dark": "#2A1E00"
        },
        "usage": "Text and icons on a sun fill."
      },
      {
        "name": "mint",
        "value": {
          "light": "#22C993",
          "dark": "#2ED9A1"
        },
        "usage": "Correct-guess fill: the correct banner, check badges, a solved stage. Always paired with a check icon and the word Correct. Text on it is on-mint."
      },
      {
        "name": "on-mint",
        "value": {
          "light": "#062B1E",
          "dark": "#062B1E"
        },
        "usage": "Text and icons on a mint fill."
      },
      {
        "name": "mint-soft",
        "value": {
          "light": "#DDF8EE",
          "dark": "#12352B"
        },
        "usage": "Background for inline correct feedback."
      },
      {
        "name": "correct-ink",
        "value": {
          "light": "#0A7A55",
          "dark": "#5BE3B5"
        },
        "usage": "Correct-state text on surface, surface-raised or mint-soft."
      },
      {
        "name": "coral",
        "value": {
          "light": "#FF5C5C",
          "dark": "#FF6B6B"
        },
        "usage": "Wrong-guess and destructive fill: wrong banner, lost life, Leave party. Always paired with an X icon and a word. Text on it is on-coral."
      },
      {
        "name": "on-coral",
        "value": {
          "light": "#2E0505",
          "dark": "#2E0505"
        },
        "usage": "Text and icons on a coral fill."
      },
      {
        "name": "coral-soft",
        "value": {
          "light": "#FFE3E3",
          "dark": "#3A1A1F"
        },
        "usage": "Background for inline wrong feedback and error messages."
      },
      {
        "name": "wrong-ink",
        "value": {
          "light": "#C21F2E",
          "dark": "#FF8A8A"
        },
        "usage": "Wrong-state and error text on surface, surface-raised or coral-soft."
      },
      {
        "name": "sky",
        "value": {
          "light": "#3DB4FF",
          "dark": "#4DBBFF"
        },
        "usage": "Time and info: the round timer bar, the playback progress inside the current stage, info notes. Non-text only."
      },
      {
        "name": "silver",
        "value": {
          "light": "#C9C3D6",
          "dark": "#8C849F"
        },
        "usage": "Second place on the podium and rank badge 2."
      },
      {
        "name": "bronze",
        "value": {
          "light": "#E39A5B",
          "dark": "#C98149"
        },
        "usage": "Third place on the podium and rank badge 3."
      },
      {
        "name": "focus",
        "value": {
          "light": "#7C4DFF",
          "dark": "#B79CFF"
        },
        "usage": "Keyboard / web focus ring: 3px ring with a 2px surface gap."
      },
      {
        "name": "scrim",
        "value": {
          "light": "rgba(31,26,46,0.45)",
          "dark": "rgba(0,0,0,0.6)"
        },
        "usage": "Behind bottom sheets and modals."
      }
    ]
  },
  "type": {
    "fonts": [],
    "families": {
      "display": "\"Fredoka\", \"SF Pro Rounded\", system-ui, sans-serif",
      "body": "\"Figtree\", system-ui, -apple-system, sans-serif"
    },
    "groups": [
      {
        "name": "Display",
        "family": "display",
        "styles": [
          {
            "name": "display-xl",
            "fontSize": "56px",
            "lineHeight": "56px",
            "fontWeight": 700
          },
          {
            "name": "display-l",
            "fontSize": "40px",
            "lineHeight": "44px",
            "fontWeight": 700
          },
          {
            "name": "party-code",
            "fontSize": "48px",
            "lineHeight": "52px",
            "fontWeight": 700,
            "letterSpacing": "0.12em"
          },
          {
            "name": "title",
            "fontSize": "28px",
            "lineHeight": "32px",
            "fontWeight": 600
          },
          {
            "name": "heading",
            "fontSize": "20px",
            "lineHeight": "26px",
            "fontWeight": 600
          },
          {
            "name": "button",
            "fontSize": "18px",
            "lineHeight": "22px",
            "fontWeight": 600
          }
        ]
      },
      {
        "name": "Text",
        "family": "body",
        "styles": [
          {
            "name": "body",
            "fontSize": "17px",
            "lineHeight": "24px",
            "fontWeight": 500
          },
          {
            "name": "body-strong",
            "fontSize": "17px",
            "lineHeight": "24px",
            "fontWeight": 700
          },
          {
            "name": "body-s",
            "fontSize": "15px",
            "lineHeight": "20px",
            "fontWeight": 500
          },
          {
            "name": "caption",
            "fontSize": "13px",
            "lineHeight": "18px",
            "fontWeight": 600
          },
          {
            "name": "overline",
            "fontSize": "12px",
            "lineHeight": "16px",
            "fontWeight": 700,
            "letterSpacing": "0.08em"
          }
        ]
      }
    ]
  },
  "spacing": {
    "tokens": [
      {
        "name": "space-1",
        "value": "4px",
        "usage": "Icon-to-label gap, gap between stage pills."
      },
      {
        "name": "space-2",
        "value": "8px",
        "usage": "Inside chips and badges, between stacked lines of a row."
      },
      {
        "name": "space-3",
        "value": "12px",
        "usage": "Between list rows, between buttons in a group."
      },
      {
        "name": "space-4",
        "value": "16px",
        "usage": "Card padding, screen side margin on phones."
      },
      {
        "name": "space-5",
        "value": "20px",
        "usage": "Padding inside large cards and sheets."
      },
      {
        "name": "space-6",
        "value": "24px",
        "usage": "Between sections on a screen."
      },
      {
        "name": "space-8",
        "value": "32px",
        "usage": "Above and below hero elements (play button, score)."
      },
      {
        "name": "space-12",
        "value": "48px",
        "usage": "Top breathing room on reveal and podium screens."
      }
    ]
  },
  "radius": {
    "tokens": [
      {
        "name": "radius-sm",
        "value": "8px",
        "usage": "Badges, small chips, autocomplete suggestion highlight."
      },
      {
        "name": "radius-md",
        "value": "14px",
        "usage": "Inputs, buttons, leaderboard rows."
      },
      {
        "name": "radius-lg",
        "value": "20px",
        "usage": "Cards and the clip panel."
      },
      {
        "name": "radius-xl",
        "value": "28px",
        "usage": "Bottom sheets (top corners), hero cards, album artwork on reveal."
      },
      {
        "name": "radius-pill",
        "value": "999px",
        "usage": "Stage pills, tabs, avatar chips, the play button."
      }
    ]
  },
  "shadow": {
    "tokens": [
      {
        "name": "shadow-press",
        "value": "0 4px 0 0 rgba(31,26,46,0.22)",
        "usage": "The chunky ledge under primary and secondary buttons. On press it drops to 0 and the button moves down 4px."
      },
      {
        "name": "shadow-card",
        "value": "0 1px 0 rgba(31,26,46,0.06), 0 8px 24px rgba(31,26,46,0.08)",
        "usage": "Raised cards and the guess input on light theme. In dark theme use a 1px line border instead."
      },
      {
        "name": "shadow-sheet",
        "value": "0 -8px 32px rgba(31,26,46,0.18)",
        "usage": "Bottom sheets and the autocomplete dropdown."
      }
    ]
  }
}
```
 
 
---
 
# Part 3 — Components
 
## Button
 
Chunky rounded buttons that physically press down: a solid ledge (`shadow-press`) sits under the button, and on press the button drops 4px and the ledge disappears.
 
### Variants
 
| Variant | Fill / text | Use |
|---|---|---|
| `primary` | `grape` / `on-grape` | The one main action on a screen: Start a party, Join party, Start, Next. **Max one per screen.** |
| `secondary` | `surface-raised` / `ink`, 2px `line-strong` border | Second choice: Join a party and Play solo (next to Start a party), Share result, Make host. |
| `reward` | `sun` / `on-sun` | Celebration actions: Play the Daily, Play again on the podium. |
| `danger` | `coral` / `on-coral` | Leave party, Remove friend. Always behind a confirm sheet. |
| `ghost` | transparent / `grape` text, no ledge | Low-key actions: Skip, Cancel, See all. |
 
### Specs
 
- Height 56 (`s` size: 44). Horizontal padding `space-6` (`s`: `space-4`). Radius `radius-md`.
- Label: `button` text style (Fredoka 600, 18). Sentence case, verb first. Optional 24px leading icon with `space-2` gap.
- Full-width on phones for primary actions at the bottom of a screen.
- Press: translateY 4 + ledge to 0 over 80ms, release 120ms. Fire `Haptics.selectionAsync()` on press.
- Disabled: `surface-sunken` fill, `ink-muted` text, no ledge. Don't disable to hide errors — explain instead.
- Web focus: 3px `focus` outline, 2px offset.
### Props (consumer provides)
 
`variant`, `size` (`m` | `s`), `label`, `icon?`, `onPress`, `disabled?`, `loading?` (replace label with a spinner, keep width).
 
## PlayButton
 
The giant round grape button that plays the current clip stage — the hero of the round screen.
 
- 112×112 circle (`radius-pill`), `grape` fill, `on-grape` Play icon at 44px, a 6px solid ledge underneath.
- Sits centered inside the clip panel (a `surface-raised` card, `radius-lg`), in the top half of the round screen, `space-8` above and below.
- **Playing state:** icon switches to a sound-wave / pause icon, and a soft `grape-soft` 10px halo pulses (scale 1 → 1.06, 900ms loop). The current stage pill in the StageMeter fills with `sky` in real time.
- Tapping again replays the current stage (allowed by the rules); it never unlocks the next stage — that's Skip or a wrong guess.
- Caption under it in `ink-muted`: "Tap to play · 0.5s" (updates per stage).
- On the **host's device in Party mode** (phone or browser) it is replaced by an automatic playback state (the host doesn't tap per stage); show the same circle with a progress ring in `sky`. When host passes to a new player, their device switches to this state.
- Audio starts the instant it's tapped (≤300ms). Animation must never wait for audio or delay it.
- `accessibilityLabel`: "Play clip, stage 2 of 6, 1 second".
## StageMeter
 
A row of six pills showing the clip stages (0.5s, 1s, 2s, 4s, 7s, 10s) — how much of the song you've heard and how many points are still on the table.
 
- Pill widths are **proportional to stage length** (roughly 1 : 2 : 4 : 8 : 14 : 20), so the meter itself shows that later stages give away much more of the song. Height 14, `radius-pill`, gap `space-1`.
- States: **done** (already heard) = `grape`; **current** = `sun`, with `sky` filling it left→right while the clip plays; **locked** = `line`.
- Labels under each pill in Fredoka 600, 13px, `ink-muted`; the current label in `ink`. Optional points row ("1000 · 800 · 600 …") on the host screen only.
- Unlock animation: the next pill turns `sun` with a 1 → 1.08 → 1 bounce (220ms spring) plus `Haptics.selectionAsync()`.
- On a correct guess, the pill where you got it flashes `mint` and gets a small check.
- Full width of the screen minus `space-4` margins on phones; larger (height 20) on the host's party screen.
- Screen readers: "Stage 3 of 6, 2 seconds, 600 points".
- Stage list and points are data from the round config — never hard-code six stages.
## GuessInput
 
The typed guess box with autocomplete — where every round is won.
 
- Height 56, `surface-raised`, 2px `line-strong` border, `radius-md`, Search icon + placeholder "Name that song…" in `ink-muted`. Focused: border `grape`.
- Pinned in the bottom third of the round screen, directly above the keyboard (`KeyboardAvoidingView`), with a ghost **Skip** button beside or under it.
- Auto-focus when a round starts so players can type immediately. `autoCorrect={false}`, `autoCapitalize="none"`, return key "Go".
- **Suggestions** appear after 2 characters in a dropdown **above** the input (so the keyboard never covers them): `surface-raised`, `radius-lg`, `shadow-sheet`, max 5 rows. Each row: song title in `body-strong` (matched letters bold), "— Artist" in `ink-muted` `body-s`. Highlighted row: `grape-soft`. Tap a row = submit that guess.
- **Wrong:** input shakes (3 × 6px, 300ms), flashes `coral-soft` with a `coral` border, clears, and the FeedbackBanner says "Not it — next clip unlocked". Light haptic.
- **Correct:** input locks and the FeedbackBanner takes over.
- Never show artwork or any hint in suggestions — titles and artists only.
- On web: same component, `inputmode="search"`, `enterkeyhint="go"`.
## FeedbackBanner
 
The instant result of a guess, shown only on the guesser's own phone.
 
| State | Look | Copy example |
|---|---|---|
| `correct` | `mint` fill, `on-mint` text, Check icon | "Correct! 1.2s" + points "+800" on the right |
| `wrong` | `coral-soft` fill, `wrong-ink` text, X icon | "Not it — next clip unlocked" |
| `waiting` | `surface-sunken`, `ink-muted` | "Locked in — waiting for the others" (party) |
| `lost` | `coral-soft`, `wrong-ink`, X icon | "Out of clips. It was…" → goes to reveal |
 
- `radius-lg`, padding `space-3` × `space-4`, Fredoka 600 18. Points in Fredoka 700 24, tabular numbers, counting up over 400ms.
- Correct slides up from the input (200ms) with a confetti burst (grape/sun/mint pieces) and a success haptic. Wrong appears for 1.2s, then hides.
- Always icon + word + color — never color alone.
- In Party mode, other players never see your banner. Every phone shows AvatarChips switching to the answered state instead.
## DailyCard
 
A bright card on the home screen for each daily song: Global, Country (USA / Spain, or whichever is live) and Friends.
 
- `sun` fill, `on-sun` text, `radius-lg`, padding `space-5`, chunky `shadow-press` ledge — it should look tappable and fun. Shown in a horizontal scroll row, ~168 wide.
- Content: overline ("GLOBAL DAILY", "US DAILY", "FRIENDS DAILY"), title in Fredoka 700 24 ("Song #312", tabular numbers), meta row with a Fire icon (20px) + streak ("5-day streak") in Figtree 700 15. The reset time lives in the Daily songs section header on Home, not on each card.
- **Played:** `surface-raised` with a `line` border, no ledge; meta shows the result in `correct-ink` ("Got it in 1s") or `ink-muted` ("Missed it"), and a Share button.
- **Locked (Friends Daily):** `surface-sunken`, `ink-muted`, Lock icon, "Add 2 more friends to unlock".
- Country names come from the API and are displayed with `Intl.DisplayNames` using `style: "short"` (so "US", "Spain"), which keeps the overline on one line; never hard-code a country.
- A streak of 0 shows "Start a streak", not "0-day streak".
## PlaylistCard

A tile for one playlist — the Playlists grid on Home and the full playlist list.

- `surface-raised`, 1px `line` border, `radius-lg`, padding `space-4`, `shadow-card` in light theme (border only in dark). No ledge — it's a list item, not a button.
- Content, stacked with `space-4` between: a 48×48 icon tile (`grape-soft` fill, `radius-md`) holding a 24px `grape` Phosphor icon; then the playlist name in `heading` (one line, ellipsis) and the song count ("50 songs", "1 song") in `body-s` / `ink-muted`, `space-1` apart.
- Pressed: fill switches to `surface-sunken`.
- Shown two per row with `space-3` gaps; an odd last card keeps half width.
- Icons are chosen per playlist (e.g. Sparkle, VinylRecord, Microphone, Guitar). No artwork — playlist covers could hint at the songs.
- `accessibilityLabel`: "Pop Classics, 50 songs".
## PartyCode
 
The join card on the host's lobby screen: the 4-letter code, a QR code and a share link — the most important growth surface in the app.
 
- `surface-raised` card, `radius-xl`, `shadow-card` (light) / `line` border (dark), padding `space-5`.
- Overline "PARTY CODE" in `ink-muted`; code in the `party-code` style (Fredoka 700, 48, letter-spacing 0.12em), uppercase, no ambiguous letters (the server avoids O/0, I/1).
- QR at least 104×104, **always dark modules on a pure white tile** (even in dark theme) with an 8px quiet zone, `radius-md` corners on the tile. This is the one place a literal white is allowed.
- Below the card: a secondary "Share invite link" button (ShareNetwork icon) and the live player list as AvatarChips.
- Tapping the code copies it ("Copied" toast) with a selection haptic.
- The code stays the same when host passes to another player.
- On the guest side, the code entry is 4 separate big boxes in the same style, auto-advancing, with uppercase keyboard.
## AvatarChip
 
A pill showing a player — used in the party lobby, the "who has answered" row and friend lists.
 
- Height 40, `radius-pill`, `surface-raised` with a `line` border. A 32px circle avatar with the player's initials (Fredoka 700) on one of four fills — `grape`, `sun`, `mint`, `coral` — picked from a hash of the player id, with the matching `on-*` text. Nickname in Figtree 700 15.
- Optional tag after the name in `ink-muted` 12: "host" (with a Crown icon), "web", "you".
- **Answered state** (every phone, party round): background `mint-soft`, border `mint`, small Check on the avatar. It shows *that* they answered, never *what* or whether it was correct.
- **Make host** (host's device only, app or web): tapping any other player's chip opens a bottom sheet with a secondary "Make host" button. Web players can be made host like anyone else. When host changes, the Crown and "host" tag move to the new host's chip.
- Disconnected: 50% opacity + "reconnecting…" tag. A dropped host shows "Waiting for host…" instead.
- Chips wrap in a row with `space-2` gaps; past 8 players, collapse to "+3".
- No photos in v1 — initials only, so nothing needs uploading.
## Tabs
 
A segmented pill control for switching views in place — mainly the leaderboard's **Friends / Country / Global**.
 
- Track: `surface-sunken`, `radius-pill`, 4px padding. Each tab 40 tall, Fredoka 600 16, `ink-muted`, optional 18px icon (Users, MapPin, Globe).
- Active tab: `surface-raised` pill with `shadow-card`, text `ink`. The pill slides between tabs (200ms).
- Friends is always first and the default.
- 2–4 tabs only; for more, use a list screen.
- Not for primary navigation — the app's bottom tab bar is a separate component, `BottomTabBar` (Home, Leaderboard, Profile with House, Trophy and User icons). It looks the same on every platform and width: `surface-raised` with a 1px `line` top border, `space-2` padding above and below (plus the bottom safe area), and items laid out across the same 480 max-width column as the content. Each item is at least 48 tall, with a 24px icon above a Figtree 700 13 label and a `space-1` gap. `grape` marks the active icon and label, `ink-muted` the rest. Labels always sit below the icon, never beside it.
## LeaderboardRow
 
One player on a leaderboard (daily songs, playlists, streaks, the party scoreboard).
 
- `surface-raised`, `line` border, `radius-md`, padding `space-3` × `space-4`, rows `space-2` apart.
- Left: rank badge (32 circle, Fredoka 700). Ranks 1–3 use `sun`, `silver`, `bronze` with `on-sun` text; others `surface-sunken` with `ink`.
- Middle: nickname (Figtree 700) and a sub-line in `ink-muted` caption ("Got it in 0.5s", "12-day streak").
- Right: score in Fredoka 700 20, tabular numbers.
- **Your row:** `grape-soft` fill, `grape` border, "(you)" after the name. If you're off-screen, your row sticks to the bottom of the list.
- Row reordering animates with a layout transition (250ms) on the live party scoreboard.
- Anonymous players see a "Create an account to compete with friends" card instead of the list — never an empty list.
## Reference CSS (live previews)
 
The CSS used by the live previews. Variable names match the tokens (`--grape`, `--space-4`, `--font-display`, …).
 
```css
@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Figtree:wght@500;700&display=swap");
 
body { margin: 0; background: var(--surface); color: var(--ink); font-family: var(--font-body); font-size: 17px; line-height: 24px; }
.wsd-row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; padding: var(--space-4); }
.wsd-col { display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-4); max-width: 380px; }
.wsd-num { font-variant-numeric: tabular-nums; }
 
/* Button */
.wsd-btn { font-family: var(--font-display); font-weight: 600; font-size: 18px; line-height: 22px; height: 56px; padding: 0 var(--space-6); border-radius: var(--radius-md); border: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); box-shadow: var(--shadow-press); transition: transform 80ms, box-shadow 80ms; }
.wsd-btn:active, .wsd-btn.is-pressed { transform: translateY(4px); box-shadow: none; }
.wsd-btn:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
.wsd-btn-primary { background: var(--grape); color: var(--on-grape); }
.wsd-btn-secondary { background: var(--surface-raised); color: var(--ink); border: 2px solid var(--line-strong); }
.wsd-btn-reward { background: var(--sun); color: var(--on-sun); }
.wsd-btn-danger { background: var(--coral); color: var(--on-coral); }
.wsd-btn-ghost { background: transparent; color: var(--grape); box-shadow: none; height: 48px; padding: 0 var(--space-4); }
.wsd-btn-s { height: 44px; font-size: 16px; padding: 0 var(--space-4); }
.wsd-btn[disabled] { background: var(--surface-sunken); color: var(--ink-muted); box-shadow: none; cursor: default; }
 
/* PlayButton */
.wsd-play { width: 112px; height: 112px; border-radius: 56px; background: var(--grape); color: var(--on-grape); border: 0; display: grid; place-items: center; box-shadow: 0 6px 0 0 rgba(31,26,46,0.22); }
.wsd-play svg { width: 44px; height: 44px; }
.wsd-play.is-playing { box-shadow: 0 0 0 10px var(--grape-soft), 0 6px 0 0 rgba(31,26,46,0.22); }
.wsd-play-label { font-family: var(--font-display); font-weight: 600; font-size: 15px; color: var(--ink-muted); text-align: center; margin-top: var(--space-3); }
 
/* StageMeter */
.wsd-stages { display: flex; gap: var(--space-1); align-items: center; }
.wsd-stage { height: 14px; border-radius: 7px; background: var(--line); position: relative; overflow: hidden; }
.wsd-stage.is-done { background: var(--grape); }
.wsd-stage.is-current { background: var(--sun); }
.wsd-stage.is-current .wsd-stage-fill { position: absolute; inset: 0 auto 0 0; background: var(--sky); border-radius: 7px; }
.wsd-stage-labels { display: flex; gap: var(--space-1); font-family: var(--font-display); font-weight: 600; font-size: 13px; color: var(--ink-muted); margin-top: var(--space-1); }
.wsd-stage-labels span { text-align: left; }
.wsd-stage-labels .is-current { color: var(--ink); }
 
/* GuessInput */
.wsd-input { display: flex; align-items: center; gap: var(--space-2); height: 56px; padding: 0 var(--space-4); background: var(--surface-raised); border: 2px solid var(--line-strong); border-radius: var(--radius-md); font-size: 17px; color: var(--ink); }
.wsd-input.is-focused { border-color: var(--grape); }
.wsd-input.is-wrong { border-color: var(--coral); background: var(--coral-soft); }
.wsd-input .ph { color: var(--ink-muted); }
.wsd-suggest { background: var(--surface-raised); border-radius: var(--radius-lg); box-shadow: var(--shadow-sheet); padding: var(--space-2); border: 1px solid var(--line); }
.wsd-suggest-item { padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); }
.wsd-suggest-item.is-active { background: var(--grape-soft); }
.wsd-suggest-item b { font-weight: 700; }
.wsd-suggest-item .artist { color: var(--ink-muted); font-size: 15px; }
 
/* FeedbackBanner */
.wsd-banner { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); font-family: var(--font-display); font-weight: 600; font-size: 18px; }
.wsd-banner svg { width: 28px; height: 28px; flex: none; }
.wsd-banner .pts { margin-left: auto; font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
.wsd-banner-correct { background: var(--mint); color: var(--on-mint); }
.wsd-banner-wrong { background: var(--coral-soft); color: var(--wrong-ink); }
.wsd-banner-wait { background: var(--surface-sunken); color: var(--ink-muted); }
 
/* DailyCard */
.wsd-daily { background: var(--sun); color: var(--on-sun); border-radius: var(--radius-lg); padding: var(--space-5); width: 168px; box-shadow: var(--shadow-press); display: flex; flex-direction: column; gap: var(--space-2); }
.wsd-daily .over { font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.wsd-daily .ttl { font-family: var(--font-display); font-weight: 700; font-size: 24px; line-height: 28px; }
.wsd-daily .meta { font-size: 15px; display: flex; align-items: center; gap: var(--space-1); }
.wsd-daily.is-done { background: var(--surface-raised); color: var(--ink); border: 2px solid var(--line); box-shadow: none; }
.wsd-daily.is-done .meta { color: var(--correct-ink); font-weight: 700; }
.wsd-daily.is-locked { background: var(--surface-sunken); color: var(--ink-muted); box-shadow: none; }
 
/* PlaylistCard */
.wsd-playlist { background: var(--surface-raised); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-4); box-shadow: var(--shadow-card); }
.wsd-playlist:active { background: var(--surface-sunken); }
.wsd-playlist-icon { width: 48px; height: 48px; border-radius: var(--radius-md); background: var(--grape-soft); color: var(--grape); display: grid; place-items: center; }
.wsd-playlist .name { font-family: var(--font-display); font-weight: 600; font-size: 20px; line-height: 26px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wsd-playlist .count { font-size: 15px; line-height: 20px; color: var(--ink-muted); }

/* PartyCode */
.wsd-code { background: var(--surface-raised); border-radius: var(--radius-xl); padding: var(--space-5); display: flex; gap: var(--space-5); align-items: center; box-shadow: var(--shadow-card); border: 1px solid var(--line); }
.wsd-code .over { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-muted); }
.wsd-code .code { font-family: var(--font-display); font-weight: 700; font-size: 48px; line-height: 52px; letter-spacing: .12em; color: var(--ink); }
.wsd-qr { width: 104px; height: 104px; border-radius: var(--radius-md); background: #FFFFFF; padding: 8px; box-sizing: border-box; flex: none; }
 
/* AvatarChip */
.wsd-chip { display: inline-flex; align-items: center; gap: var(--space-2); height: 40px; padding: 0 var(--space-3) 0 4px; border-radius: 20px; background: var(--surface-raised); border: 1px solid var(--line); font-size: 15px; font-weight: 700; }
.wsd-av { width: 32px; height: 32px; border-radius: 16px; display: grid; place-items: center; font-family: var(--font-display); font-weight: 700; font-size: 15px; }
.wsd-av-grape { background: var(--grape); color: var(--on-grape); }
.wsd-av-sun { background: var(--sun); color: var(--on-sun); }
.wsd-av-mint { background: var(--mint); color: var(--on-mint); }
.wsd-av-coral { background: var(--coral); color: var(--on-coral); }
.wsd-chip.is-answered { background: var(--mint-soft); border-color: var(--mint); }
.wsd-chip .tag { font-size: 12px; color: var(--ink-muted); font-weight: 600; }
 
/* Tabs */
.wsd-tabs { display: inline-flex; background: var(--surface-sunken); border-radius: var(--radius-pill); padding: 4px; gap: 4px; }
.wsd-tab { height: 40px; padding: 0 var(--space-4); border-radius: 20px; display: inline-flex; align-items: center; gap: var(--space-1); font-family: var(--font-display); font-weight: 600; font-size: 16px; color: var(--ink-muted); }
.wsd-tab.is-active { background: var(--surface-raised); color: var(--ink); box-shadow: var(--shadow-card); }
 
/* LeaderboardRow */
.wsd-lb { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); background: var(--surface-raised); border-radius: var(--radius-md); border: 1px solid var(--line); }
.wsd-lb.is-me { background: var(--grape-soft); border-color: var(--grape); }
.wsd-rank { width: 32px; height: 32px; border-radius: 16px; display: grid; place-items: center; font-family: var(--font-display); font-weight: 700; font-size: 15px; background: var(--surface-sunken); color: var(--ink); font-variant-numeric: tabular-nums; }
.wsd-rank-1 { background: var(--sun); color: var(--on-sun); }
.wsd-rank-2 { background: var(--silver); color: var(--on-sun); }
.wsd-rank-3 { background: var(--bronze); color: var(--on-sun); }
.wsd-lb .name { font-weight: 700; flex: 1; }
.wsd-lb .sub { color: var(--ink-muted); font-size: 13px; font-weight: 600; }
.wsd-lb .score { font-family: var(--font-display); font-weight: 700; font-size: 20px; font-variant-numeric: tabular-nums; }
```
 