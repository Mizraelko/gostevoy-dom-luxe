# gostevoy-dom-luxe

Monorepo powered by npm workspaces + Nx 17.

Apps
- apps/web: Next.js 14 (App Router), Tailwind, Tamagui UI
- apps/mobile: Expo SDK 51 (RN 0.74), Tamagui UI

Packages
- packages/ui: Tamagui 1.74 cross-platform UI
- packages/shared: shared types/utils

Requirements
- Node 20, npm

Quick start

1. Install deps
```bash
npm install
```

2. Dev (runs web and mobile)
```bash
npm run dev
```

Web: http://localhost:3000
Expo: follow terminal QR to open native app (or run iOS/Android/Web from Expo CLI)
