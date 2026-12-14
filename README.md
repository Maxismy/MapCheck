# MapCheck — Local Business Visibility Checker

A free, zero-login, WCAG 2.2 AA accessible web application helping local Indian shopkeepers, eateries, and housing societies check their Google Maps visibility and get plain-language fixes at **\$0/month**.

> Full documentation: [Product Requirements (docs/PRD.md)](./docs/PRD.md) · [System Architecture (docs/ARCHITECTURE.md)](./docs/ARCHITECTURE.md)

## Highlights
- **Neo-Brutalist Brand Mark & Home/Refresh Trigger:** Custom geometric pin-check logo ([BrandLogo.tsx](./src/components/common/BrandLogo.tsx), [icon.svg](./src/app/icon.svg)) that resets/returns cleanly to home from any state.
- **Light Mode Default + Dark Mode Toggle:** Starts in high-contrast daylight Light Mode by default (`localStorage` persisted when toggled to Dark Mode) with zero-flash pre-hydration initialization and WCAG AA/AAA verified contrast.
- **6 Indian Languages:** English, हिंदी, मराठी, தமிழ், తెలుగు, ಕನ್ನಡ — including native-script `speechSynthesis` **Listen** voice readouts.
- **Universal Input:** Works with `share.google`, `maps.app.goo.gl`, `goo.gl`, `g.co`, `g.page`, full `google.*/maps` URLs, WhatsApp share messages, or plain `"Shop Name + Area"` search.
- **Zero-AI Shopkeeper Toolkit:** Persistent action checklist (`localStorage`), 1,200+ combination shop description generator per category/language, 4-photo shot checklist, printable counter Review QR poster (`qrcode`), copyable review replies, WhatsApp share, and PDF export.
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
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` — Optional free-tier Upstash Redis for distributed serverless rate limiting.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
