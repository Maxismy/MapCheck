# MapCheck — Local Business Visibility Checker PRD

*Version 1.0 · December 2026 · Status: Implemented MVP (`$0` Free-Tier Architecture)*

---

## 1. Summary

**MapCheck** is a free, zero-login, mobile-first web application where local shopkeepers, eateries, service providers, and residential housing societies in India paste a Google link or type their shop name and area to get an instant visibility score (0–100), nearby benchmark comparison, AI search readiness pack, and plain-language improvements in **7 languages (`English`, `Hinglish`, `हिंदी`, `मराठी`, `தமிழ்`, `తెలుగు`, `ಕನ್ನಡ`)** — plus a `$0` offline setup wizard for shops not on Google Maps yet.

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
- **7 Languages (`en`, `hinglish`, `hi`, `mr`, `ta`, `te`, `kn`):** English, Roman-script **Hinglish**, हिंदी, मराठी, தமிழ், తెలుగు, ಕನ್ನಡ — auto-detecting the initial language from `navigator.languages`, supporting `?lang=` & `?ref=` campaign links, and offering native-script `speechSynthesis` **Listen** voice readouts.

---

## 3. Implemented Functional Requirements (v1.0)

### 3.1 Universal Input & Link Resolution (`src/lib/maps/link-resolver.ts`)
- Accepts **Google Maps share links** (`maps.app.goo.gl`, `goo.gl/maps`), **Google Search / Android Share links** (`share.google`, `www.google.com/share.google`), **Google Business short links** (`g.co/kgs/...`, `g.page/...`), full `google.*/maps/place/...`, `/maps/dir/...`, `/maps/search/...`, `search.google.com/local/writereview?placeid=...`, schemeless short links, multi-line WhatsApp share messages, **OR** plain-text `"Shop Name + Area"` queries.
- Multi-hop HTTPS redirect expansion (up to 6 hops) with an automatic `8.8.8.8` / `1.1.1.1` public DNS fallback when Indian ISP DNS blackholes Google short-link domains.
- Strict SSRF safeguards: curated Google domain allowlist (`GOOGLE_HOST_RE`), userinfo & non-443 port rejection, IPv4 + IPv6 private/loopback blocking (`isPrivateOrReservedIp`), `8 KB` request body cap, and `2,000`-character input cap validated via `zod`.

### 3.2 Data Collection & Google ToS Compliance (`src/lib/providers/`)
- **Demo Mode (`MockDataProvider`):** Enabled by default (`USE_MOCK_DATA=true` or absent `GOOGLE_PLACES_API_KEY`) serving **only** the 4 realistic Indian sample presets (`Tea Stall`, `Kirana Store`, `Housing Society`, `Top-Rated Salon`) and transparently displaying a `"Demo data"` badge (`[DEMO DATA]` tag on WhatsApp shares); non-preset searches return `503` (`"Live lookups aren't switched on yet"`) instead of inventing shop scores.
- **Live Mode (`GooglePlacesProvider`):** Calls **Google Places API (New)** with strict `X-Goog-FieldMask` headers:
  - `places:searchText` (`places.id` — Essentials tier, 10,000 free/month, using `pageSize: 1` & `regionCode: 'IN'`, followed by an `"Is this your shop?"` confirmation screen before showing the full report)
  - `Place Details` (`Enterprise + Atmosphere` SKU when review samples are enabled via `GOOGLE_PLACES_INCLUDE_REVIEWS=true` — 1,000 free/month, `$25/1k` after; set `GOOGLE_PLACES_INCLUDE_REVIEWS=false` to drop to `Enterprise` `$20/1k`)
  - `places:searchNearby` (`places.id,places.displayName,places.primaryTypeDisplayName,places.rating,places.userRatingCount` with `rankPreference: 'DISTANCE'` within `1,000m` — Enterprise tier, avoiding Atmosphere charges)
- **No Raw Data Caching:** Place Details remain strictly transient in request memory; no raw Google Maps content is stored in databases. On-device `safe-storage.ts` saves versioned derived snapshots (`mapcheck_history_<dataSource>_<placeId>`, bounded to 20 entries) and action checkboxes safely even in restricted browser storage modes.

### 3.3 Deterministic N/A-Aware Scoring (`src/lib/audit/scoring.ts`)
- **Profile Completeness (35%):** Operational status *(permanently closed listings display a dedicated closed state & `act_reopen_shop`)*, phone number, opening hours *(marked `na` for societies)*, website/WhatsApp link *(optional/`na` when absent for societies)*, specific primary category *(missing `primaryType` with populated `primaryTypeDisplayName` passes; generic `store`/`food` fail)*, and **Name Hygiene (`profile_name_clean`)** *(skips word-count limit for societies and gently prompts review on promo keywords)*.
- **Photos (20%):** Visible photo count (capped at 10 by Places API) and resolution (`widthPx >= 720`).
- **Reviews & Reputation (30%):** Smoothly interpolated star rating tier, staged `userRatingCount` curve, and review recency *(marked `na` rather than penalized when the 5-review API sample does not cover all total reviews)*.
- **Local Competitiveness (15%):** Rating (treating `>= 4.5★` or within `0.1★` of median as passing) and review count benchmarked against nearby same-category listings. When no nearby listings exist, the section is marked excluded and weights renormalize over active sections.

### 3.4 Zero-AI-Key Shopkeeper Tools (`src/lib/audit/actions.ts`, `src/lib/content/`)
- **Prioritized Action Checklist, Fix-it Mode, Helper Share & Before/After Progress:** Ranked steps separated into **From your listing** findings vs **General tip** advice, with staged review milestones (`10 -> 25 -> 50 -> 100 -> 200`), dynamically localized counts in all 7 languages, a guided **1-fix-per-screen Fix-it mode** with large `"Done — Next fix"` actions, a 1-tap **"Send steps to helper"** WhatsApp message builder, a zero-backend **30-day re-check calendar reminder** (`Google Calendar` link + `.ics` download), persistent `localStorage` completion tracking, and score-delta tracking across repeat checkups on the same device.
- **1,200+ Template Description Generator:** Combinatorial `8 × 6 × 5 × 5 = 1,200` unique combinations per category per language (all 7 languages), seeded per place with a **Try Another Wording** button and 750-char limit.
- **4-Photo Shot Checklist:** Category-specific daylight photo instructions.
- **Printable Counter Review QR Poster, 4-in-1 Starter Kit & 1-Tap WhatsApp Ask:** Offline `qrcode` data-URI generators with isolated A4 `@media print` modes (`print-poster-only` and `print-kit-only` covering Review QR, Directions QR, WhatsApp Chat QR, and Instagram QR), plus a localized **Send on WhatsApp** button (`wa.me/?text=...`) to invite happy customers to leave a review.
- **WhatsApp "Website Link" Builder:** Generates a formatted `https://wa.me/91XXXXXXXXXX?text=...` link from a 10-digit Indian mobile number so shopkeepers without a website can fill the Google Maps Website field.
- **Competitor Category Spy, Gap Goals, Review Themes & Highlights:** Displays each neighbour's Google Maps category, concrete targets to catch the top nearby shop (`+N` reviews / rating target), deterministic multilingual keyword Review Themes (`parking`, `price`, `cleanliness`, `wait`, `staff`, `quality`), per-check *"Is this wrong?"* anonymous calibration feedback (`POST /api/feedback`), and up to 3 recent customer review quotes (`reviewHighlights`).
- **Own / Claim Shop Link & Review Replies:** Direct link to `business.google.com/create` and copyable positive/negative review replies in all 7 languages.
- **Guided Create-Your-Listing Wizard (`/create-listing`):** `$0` client-side setup builder consuming zero Google Places API quota — validates shop signboard names against Google keyword spam filters, auto-builds a `wa.me/91...` Website link, prepares a `1,200+`-template shop description + AEO FAQs/JSON-LD, walks through a 3-point **Google Video Verification Prep Checklist**, and lets owners launch Google Business Profile setup or share the complete pack with a helper on WhatsApp.
- **Zero-AI AI Search / AEO Readiness Toolkit (`src/lib/audit/aeo.ts`, `AeoReadinessCard`):** Computes deterministic `0–100` AEO readiness across 5 entity/area/hours/contact/review signals, shows a customer AI search prompt preview, generates 5 localized natural-language customer Q&As (pasteable into Google Business Profile Q&A or website), and exports ready-to-paste `Schema.org LocalBusiness + FAQPage` JSON-LD with zero LLM API keys.
- **Voice Readout & Sharing:** Built-in `speechSynthesis` **Listen** summary, WhatsApp `wa.me` share, Google Maps deep link, and full report PDF print.

---

## 4. Non-Functional & Cost Controls (`$0/month` Target)

- **Hosting & PWA:** Next.js App Router on Vercel Hobby / Cloudflare / Netlify free tier with `192x192` / `512x512` PNG + SVG PWA icons, lightweight WebAPK Service Worker (`public/sw.js`, excluding `/api/*` and `/share` from caching), and Android `GET /share` prefill redirect (`302` to `/?q=...`, never auto-running API quota).
- **Rate Limiting:** Dual-tier fixed-window limits (`60/min` burst, `10/hr` live lookup charged only after valid resolution, `3/hr` strict live fallback on Upstash error) plus optional `MAX_DAILY_LIVE_SCANS` global daily cap (`25/day` default recommended for `$0` tier) keyed by `HMAC-SHA256` IP hashes (`RATE_LIMIT_SECRET`, strict key separation) via bounded in-memory tracking or optional free-tier **Upstash Redis REST**.
- **Security Headers:** Strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.
- **Observability & Trust Pages:** `GET /api/health` public uptime probe (`{ status: 'ok' }`, unlocking `mode`, `rateLimiter`, `rateLimitSecretConfigured`, `scoringVersion` behind `HEALTHCHECK_TOKEN` in production), `X-Request-Id` JSON logs with recursive/pattern secret redaction, and dedicated [Privacy](/privacy), [Terms](/terms), and [How We Calculate](/how-we-calculate) transparency pages.

---

## 5. Roadmap (v1.5 / v2+)

- **Medium Bets:** Multi-shop association mode (up to 10 links), Compare with a rival, Society gate guide card, WhatsApp Business checklist, Category packs (clinics, tutors, gyms, homestays), in-browser Poster/Status Maker, Guided photo capture, Low-data text-only mode, and Anonymous stats page.
- **v2+ / Bigger Bets:** Field-volunteer offline mode, "Get help" partner WhatsApp dispatch, regional audio/video guides, WhatsApp bot, and official **Google Business Profile API** OAuth integration.
