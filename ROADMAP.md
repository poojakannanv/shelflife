# ShelfLife: Roadmap

**Start:** 30 November 2026.
**Way of working:** one GitHub issue per step, one branch per issue, merged through a pull request. No direct commits to `main` after the initial scaffold.

## Step 1: Repository setup
- [x] Scaffold folders, README, ROADMAP, CLAUDE.md, licence and .gitignore
- [ ] Create the GitHub repository and push the scaffold
- [ ] Open one issue for each step below

## Step 2: Monorepo and app scaffolds
- [ ] Turborepo with npm workspaces
- [ ] `apps/mobile`: Expo app with Expo Router, TypeScript and NativeWind
- [ ] `apps/web`: Next.js app with a `/api/health` route
- [ ] `packages/shared`: zod schemas for a pantry item
- [ ] First GitHub Actions workflow: lint and type-check on every pull request

## Step 3: Supabase and sign-in
- [ ] Create the Supabase project (free tier)
- [ ] Tables for pantry items, receipts and savings, with row level security
- [ ] Email magic-link sign-in in the mobile app

## Step 4: Pantry list
- [ ] Add, edit and delete items by hand
- [ ] Offline storage with expo-sqlite, synced to Supabase
- [ ] Sort by days left, with colour-coded expiry

## Step 5: Barcode scanning
- [ ] Barcode scanner with expo-camera
- [ ] Product lookup from Open Food Facts
- [ ] Unit tests for the lookup

## Step 6: Receipt scanning with AI
- [ ] Take or pick a receipt photo and send it to `/api/receipts/parse`
- [ ] Gemini Flash vision with zod-validated structured output, Groq as fallback
- [ ] Review screen to confirm items and dates before saving
- [ ] Rate limiting with Upstash Redis

## Step 7: Expiry reminders
- [ ] Local reminders with expo-notifications
- [ ] Daily expiry digest via Vercel Cron and Expo Push

## Step 8: Recipes and savings
- [ ] Recipe suggestions from items close to expiry (Gemini and TheMealDB)
- [ ] "Money saved" tracker and weekly digest

## Step 9: Testing
- [ ] Jest and React Native Testing Library for components
- [ ] Maestro flows for the main mobile journeys
- [ ] Playwright tests on the web build

## Step 10: DevOps
- [ ] Full GitHub Actions pipeline: lint, type-check, tests and build
- [ ] Vercel preview deployment for every pull request
- [ ] EAS Build (Android APK) and EAS Update
- [ ] Sentry, Dependabot and CodeQL

## Step 11: Polish
- [ ] Screenshots, live demo link and Expo Go QR code in the README
- [ ] WALKTHROUGH.md with design decisions and interview notes
- [ ] Add the project to the portfolio site and My_Projects.docx
