# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 30 November 2026 (Task 004 — Bundle 1 Build, Self-Hosted Font Pipeline, OwnershipSection & Research Sprint)
**Active Branch:** `phase2/bundle-1`
**Active Phase:** Day 3 Build Sprint — Bundle 1 Completed (Awaiting Supervisor Review)
**Source Code Status (`src/`):** Self-hosted WOFF2 fonts active (`68.86 KB` total); canonical `Nav`, `Footer`, `StickyMobileBar`, `OwnershipSection`, and `Home` built on Prototype D tokens with 0 critical and 0 serious axe violations.

---

## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js removed from `Capabilities.tsx` and `Support.tsx`; dead particle files deleted; `three` and `@types/three` uninstalled. **510.92 kB** bundle reduction achieved. |
| **Day 2 Design Tokens** | **DONE** | Self-hosted Latin WOFF2 fonts (`public/fonts/`, **68.86 KB** / `70,508 bytes` total across 3 files); Google Fonts CDN imports and legacy font families removed; full Prototype D palette & fluid type scale mapped in `fonts.css`, `theme.css`, `tailwind.css`. |
| **Gate B: Site Spec** | **DONE** | Cleaned `13-site-spec.md`: removed internal metrics as client guarantees, merged Database into Software and Data Systems, standardized to `Uganda`, removed competitor attacks. |
| **Research Sprint** | **DONE** | 1-page decisions doc (`docs/plan/14-research-decisions.md`) covering 5 required areas, each with decision + 2 verified sources. |
| **Bundle 1 (Nav, Footer, StickyBar, Home, Ownership)** | **DONE** | Built cleanly using tokens only. Throttled 4G LCP: **2,264 ms** (`CLS: 0.0115`), 0 critical / 0 serious axe violations at 390px and 1440px, 0 overflow across 320–1440px. |
| **Bundle 2 (Services & Contact)** | **NEXT** | Build shared service template, consolidated Software and Data Systems, Automation & AI, Web, Design, and Contact quote flow. |

---

## 2. Bundle Reduction & Performance Ledger

- **Baseline Three.js Chunk:** `SupportParticleEngine-3dooIbFU.js` — **510.92 kB** minified (`129.58 kB` gzip) -> **Eliminated**.
- **Home Route Chunk (`npm run build`):** Dropped from `72.89 kB` (`25.00 kB` gzip) to **`29.60 kB` (`7.22 kB` gzip)** (`Home` extra CSS dropped from `4.56 kB` to `0 kB`).
- **Core App Chunk (`index`):** Dropped from `452.60 kB` (`144.50 kB` gzip) to **`411.50 kB` (`132.73 kB` gzip)**.
- **Self-Hosted Font Payload (`public/fonts/`):**
  - `plus-jakarta-sans-latin-var.woff2`: `27,348 bytes` (`26.71 KB`)
  - `instrument-serif-latin-regular.woff2`: `21,032 bytes` (`20.54 KB`)
  - `instrument-serif-latin-italic.woff2`: `22,128 bytes` (`21.61 KB`)
  - **Total Font Payload:** **`70,508 bytes` (`68.86 KB` / `70.51 kB`)**; zero Google Fonts network requests.
- **Throttled 4G Mid-Range Android Emulation (`390x844`, `1.6 Mbps`, `150ms` RTT, `4x` CPU):**
  - **LCP:** `2,264 ms` (<= 2.5s budget)
  - **CLS:** `0.0115` (<= 0.10 budget)
  - **Total Transferred Payload:** `223.9 KB`

---

## 3. Locked Decisions & Founder Confirmation Queue

### Locked
1. **Direction:** **C + B Merged** (Probe D tokens + live Example conversation workflow + warm paper sections).
2. **Audience:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations, served by the same pages.
3. **Contact Coordinates:** `src/app/brand.ts` — `archcomputing3@gmail.com`, `+256762336559`, `https://wa.me/256762336559`, location `"Uganda"` only.
4. **Pricing Policy:** Custom quotation based on scope, primary CTA `'Get a quote'`.
5. **Product Catalogue:** **Arch AI** labeled `Beta`. No other products.
6. **Legal & Policies Status:** Neutral Uganda text in `src/app/components/policies.tsx`; **FLAGGED FOR LAWYER REVIEW**.
7. **Backend / Supabase:** `supabase/` remains isolated and untouched.

### `[NEEDS-FOUNDER]` Open Items
- **Ownership Deliverables (`OwnershipSection.tsx`):** `Source Code` and `Design Files` are confirmed. Confirm or exclude the 4 remaining items marked `[NEEDS-FOUNDER: confirm]`:
  1. Full Git History
  2. Deployment Guide
  3. Hosting in Client's Name
  4. Documented Workflows
- **Real Projects, Client Names & Business Hours:** Still not provided; keep Proof Ladder Rungs 1 & 2 only.
- **Out-of-Scope Pre-Existing Browser Findings (Needs Ticket / Scope Expansion):**
  1. Missing `/favicon.ico` in `public/` & `index.html` causes a 404 console error on fresh browser load.
  2. Static social share raster PNG (`og:image`) in `public/` & `index.html` (Home currently sets runtime `og:image` to `BRAND_LOGO`, and `index.html` lacks static build-time tags because both `index.html` and `public/` outside `public/fonts/` are outside the Bundle 1 scope fence).

---

## 4. Completed Tasks (Up to Task 004)

- [x] **M0 Hotfixes (H1–H8) + Task 003 (Three.js Purge):** Completed on `phase2/hotfix`.
- [x] **Task 004-T1:** Self-hosted Latin WOFF2 fonts (`68.86 KB`), removed Google Fonts links & old font families, consolidated Prototype D CSS tokens (`5f6ea5d`).
- [x] **Task 004-T2:** Cleaned `docs/plan/13-site-spec.md`: removed internal metrics as client guarantees, merged Database into Software and Data Systems, standardized to `Uganda`, removed competitor attacks (`f92710e`).
- [x] **Task 004-T3:** Built canonical `src/app/components/OwnershipSection.tsx` with eyebrow, headline, 1-sentence intro, 6 deliverable check-cards, and 1 dark callout card with 3 handover promises (`d7a3b43`).
- [x] **Task 004-T4:** Built `Nav.tsx` (+ `Navbar.tsx` re-export), `StickyMobileBar.tsx`, `Footer.tsx`, and `Home.tsx` using locked tokens, explicit `Example conversation` label, zero telecom logos, `Beta` label on Arch AI, and `OwnershipSection` short strip (`578d095`).
- [x] **Task 004-T5:** Completed 60-minute research sprint into 1-page `docs/plan/14-research-decisions.md` (`4f797c0`).

---

## 5. Next Actions

1. Supervisor review of `REPORT-004.md`, `14-research-decisions.md`, updated `13-site-spec.md`, and `home-bundle1-contact-sheet.png`.
2. Founder confirmation on the 4 `[NEEDS-FOUNDER: confirm]` deliverables in `OwnershipSection`.
3. Next Builder prompt: **Bundle 2** (Service Pages including consolidated Software and Data Systems + Contact Quote Flow).
