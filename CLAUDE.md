# ShelfLife

Mobile food waste app for UK households: snap a receipt or scan a barcode, AI reads the items and estimates use-by dates, the app reminds you before food goes off and suggests recipes using what is about to expire. Portfolio project built from public knowledge and public APIs only.

## Stack

Turborepo monorepo. `apps/mobile`: Expo (React Native, TypeScript), Expo Router, NativeWind, expo-camera, expo-sqlite, expo-notifications, TanStack Query, Zustand. `apps/web`: Next.js API routes on Vercel, plus Vercel Cron. `packages/shared`: types, zod schemas and the API client. Supabase for Postgres, Auth and Storage. Gemini Flash vision for receipts with Groq as fallback; Open Food Facts and TheMealDB. Everything on free tiers, no card required.

## Conventions

- British English in all copy and docs. No em dashes.
- Conventional commit messages (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `test:`).
- Git author: Pooja Kannan <poojakannanv@gmail.com>.
- One issue per roadmap step, one branch per issue, merged by pull request. No direct commits to `main` after the initial scaffold.
- AI keys live only in `apps/web` server code and Vercel environment variables, never in the mobile app.
- Never commit `.env` values, signing keys or real receipts.
- See `ROADMAP.md` for the plan.

## Two-laptop workflow

Repo lives on a work laptop (feature work and commits) and a personal laptop (running and testing). GitHub is the sync point. Always `git pull` before editing and `git push` at the end of every session, even WIP.
