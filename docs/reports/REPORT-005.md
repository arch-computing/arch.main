# REPORT-005 // Bundle 2 Build, Locked Ownership & Verified School Proof

---

## 1. Task ID and Title
- **Task ID:** `005-bundle-2-and-proof`
- **Title:** Build Bundle 2 (`Contact`, `Legal` / `policies.tsx`, shared `ServiceTemplate`, `Web` page), lock in the `OwnershipSection` trust strip (`Source Code` & `Design Files` after full payment), and stage the verified school proof.
- **Branch:** `phase2/bundle-2` (branched cleanly from `phase2/bundle-1`).

---

## 2. Self-Assessed Status
- **Status:** **Done** *(All 6 tasks completed inside the scope fence across 5 focused commits; `OwnershipSection` locked to confirmed deliverables handed over after full payment; `ServiceTemplate` enforces Charter 5.2 structure; `Web.tsx` displays verified school proof with zero naming or invented numbers; `Contact.tsx` routes cleanly via prefilled WhatsApp and a no-backend email form; `policies.tsx` polished with accessible Prototype D tokens).*
- **Honest Caveats (Out-of-Scope Items):**
  - Fresh cold loads of `/services/web` record a browser 404 console error for `/favicon.ico` because `public/favicon.ico` and `index.html` remain out of scope.
  - Axe on the open Privacy modal reports `0` critical and `0` serious violations, plus `1` moderate violation (`region` landmark inside untouched `PolicyModal.tsx`).
  - Live FormSubmit email delivery requires the founder to click the 1-time activation confirmation email at `archcomputing3@gmail.com` on first test submission (standard FormSubmit anti-spam behavior, documented in plain words below and in `STATE.md`).

---

## 3. What Changed (One Line Per File Added or Modified)

### Commit `c98121f` — Task 1: Ownership Section Lock
- `src/app/components/OwnershipSection.tsx` — Removed all `[NEEDS-FOUNDER]` flags and unconfirmed items (`Full Git History`, `Deployment Guide`, `Hosting in Client's Name`, `Documented Workflows`), retaining ONLY **Source Code** and **Design Files** with the explicit condition `"Handed over after full payment."`

### Commit `58c2c64` — Task 2: Shared Service Template
- `src/app/components/ServiceTemplate.tsx` — **Created** reusable 9-section service template enforcing Charter Section 5.2 (`Hero -> Who it is for -> Problems -> What you get -> (OwnershipSlot) -> How we work -> Proof -> Pricing signal -> FAQ -> CTA band`), dynamic SEO/OG/JSON-LD metadata, and interactive FAQ accordion.

### Commit `8b1e0bf` — Tasks 3 & 4: Web Page + Verified School Proof
- `src/app/pages/services/Web.tsx` — Rebuilt Web & E-Commerce page on `ServiceTemplate`, embedded the full `<OwnershipSection variant="full" />`, preserved the Arch 'A' mark SVG (`BRAND_LOGO`), and integrated the exact verified Uganda school system figures without naming the school.

### Commit `c71766d` — Task 5: Contact Page
- `src/app/pages/Contact.tsx` — Rebuilt Contact page with the shortest quote flow from `14-research-decisions.md`: dynamic prefilled WhatsApp link (`+256 762 336 559`) + single-column, top-labeled 4-field no-backend quote form pointing to `archcomputing3@gmail.com` (FormSubmit AJAX / optional `VITE_WEB3FORMS_ACCESS_KEY`) with honeypot, inline validation, and prefilled offline fallbacks.

### Commit `73768d7` — Task 6: Legal / Policies Polish
- `src/app/components/policies.tsx` — Styled minimal Uganda-neutral Privacy, Cookie, and Terms sections inside high-contrast Prototype D warm paper cards (`bg-bg-paper`, `text-text-ink`, `text-accent-text-light`), fixing legacy invisible `.policy-email-accent` white-on-white links while preserving neutral Uganda wording.

### Verification Artifacts & Ledger
- `docs/STATE.md` — Updated status table marking Bundle 2 DONE, documenting locked ownership terms, verified school metrics, 4G CWV, and plain-language email form activation guide.
- `docs/reports/img/web-bundle2-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for `/services/web`.
- `docs/reports/img/contact-bundle2-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for `/contact`.
- `docs/reports/img/legal-bundle2-contact-sheet.png` — Contact sheet (`390px | 768px | 1440px`) for the Legal modal (`policies.tsx`).
- `docs/reports/REPORT-005.md` — This report.

---

## 4. Evidence

### 4.1 Token & Content Honesty Checks
```bash
$ grep -nE "#[0-9a-fA-F]{3,8}|\[[0-9]+px\]" src/app/components/OwnershipSection.tsx src/app/components/ServiceTemplate.tsx src/app/pages/services/Web.tsx src/app/pages/Contact.tsx src/app/components/policies.tsx || echo "TOKENS_CLEAN"
TOKENS_CLEAN

$ grep -inE "kampala|152-fz|yandex|wordpress|cheap template|14-day|99\.9%|NEEDS-FOUNDER" src/app/components/OwnershipSection.tsx src/app/components/ServiceTemplate.tsx src/app/pages/services/Web.tsx src/app/pages/Contact.tsx src/app/components/policies.tsx || echo "COPY_CLEAN"
COPY_CLEAN
```

### 4.2 Typecheck & Production Build (`tsc --noEmit` + `vite build`)
```text
$ tsc --noEmit --jsx react-jsx --moduleResolution bundler --target ES2022 --module ESNext --skipLibCheck \
  src/app/components/OwnershipSection.tsx src/app/components/ServiceTemplate.tsx \
  src/app/pages/services/Web.tsx src/app/pages/Contact.tsx src/app/components/policies.tsx
TSC_BUNDLE2_PASS (exit code 0)

> vite build
✓ 2057 modules transformed.
dist/assets/OwnershipSection-B5ZL1eMw.js       4.93 kB │ gzip:   1.79 kB
dist/assets/Contact-C_UYXyw4.js               14.79 kB │ gzip:   4.44 kB
dist/assets/Home-CJDTMzuK.js                  24.18 kB │ gzip:   6.04 kB
dist/assets/Web-DsYARMln.js                   30.16 kB │ gzip:   7.66 kB
dist/assets/index-DlaSleaz.js                411.17 kB │ gzip: 132.88 kB
✓ built in 12.77s
```

### 4.3 Live Browser Verification (Playwright, Axe-Core & Throttled 4G Android)

| Page / Target | Overflow (320 / 390 / 768 / 1440px) | Axe Critical / Serious (`390px` & `1440px`) | Throttled 4G LCP & CLS | Interactive Checks |
| :--- | :--- | :--- | :--- | :--- |
| **Web (`/services/web`)** | `false` on all 4 widths (`0px`) | **0 critical / 0 serious** (0 moderate, 0 minor) | LCP: **2,440 ms**, CLS: **0.0018** (`224.8 KB`) | `h1Count: 1`, `hasSchoolProof: true`, `hasAfterFullPayment: true`, `faqToggleWorks: true` |
| **Contact (`/contact`)** | `false` on all 4 widths (`0px`) | **0 critical / 0 serious** (0 moderate, 0 minor) | LCP: **2,108 ms**, CLS: **0.0034** (`218.9 KB`) | `h1Count: 1`, dynamic prefilled WhatsApp URL verified, inline validation `role="alert"` verified |
| **Legal Modal (`policies.tsx`)** | `false` on all 4 widths (`0px`) | **0 critical / 0 serious** (1 moderate from untouched `PolicyModal.tsx`) | N/A (modal overlay) | Case-insensitive Uganda text present (`ARCH COMPUTING • UGANDA`), `archcomputing3@gmail.com` visible, 0 Russian/Yandex text |

---

## 5. Contact Sheets
- **Web & E-Commerce (`/services/web`):** [web-bundle2-contact-sheet.png](file:///home/hassan-hatim/arch.main/docs/reports/img/web-bundle2-contact-sheet.png)
- **Contact & Quote Flow (`/contact`):** [contact-bundle2-contact-sheet.png](file:///home/hassan-hatim/arch.main/docs/reports/img/contact-bundle2-contact-sheet.png)
- **Legal / Privacy Modal (`policies.tsx`):** [legal-bundle2-contact-sheet.png](file:///home/hassan-hatim/arch.main/docs/reports/img/legal-bundle2-contact-sheet.png)

Visual verification across all three contact sheets confirms: clean typography, readable dark/warm-paper contrast, properly spaced cards on 390/768/1440px, intact StickyMobileBar at `<768px`, clean FAQ accordion layout, clear form labels, and sharp high-contrast text inside the Legal modal.

---

## 6. Acceptance Criteria Verification

| Acceptance Criterion | Status | Evidence |
| :--- | :--- | :--- |
| STANDARDS BASELINE MET (WCAG 2.2 AA, 4G CWV, Fitts/Hick, 8px grid, semantic HTML, B5 slop tests) | **PASS** | `0` critical / `0` serious axe on Web, Contact, and Legal. 4G LCP <= 2.44s, CLS <= 0.0034. Single H1, 48px (`min-h-12`) tap targets, `0` raw hex/px tokens. |
| `OwnershipSection` clearly states `"after full payment"` and only lists confirmed deliverables | **PASS** | `OwnershipSection.tsx` lists ONLY `Source Code` and `Design Files`, explicitly displays `"Handed over after full payment."`, and contains zero `[NEEDS-FOUNDER]` tags. |
| `Web.tsx` uses `ServiceTemplate.tsx` | **PASS** | `Web.tsx` renders `<ServiceTemplate ... ownershipSlot={<OwnershipSection variant="full" />} />`. |
| Zero unverified metrics; only the verified 207 learners / 19 staff / 20+ teachers facts are used | **PASS** | School proof shows `1 system in production`, `Used by over 20 teachers`, `Managing 207 enrolled learners and 19 active staff`, `Live marks pipeline with 1,600+ records.` School name omitted. Zero speculative stats elsewhere. |
| Contact form relies on a no-backend service, and WhatsApp link routes correctly | **PASS** | Single-column top-labeled form posts to `formsubmit.co/ajax/archcomputing3@gmail.com` (or `Web3Forms` via env var) with honeypot + offline mailto/WhatsApp fallback; WhatsApp CTA routes to `https://wa.me/256762336559` dynamically prefilled with selected service/summary. |

---

## 7. Known Gaps & Founder Action Required

1. **One-Time FormSubmit Email Activation (Founder Step):**
   - Because the website has no backend server, the Contact form delivers messages to `archcomputing3@gmail.com` via FormSubmit.
   - **Plain-language steps for Founder:**
     1. Open the deployed `/contact` page and submit one quick test message with your name, email, and a sample message.
     2. Check the inbox for `archcomputing3@gmail.com` and open the email from FormSubmit.
     3. Click **Activate Form** once. From then on, every client quote request arrives directly in `archcomputing3@gmail.com`.
2. **Pre-existing Out-of-Scope Items:** Missing `/favicon.ico`, static `og:image` raster in `index.html`, and 1 moderate `aria` landmark notice inside untouched `PolicyModal.tsx`.

---

## 8. Decisions Made for Supervisor Review

1. **Canonical Path of `policies.tsx`:** The prompt scope listed `src/app/pages/policies.tsx`. As confirmed by `git grep` in Task 002, the repository's policy module lives at `src/app/components/policies.tsx` (imported directly by `Footer.tsx` and `ContactSection.tsx`), and no `src/app/pages/policies.tsx` exists. We polished `src/app/components/policies.tsx` in place rather than duplicating files, consistent with Charter Rule B3 #8.
2. **Dual No-Backend Provider Support in `Contact.tsx`:** Wired `Contact.tsx` to `https://formsubmit.co/ajax/archcomputing3@gmail.com` so it works immediately with zero API key setup after 1-click email activation, while supporting `https://api.web3forms.com/submit` automatically if `VITE_WEB3FORMS_ACCESS_KEY` is ever set in environment variables.
3. **Hero Metric-Free Visual in `Web.tsx`:** Constructed `<WebHeroVisual />` strictly out of token-styled HTML blocks + `BRAND_LOGO` SVG without inventing speed/uptime figures or telecom logos.

---

## 9. Proposed Next Task
**Task 006 — Bundle 3: Remaining Service Pages + About & Work**
- Migrate `/services/aura-ai` (Automation & AI + Arch AI Beta catalogue), `/services/software-development` (merged Software and Data Systems — adding redirect from `/services/database`), and `/services/design` onto `ServiceTemplate.tsx`.
- Rebuild `/about` with plain-language Uganda positioning and `/resources/case-studies` with verified school proof + Rung 1 craft breakdowns.
- Optionally open scope for `PolicyModal.tsx` (to fix the 1 remaining moderate landmark notice) and `index.html` / `public/favicon.ico`.

---

## 10. Updated `STATE.md` Excerpt

```markdown
## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js eliminated (-510.92 kB chunk); `three` and `@types/three` removed. |
| **Day 2 Design Tokens** | **DONE** | Self-hosted Latin WOFF2 fonts (`68.86 KB` total, 0 Google Fonts requests) + Prototype D tokens. |
| **Gate B & Research** | **DONE** | Cleaned `13-site-spec.md` & 1-page `14-research-decisions.md`. |
| **Bundle 1 (Nav, Footer, StickyBar, Home)** | **DONE** | Canonical shell & dark/paper Home; 4G LCP `2,264 ms`, `CLS 0.0115`, 0 critical/serious axe. |
| **Bundle 2 (Ownership, ServiceTemplate, Web, Contact, Legal)** | **DONE** | Locked OwnershipSection; shared Charter 5.2 `ServiceTemplate`; rebuilt `Web.tsx` with verified school proof (`207` learners / `19` staff / `20+` teachers / `1,600+` records); rebuilt `Contact.tsx` dual WhatsApp + no-backend email flow; polished `policies.tsx`. |
| **Bundle 3 (Services & About)** | **NEXT** | Apply `ServiceTemplate` to Automation & AI, merged Software and Data Systems, Design, About, and Case Studies. |
```
