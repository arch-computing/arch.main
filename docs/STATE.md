# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 30 November 2026 (Task 006 — Bundle 3 Services Rebuild: Automation & AI, Software & Data Systems, Brand & Product Design)
**Active Branch:** `phase2/bundle-3`
**Active Phase:** Day 4/5 Build Sprint — Bundle 3 Services Completed (Awaiting Supervisor Review)
**Source Code Status (`src/`):** All 4 canonical service pages (`/services/web`, `/services/automation`, `/services/software-and-data`, `/services/design`) strictly implement canonical `ServiceTemplate.tsx` with full `OwnershipSection` (Source Code & Design Files after full payment). Obsolete pages (`AuraAI.tsx`, `SoftwareDevelopment.tsx`, `Database.tsx`) deleted with clean redirects in `routes.tsx` preventing 404s. Clean console, 0 critical and 0 serious axe violations.

---

## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js eliminated (-510.92 kB chunk); `three` and `@types/three` removed. |
| **Day 2 Design Tokens** | **DONE** | Self-hosted Latin WOFF2 fonts (`68.86 KB` total, 0 Google Fonts requests) + Prototype D tokens. |
| **Gate B & Research** | **DONE** | Cleaned `13-site-spec.md` & 1-page `14-research-decisions.md`. |
| **Bundle 1 (Nav, Footer, StickyBar, Home)** | **DONE** | Canonical shell & dark/paper Home; 4G LCP `2,264 ms`, `CLS 0.0115`, 0 critical/serious axe. |
| **Bundle 2 (Ownership, ServiceTemplate, Web, Contact, Legal)** | **DONE** | Locked OwnershipSection; shared Charter 5.2 `ServiceTemplate`; rebuilt `Web.tsx` with verified school proof (`207` learners / `19` staff / `20+` teachers / `1,600+` records); rebuilt `Contact.tsx` dual WhatsApp + no-backend email flow; polished `policies.tsx`. |
| **Bundle 3 (Remaining Service Pages: Automation, Software & Data, Design)** | **DONE** | Rebuilt remaining 3 service pages on canonical `ServiceTemplate` with full `OwnershipSection`; deleted 3 obsolete pages (`AuraAI`, `SoftwareDevelopment`, `Database`); updated routing with zero 404s; 0 axe violations; 4G LCP < 2.3s, CLS < 0.003. |
| **Bundle 4 (About, Work/Case Studies, Capabilities & Launch Cut Line)** | **NEXT** | Clean up `/about`, `/capabilities`, and case studies; perform pre-launch cut-line audit. |

---

## 2. Bundle 3 Production Build & Performance Ledger

- **Bundle 3 Production Build (`vite build`):** Passed cleanly in `9.30s`.
  - `Automation`: `15.14 kB` (`5.26 kB` gzip)
  - `SoftwareAndData`: `13.80 kB` (`5.06 kB` gzip)
  - `Design`: `14.76 kB` (`5.22 kB` gzip)
  - `Web`: `13.10 kB` (`4.89 kB` gzip)
  - `ServiceTemplate`: `17.18 kB` (`3.21 kB` gzip)
  - `OwnershipSection`: `5.33 kB` (`2.04 kB` gzip)
  - `index` core bundle: `410.87 kB` (`132.67 kB` gzip)
- **Throttled 4G Mid-Range Android Emulation (`390x844`, `1.6 Mbps`, `150ms` RTT, `4x` CPU):**
  - `/services/automation`: **LCP `2,048 ms`** (`<= 2.5s`), **CLS `0.0011`** (`<= 0.1`), `223.3 KB` wire transfer.
  - `/services/software-and-data`: **LCP `2,236 ms`** (`<= 2.5s`), **CLS `0.0003`** (`<= 0.1`), `223.9 KB` wire transfer.
  - `/services/design`: **LCP `2,076 ms`** (`<= 2.5s`), **CLS `0.0021`** (`<= 0.1`), `222.5 KB` wire transfer.
- **Axe Accessibility Audit (`390px` & `1440px`):**
  - `/services/automation`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - `/services/software-and-data`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - `/services/design`: `0` critical, `0` serious, `0` moderate, `0` minor.
- **Responsive Layout Verification (320px, 390px, 768px, 1440px):**
  - Zero horizontal overflow (`scrollWidth <= clientWidth`) across all 4 breakpoints on all 3 pages.
- **Legacy Route Redirection Verification (100% Passing):**
  - `/services/aura-ai` -> `/services/automation` (HTTP 200 via `<Navigate replace />`)
  - `/services/software-development` -> `/services/software-and-data` (HTTP 200 via `<Navigate replace />`)
  - `/services/database` -> `/services/software-and-data` (HTTP 200 via `<Navigate replace />`)
  - `/services/pro` -> `/services/software-and-data` (HTTP 200 via `<Navigate replace />`)

---

## 3. Locked Decisions & Verified Proof Registry

### Locked Architecture & Copy
1. **Direction:** **C + B Merged** (Prototype D tokens, dark-first with warm paper alternating bands).
2. **Audience & Location:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations. Show `"Uganda"` only.
3. **Contact Coordinates (`src/app/brand.ts`):** `archcomputing3@gmail.com`, `+256762336559`, `https://wa.me/256762336559`.
4. **Pricing & Product Status:** Custom quotation based on written scope (`'Get a quote'`). **Arch AI** = `Beta`.
5. **Confirmed Ownership Deliverables (`OwnershipSection.tsx`):**
   - **Source Code** — handed over after full payment.
   - **Design Files** — handed over after full payment.
   - Embedded across all 4 service pages.
6. **Verified Metrics & Proof:**
   - Permitted references only: `"3 years of engineering experience"` and `"Custom quotations"`.
   - Verified Uganda School deployment (name withheld by request): `1 system in production`, `Used by over 20 teachers`, `Managing 207 enrolled learners and 19 active staff`, `Live marks pipeline with 1,600+ records.`
   - Zero unverified metrics, zero invented client names, zero fake testimonials.
7. **Lead Capture:** No backend; prefilled WhatsApp link (`+256 762 336 559`) + single-column email form pointing to `archcomputing3@gmail.com`.
8. **Legal & Policies Status:** Uganda-neutral text styled in Prototype D warm paper tokens (`src/app/components/policies.tsx`). **FLAGGED FOR LAWYER REVIEW** before enterprise launch.
9. **Backend / Supabase:** `supabase/` remains isolated and untouched.

---

## 4. Completed Tasks (Task 006 — Bundle 3 Services)

- [x] **T1: Routing & Cleanup:** Deleted obsolete pages `AuraAI.tsx`, `SoftwareDevelopment.tsx`, and `Database.tsx`. Updated `src/app/routes.tsx` to mount canonical routes `/services/automation`, `/services/software-and-data`, `/services/design`, and `/services/web`. Added backward-compatible `<Navigate replace />` redirects for all legacy service URLs. Updated `Nav.tsx` navigation link to `/services/automation`.
- [x] **T2: Software & Data Systems (`/services/software-and-data`):** Built `SoftwareAndData.tsx` using `ServiceTemplate.tsx`. Focused copy on operational dashboards, inventory/POS, MTN MoMo/Airtel Money API reconciliations, and legacy spreadsheet data migration. Embedded `<OwnershipSection variant="full" />`.
- [x] **T3: Brand & Product Design (`/services/design`):** Rebuilt `Design.tsx` using `ServiceTemplate.tsx`. Focused copy on mobile UI/UX, clickable prototypes, design tokens, and brand identity manuals. Embedded `<OwnershipSection variant="full" />`.
- [x] **T4: Automation & AI (`/services/automation`):** Built flagship `Automation.tsx` using `ServiceTemplate.tsx`. Featured `Arch AI` explicitly labeled as `Beta`. Focused copy on business outcomes: 24/7 WhatsApp customer lead replies, Mobile Money webhook receipt verification, and daily operational sales summaries. Embedded `<OwnershipSection variant="full" />`.
- [x] **T5: Content Constraints & Token Audit:** Zero unverified metrics across all 3 pages. Zero raw hex codes and zero pixel font/spacing classes in `src/app/pages/services/`.
- [x] **T6: Verification & Contact Sheets:** Verified production build, axe accessibility (0 critical/serious), 4-breakpoint responsive layout (0 overflow), and generated 3 contact sheets (`docs/reports/img/automation-bundle3-contact-sheet.png`, `docs/reports/img/software-data-bundle3-contact-sheet.png`, `docs/reports/img/design-bundle3-contact-sheet.png`).

---

## 5. Next Actions

1. Supervisor review of `REPORT-006.md` and contact sheets for Automation, Software & Data, and Design.
2. Next Builder prompt: **Bundle 4** (About, Capabilities, Case Studies audit & pre-launch cut line).
