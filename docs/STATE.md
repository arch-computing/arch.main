# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 30 November 2026 (Task 008 — Bundle 5A + 5B: Art Direction Tokens, Single Font Swap, Template Chrome Purge, and FACTS.md)
**Active Branch:** `phase2/bundle-5`
**Active Phase:** Day 5 Polish Sprint — Bundle 5A + 5B Completed (Awaiting Supervisor Review)
**Source Code Status (`src/`):** Art Direction Spec applied across entire site: single font family (`Plus Jakarta Sans`) loaded with a 61.2% font payload reduction (27.35 KB total) and near-zero CLS; warm charcoal (`#14110F`) and warm concrete paper (`#F7F6F3`) tokens active with locked primary (`#CD5E33`); template chrome completely purged (mono eyebrows, non-sequential "01 //" numbers, italic numerals, card-in-card nesting removed); Design page headline rewritten cleanly; `docs/FACTS.md` truth registry established; 0 horizontal overflow at 320/390/768/1440px; 0 critical/serious axe violations; 0 console errors.

---

## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js eliminated (-510.92 kB chunk); `three` and `@types/three` removed. |
| **Day 2 Design Tokens** | **DONE** | Self-hosted Latin WOFF2 fonts (`68.86 KB` total, 0 Google Fonts requests) + Prototype D tokens. |
| **Gate B & Research** | **DONE** | Cleaned `13-site-spec.md` & 1-page `14-research-decisions.md`. |
| **Bundle 1 (Nav, Footer, StickyBar, Home)** | **DONE** | Canonical shell & dark/paper Home; 4G LCP `2,264 ms`, `CLS 0.0115`, 0 critical/serious axe. |
| **Bundle 2 (Ownership, ServiceTemplate, Web, Contact, Legal)** | **DONE** | Locked OwnershipSection; shared Charter 5.2 `ServiceTemplate`; rebuilt `Web.tsx` with verified school proof; rebuilt `Contact.tsx` dual WhatsApp + no-backend email flow; polished `policies.tsx`. |
| **Bundle 3 (Remaining Service Pages: Automation, Software & Data, Design)** | **DONE** | Rebuilt remaining 3 service pages on canonical `ServiceTemplate` with full `OwnershipSection`; deleted 3 obsolete pages (`AuraAI`, `SoftwareDevelopment`, `Database`); updated routing with zero 404s; 0 axe violations; 4G LCP < 2.3s, CLS < 0.003. |
| **Bundle 4 (Work Engineering Showcase, About, FAQs)** | **DONE** | Rebuilt `Work.tsx` as Engineering Showcase (Smart Report Engine + Arch Labs); rebuilt `About.tsx` with verified 3 years experience and zero placeholder founder names; rebuilt `FAQs.tsx` with warm paper tokens (UGX/USD quotes, 2–4 week timelines, ownership handover); 0 axe violations, 4G LCP < 2.4s, CLS < 0.002. |
| **Bundle 5A + 5B (Tokens, Single Font & Chrome Purge)** | **DONE** | Single font swap (`Plus Jakarta Sans`), -61.2% font payload drop (`27.35 KB`), warm charcoal + concrete paper tokens, template chrome purged across all components/pages, Design page headline fixed, `docs/FACTS.md` established. |
| **Bundle 5C (Capabilities & Pre-Launch Cut Line)** | **NEXT** | Clean up `/capabilities` page to align with the 4 core practices; perform pre-launch cut-line audit. |

---

## 2. Bundle 5A + 5B Production Build & Performance Ledger

- **Bundle 5 Production Build (`vite build`):** Passed cleanly in `8.05s`.
  - `Work` / `UseCases`: `20.74 kB` (`5.01 kB` gzip)
  - `About`: `15.66 kB` (`3.86 kB` gzip)
  - `FAQs`: `12.92 kB` (`4.48 kB` gzip)
  - `Automation`: `14.67 kB` (`5.14 kB` gzip)
  - `SoftwareAndData`: `13.68 kB` (`5.03 kB` gzip)
  - `Design`: `14.64 kB` (`5.19 kB` gzip)
  - `Web`: `12.70 kB` (`4.81 kB` gzip)
  - `OwnershipSection`: `5.12 kB` (`1.97 kB` gzip)
  - `index` core bundle: `411.04 kB` (`132.61 kB` gzip)
- **Font Optimization Ledger:**
  - Active font files: **1 file** (`public/fonts/plus-jakarta-sans-latin-var.woff2`).
  - Purged font files: `instrument-serif-latin-regular.woff2` and `instrument-serif-latin-italic.woff2` deleted (-43.16 KB savings, -61.2%).
  - Total font transfer payload: **`27.35 KB`**.
  - Font HTTP requests per page: **1 request**.
  - Heading CLS: **`0.000` to `0.0015`** across all audited pages (zero font-swap layout shift).
- **Throttled 4G Mid-Range Android Emulation (`390x844`, `1.6 Mbps`, `150ms` RTT, `4x` CPU):**
  - `/`: **LCP `2,476 ms`** (`<= 2.5s`), **CLS `0.0166`** (`<= 0.1`), `207.2 KB` wire transfer.
  - `/services/design`: **LCP `2,020 ms`** (`<= 2.5s`), **CLS `0.0015`** (`<= 0.1`), `207.1 KB` wire transfer.
  - `/work`: **LCP `2,124 ms`** (`<= 2.5s`), **CLS `0.0000`** (`<= 0.1`), `208.2 KB` wire transfer.
  - `/about`: **LCP `2,232 ms`** (`<= 2.5s`), **CLS `0.0011`** (`<= 0.1`), `206.0 KB` wire transfer.
  - `/faq`: **LCP `1,804 ms`** (`<= 2.5s`), **CLS `0.0007`** (`<= 0.1`), `200.7 KB` wire transfer.
- **Axe Accessibility Audit (`390px` & `1440px`):**
  - `0` critical, `0` serious across all pages and viewports.
- **Console & Overflow Verification:**
  - `0` horizontal overflow (`scrollWidth <= clientWidth`) across 320px, 390px, 768px, 1440px on all pages.
  - `0` console errors / warnings on cold load (favicon added to eliminate browser 404).

---

## 3. Locked Decisions & Verified Proof Registry

### Locked Architecture & Copy
1. **Typography & Styling:** Single font family `Plus Jakarta Sans` across all elements; base font size `18px` (`1.125rem`). Warm charcoal (`#14110F`) and concrete paper (`#F7F6F3`) tokens with locked primary accent (`#CD5E33`).
2. **Template Chrome Status:** Zero ALL-CAPS mono eyebrows, zero non-sequential "01 //" numbers, zero italic serif numerals, zero card-in-card nested borders.
3. **Truth Registry (`docs/FACTS.md`):** All claims must trace to `docs/FACTS.md`. Unverified claims (e.g. 98% retention, 20+ systems, 7+ partners, 24/7 SLA, 14-day MVP, 4 viewports / 0 guesses) are permanently banned.
4. **Audience & Location:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations. Show `"Uganda"` only.
5. **Contact Coordinates (`src/app/brand.ts`):** `archcomputing3@gmail.com`, `+256762336559`, `https://wa.me/256762336559`.
6. **Pricing & Delivery Timelines:** Custom quotation based on written scope (`'Get a quote'`). Quoted in UGX for Uganda, optional USD for remote clients. Delivery: **2–4 weeks** standard for SME systems; **1–2 weeks** for automations. **Arch AI** = `Beta`.
7. **Confirmed Ownership Deliverables (`OwnershipSection.tsx`):**
   - **Source Code** — handed over after full payment.
   - **Design Files** — handed over after full payment.
   - Embedded across all service and showcase pages.
8. **Verified Metrics & Proof:**
   - Permitted references only: `"3 years of engineering experience"` and `"Custom quotations"`.
   - Verified Uganda School deployment (name withheld by request): `1 system in production`, `Used by over 20 teachers`, `Managing 207 enrolled learners and 19 active staff`, `Live marks pipeline with 1,600+ records.`
   - Zero placeholder founder names in rendered UI (`[NEEDS-FOUNDER]` internal code comment preserved).
9. **Lead Capture:** No backend; prefilled WhatsApp link (`+256 762 336 559`) + single-column email form pointing to `archcomputing3@gmail.com`.
10. **Legal & Policies Status:** Uganda-neutral text styled in concrete paper tokens (`src/app/components/policies.tsx`). **FLAGGED FOR LAWYER REVIEW** before enterprise launch.
11. **Backend / Supabase:** `supabase/` remains isolated and untouched.

---

## 4. Completed Tasks (Task 008 — Bundle 5A + 5B: Tokens and Chrome)

- [x] **T1: `FACTS.md` Truth Registry:** Created `docs/FACTS.md` establishing single source of truth for verified founder facts (delivery, payments, ownership handover, school metrics, 3 years experience, Beta status of Arch AI), banned claims registry, and verification checklist.
- [x] **T2: Single Font Swap:** Stripped `Instrument Serif` and monospace fonts from repo and CSS. Deleted unused font files (`public/fonts/instrument-serif-latin-regular.woff2` and `public/fonts/instrument-serif-latin-italic.woff2`), saving 43.16 KB (-61.2% font payload). Increased body text to 18px. Eliminated font-swap CLS.
- [x] **T3: Color Tokens Update:** Updated `src/styles/theme.css` with warm charcoal (`#14110F`, `#1C1917`, `#24201D`, `#2E2926`) and concrete paper (`#F7F6F3`, `#EFECE6`, `#DBD7CF`), locked primary `#CD5E33`. Verified accessible contrast.
- [x] **T4: Template Chrome Purge:** Eradicated ALL-CAPS mono eyebrows, non-sequential "01 //" numbers, italic numerals, and nested card-in-card borders across all pages and components (`OwnershipSection`, `ServiceTemplate`, all 4 service pages, `Home`, `Work`, `About`, `Contact`, `FAQs`, `Nav`, `Footer`, `policies`, `NotFound`).
- [x] **T5: Design Page Fix:** Rewrote the wrapping six-line headline to `Interface and System Design Built for Implementation`. Replaced "4 Viewports / 0 Guesses" with verified facts (2–4 weeks standard delivery, custom quotes).
- [x] **T6: Verification & Contact Sheets:** Verified production build (`vite build` in 8.05s), axe accessibility (`0` critical/serious), 4-breakpoint responsive layout (`0` overflow), clean console (`0` errors), and generated contact sheets (`home-bundle5-contact-sheet.png`, `design-bundle5-contact-sheet.png`).

---

## 5. Next Actions

1. Supervisor review of `REPORT-008.md` and contact sheets for Home and Design pages.
2. Next Builder prompt: **Bundle 5C / Pre-Launch Cut Line** (Capabilities page cleanup, pre-launch cut-line audit, real-phone QA before sign-off).
