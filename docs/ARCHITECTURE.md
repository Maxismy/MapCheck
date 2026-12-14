# MapCheck Architecture & Engineering Reference

## 1. Repository Layout

```text
Visible/
├── docs/
│   ├── ARCHITECTURE.md           # System design, request lifecycle, & security controls
│   └── PRD.md                    # Product Requirements Document (v1.0)
├── public/
│   └── ext-guard.js              # Pre-hydration theme initializer & extension attribute guard
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── check/route.ts    # POST /api/check — Zod-validated, rate-limited, traced
│   │   │   └── health/route.ts   # GET /api/health — runtime mode & limiter healthcheck
│   │   ├── error.tsx             # Global error boundary recovery UI
│   │   ├── globals.css           # Tailwind v4 tokens, light/dark themes, WCAG focus & print CSS
│   │   ├── icon.svg              # Neo-Brutalist brand icon (favicon & PWA)
│   │   ├── layout.tsx            # Root metadata, OpenGraph, ext-guard script
│   │   ├── manifest.ts           # PWA Web App Manifest
│   │   ├── not-found.tsx         # 404 fallback page
│   │   └── page.tsx              # Main SPA shell (Home scanner & Report view)
│   ├── components/
│   │   ├── common/
│   │   │   └── BrandLogo.tsx     # Brutalist SVG emblem + Home/Refresh link
│   │   ├── home/
│   │   │   ├── AppHeader.tsx     # Masthead, BrandLogo, 6-language bar, Light/Dark toggle
│   │   │   ├── SamplePresets.tsx # Interactive 4-tab live specimen sheet
│   │   │   └── ScannerForm.tsx   # Spotlight input bar + WCAG live status & guidance
│   │   └── report/
│   │       ├── ActionChecklist.tsx     # Ranked fixes with localStorage persistence
│   │       ├── CompetitorRadar.tsx     # Nearby rating & review median comparison
│   │       ├── ReportHero.tsx          # Score gauge, speech readout, WhatsApp/Maps/PDF actions
│   │       ├── ReportView.tsx          # 12-column editorial report layout
│   │       ├── ReviewToolsCard.tsx     # Local QR counter poster + copyable replies
│   │       ├── SectionMatrix.tsx       # Expandable 4-section checklist breakdown
│   │       ├── ShopDescriptionCard.tsx # 1,200+ template description + 4-photo guide
│   │       └── theme.ts                # Score-band styles & share URL builders
│   ├── lib/
│   │   ├── audit/                # scoring.ts, actions.ts, report.ts
│   │   ├── config/env.ts         # Typed runtime environment helpers
│   │   ├── content/              # i18n.ts, description-generator.ts, templates/{en,hi,mr,ta,te,kn}.ts
│   │   ├── maps/link-resolver.ts # Universal Google link parser + DNS fallback
│   │   ├── observability/        # Structured JSON logger with secret redaction
│   │   ├── providers/            # MockDataProvider ($0) & GooglePlacesProvider
│   │   ├── security/             # Upstash Redis + bounded in-memory rate limiter
│   │   ├── theme/use-theme.ts    # SSR-safe Light/Dark theme hook
│   │   └── utils/cn.ts           # clsx + tailwind-merge helper
│   ├── types/index.ts            # Shared TypeScript domain contracts
│   └── __tests__/                # Vitest suites (link-resolver, scoring, descriptions, security)
├── .env.example
├── eslint.config.mjs
├── next.config.ts                # CSP, security headers, Turbopack root
├── package.json
├── README.md
└── vitest.config.mjs
```

---

## 2. Request Lifecycle (`POST /api/check`)

1. **Validation:** `CheckRequestSchema` (`zod`) validates JSON body (`input` string `<= 2000` chars, optional `forceMock`).
2. **Rate Limiting:** `checkRateLimit` enforces `60 req/min` in Demo Mode and `10 req/hr` in Live Mode (Upstash Redis REST when configured, bounded in-memory Map fallback otherwise).
3. **Input Resolution (`resolveListingInput`):**
   - Plain text (`>= 3` chars, no URL) → `resolutionMethod: 'text_search'`.
   - Google URL / schemeless short link → `resolveMapsLink` expands up to 6 hops across `share.google`, `g.co`, `g.page`, `maps.app.goo.gl`, `goo.gl`, and `/share.google` / `/url` / `/kgs` paths, falling back to `8.8.8.8` / `1.1.1.1` DNS if local ISP DNS blackholes short links.
4. **Data Fetch (`PlacesDataProvider`):** `MockDataProvider` or `GooglePlacesProvider` fetches place details and nearby competitors using minimal `X-Goog-FieldMask` headers.
5. **Deterministic Audit:** `scoreListing` computes N/A-aware section scores and overall `0–100` score; `generateDeterministicActions` prioritizes 5–8 fixes.
6. **Response:** Returns `{ resolved, report }` with `Cache-Control: no-store` and `X-Request-Id` tracing header.

---

## 3. Security & Privacy Guardrails

- **SSRF Defense:** Strict Google domain allowlist (`GOOGLE_DOMAIN_PATTERN` + `SHORT_LINK_HOSTS`) checked on every redirect hop, plus `isPrivateOrReservedIpv4` validation on public-DNS resolutions.
- **HTTP Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- **Zero Secrets in Client:** All API keys stay strictly server-side; structured logs redact any `*key*`, `*token*`, `*secret*`, or `*authorization*` fields.

---

## 4. Theme & Pre-Hydration Pipeline (`public/ext-guard.js`)

- **Default Light Mode:** First-time visitors always start in Light Mode (`color-scheme: light`) for bright shopfront daylight legibility; `ext-guard.js` applies `.dark` before first paint only when `localStorage.getItem('mapcheck_theme') === 'dark'`.
- **Extension Attribute Guard:** Strips browser-extension-injected DOM attributes (`bis_skin_checked`, `bis_register`) prior to React hydration with a `4,000`-mutation cap and disconnects `1.5s` after `load`.

---

## 5. Core Dependencies

| Package | Role |
| --- | --- |
| `next` / `react` / `typescript` | App Router full-stack framework & strict typing |
| `tailwindcss` / `clsx` / `tailwind-merge` | Utility styling & conflict-free class composition (`cn`) |
| `lucide-react` | Accessible SVG icon pack |
| `qrcode` | Offline local QR data-URI generation for counter posters |
| `zod` | Runtime API request validation |
| `vitest` | Unit test runner (4 suites, 26 tests) |
