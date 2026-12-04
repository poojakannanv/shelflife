# ShelfLife

**Snap a receipt or scan a barcode, and never forget what is in the fridge again.**

AI reads your shopping and estimates use-by dates. ShelfLife reminds you before food goes off, suggests recipes using what is about to expire and shows how much money you have saved by wasting less.

Built by Pooja Kannan as a portfolio project.

**Status:** in development. See [ROADMAP.md](./ROADMAP.md).

## How it works

```
Phone camera (receipt photo / barcode)
      |
      v
Expo app (React Native) ---- offline pantry list in expo-sqlite
      |
      v
Next.js API on Vercel (rate-limited with Upstash)
      |
      +--> Gemini Flash vision (Groq fallback) -> zod-validated JSON items
      +--> Open Food Facts (barcode lookup)
      +--> TheMealDB (recipe ideas)
      |
      v
Supabase (Postgres, Auth, Storage)
      |
      +--> expo-notifications: reminders scheduled on the device
      +--> Vercel Cron: daily expiry digest via Expo Push
```

## Stack

| Layer | Choice |
|---|---|
| Mobile | Expo (React Native, TypeScript), Expo Router, NativeWind |
| Device features | expo-camera, expo-sqlite, expo-notifications |
| State | TanStack Query, Zustand |
| API | Next.js API routes on Vercel, Vercel Cron |
| Data and auth | Supabase (Postgres, Auth, Storage) |
| AI | Gemini Flash vision with structured output, Groq as fallback |
| Public data | Open Food Facts, TheMealDB |
| Testing | Jest, React Native Testing Library, Maestro, Playwright |
| DevOps | Turborepo, GitHub Actions, Vercel previews, EAS Build and EAS Update, Sentry, Dependabot, CodeQL |

## Project structure

```
apps/mobile/       Expo app (Android, iOS and web)
apps/web/          Next.js API routes and cron jobs
packages/shared/   Shared types, zod schemas and helpers
docs/              Screenshots
```

## Getting started

Needs Node.js 22.18 or later.

```bash
npm install          # installs every workspace from the repo root

npm run dev -w mobile    # Expo dev server (scan the QR code with Expo Go, or press w for web)
npm run dev -w web       # Next.js API on http://localhost:3000 (try /api/health)
```

Checks, run from the repo root with Turborepo:

```bash
npm run lint
npm run type-check
npm run test
```

The same three checks run in GitHub Actions on every pull request.

## Disclaimer

Educational project. Use-by dates estimated by AI are a guide only. Always check the date printed on the packaging.

## Licence

[MIT](./LICENSE)
