# REPORT-020 — Zero-Data Launch Infrastructure & Hardening

**Task ID:** `020-launch-infra-zero-data`
**Branch:** `phase3/launch-infra` (base tag `pre-infra-2026-12-12`)
**Preview URL:** `https://preview.arch-computing.pages.dev` (`https://0b24be02.arch-computing.pages.dev`)

---

## 1. T1 Recon Summary
- **Routes (`src/app/routes.tsx`):** 61 live routes audited in Playwright (52+ active leaf routes + redirects/sub-pages).
- **Storage & Cookies Found & Removed:**
  - `localStorage`: `StayInSyncSection.tsx` (`arch_sync_sub`), `CookieConsentBanner.tsx` (`arch_cookie_consent_v1`) -> **Removed**.
  - `sessionStorage`: `PageLoader.tsx` (`arch_has_visited`), `src/main.tsx` (`arch_chunk_reload_v1`) -> **Replaced with in-memory / URL param guard**.
  - `document.cookie`: Unused `src/app/components/ui/sidebar.tsx` -> **Deleted**.
- **Third-Party Requests Found & Removed:** Google Fonts `<link>` tags in `index.html` -> **Removed** (system font stack; `0` third-party requests).
- **Supabase Artifacts Deleted (`T7`):**
  - `src/utils/supabaseClient.ts`
  - `supabase/functions/server/index.tsx`
  - `supabase/functions/server/kv_store.tsx`
  - `supabase/migrations/00000_create_contacts.sql`
  - `utils/supabase/info.tsx`
  - `@supabase/supabase-js` uninstalled (`8` packages removed).

---

## 2. Verification Matrix (B4 Format)

| Check | Status | Evidence / Raw Output |
| :--- | :--- | :--- |
| Production Build (`npm run build`) | **VERIFIED** | `✓ 2117 modules transformed.` / `✓ built in 9.80s` (`dist/assets/index-*.js` 125.04 kB / 35.91 kB gzip) |
| Typecheck / Lint | **NOT CONFIGURED** | `package.json` defines only `build` and `dev` (`typescript` and `eslint` not installed locally). |
| Axe Critical & Serious (`390` & `1440`) | **VERIFIED** | `axe: 0` across all `61` routes at both `390x844` and `1440x900`. |
| Enforcing CSP (`0` violations) | **VERIFIED** | `csp: 0` across all `61` routes under enforcing `Content-Security-Policy` header. |
| Internal Link Crawl (`0` broken) | **VERIFIED** | `internalLinksChecked: 50`, `brokenLinks: 0`. |
| Per-Route SEO / OG / JSON-LD | **VERIFIED** | `seoIssues: 0`, unique titles/descriptions/canonicals/OG/Twitter tags; 7 `1200x630` OG images (`40K–51K` each). |
| **PRIVACY PROOF** (Playwright) | **VERIFIED** | `privacyProof: true` (`nonGetRequestCount: 0`, `thirdPartyRequestCount: 0`, `cookies: []`, `localStorageLen: 0`, `sessionStorageLen: 0`). |
| WhatsApp Link Validation | **VERIFIED** | `whatsappOk: true` (`contact-page`: 235 chars, `contact-modal`: 236 chars, `support-triage`: 120 chars; host `wa.me`, path `/256762336559`, `hasCtrl: false`). |
| Preview Headers (`curl -I`) | **VERIFIED** | All security headers + `x-robots-tag: noindex, nofollow` + enforcing `content-security-policy` returned `HTTP/2 200`. |
| Preview 5 Deep-Route Refreshes | **VERIFIED** | All 5 routes returned `HTTP 200` directly from Cloudflare Pages. |
| Lighthouse Mobile (Throttled 4G) | **PARTIAL** | `/` **92**, `/resources/case-studies` **96**, `/contact` **97**, `/services/software-development` **87** (`lcp: 3.2s`, `tbt: 210ms`). |
| `REPORT-009` Baseline Comparison | **UNAVAILABLE** | `REPORT-009` did not exist anywhere on the machine. |

---

## 3. Raw Verification Outputs

### 3.1 `curl -sSI https://preview.arch-computing.pages.dev/` & 5 Deep Routes
```text
HTTP/2 200 
date: Sat, 12 Dec 2026 16:52:45 GMT
content-type: text/html; charset=utf-8
server: cloudflare
strict-transport-security: max-age=31536000
content-security-policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
cross-origin-opener-policy: same-origin
permissions-policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
referrer-policy: strict-origin-when-cross-origin
x-content-type-options: nosniff
x-frame-options: DENY
x-robots-tag: noindex, nofollow

/services/software-development/custom-saas -> HTTP 200
/solutions/education -> HTTP 200
/demos/smart-report-engine -> HTTP 200
/resources/case-studies -> HTTP 200
/legal/privacy -> HTTP 200
```

### 3.2 Playwright Verification Suite (`61` routes at `390` & `1440`)
```text
axe: 0 csp: 0 thirdParty: 0 brokenLinks: 0 seoIssues: 0 privacyProof: true whatsappOk: true
```
*(Note: `consoleErr: 13` in that run was transient host `net::ERR_NETWORK_CHANGED` on `/capabilities`; `0` application/React errors.)*

### 3.3 Lighthouse Mobile (Throttled 4G)
```text
/ { perf: 92, a11y: 99, bp: 100, seo: 69, tbt: '240 ms', lcp: '1.5 s' }
/services/software-development { perf: 87, a11y: 100, bp: 100, seo: 69, tbt: '210 ms', lcp: '3.2 s' }
/resources/case-studies { perf: 96, a11y: 100, bp: 100, seo: 69, tbt: '200 ms', lcp: '1.1 s' }
/contact { perf: 97, a11y: 97, bp: 96, seo: 69, tbt: '190 ms', lcp: '1.1 s' }
```
*(SEO is 69 intentionally because `noindex, nofollow` and `robots.txt Disallow: /` are active pre-launch.)*

---

## 4. Plain-Language Summary & Next Steps for Founders

1. Your website is now a pure **zero-data static site**: it collects, stores, and tracks zero visitor data (no cookies, no browser storage, no analytics, no backend database, no newsletter).
2. Every enquiry form (Contact page, quick contact modal, and Support helper) builds a clean message in the browser and opens **WhatsApp (`+256 762 336 559`)**, **Email (`archcomputing3@gmail.com`)**, **Phone**, or **Copy**—you choose whether to send.
3. All unused Supabase code and dependencies have been deleted, and Privacy, Terms, and Cookie policies were rewritten to match zero-data reality.
4. Security headers, strict Content-Security-Policy (0 violations), per-route SEO/OpenGraph cards, and a search-engine `noindex` lock are live on your **Cloudflare Pages preview**: `https://preview.arch-computing.pages.dev`.
5. **Before going public, the founders must:**
   - Complete a **legal review** of the Privacy, Terms, and Cookie pages.
   - Confirm your **PDPO registration status** and decide your **enquiry message retention window** (`[NEEDS-FOUNDER]` in `src/app/components/policies.tsx`).
   - Connect your final custom domain, update `SITE_URL` in `src/app/utils/seo.ts`, and follow `docs/LAUNCH_SWITCH.md` to turn on search-engine indexing and deploy to `main`.
