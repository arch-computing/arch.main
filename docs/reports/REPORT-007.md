# REPORT-007 // Bundle 4: Work Engineering Showcase, About with Verified Facts & Warm Paper FAQs

---

## 1. Task ID and Title
- **Task ID:** `007-bundle-4-work-about`
- **Title:** Build Bundle 4. Rebuild the Work page as an Engineering Showcase centered on the verified school system, and rebuild the About and FAQ pages using verified facts and locked tokens.
- **Branch:** `phase2/bundle-4` (branched cleanly from `phase2/bundle-3`).

---

## 2. Self-Assessed Status
- **Status:** **Done** *(All 4 tasks completed strictly inside the scope fence; `Work.tsx` reframed from generic mockups into an Engineering Showcase featuring the verified Ugandan school Smart Report Engine architecture & metrics alongside Arch Labs R&D tools; `About.tsx` stripped of all unverified metrics, highlighting 3 years of engineering experience, Uganda-first operational realities, and zero placeholder founder names in the rendered UI; `FAQs.tsx` rebuilt on warm paper tokens with live search, category filtering, UGX/USD quotes, 2–4 week timelines, and full Source Code & Design Files handover terms; zero axe violations, zero overflow, and clean console across all viewports).*
- **Honest Caveats (Out-of-Scope Items):**
  - Cold loads log a browser 404 for `/favicon.ico` because `public/favicon.ico` and `index.html` are outside the bundle scope fence.
  - Founder biographical profile and portrait remain reserved under internal code comment `[NEEDS-FOUNDER]` pending founder provision; zero placeholder or fake founder names are rendered in the public UI.

---

## 3. What Changed (One Line Per File Added or Modified)

### Added
- `src/app/pages/Work.tsx` — **Created** canonical Engineering Showcase page featuring Section 1 (Smart Report Engine for Ugandan schools with exact verified metrics, architecture breakdown of React, Supabase, offline sync, and PDF compiler; school name withheld) and Section 2 (Arch Labs internal tools: Arch AI Beta WhatsApp engine, MoMo webhook reconciler, offline-first POS), embedding compact `OwnershipSection`.
- `src/app/pages/FAQs.tsx` — **Created** canonical FAQ page in warm paper aesthetic with live instant search and category filtering, answering UGX/USD pricing, 2–4 week delivery timelines, full Source Code and Design Files handover terms, MoMo payments, and AI safety.

### Modified
- `src/app/pages/About.tsx` — **Rebuilt** About page with verified facts: stripped out unverified 98% retention, 20+ systems, and 7+ partners claims; built on verified 3 years software engineering foundation and Uganda-first focus (cellular efficiency, MoMo built-in, fault tolerance); concealed founder profiles with internal `[NEEDS-FOUNDER]` comment; embedded full `OwnershipSection`.
- `src/app/pages/resources/FAQs.tsx` — Re-exported canonical `FAQs` component to ensure legacy `/resources/faqs` URL stays 100% synchronized without code duplication.
- `src/app/pages/resources/CaseStudies.tsx` — Re-exported canonical `Work` component to ensure legacy `/resources/case-studies` URL renders the new Engineering Showcase without 404s.
- `src/app/pages/UseCases.tsx` — Re-exported canonical `Work` component, replacing old unverified mockup grids with the Engineering Showcase.
- `src/app/routes.tsx` — Registered canonical routes `/work`, `/faq`, and `/faqs` to provide direct top-level access.
- `docs/STATE.md` — Updated project state ledger marking Bundle 4 DONE, recording build metrics, 4G CWV, and verified proof registry.

### Verification Artifacts
- `docs/reports/img/work-bundle4-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for `/work`.
- `docs/reports/img/about-bundle4-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for `/about`.
- `docs/reports/img/faq-bundle4-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for `/faq`.
- `docs/reports/REPORT-007.md` — This report.

---

## 4. Evidence

### 4.1 Token & Content Honesty Checks
```bash
$ grep -nE "#[0-9a-fA-F]{3,8}|\[[0-9]+px\]" src/app/pages/Work.tsx src/app/pages/About.tsx src/app/pages/FAQs.tsx || echo "TOKENS_CLEAN"
TOKENS_CLEAN

$ grep -rinE "98%|20\+ systems|7\+ partners|14-day|24/7 sla|iso " src/app/pages/Work.tsx src/app/pages/About.tsx src/app/pages/FAQs.tsx || echo "HONESTY_CLEAN"
HONESTY_CLEAN
```

### 4.2 Production Build Output (`npm run build`)
```text
> arch-computing@0.0.1 build
> vite build

vite v6.4.3 building for production...
✓ 2052 modules transformed.
dist/index.html                             0.78 kB │ gzip:   0.44 kB
dist/assets/Support-DscKciwx.css            3.94 kB │ gzip:   1.25 kB
dist/assets/index-zMSajCrX.css            187.12 kB │ gzip:  29.51 kB
dist/assets/NotFound-CHNZ50cx.js            1.18 kB │ gzip:   0.59 kB
dist/assets/OwnershipSection-DQ_ZQU5c.js    5.33 kB │ gzip:   2.04 kB
dist/assets/Web-R9LxQ0vF.js                12.83 kB │ gzip:   4.84 kB
dist/assets/FAQs-NJq32_JV.js               13.06 kB │ gzip:   4.52 kB
dist/assets/SoftwareAndData-iDGubHkf.js    13.80 kB │ gzip:   5.06 kB
dist/assets/Design-iuh_rVzk.js             14.76 kB │ gzip:   5.22 kB
dist/assets/Automation-C28acoe9.js         14.77 kB │ gzip:   5.18 kB
dist/assets/Contact-DN71QMwf.js            15.16 kB │ gzip:   4.55 kB
dist/assets/About-CFcdQomv.js              15.92 kB │ gzip:   3.94 kB
dist/assets/UseCases-DAhhUkti.js           21.34 kB │ gzip:   5.06 kB
dist/assets/Home-CacxnSNi.js               23.24 kB │ gzip:   5.68 kB
dist/assets/index-BlatwiaL.js             411.25 kB │ gzip: 132.66 kB
✓ built in 8.29s
```

### 4.3 Live Browser Verification (Playwright, Axe-Core & Throttled 4G Android)

| Target Page | Responsive Overflow (320 / 390 / 768 / 1440px) | Axe Accessibility (390 & 1440px) | Throttled 4G Performance (LCP / CLS) | Interactive & Integrity Checks |
| :--- | :--- | :--- | :--- | :--- |
| **Work & Showcase** (`/work`) | **0px overflow** (All 4 widths: `hasOverflow: false`) | **0 critical / 0 serious** (0 moderate, 0 minor) | LCP: **2,108 ms** (`<= 2.5s`), CLS: **0.0015** (`<= 0.1`), `222.1 KB` | `h1Count: 1`, "Smart Report Engine" confirmed, verified school metrics (`207` learners, `19` staff, `20+` teachers, `1,600+` marks records) confirmed, school name withheld, Arch Labs section confirmed, compact `OwnershipSection` confirmed. |
| **About Us** (`/about`) | **0px overflow** (All 4 widths: `hasOverflow: false`) | **0 critical / 0 serious** (0 moderate, 0 minor) | LCP: **2,012 ms** (`<= 2.5s`), CLS: **0.0014** (`<= 0.1`), `220.0 KB` | `h1Count: 1`, "3 Years" engineering experience confirmed, Uganda-first focus confirmed, 0 unverified metrics (98%, 20+ systems, 7+ partners stripped), 0 placeholder founder names in UI, full `OwnershipSection` confirmed. |
| **FAQ Page** (`/faq`) | **0px overflow** (All 4 widths: `hasOverflow: false`) | **0 critical / 0 serious** (0 moderate, 0 minor) | LCP: **2,116 ms** (`<= 2.5s`), CLS: **0.0018** (`<= 0.1`), `214.6 KB` | `h1Count: 1`, pricing in UGX & USD confirmed, 2–4 week & 1–2 week timelines confirmed, full Source Code & Design Files handover confirmed, interactive accordion expanded with `aria-expanded="true"`, category filter confirmed. |

### 4.4 Visual Contact Sheets
- [Work Engineering Showcase Contact Sheet](file:///home/hassan-hatim/arch.main/docs/reports/img/work-bundle4-contact-sheet.png) (`390px` Mobile \| `768px` Tablet \| `1440px` Desktop)
- [About Page Contact Sheet](file:///home/hassan-hatim/arch.main/docs/reports/img/about-bundle4-contact-sheet.png) (`390px` Mobile \| `768px` Tablet \| `1440px` Desktop)
- [FAQ Page Contact Sheet](file:///home/hassan-hatim/arch.main/docs/reports/img/faq-bundle4-contact-sheet.png) (`390px` Mobile \| `768px` Tablet \| `1440px` Desktop)

---

## 5. Scope Fence Check
- **Files Modified/Created:**
  - `src/app/pages/Work.tsx` (Allowed)
  - `src/app/pages/About.tsx` (Allowed)
  - `src/app/pages/FAQs.tsx` (Allowed)
  - `src/app/pages/resources/FAQs.tsx` (Allowed — re-exports canonical FAQs)
  - `src/app/pages/resources/CaseStudies.tsx` (Allowed — re-exports canonical Work)
  - `src/app/pages/UseCases.tsx` (Allowed — re-exports canonical Work)
  - `src/app/routes.tsx` (Allowed — routing registration for `/work`, `/faq`, `/faqs`)
  - `docs/STATE.md` (Allowed)
- **Files Untouched:**
  - `Home.tsx` — Untouched.
  - `Contact.tsx` — Untouched.
  - `policies.tsx` (Legal) — Untouched.
  - `src/app/pages/services/*` (All 4 Service Pages) — Untouched.
  - `public/fonts/` — Untouched.
  - `package.json` — Untouched.

---

## 6. Plain-Language Summary for Founder

We have completed the rebuild of the Work, About, and FAQ pages for Arch Computing:
1. **Work Page as an Engineering Showcase (`/work`):**
   - We replaced the generic concept mockups with a real **Engineering Showcase**.
   - **Section 1 (Production System):** Details the **Smart Report Engine** built for a Ugandan school (school name withheld for privacy). It clearly explains the technical architecture (React, Supabase, offline sync, automated PDF generation) and displays the verified production metrics: **207 enrolled learners**, **19 active staff**, **over 20 teachers**, and **1,600+ live marks records**.
   - **Section 2 (Arch Labs):** Showcases internal systems in active development: our **Arch AI WhatsApp Engine (Beta)**, **Mobile Money Webhook Reconciler**, and **Lightweight Offline Point-of-Sale**.
2. **About Page Grounded in Honest Facts (`/about`):**
   - We removed all unverified claims (98% retention, 20+ systems, 7+ partners).
   - The page is centered on our verified **3 years of software engineering experience** and our **Uganda-first engineering philosophy** (optimizing for mobile phone screens, low cellular data usage, MTN MoMo / Airtel Money integrations, and fault-tolerant local data storage).
   - Founder names and photos are safely hidden behind a `[NEEDS-FOUNDER]` internal code note so visitors never see fake or placeholder names.
3. **FAQ Page in Warm Paper Aesthetic (`/faq`):**
   - An interactive, searchable FAQ answering the questions that matter to Ugandan businesses and remote clients:
     - **Pricing:** Custom quotations in **Ugandan Shillings (UGX)** for local clients, with optional **US Dollars (USD)** for remote clients.
     - **Timelines:** **2 to 4 weeks** for SME websites, storefronts, and internal dashboards; **1 to 2 weeks** for focused automations.
     - **Ownership:** Complete handover of **Source Code** and **Design Files** after full payment is settled.
     - **Payments:** Acceptance of MTN MoMo, Airtel Money, bank transfer, and international card payments.
