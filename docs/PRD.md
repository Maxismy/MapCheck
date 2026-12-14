# MapCheck — Local Business Visibility Checker PRD

*Version 1.0 · December 2026 · Status: Implemented MVP (`$0` Free-Tier Architecture)*

---

## 1. Summary

**MapCheck** is a free, zero-login, mobile-first web application where local shopkeepers, eateries, service providers, and residential housing societies in India paste a Google link or type their shop name and area to get an instant visibility score (0–100), nearby benchmark comparison, and plain-language improvements in **6 Indian languages**.

**One-line pitch:** Paste your Google Maps link or type your shop name — get a plain-language checkup, a counter review QR poster, and step-by-step fixes to get more customers.

---

## 2. Target Users & Accessibility Mandate

| Segment | Examples | Primary Priorities |
| --- | --- | --- |
| **Eateries & Cafes** | Tea stalls, bakeries, tiffin centers, restaurants | Opening hours, food/menu photos, ratings, recent reviews |
| **Shops & Vendors** | Kirana stores, salons, repair shops, pharmacies | Phone number, timings, storefront photos, nearby rank |
| **Housing Societies** | Co-op housing societies, apartment complexes | Accurate gate pin, contact number, clear entrance photos (hours & websites marked N/A) |

**Design & Accessibility Standard:**
- Built for **less-educated small shopkeepers** on budget Android phones in bright daylight as well as desktop/tablet users.
- **Light Mode Default + Dark Mode:** Opens in high-contrast Light Mode by default for outdoor readability, with a 1-tap Dark Mode toggle persisted in `localStorage`.
- **WCAG 2.2 AA** compliant: high-contrast light & dark modes, `44px+` touch targets, visible `:focus-visible` outlines, skip-to-main navigation, ARIA live regions, sequential headings, keyboard-navigable tabs, and `prefers-reduced-motion` support.
- **6 Indian Languages:** English (`en`), हिंदी (`hi`), मराठी (`mr`), தமிழ் (`ta`), తెలుగు (`te`), ಕನ್ನಡ (`kn`) — including native-script `speechSynthesis` **Listen** voice readouts.

---

## 3. Implemented Functional Requirements (v1.0)

### 3.1 Universal Input & Link Resolution (`src/lib/maps/link-resolver.ts`)
- Accepts **Google Maps share links** (`maps.app.goo.gl`, `goo.gl/maps`), **Google Search / Android Share links** (`share.google`, `www.google.com/share.google`), **Google Business short links** (`g.co/kgs/...`, `g.page/...`), full `google.*/maps/place/...`, `/maps/dir/...`, `/maps/search/...`, `search.google.com/local/writereview?placeid=...`, schemeless short links, multi-line WhatsApp share messages, **OR** plain-text `"Shop Name + Area"` queries.
- Multi-hop redirect expansion (up to 6 hops) with an automatic `8.8.8.8` / `1.1.1.1` public DNS fallback when Indian ISP DNS blackholes Google short-link domains.
- Strict SSRF safeguards: TLD-constrained Google domain regex, private/loopback IPv4 rejection, and 2,000-character input caps validated via `zod`.

### 3.2 Data Collection & Google ToS Compliance (`src/lib/providers/`)
- **Demo Mode (`MockDataProvider`):** Enabled by default (`USE_MOCK_DATA=true` or absent `GOOGLE_PLACES_API_KEY`) with 4 realistic Indian sample presets (`Tea Stall`, `Kirana Store`, `Housing Society`, `Top-Rated Salon`) for `$0` testing.
- **Live Mode (`GooglePlacesProvider`):** Calls **Google Places API (New)** with strict `X-Goog-FieldMask` headers:
  - `places:searchText` (`places.id` — Essentials tier, 10,000 free/month)
  - `Place Details` (returns up to 10 photo dimensions, 5 top reviews, hours, phone, website, rating, total review count)
  - `places:searchNearby` (`places.id,places.displayName,places.rating,places.userRatingCount` — Enterprise tier, avoiding Atmosphere charges)
- **No Raw Data Caching:** Place Details remain strictly transient in request memory; no raw Google Maps content is stored in databases.

### 3.3 Deterministic N/A-Aware Scoring (`src/lib/audit/scoring.ts`)
- **Profile Completeness (30%):** Operational status, phone number, opening hours *(marked `na` for societies)*, website/WhatsApp link *(optional/`na` when absent for societies)*, specific primary category.
- **Photos (15%):** Visible photo count (capped at 10 by Places API) and resolution (`widthPx >= 720`).
- **Reviews & Reputation (35%):** Star rating tier, total `userRatingCount`, and review recency (within 90 days among the 5 sampled reviews).
- **Local Competitiveness (20%):** Rating and review count benchmarked against the median of nearby same-category listings.

### 3.4 Zero-AI-Key Shopkeeper Tools (`src/lib/audit/actions.ts`, `src/lib/content/`)
- **Prioritized Action Checklist:** Ranked steps with persistent `localStorage` completion tracking per shop (`Done` / `Mark Done`).
- **1,200+ Template Description Generator:** Combinatorial `8 × 6 × 5 × 5 = 1,200` unique combinations per category per language (all 6 languages), seeded per place with a **Try Another Wording** button and 750-char limit.
- **4-Photo Shot Checklist:** Category-specific daylight photo instructions.
- **Printable Counter Review QR Poster:** Offline `qrcode` data-URI generator with poster-only `@media print` mode (`print-poster-only`).
- **Copyable Review Reply Templates:** Ready-to-use replies for 4–5★ praise and low-rating complaints in all 6 languages.
- **Voice Readout & Sharing:** Built-in `speechSynthesis` **Listen** summary, WhatsApp `wa.me` share, Google Maps deep link, and full report PDF print.

---

## 4. Non-Functional & Cost Controls (`$0/month` Target)

- **Hosting:** Next.js App Router on Vercel Hobby / Cloudflare / Netlify free tier.
- **Rate Limiting:** Dual-tier sliding window (`60/min` demo burst, `10/hr` live lookup) using bounded in-memory tracking or optional free-tier **Upstash Redis REST**.
- **Security Headers:** Strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.
- **Observability:** `GET /api/health` uptime probe and `X-Request-Id` JSON logs with automatic secret redaction.

---

## 5. Roadmap (v1.5 / v2+)

- **v1.5:** Photo comparison visual guide (*good daylight shot vs. dark shot*), live GCP quota counter banner, and WhatsApp link-bot prototype.
- **v2:** Owner OAuth via **Google Business Profile (GBP) APIs** (after manual Google API approval + OAuth app verification) enabling in-app photo uploads, hours editing, direct review replies, and private call/direction metrics.
