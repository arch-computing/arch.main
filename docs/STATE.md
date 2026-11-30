# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 30 November 2026 (Task 007 — Bundle 4: Work Engineering Showcase, About with Verified Facts, Warm Paper FAQs)
**Active Branch:** `phase2/bundle-4`
**Active Phase:** Day 5 Build Sprint — Bundle 4 Completed (Awaiting Supervisor Review)
**Source Code Status (`src/`):** Work page rebuilt as an Engineering Showcase centered on the verified Uganda school system (`207` learners, `19` staff, `20+` teachers, `1,600+` marks records) and Arch Labs R&D tools; About page stripped of all unverified metrics, featuring 3 years engineering foundation, Uganda-first operational focus, and zero placeholder founder names in rendered UI; FAQ page rebuilt with warm paper aesthetic answering UGX/USD pricing, 2–4 week timelines, and full Source Code / Design Files handover; clean routes across `/work`, `/about`, `/faq`, and legacy redirects with 0 critical and 0 serious axe violations.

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
| **Bundle 5 (Capabilities & Pre-Launch Cut Line)** | **NEXT** | Clean up `/capabilities` page to align with the 4 core practices; perform pre-launch cut-line audit. |

---

## 2. Bundle 4 Production Build & Performance Ledger

- **Bundle 4 Production Build (`vite build`):** Passed cleanly in `8.29s`.
  - `Work` / `UseCases`: `21.34 kB` (`5.06 kB` gzip)
  - `About`: `15.92 kB` (`3.94 kB` gzip)
  - `FAQs`: `13.06 kB` (`4.52 kB` gzip)
  - `Automation`: `14.77 kB` (`5.18 kB` gzip)
  - `SoftwareAndData`: `13.80 kB` (`5.06 kB` gzip)
  - `Design`: `14.76 kB` (`5.22 kB` gzip)
  - `Web`: `12.83 kB` (`4.84 kB` gzip)
  - `OwnershipSection`: `5.33 kB` (`2.04 kB` gzip)
  - `index` core bundle: `411.25 kB` (`132.66 kB` gzip)
- **Throttled 4G Mid-Range Android Emulation (`390x844`, `1.6 Mbps`, `150ms` RTT, `4x` CPU):**
  - `/work`: **LCP `2,108 ms`** (`<= 2.5s`), **CLS `0.0015`** (`<= 0.1`), `222.1 KB` wire transfer.
  - `/about`: **LCP `2,012 ms`** (`<= 2.5s`), **CLS `0.0014`** (`<= 0.1`), `220.0 KB` wire transfer.
  - `/faq`: **LCP `2,116 ms`** (`<= 2.5s`), **CLS `0.0018`** (`<= 0.1`), `214.6 KB` wire transfer.
- **Axe Accessibility Audit (`390px` & `1440px`):**
  - `/work`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - `/about`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - `/faq`: `0` critical, `0` serious, `0` moderate, `0` minor.
- **Responsive Layout Verification (320px, 390px, 768px, 1440px):**
  - Zero horizontal overflow (`scrollWidth <= clientWidth`) across all 4 breakpoints on all 3 pages.

---

## 3. Locked Decisions & Verified Proof Registry

### Locked Architecture & Copy
1. **Direction:** **C + B Merged** (Prototype D tokens, dark-first with warm paper alternating bands).
2. **Audience & Location:** Primary = businesses in Uganda; Secondary = remote clients and larger organisations. Show `"Uganda"` only.
3. **Contact Coordinates (`src/app/brand.ts`):** `archcomputing3@gmail.com`, `+256762336559`, `https://wa.me/256762336559`.
4. **Pricing & Product Status:** Custom quotation based on written scope (`'Get a quote'`). Quoted in UGX for Uganda, optional USD for remote clients. **Arch AI** = `Beta`.
5. **Confirmed Ownership Deliverables (`OwnershipSection.tsx`):**
   - **Source Code** — handed over after full payment.
   - **Design Files** — handed over after full payment.
   - Embedded across all service and showcase pages.
6. **Verified Metrics & Proof:**
   - Permitted references only: `"3 years of engineering experience"` and `"Custom quotations"`.
   - Verified Uganda School deployment (name withheld by request): `1 system in production`, `Used by over 20 teachers`, `Managing 207 enrolled learners and 19 active staff`, `Live marks pipeline with 1,600+ records.`
   - Stripped unverified metrics: Zero mentions of 98% retention, 20+ systems, or 7+ partners.
   - Zero placeholder founder names in rendered UI (`[NEEDS-FOUNDER]` internal code comment preserved).
7. **Lead Capture:** No backend; prefilled WhatsApp link (`+256 762 336 559`) + single-column email form pointing to `archcomputing3@gmail.com`.
8. **Legal & Policies Status:** Uganda-neutral text styled in Prototype D warm paper tokens (`src/app/components/policies.tsx`). **FLAGGED FOR LAWYER REVIEW** before enterprise launch.
9. **Backend / Supabase:** `supabase/` remains isolated and untouched.

---

## 4. Completed Tasks (Task 007 — Bundle 4: Work, About, FAQs)

- [x] **T1: Work Page (`Work.tsx`):** Rebuilt as an Engineering Showcase. Section 1 features the "Smart Report Engine" for Ugandan schools with exact verified metrics (`207` learners, `19` staff, `20+` teachers, `1,600+` records) and detailed architecture breakdown (React, Supabase, offline sync, PDF compiler) without naming the school. Section 2 features Arch Labs R&D tools (Arch AI Beta WhatsApp engine, MoMo webhook reconciler, offline POS). Embedded compact `OwnershipSection`.
- [x] **T2: About Page (`About.tsx`):** Stripped all unverified metrics (98%, 20+ systems, 7+ partners). Built on verified 3 years of software engineering experience and Uganda-first focus (cellular efficiency, MoMo built-in, fault tolerance). Preserved `[NEEDS-FOUNDER]` code comment with zero placeholder founder names in rendered UI. Embedded full `OwnershipSection`.
- [x] **T3: FAQ Page (`FAQs.tsx`):** Rebuilt on warm paper aesthetic with live category filter and search. Accurately reflects custom quotes in UGX (optional USD), 2–4 week timelines for SME systems and 1–2 weeks for automations, full client ownership handover of Source Code & Design Files after full payment, and Mobile Money integrations. Re-exported in `src/app/pages/resources/FAQs.tsx`.
- [x] **T4: Routing & Clean Re-exports:** Updated `src/app/routes.tsx` to mount `/work`, `/faq`, and `/faqs`. Re-exported canonical implementations in `resources/CaseStudies.tsx` and `UseCases.tsx` so legacy links cleanly render the Engineering Showcase without 404s.
- [x] **T5: Unverified Claims Audit:** Zero 24/7 SLA guarantees, zero ISO certifications, zero 14-day MVP promises.
- [x] **T6: Verification & Contact Sheets:** Verified production build, axe accessibility (`0` critical/serious), 4-breakpoint responsive layout (`0` overflow), and generated 3 contact sheets (`docs/reports/img/work-bundle4-contact-sheet.png`, `docs/reports/img/about-bundle4-contact-sheet.png`, `docs/reports/img/faq-bundle4-contact-sheet.png`).

---

## 5. Next Actions

1. Supervisor review of `REPORT-007.md` and contact sheets for Work, About, and FAQ pages.
2. Next Builder prompt: **Bundle 5 / Pre-Launch Cut Line** (Capabilities cleanup, prerender verification, honesty audit, real-phone QA before sign-off).
