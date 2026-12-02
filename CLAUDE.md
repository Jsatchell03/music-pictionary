# WhatSongDis? — CLAUDE.md (root)

A social song-guessing game for iOS and the web (the same app, with every feature on both). A short clip of a song plays in stages (0.5s → 1s → 2s → 4s → 7s → 10s), players type the song, and the faster you get it, the more you score. It's a private, invite-only, non-commercial project built for friends and as a portfolio piece.

This file is the overview. **Read the CLAUDE.md in the area you're working in before writing code:**

| Area | Path | Stack | Covers |
|---|---|---|---|
| Frontend | `frontend/CLAUDE.md` | TypeScript + React (one Expo / React Native app, shipped to iOS and to the web via react-native-web) | iOS and web app, theme and components, audio playback |
| Backend | `backend/CLAUDE.md` | Python | API server, WebSockets/party rooms, Postgres/Redis, workers, catalog pipeline, deploy |

> Adjust the paths above if the repo layout changes. Keep this file short: details belong in the area files.

---

## Goals (in priority order)

1. **Fastest possible start.** First app open → hearing a clip in a friend's party in **≤ 30s**. No sign-up, no permission prompts before the first screen, no emails.
2. **Party mode is the growth engine.** Joining by QR / 4-letter code / link has to be frictionless, including from a phone browser with no install.
3. **Friendly competition.** Every daily song and every playlist has a leaderboard (Friends / Country / Global).
4. **Portfolio quality.** Real-time sync, low-latency audio, fuzzy search, tests and full CI/CD. The code should show strong engineering.

## Non-goals (don't build these)

- Public App Store release, monetization, ads.
- Licensed full-track playback.
- Chat/messaging, groups (the only social unit is the friends list).
- "Log in with Spotify".

---

## Product at a glance

- **Round engine** (shared by every mode): staged clip reveal → typed guess with autocomplete ("Song — Artist") → a wrong guess or Skip unlocks the next stage → score = stage base points × speed factor.
- **Modes**
  - **Daily**: Global (00:00 UTC), Country (launch: USA, Spain; each resets at local midnight), Friends Daily (personal, built from all your friends' taste; resets at the player's local midnight). One attempt each, and each has its own streak. Missing a day resets the streak.
  - **Endless**: any playlist, 3 lives, best-session leaderboard per playlist.
  - **Party**: the host's device (phone or browser) is the speaker and plays every clip. Guests guess on their own devices (app or web). **Party Mix** builds the song pool from players' contributions: a contributor earns points when others guess their song, and everyone else gets a "whose song?" bonus guess.
- **Identity**: an anonymous device account on first open. An optional phone-number account (SMS) upgrades in place and is required for friends, leaderboards, Friends Daily, and creating or importing playlists.
- **Audio**: 30s previews from the Deezer API (the only audio source). Song metadata (title, artist, ISRC, artwork, explicit flag, popularity) is stored in our own catalog DB.

---

## Invariants (apply across frontend and backend)

These are easy to break by accident. Treat them as hard rules.

1. **The answer never reaches a client before the reveal.** No track ID, title, artwork, preview metadata that identifies the song, letter counts or blurred art. Clients get an opaque clip/stream reference only.
2. **Autocomplete searches the full catalog**, never just the current playlist, because a playlist-only search leaks the answer.
3. **Correctness is matched by "work"**, not exact track. Remasters, radio edits and features of the same song all count.
4. **Party timing is measured from the host's actual playback start**, corrected by each device's clock offset (NTP-style sync). Never measure from when a guest received a message. The server rejects guesses after the round closes.
5. **Private feedback.** In a party, correct/wrong shows only on the guesser's phone. Every player (host and guests) can see *who* has answered, but never *what* they answered or whether it was right.
6. **Nothing hard-codes a country.** Countries are database records (`draft` → `live` → `paused`), and adding one is an admin task with no app release or deploy. The same goes for stage lists and points, which come from round config. Never hard-code six stages.
7. **Gameplay reads from our catalog, not from Deezer search.** Deezer is called only by workers (seeding, imports, re-validation) and to fetch a fresh preview URL just before a round. Preview URLs are signed and expire, so store the Deezer track ID, never the preview URL. Stay under Deezer's request quota.
8. **Audio is never delayed.** The next clip is preloaded, and playback starts ≤ 300 ms after the stage starts. Animation follows audio, never the reverse. On iOS, audio plays with the silent switch on.
9. **Party scores never feed Global/Country leaderboards.** They live in party history and a friends "party wins" stat.
10. **Account gates:** friends (both sides), leaderboards, Friends Daily, and creating/importing playlists need an account. Playing a party, Daily or Endless never does. Never show the sign-up prompt at first open or before joining a party.
11. **Host leaving never ends the party.** Any player, on the app or the web, can be host. Host status passes to the earliest-joined player still in the party, immediately on "Leave" or after a 30s grace period for an accidental drop. The host can also hand host to any player: immediately in the lobby, at the end of the round during play. If the host leaves mid-round, that round restarts on the new host's device and its guesses are discarded. The party only ends if no players remain, and results so far are always saved.
12. **Privacy:** phone numbers are hashed for contact matching, and contacts are never uploaded without explicit permission.
13. **Deezer branding:** wherever Deezer's name or logo appears (for example a "Listen on Deezer" link on the reveal), follow Deezer's trademark guidelines.

---

## Architecture

```
iOS app (React Native / Expo, TS) ─┐
Web app (Expo web, TS)  ───────────┼── HTTPS REST + WebSocket ──► API server (Python)
                                   │                                ├─ Postgres: users, friends, playlists, songs, results, party history
                                   │                                ├─ Redis: party room state, pub/sub, leaderboards (sorted sets), daily cache
                                   │                                └─ Workers (Python): catalog seeding, preview re-validation, imports, daily scheduler
Audio: clients stream preview URLs straight from Deezer's CDN (fresh signed URL per round, preloaded)
Infra: Hetzner VPS · Docker Compose · nginx + certbot · Cloudflare DNS · GitHub Actions → GHCR → SSH deploy
Mobile builds: EAS → TestFlight (builds expire after 90 days, so ship at least monthly)
```

Join links: `whatsongdis.<domain>/p/ABCD` open the app if it's installed, and the web app otherwise.

---

## Roadmap

Work phase by phase, since each phase ships on its own. Don't build features from a later phase early, and don't add scaffolding for them unless the current work needs it.

| Phase | Scope |
|---|---|
| 0 — Spikes | Party clock sync, iOS audio preload latency, catalog seeding, Spotify public-playlist read, web guest join |
| 1 — Party MVP | Zero sign-up, round engine, Party mode, web guest join, Endless on curated playlists, Global Daily, catalog pipeline, minimal admin, CI/CD |
| 2 — Compete | Phone accounts, friends, leaderboards, Country Daily (+ add-a-country flow), Party Mix, sharing |
| 3 — Personalize | In-app playlist builder, public playlists + moderation, Deezer import, Friends Daily |
| 4 — Android | Android build, mixed iOS/Android parties |

**Current phase:** Phase 0 *(update this line as phases complete)*

---

## How to work in this repo

- **Two languages, one contract.** The frontend is TypeScript + React; the backend is Python. The backend owns the API and WebSocket contract (payloads, events, round config). Generate the frontend's TypeScript types from that contract rather than writing them by hand, so the two sides can't drift apart.
- **Tests:** scoring, answer matching, clock-offset correction, streak/reset logic and Friends Daily selection must be unit-tested. These are where silent bugs hurt the game most.
- **Time zones:** daily resets are per daily (UTC / country zone / player's zone). Store timestamps in UTC and convert at the edges. Never use the server's local time.
- **Copy:** the name is always written **WhatSongDis?**: one word, capital W, S and D, question mark included. UI copy is short, friendly and in sentence case.
- **Secrets** (API keys, SMS provider, DB credentials) live in environment variables or GitHub Actions secrets. Never commit them.
- **When unsure** about product behavior, ask rather than guess. Small reversible implementation choices are fine to make: make the call and note it in the PR.
