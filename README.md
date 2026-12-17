# MapCheck — Local Business Visibility Checker

A free, zero-login, WCAG 2.2 AA accessible web application helping local Indian shopkeepers, eateries, and housing societies check their Google Maps visibility and get plain-language fixes at **\$0/month**.

> Full documentation: [Product Requirements (docs/PRD.md)](./docs/PRD.md) · [System Architecture (docs/ARCHITECTURE.md)](./docs/ARCHITECTURE.md)

## Highlights
- **Neo-Brutalist Brand Mark & Home/Refresh Trigger:** Custom geometric pin-check logo ([BrandLogo.tsx](./src/components/common/BrandLogo.tsx), [icon.svg](./src/app/icon.svg)) that resets/returns cleanly to home from any state.
- **Light Mode Default + Dark Mode Toggle:** Starts in high-contrast daylight Light Mode by default (`localStorage` persisted when toggled to Dark Mode) with zero-flash pre-hydration initialization and WCAG AA/AAA verified contrast.
- **7 Languages + Browser Auto-Detect:** English, **Hinglish**, हिंदी, मराठी, தமிழ், తెలుగు, ಕನ್ನಡ — auto-picks starter language via `navigator.languages`, supports `?lang=` & `?ref=` campaign links, and provides native-script `speechSynthesis` **Listen** voice readouts.
- **Universal Input:** Works with `share.google`, `maps.app.goo.gl`, `goo.gl`, `g.co`, `g.page`, full `google.*/maps` URLs, WhatsApp share messages, or plain `"Shop Name + Area"` search.
- **Zero-AI Shopkeeper Toolkit:** Guided **1-fix-per-screen Fix-it Mode**, 1-tap **"Send steps to helper"** WhatsApp share, **30-day calendar reminder** (`Google Calendar` + `.ics` download), persistent completion & before/after score tracker (`localStorage`), **4-in-1 Shop Starter Kit** (Review, Directions, WhatsApp & Instagram QRs on A4), zero-AI **Review Themes** keyword counts, per-check *"Is this wrong?"* feedback (`/api/feedback`), 1,200+ combination shop descriptions, 4-photo shot checklist, printable counter Review QR poster (`qrcode`), competitor category comparison, copyable review replies, "Own this shop" claim link, and trust/scoring pages (`/privacy`, `/terms`, `/how-we-calculate`).
- **Commercial-Grade Backend:** `zod` schema validation, optional Upstash Redis free-tier rate limiting, `X-Request-Id` structured JSON logging, `/api/health` uptime endpoint, CSP/security headers, and `0` npm vulnerabilities.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local`:
- `USE_MOCK_DATA=true` — Keep `true` for `$0` simulated previews; set to `false` for live Google Places API (New) lookups.
- `GOOGLE_PLACES_API_KEY` — Google Places API (New) key (set a daily/monthly quota cap in Google Cloud Console).
- `GOOGLE_PLACES_INCLUDE_REVIEWS` — Optional (`true` by default). Set `false` to exclude review samples from Place Details (drops from `Enterprise + Atmosphere` `\$25/1k` to `Enterprise` `\$20/1k` beyond 1,000 free calls/month).
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` — Optional free-tier Upstash Redis for distributed serverless rate limiting.
- `RATE_LIMIT_SECRET` — Dedicated 32-byte random HMAC-SHA256 key (`openssl rand -hex 32`) for consistent rate-limit IP hashing when Upstash is enabled (fails fast at build/startup if missing alongside Upstash).
- `HEALTHCHECK_TOKEN` — Optional bearer token (`Authorization: Bearer ...` or `x-healthcheck-token`) to unlock diagnostic fields (`mode`, `rateLimiter`, `rateLimitSecretConfigured`, `scoringVersion`) on `GET /api/health` in production; public requests always receive `{ "status": "ok" }`.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
