# WhatSongDis? frontend

One Expo app (React Native + react-native-web) for iOS and web. Read `CLAUDE.md` and `docs/DESIGN.md` first.

```sh
pnpm install
pnpm web        # web dev server
pnpm ios        # iOS simulator / Expo Go
pnpm tokens     # regenerate packages/tokens/theme.ts from docs/DESIGN.md
pnpm typecheck
```

Screens currently run on placeholder data (`src/features/*/mock*.ts`) until the backend API exists.
