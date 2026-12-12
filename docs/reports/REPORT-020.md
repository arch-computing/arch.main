# REPORT-020 — Zero-Data Launch Infrastructure & Hardening

**Task ID:** `020-launch-infra-zero-data`
**Branch:** `phase3/launch-infra` (tagged `pre-infra-2026-12-12`)
**Status:** In Progress (T1 Recon recorded; T2–T9 executing)

---

## 1. T1 Recon (Read-Only Audit)

### 1.1 Route Inventory (`src/app/routes.tsx`)
- Total `path:` entries in `src/app/routes.tsx`: **56** (including 1 `index: true`, 5 `<Navigate>` redirects, and 52 active leaf routes).
- Catch-all fallback `<Route path="*" element={<NotFound />} />` also mounted.

### 1.2 Forms & Contact Flows
1. `src/app/pages/Contact.tsx`: 3-step project scoping wizard + direct channels card (`mailto:`, `tel:+256762336559`, `https://wa.me/256762336559`). Contains unverified response-time claim (`"typically the same working day"` in `CONTACT_FAQS`).
2. `src/app/components/ContactSection.tsx`: Modal triggered by `?contact=true` in `Root.tsx`.
3. `src/app/pages/Support.tsx`: Interactive triage helper + SLA/continuity selector.
4. `src/app/components/shared/StayInSyncSection.tsx`: Newsletter subscription form (`localStorage["arch_sync_sub"]`), mounted in `Home.tsx`, `src/app/pages/resources/Guides.tsx`, and `src/app/pages/resources/Insights.tsx`.
5. `src/app/components/shared/CookieConsentBanner.tsx`: Cookie preference banner (`localStorage["arch_cookie_consent_v1"]`), mounted in `Root.tsx`.

### 1.3 `localStorage`, `sessionStorage`, and `document.cookie`
- `localStorage`:
  - `src/app/components/shared/StayInSyncSection.tsx:76` (`arch_sync_sub`)
  - `src/app/components/shared/CookieConsentBanner.tsx` (`arch_cookie_consent_v1`)
- `sessionStorage`:
  - `src/app/components/PageLoader.tsx` (`BRAND.sessionKey = "arch_has_visited"`)
  - `src/main.tsx:9-10` (`arch_chunk_reload_v1` in `vite:preloadError`)
- `document.cookie`:
  - `src/app/components/ui/sidebar.tsx:86` (unused shadcn component; 0 imports across `src/`).

### 1.4 Network, `fetch`, XHR, `mailto:`, `wa.me`, and Supabase Imports
- `fetch()`, `XMLHttpRequest`, `axios`, `navigator.sendBeacon`, `WebSocket`: **0** calls in `src/`.
- `src/utils/supabaseClient.ts` imports `@supabase/supabase-js` and `../../utils/supabase/info`, with **0** imports of `supabaseClient` in `src/`.
- `wa.me`: `BRAND.whatsappUrl` (`https://wa.me/256762336559`) via `src/app/brand.ts` and `src/app/utils/contactLinks.ts`.
- `mailto:`: `BRAND.contactEmail` (`archcomputing3@gmail.com`) in `Contact.tsx`, `ContactSection.tsx`, `contactLinks.ts`.
- `tel:`: `BRAND.phoneHref` (`tel:+256762336559`) in `src/app/brand.ts`.

### 1.5 Third-Party Requests in Production Build (`dist/`)
- `index.html` loads Google Fonts (`https://fonts.googleapis.com` and `https://fonts.gstatic.com`) via `<link rel="preconnect">`, `<link rel="dns-prefetch">`, and `<link rel="stylesheet">` — must be removed/self-hosted for zero third-party requests and `font-src 'self'` CSP compliance.
- Prior `dist/` scan also noted `tailwindcss.com` and `schema.org` strings in static markup/SVG/schema namespaces (no runtime requests to `tailwindcss.com` or `schema.org`).

### 1.6 Meta & Open Graph Coverage
- `index.html`: Contains `<title>`, `<meta name="description">`, and `<script type="application/ld+json">` (`Organization` + `FAQPage`). Contains **no** `og:*`, `twitter:*`, `rel="canonical"`, or `robots` `noindex` meta.
- `src/app/components/shared/RouteMeta.tsx`: 16 `EXACT_META` entries + `deriveMetaFromPath`, updating `document.title` and `meta[name="description"]` only (no per-route `canonical`, `og:*`, or `twitter:*`).
