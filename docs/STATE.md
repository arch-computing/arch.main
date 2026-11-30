# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 29 November 2026 (Task 003 — Three.js Purge & Design Tokens Integration)
**Active Branch:** `phase2/hotfix`
**Active Phase:** Phase 2 Hotfix Lane & Design Tokens (M0 Hotfix Complete, Design Tokens In Progress)
**Source Code Status (`src/`):** Three.js fully purged; dead particle files removed; Prototype D tokens extracted.

---

## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js removed from `Capabilities.tsx` and `Support.tsx`; `CTASection.tsx`, `ParticleEngine.ts`, and `SupportParticleEngine.ts` deleted. `three` and `@types/three` uninstalled. **510.92 kB** bundle reduction achieved. |
| **Day 2 Design Tokens** | **IN PROGRESS** | Extracted Prototype D tokens (Plus Jakarta Sans, Instrument Serif, #0b0f17 canvas, #fbf9f4 / #f3ede2 warm paper surfaces, #cd5e33 keystone accent) into CSS/Tailwind configuration. |
| **Gate B: Site Spec** | **DONE** | Complete whole-site spec and canonical deduplication matrix documented in `docs/plan/13-site-spec.md`. |
| **Day 3 Build Sprint** | **READY** | Ready for Task 004 (Canonical Nav, Footer, and Sticky Mobile Bar). |

---

## 2. Bundle Reduction & Performance Ledger

- **Baseline Three.js Chunk:** `SupportParticleEngine-3dooIbFU.js` — **510.92 kB** minified (129.58 kB gzip).
- **Post-Purge Status:** Chunk eliminated entirely.
- **`three` & `@types/three`:** Absent from `package.json` and `node_modules`.
- **Build Warning:** Eliminated `(!) Some chunks are larger than 500 kB after minification`.
- **Build Duration:** Reduced from **13.73s** to **9.78s**.
- **Capabilities Route Chunk:** Dropped from 4.52 kB to 3.96 kB.
- **Support Route Chunk:** Dropped from 4.59 kB to 4.02 kB.

---

## 3. Locked Decisions (Recorded from Founder ID: 002 & Charter)

1. **Direction:** **C + B Merged** (Probe C's live WhatsApp / MTN MoMo product-first structure + Probe B's warmth: editorial voice, warm paper alternating sections, human tone). Probe A is dropped.
2. **Audience:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations, served by the same pages without fragmentation.
3. **Contact Coordinates:**
   - Single source of truth file: `src/app/brand.ts`
   - Email: `archcomputing3@gmail.com`
   - Phone: `+256762336559`
   - WhatsApp Link: `https://wa.me/256762336559`
   - Location display: "Uganda" only. No street address provided. Never invent an address.
4. **Pricing Policy:** Custom quotation based on scope. Primary pricing CTA: **'Get a quote'**. No fixed pricing tables or package tiers shown.
5. **Product Catalogue:**
   - **Arch AI:** Status = `Beta`.
   - Other products: None yet (no other products).
6. **Proof & Identity Integrity:**
   - Real projects, past clients, and founder names: **NOT PROVIDED**.
   - Rule: **Never invent them**. Use Rungs 1 & 2 of Proof Ladder (craft, interactive demos, clear delivery method) until founder provides verified client names.
7. **Legal & Policies Status:**
   - `src/app/components/policies.tsx` stripped of all Russian law (152-FZ) and Yandex references. Replaced with minimal neutral text for Uganda with no unsupported compliance claims.
   - **FLAGGED FOR LAWYER REVIEW:** The privacy and terms policy text requires formal review by a Ugandan legal professional prior to full enterprise operations.
8. **Backend / Supabase Mapping (Out of Scope):**
   - `supabase/functions/server/index.tsx` defines a Hono KV API server with routes `/make-server-23ba225e/contact` and `/newsletter`.
   - Status: Kept isolated. Frontend uses client-side WhatsApp routing and isolated contact state; `supabase/` is not modified or extended.

---

## 4. Completed Tasks (Day 2 Hotfix Queue & Task 003)

- [x] **H1:** Delete `SK_DIGITECH_STATUS.md` after verifying no imports or links (commit `eaec207`).
- [x] **H2:** Clean `policies.tsx` (remove 152-FZ, Yandex, neutral Uganda text, email `archcomputing3@gmail.com`) (commit `2469a7c`).
- [x] **H3:** Replace 3 coloured pills on `Web.tsx` with Arch 'A' mark (`arch-mark-dark.svg`) (commit `68daccd`).
- [x] **H4:** Stop `/` loading Three.js (remove CTASection from Home render) (commit `8d500e0`).
- [x] **H5:** Remove YouTube embed (`dQw4w9WgXcQ` / VideoShowcase) from Home (commit `3a47a97`).
- [x] **H6:** Add catch-all 404 route and minimal 404 page; fix dead links (/case-studies, /docs, /infrastructure, /careers, etc.) to `/contact` or `/resources/case-studies` (commit `70045f0`).
- [x] **H7:** Put contact details in `src/app/brand.ts`; purge foreign/placeholder contact strings across `src/` (`Hassan`, `hardinderuz@gmail.com`, `Mukono`, `Along Kampala-Jinja Road`) (commit `c93c254`).
- [x] **H8:** Confirm `noindex` is ON site-wide and add `public/robots.txt` Disallow: / (commit `078398e`).
- [x] **R1 Recon:** Documented Three.js bundle impact and deletion order.
- [x] **Prototype D:** Built merged C+B prototype with Navbar, Hero, Who We Help (3 paths), Automation, Arch AI Beta, Footer, and sticky mobile bar in `docs/plan/prototypes/probe-d-merged.html`.
- [x] **Task 003 (Three.js Purge & Tokens):**
  - Removed canvas mounts and particle imports from `Capabilities.tsx` and `Support.tsx`.
  - Deleted dead files `CTASection.tsx`, `ParticleEngine.ts`, `SupportParticleEngine.ts`.
  - Uninstalled `three` and `@types/three` from `package.json`.
  - Extracted Prototype D tokens (fonts, dark background `#0b0f17`, warm paper surfaces `#fbf9f4` / `#f3ede2`, `#cd5e33` keystone accent) into `fonts.css`, `theme.css`, and `tailwind.css`.

---

## 5. Next Actions

1. Complete Gate B `13-site-spec.md` with page-by-page token and component breakdown.
2. Proceed to Day 3 canonical component build sprint.
