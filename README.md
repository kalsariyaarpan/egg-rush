# Egg Rush — Mobile App (Phase 1: UI with Mock Data)

This is the **first build phase** of Egg Rush: a React Native + TypeScript (Expo) app implementing all core screens with mock/in-memory data and full UI interactions and animations. Backend, admin dashboard, and sponsor dashboard are **not yet wired up** — that's planned for later phases.

## What's included

- **Splash** — animated logo intro
- **Login** — Email, Phone OTP, Google sign-in UI (all navigate to Home in this mock build)
- **Home** — stats, XP progress, login streak, live events carousel, daily missions preview, referral CTA
- **Egg (Tap) Screen** — core gameplay: tap to crack the egg, health bar, floating coin animation, squash/shake feedback, confetti + crack flash on break
- **Rewards Marketplace** — category filters (gift cards, vouchers, coupons, sponsored), redeem buttons gated by coin balance, animated Spin Wheel modal
- **Leaderboard** — Global / Country / State / Friends tabs, podium for top 3, rank trend arrows, season reset banner
- **Profile** — achievements list, referral dashboard (code, stats, social share buttons), premium upsell card
- **Settings** — preference toggles, account/support links, logout
- **Admin Preview** — placeholder metrics & quick-action list (full dashboard is a separate web app in a later phase)

## Tech

- Expo (React Native) + TypeScript
- React Navigation (native-stack + bottom-tabs)
- Centralized theme (`src/theme`) — dark, premium gradient-based UI
- `GameProvider` context (`src/hooks/useGameState.ts`) simulates tap rewards, leveling, missions, and spin wheel in-memory — swap this for real API/WebSocket calls later
- All sample content lives in `src/data/mockData.ts`

## Running locally

```bash
npm install
npm run start   # then press i / a / w for iOS / Android / Web
```

## Project structure

```
src/
  screens/        # one file per screen
  navigation/      # RootNavigator (stack) + MainTabs (bottom tabs)
  components/ui.tsx # shared primitives: ScreenBg, Card, StatPill, ProgressBar, etc.
  theme/           # colors, spacing, typography, gradients
  data/mockData.ts # all mock content
  hooks/useGameState.ts # in-memory game state + actions
  types/           # shared TS interfaces
```

## Next phases (not in this build)

1. **Backend**: NestJS services for auth (Firebase), egg/tap event ingestion, rewards engine, missions, referrals, leaderboard (Redis sorted sets + WebSocket gateway), reward marketplace + redemption, anti-cheat scoring.
2. **Admin dashboard**: web app for user/reward/coupon/event/mission/sponsor management + analytics.
3. **Sponsor dashboard**: campaign creation, coupon upload, impression/click/redemption tracking.
4. **Infra**: GCP Cloud Run services, Cloud SQL (Postgres), Memorystore (Redis), Cloud CDN/Storage, CI/CD (GitHub Actions → Cloud Run).
5. **Payments**: Razorpay/Stripe integration for premium membership & event passes.
6. **Real auth & API wiring**: replace `GameProvider` mock logic with API calls + WebSocket subscriptions.

Let's tackle these incrementally in follow-up iterations.
