<div align="center">
  <img src="./src/app/icon.svg" alt="MapCheck logo" width="64" height="64" />
  <h1>MapCheck — Local Business Visibility Checker</h1>
  <p>
    A free, zero-login, WCAG 2.2 AA web app helping local Indian shopkeepers, eateries, service providers, and housing societies audit their Google Maps listing and fix what is missing at <strong>$0/month</strong>.
  </p>

  <p>
    <a href="https://github.com/Maxismy/MapCheck/actions/workflows/ci.yml">
      <img src="https://github.com/Maxismy/MapCheck/actions/workflows/ci.yml/badge.svg" alt="CI status" />
    </a>
    <img src="https://img.shields.io/badge/Languages-7_Indian_Scripts_%2B_Hinglish-065f46" alt="7 Languages" />
    <img src="https://img.shields.io/badge/Tests-82_Passing_(10_Suites)-0f766e" alt="82 Tests Passing" />
    <img src="https://img.shields.io/badge/Accessibility-WCAG_2.2_AA-115e59" alt="WCAG 2.2 AA" />
    <img src="https://img.shields.io/badge/Dependencies-0_Vulnerabilities-047857" alt="0 Vulnerabilities" />
  </p>

  <p>
    <a href="#screenshots">Screenshots</a> ·
    <a href="#key-capabilities">Features</a> ·
    <a href="#how-scoring-works">Scoring</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#environment-variables">Environment</a> ·
    <a href="./docs/PRD.md">PRD</a> ·
    <a href="./docs/ARCHITECTURE.md">Architecture</a>
  </p>
</div>

---

## Why MapCheck?

Most local shops and co-operative housing societies lose walk-in customers and deliveries over simple profile gaps—missing opening hours, generic categories (`Store` instead of `Kirana Store`), zero recent photos, or unlisted phone numbers—without ever knowing why.

**MapCheck solves this in 10 seconds with zero friction:**
1. **Paste anything** — a `share.google`, `maps.app.goo.gl`, `g.co`, or full `google.com/maps` URL, a WhatsApp share message, or simply type `"Shop Name + Area"`.
2. **Get a plain-language checkup (`0–100`)** — benchmarked fairly against nearby distance-ranked competitors, with N/A handling so housing societies and small shops are never unfairly penalized.
3. **Fix issues right inside the app** — follow guided 1-step-at-a-time fixes, copy 1,200+ template shop descriptions, print a Review QR counter poster or 4-QR Starter Kit, send instructions to staff on WhatsApp, or set a 30-day calendar reminder—with **zero AI keys** and **zero user accounts**.

---

## Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Daylight-First Home & Interactive Presets</strong><br />
      Starts in crisp Light Mode by default with 7 language pills, browser auto-detect, and 4 instant specimen reports.<br /><br />
      <img src="./docs/images/home-light.png" alt="MapCheck Home Screen in Light Mode showing universal input, 7 language options, and sample presets" />
    </td>
    <td width="50%" valign="top">
      <strong>Visibility Report & Nearby Benchmark</strong><br />
      Displays clear `0–100` scoring, on-device score delta history, WhatsApp/PDF sharing, prioritized actions, and distance-ranked neighbours.<br /><br />
      <img src="./docs/images/report-light.png" alt="MapCheck Visibility Report showing 74 out of 100 score ring, action checklist, and nearby shops comparison" />
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <strong>Dark Mode · Guided Fix-it Mode · Review Themes · 30-Day Reminder</strong><br />
      Step-by-step Fix-it workflow reduces overwhelm for small shopkeepers, pairs with Google Calendar / <code>.ics</code> reminders, and extracts zero-AI keyword themes from sampled reviews.<br /><br />
      <img src="./docs/images/fixit-dark.png" alt="MapCheck in Dark Mode showing Fix-it step-by-step mode, 30-day reminder, and sampled review themes" />
    </td>
  </tr>
</table>

---

## Key Capabilities

### Universal Input & Link Resolution
- Expands **`share.google`**, **`maps.app.goo.gl`**, **`goo.gl`**, **`g.co`**, **`g.page`**, **`google.*/maps/...`**, `search.google.com/local/writereview`, schemeless URLs, and multi-line WhatsApp share texts.
- Includes an automatic `8.8.8.8` / `1.1.1.1` public DNS fallback when Indian ISP resolvers blackhole short links.
- Supports installed **Android PWA `share_target`** via a non-auto-running `302 /share` prefill redirect to `/?q=...`.
- Supports plain-text `"Shop Name + Area"` lookups with an **"Is this your shop?"** confirmation screen before generating the report.

### 7 Languages + Campaign Tracking
- **Languages:** **English**, **Hinglish (`hi-Latn`)**, **हिंदी**, **मराठी**, **தமிழ்**, **తెలుగు**, and **ಕನ್ನಡ** — lazy-loaded per language bundle with `Noto Sans` scripts self-hosted via `next/font/google`.
- **Auto-Detect & Campaign Links:** Detects initial language from `navigator.languages`, supports `?lang=` overrides and sanitized `?ref=` association/campaign tags, and provides native `speechSynthesis` **Listen** readouts when supported by the device voice pack.

### Zero-AI Shopkeeper Toolkit
- **Guided Fix-it Mode & Helper WhatsApp Share:** Switch between the full checklist and a 1-fix-per-screen guided flow with `"Done — Next fix"`, persistent `localStorage` checkboxes, or tap **Send steps to helper** to forward remaining fixes + guide links via WhatsApp.
- **30-Day Re-Check Reminder:** Zero-backend **Add to Google Calendar** link + standalone RFC 5545 **`.ics` download**.
- **1,200+ Template Shop Descriptions:** Deterministic `8 × 6 × 5 × 5 = 1,200` unique descriptions per category across all 7 languages, plus a 4-photo daylight shot checklist.
- **Counter Review Poster & 4-in-1 Starter Kit:** Offline `qrcode` generation for a printable counter Review QR poster (`print-poster-only`) and a **4-QR A4 Starter Kit** (`Google Review`, `Maps Directions`, `WhatsApp Chat`, `Instagram` — `print-kit-only`).
- **WhatsApp Website Builder & Review Replies:** Validates 10-digit Indian mobile numbers (`wa.me/91...`) for shops with no website, detects zero-AI **Review Themes** (`parking`, `price`, `cleanliness`, `wait`, `staff`, `quality`), offers copyable positive/negative review replies, and links to localized step-by-step guides (`/guides`).
- **Guided New-Listing Builder (`/create-listing`):** Offline `$0` setup wizard consuming zero Google Places API quota—checks signboard names against keyword spam filters, prepares opening hours, `wa.me/91...` links, and descriptions, walks through a 3-point **Google Video Verification Prep Checklist**, and exports a WhatsApp setup pack for helpers.
- **Zero-AI Answer Engine / AI Search Optimization (AEO):** Computes deterministic `0–100` AEO readiness across 5 entity/area/hours/contact/review signals, generates 5 localized customer Q&As for Google Business Profile Q&A, and exports ready-to-paste `Schema.org LocalBusiness + FAQPage` JSON-LD with zero LLM API keys.

---

## How Scoring Works

Scores (`0–100`) are deterministic (`SCORING_VERSION = 2`), inspectable at [`/how-we-calculate`](./src/app/how-we-calculate/page.tsx), and separated into **From your listing** findings vs **General tip** advice:

| Section | Weight | What It Evaluates |
| --- | :---: | --- |
| **Basic Shop Details** | `35%` | Open/closed status (`CLOSED_PERMANENTLY` triggers reopened alert), phone number, opening hours (`N/A` for societies), website/WhatsApp link (`N/A` when absent for societies), exact primary category (`primaryTypeDisplayName` fallback supported), and signboard name hygiene |
| **Shop Photos** | `20%` | Visible API photo count (pass at `8+`, up to 10 exposed) and resolution (`widthPx >= 720`) |
| **Ratings & Reviews** | `30%` | Smoothly interpolated rating curve, staged total review count, and recency (`N/A` if total reviews exceed Google's 5-review sample) |
| **Local Competitiveness** | `15%` | Rating (auto-pass at `>= 4.5★` or within `0.1★` of median) and review volume compared against nearby distance-ranked (`1,000 m`) same-category listings (`excluded` & renormalized when none exist nearby) |

---

## Security, Privacy & Cost Guardrails

- **No Accounts · No Listing Database:** Live Google Places responses exist strictly in request memory during report generation. Only derived numeric score history (bounded to 20 entries), completed checkboxes, and theme preference live in browser storage (`safe-storage.ts`, documented on [`/privacy`](./src/app/privacy/page.tsx) and [`/terms`](./src/app/terms/page.tsx)).
- **Honest Sample Mode:** Unless `USE_MOCK_DATA=false` with a valid `GOOGLE_PLACES_API_KEY`, only the 4 built-in `demo-*` sample presets run (`503` returned cleanly for any other input instead of fabricating scores).
- **SSRF & Payload Hardening:** Curated Google hostname allowlist (`GOOGLE_HOST_RE`), userinfo (`@`) & non-443 port rejection, outbound `https://` redirect upgrades, IPv4 + IPv6 private/loopback blocking (`isPrivateOrReservedIp`), `8 KB` body cap (`2 KB` on `/api/feedback`), and `zod` schema validation on both incoming requests and upstream Google Places responses.
- **Rate Limiting & Key Separation:** Dual-tier fixed-window limits (`60/min` burst; `10/hr` live charged only after valid link resolution, failing closed to `3/hr` in-memory on Upstash errors) using `HMAC-SHA256` IP prefixes keyed exclusively by `RATE_LIMIT_SECRET`.
- **Fail-Fast & Hardened Endpoints:** Startup env validation in [`next.config.ts`](./next.config.ts) & [`src/instrumentation.ts`](./src/instrumentation.ts), strict CSP/security headers, recursive credential redaction in JSON logs, and `HEALTHCHECK_TOKEN`-gated diagnostics on `GET /api/health`.

---

## Quick Start

MapCheck runs out of the box at **`$0`** using Sample Preview Mode—no API keys required to develop or demo locally:

```bash
# 1. Install dependencies
npm install

# 2. Optional: copy example env for live Google Places / Upstash testing
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open **`http://localhost:3000`** (`Node >= 22`, recommended `24` via [`.nvmrc`](./.nvmrc)).

---

## Environment Variables

| Variable | Default / Required | Description |
| --- | --- | --- |
| `USE_MOCK_DATA` | `'true'` (default) | Keep `true` for `$0` preset previews; set to `false` for live Google Places API (New) lookups. |
| `GOOGLE_PLACES_API_KEY` | Required if `USE_MOCK_DATA=false` | Google Places API (New) key restricted to Places API with daily/monthly GCP quota caps. |
| `GOOGLE_PLACES_INCLUDE_REVIEWS` | `'true'` (optional) | Set `false` to omit review samples from Place Details (drops from `Enterprise + Atmosphere` `$25/1k` to `Enterprise` `$20/1k` beyond 1,000 free calls/mo). |
| `UPSTASH_REDIS_REST_URL` | Optional | Free-tier Upstash Redis REST URL for distributed multi-instance rate limiting. |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token (paired with URL above). |
| `RATE_LIMIT_SECRET` | Required when Upstash is enabled | Dedicated `32+` char secret (`openssl rand -hex 32`) for `HMAC-SHA256` IP hashing (fails fast at build/boot if missing with Upstash). |
| `MAX_DAILY_LIVE_SCANS` | Optional (recommended `25`) | Global daily circuit-breaker across all IPs (`1–10000`) keeping live scans strictly inside Google's `1,000` free/month SKU cap (`$0`); demo presets stay active if hit. |
| `HEALTHCHECK_TOKEN` | Optional (recommended in prod) | Bearer token (`Authorization: Bearer ...` or `x-healthcheck-token`) unlocking `mode`, `rateLimiter`, `rateLimitSecretConfigured`, and `scoringVersion` on `GET /api/health`. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical public origin (e.g. `https://mapcheck.in`) for OpenGraph link previews, `robots.txt`, and `sitemap.xml` (auto-falls back to Vercel production URL). |

---

## Verification & Project Structure

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint (zero non-null assertions enforced)
npm test            # Vitest (10 suites, 82 tests)
npm run build       # Production Next.js build (23 static/dynamic targets)
```

<details>
<summary><strong>Repository Structure & Further Reading</strong></summary>

- [`docs/PRD.md`](./docs/PRD.md) — Product requirements, accessibility mandate, scoring overview, and v1.5/v2 roadmap
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Full directory map, `POST /api/check` lifecycle, SSRF rules, and pre-hydration guard
- [`src/app/`](./src/app/) — App Router routes (`/`, `/create-listing`, `/guides`, `/guides/[slug]`, `/how-we-calculate`, `/privacy`, `/terms`, `/share`, `/api/*`)
- [`src/lib/audit/`](./src/lib/audit/) — `scoring-config.ts`, `scoring.ts`, `aeo.ts`, `actions.ts`, `review-themes.ts`, `report.ts`
- [`src/lib/content/`](./src/lib/content/) — Modular 7-language UI bundles (`locales/`), description `templates/`, `guides.ts`, and `use-locale.ts`
- [`src/lib/maps/link-resolver.ts`](./src/lib/maps/link-resolver.ts) — Universal Google Maps link expander + SSRF/DNS guardrails
- [`src/lib/providers/`](./src/lib/providers/) — `MockDataProvider` and `zod`-validated `GooglePlacesProvider`
- [`src/lib/security/`](./src/lib/security/) — `rate-limit.ts` (`HMAC-SHA256`) and `request-helpers.ts`
- [`src/__tests__/`](./src/__tests__/) — 10 Vitest suites (`aeo-and-wizard`, `api-routes`, `contracts`, `description-generator`, `functional-hardening`, `link-resolver`, `providers`, `scoring`, `security`, `toolkit-helpers`)

</details>

---

> **Notice:** MapCheck is an independent tool and is not affiliated with, endorsed by, or sponsored by Google LLC. Google Maps™ and Google Places API are trademarks of Google LLC.
