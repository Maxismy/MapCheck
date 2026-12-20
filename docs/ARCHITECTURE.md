# MapCheck Architecture & Engineering Reference

## 1. Repository Layout

```text
Visible/
├── .github/
│   ├── dependabot.yml            # Weekly npm & GitHub Actions dependency updates
│   └── workflows/
│       ├── ci.yml                # CI: typecheck, lint, test, npm audit, build
│       └── uptime.yml            # Scheduled 2-hour live /api/health + mode monitor
├── docs/
│   ├── ARCHITECTURE.md           # System design, request lifecycle, & security controls
│   └── PRD.md                    # Product Requirements Document (v1.0)
├── public/
│   ├── ext-guard.js              # Pre-hydration theme initializer & extension attribute guard
│   ├── icon-192.png              # PWA standard icon (192x192)
│   ├── icon-512.png              # PWA standard + maskable icon (512x512)
│   └── sw.js                     # Minimal WebAPK Service Worker for Android share_target
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── check/route.ts    # POST /api/check — Zod-validated, dual-tier rate-limited, traced
│   │   │   ├── feedback/route.ts # POST /api/feedback — anonymous per-check calibration signal
│   │   │   └── health/route.ts   # GET /api/health — mode, limiter, secret status & scoringVersion
│   │   ├── guides/               # Step-by-step multilingual shopkeeper guides (/guides, /guides/[slug])
│   │   ├── create-listing/       # $0 client-side Create Google Listing wizard + Video Verification checklist
│   │   ├── how-we-calculate/     # Scoring weights, N/A rules, changelog & "what we can't see"
│   │   ├── privacy/              # Zero-account privacy policy, localStorage keys & Google attribution
│   │   ├── terms/                # Free utility terms of use & non-affiliation statement
│   │   ├── share/route.ts        # Android PWA share-target prefill 302 redirect (no auto-run)
│   │   ├── error.tsx             # Global error boundary recovery UI
│   │   ├── globals.css           # Tailwind v4 tokens, light/dark themes, WCAG focus & print CSS
│   │   ├── icon.svg              # Neo-Brutalist brand icon (favicon & PWA SVG)
│   │   ├── layout.tsx            # Root metadataBase, OpenGraph, Noto Sans fonts, ext-guard script
│   │   ├── manifest.ts           # PWA Web App Manifest (SVG + 192/512 PNG icons + share_target)
│   │   ├── opengraph-image.tsx   # Dynamic/build-time 1200x630 OpenGraph preview PNG (`next/og`)
│   │   ├── robots.ts             # Crawler directives allowing public pages & blocking /api/ + /share
│   │   ├── sitemap.ts            # XML sitemap covering /, /create-listing, /guides/*, /how-we-calculate, /privacy, /terms
│   │   ├── loading.tsx           # Skeleton loader fallback
│   │   ├── not-found.tsx         # 404 fallback page
│   │   └── page.tsx              # Main SPA shell (Home scanner, "?q=" prefill & Report view)
│   ├── instrumentation.ts        # Next.js server boot hook: fail-fast runtime env validation
│   ├── components/
│   │   ├── common/
│   │   │   ├── AeoToolkitSnippets.tsx # Shared AEO signals grid, 5-FAQ list & Schema JSON-LD disclosure
│   │   │   ├── BrandLogo.tsx     # Brutalist SVG emblem + Home/Refresh link
│   │   │   ├── PwaRegister.tsx   # Registers /sw.js WebAPK service worker in browser
│   │   │   ├── SiteFooter.tsx    # Unified legal, trust & navigation footer across pages
│   │   │   └── StaticPageShell.tsx # Shared layout frame for Trust & Methodology pages
│   │   ├── create/
│   │   │   ├── CreateListingWizard.tsx # Guided $0 new-listing builder, Readiness Meter & Video Checklist
│   │   │   ├── WizardDetailsCard.tsx   # Step 1 shop inputs, custom category/hours & anti-suspension linter
│   │   │   └── WizardSetupPackCard.tsx # Step 3 description, FAQs, Schema JSON-LD & WhatsApp helper pack
│   │   ├── home/
│   │   │   ├── AppHeader.tsx     # Masthead, BrandLogo, 7-language bar, Light/Dark toggle
│   │   │   ├── SamplePresets.tsx # Interactive 4-tab live specimen sheet
│   │   │   └── ScannerForm.tsx   # Spotlight input bar + WCAG live status & create-listing CTA
│   │   └── report/
│   │       ├── ActionChecklist.tsx     # Checklist + Fix-it Mode, helper WhatsApp & 30-day reminder
│   │       ├── AeoReadinessCard.tsx    # Zero-AI AEO score, 5 FAQs & Schema.org JSON-LD snippet
│   │       ├── CompetitorRadar.tsx     # Nearby rating, gap goals, Review Themes & review highlights
│   │       ├── ReportHero.tsx          # Score gauge, local progress delta, claim link, speech & share
│   │       ├── ReportView.tsx          # 12-column editorial report layout
│   │       ├── ReviewToolsCard.tsx     # Review QR poster, 4-QR Starter Kit, WhatsApp link & replies
│   │       ├── SectionMatrix.tsx       # Expandable 4-section checklist + per-check feedback button
│   │       ├── ShopDescriptionCard.tsx # 1,200+ template description + 4-photo guide
│   │       └── theme.ts                # Score-band styles & WhatsApp/Maps share URL builders
│   ├── lib/
│   │   ├── audit/                # scoring-config.ts (SCORING_VERSION=2), scoring.ts, aeo.ts, actions.ts, review-themes.ts, report.ts
│   │   ├── config/               # env.ts (zod runtime validation) & site.ts (canonical public URL helper)
│   │   ├── content/              # i18n-types.ts (`LANG_CODES`, `toBcp47Lang`), i18n.ts (7 langs), guides.ts, locales/, templates/
│   │   ├── maps/link-resolver.ts # Google link parser, HTTPS short-link expansion & public DNS fallback
│   │   ├── observability/        # Structured JSON logger with recursive/pattern secret redaction
│   │   ├── providers/            # MockDataProvider ($0) & GooglePlacesProvider (zod-validated)
│   │   ├── security/             # Upstash/in-memory rate-limit.ts (HMAC-SHA256) & request-helpers.ts (`readBoundedJsonBody`, `?ref=`)
│   │   ├── storage/              # safe-storage.ts (versioned local/session storage, 20-entry history)
│   │   ├── theme/use-theme.ts    # SSR-safe Light/Dark theme hook
│   │   ├── utils/calendar.ts     # Zero-backend Google Calendar URL & RFC 5545 .ics generator (hash-unique UID)
│   │   ├── utils/cn.ts           # clsx + tailwind-merge helper
│   │   └── utils/use-copy.ts     # Clipboard hook with visible selectable fallback
│   ├── types/index.ts            # Shared TypeScript domain contracts
│   └── __tests__/                # Vitest suites (10 suites, 82 tests covering hardening, AEO, resolver, scoring, security, providers, toolkit)
├── .env.example
├── .nvmrc
├── eslint.config.mjs
├── next.config.ts                # CSP, security headers, Turbopack root
├── package.json
├── package-lock.json
├── README.md
└── vitest.config.mjs
```

---

## 2. Request Lifecycle (`POST /api/check`)

1. **Fail-Fast Boot & Build Validation:** Both [next.config.ts](../next.config.ts) (at build/load time) and [src/instrumentation.ts](../src/instrumentation.ts) (`register()` on Node server boot) execute `parseAndValidateRuntimeEnv()` so misconfigured `UPSTASH_REDIS_*` without `RATE_LIMIT_SECRET` (`>= 32` chars) or `USE_MOCK_DATA=false` without `GOOGLE_PLACES_API_KEY` fail immediately rather than throwing `500` on user traffic.
2. **Payload & Schema Validation:** Enforces an `8 KB` (`8192`-byte) body cap (`413` on overshoot), then `CheckRequestSchema` (`zod`) validates JSON (`input` string `<= 2000` chars, optional `forceMock`).
3. **Dual-Tier Fixed-Window Rate Limiting:** `extractPlatformClientIp` prefers platform-set headers (`x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`), and `hashClientIp` computes a keyed `HMAC-SHA256` prefix using only `RATE_LIMIT_SECRET` (never reusing API keys; per-boot random secret fallback in unconfigured local/test runs).
   - **Burst tier:** `60 req/min` across parsing & demo requests so invalid URLs never burn live quota.
   - **Live tier:** `10 req/hr` per IP charged **only after** link resolution succeeds and live Google Places mode is active (restricting `forceMock` strictly to built-in `mock_demo-*` presets), plus an optional **`MAX_DAILY_LIVE_SCANS`** global daily circuit-breaker (`global_live_day:YYYY-MM-DD`) so total monthly scans stay strictly under Google's `1,000` free/mo cap. If Upstash Redis errors, live lookups fail closed to strict in-memory caps (`3/hr` per IP, max `5` global).
4. **Input Resolution (`resolveListingInput`):**
   - Plain text (`>= 3` chars, no URL) → `resolutionMethod: 'text_search'`.
   - Google URL / schemeless short link → `resolveMapsLink` upgrades `http:` redirect hops to `https:` and expands up to 6 hops across curated hosts (`share.google`, `g.co`, `g.page`, `maps.app.goo.gl`, `goo.gl`, and `/share.google` / `/url` / `/kgs`), falling back to `8.8.8.8` / `1.1.1.1` DNS if local ISP DNS blackholes short links.
5. **Data Fetch (`PlacesDataProvider`):** `MockDataProvider` strictly serves the 4 `demo-*` presets (`503` for non-preset searches when live mode is off); `GooglePlacesProvider` enforces a `24s` request deadline (`maxDuration = 30`), retries once on transient 5xx/timeouts, and validates all Google API JSON payloads with `.passthrough()` `zod` schemas.
6. **Deterministic Audit:** `scoreListing` computes N/A-aware section scores and overall `0–100` score; `generateDeterministicActions` prioritizes 5–8 fixes.
7. **Response:** Returns `{ resolved, report }` with `Cache-Control: no-store` and `X-Request-Id` tracing header. (`/api/health` returns `{ status: 'ok' }` publicly in production and unlocks diagnostic fields when `HEALTHCHECK_TOKEN` is presented via constant-time comparison.)

---

## 3. Security & Privacy Guardrails

- **SSRF Defense:** Strict curated Google domain allowlist (`SHORT_LINK_HOSTS`, `search.google.com`, `GOOGLE_HOST_RE`) checked on every redirect hop, credential/non-443 port rejection, HTTPS enforcement on network hops, and `isPrivateOrReservedIp` (blocking IPv4 loopback/RFC1918/CGNAT/link-local as well as IPv6 `::1`, `fc00::/7`, `fe80::/10`, and `::ffff:` mapped IPv4) before fetch and on public-DNS resolutions.
- **HTTP Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- **Zero Secrets in Client & Redacted Logs:** All API keys stay strictly server-side; `RATE_LIMIT_SECRET` maintains strict cryptographic key separation; structured logs recursively redact `*key*`, `*token*`, `*secret*`, `*password*`, `*authorization*` keys plus inline `AIza...`, `Bearer ...`, and query-param credential patterns.

---

## 4. Theme & Pre-Hydration Pipeline (`public/ext-guard.js`)

- **Default Light Mode:** First-time visitors always start in Light Mode (`color-scheme: light`) for bright shopfront daylight legibility; `ext-guard.js` applies `.dark` before first paint only when `localStorage.getItem('mapcheck_theme') === 'dark'`.
- **Extension Attribute Guard:** Strips nested extension-injected DOM attributes (`bis_skin_checked`) prior to React hydration while keeping `bis_register` on `<body suppressHydrationWarning>` intact so browser extensions do not crash on missing metadata (`4,000`-mutation cap, disconnects `1.5s` after `load`).
- **WebAPK Service Worker (`public/sw.js` & `PwaRegister.tsx`):** Pass-through `GET` handler excluded from caching `/api/*` and `/share` (with a built-in lightweight offline fallback page for navigation errors) so Android Chrome installs MapCheck as a standalone WebAPK wired to `/share`.

---

## 5. Core Dependencies

| Package | Role |
| --- | --- |
| `next` / `react` / `typescript` | App Router full-stack framework & strict typing |
| `tailwindcss` / `clsx` / `tailwind-merge` | Utility styling & conflict-free class composition (`cn`) |
| `lucide-react` | Accessible SVG icon pack |
| `qrcode` | Offline local QR data-URI generation for counter posters |
| `zod` | Runtime API request validation |
| `vitest` | Unit test runner (`10` suites, `82` tests) |
