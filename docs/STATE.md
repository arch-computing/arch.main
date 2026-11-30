# Arch Computing (`arch.main`) — Project State Ledger (`STATE.md`)

**Last Updated:** 30 November 2026 (Task 005 — Bundle 2 Build, Locked Ownership & Verified School Proof)
**Active Branch:** `phase2/bundle-2`
**Active Phase:** Day 3/4 Build Sprint — Bundle 2 Completed (Awaiting Supervisor Review)
**Source Code Status (`src/`):** `OwnershipSection` locked (`Source Code` & `Design Files`, handed over after full payment); reusable `ServiceTemplate` built; `Web.tsx`, `Contact.tsx`, and `policies.tsx` polished and verified with 0 critical and 0 serious axe violations.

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
| **Bundle 3 (Remaining Service Pages, About, Case Studies)** | **NEXT** | Apply `ServiceTemplate` to Automation & AI (`/services/aura-ai`), merged Software & Data Systems (`/services/software-development`), Design (`/services/design`), About (`/about`), and Case Studies. |

---

## 2. Bundle Reduction & Performance Ledger

- **Bundle 2 Production Build (`vite build`):** Passed cleanly in `12.77s`.
  - `Home`: `24.18 kB` (`6.04 kB` gzip)
  - `Web`: `30.16 kB` (`7.66 kB` gzip)
  - `Contact`: `14.79 kB` (`4.44 kB` gzip)
  - `OwnershipSection`: `4.93 kB` (`1.79 kB` gzip)
  - `index` core bundle: `411.17 kB` (`132.88 kB` gzip)
- **Throttled 4G Mid-Range Android Emulation (`390x844`, `1.6 Mbps`, `150ms` RTT, `4x` CPU):**
  - `/services/web`: **LCP `2,440 ms`** (`<= 2.5s`), **CLS `0.0018`** (`<= 0.1`), `224.8 KB` wire transfer.
  - `/contact`: **LCP `2,108 ms`** (`<= 2.5s`), **CLS `0.0034`** (`<= 0.1`), `218.9 KB` wire transfer.
- **Axe Accessibility Audit (`390px` & `1440px`):**
  - `/services/web`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - `/contact`: `0` critical, `0` serious, `0` moderate, `0` minor.
  - Legal Modal (`policies.tsx`): `0` critical, `0` serious (`1` moderate from untouched `PolicyModal.tsx`).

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
   - *(All prior `[NEEDS-FOUNDER]` candidate deliverables removed per founder/supervisor direction).*
6. **Verified Client Proof (Uganda School System — Name Withheld):**
   - `1 system in production`
   - `Used by over 20 teachers`
   - `Managing 207 enrolled learners and 19 active staff`
   - `Live marks pipeline with 1,600+ records.`
7. **Lead Capture:** No backend; prefilled WhatsApp link (`+256 762 336 559`) + single-column email form pointing to `archcomputing3@gmail.com` via FormSubmit AJAX (or Web3Forms if `VITE_WEB3FORMS_ACCESS_KEY` is configured).
8. **Legal & Policies Status:** Uganda-neutral text styled in Prototype D warm paper tokens (`src/app/components/policies.tsx`). **FLAGGED FOR LAWYER REVIEW** before enterprise launch.
9. **Backend / Supabase:** `supabase/` remains isolated and untouched.

### Founder Action Items & Pre-Existing Scope Notes
- **Email Form First-Time Activation (Plain-Language Note for Founder):** The Contact form uses `FormSubmit.co` with `archcomputing3@gmail.com` (zero backend). The very first time someone submits a test inquiry, FormSubmit sends a 1-click confirmation email to `archcomputing3@gmail.com`. Click **Activate Form** once in that email to turn on deliveries—or optionally create a free access key at `web3forms.com` and add `VITE_WEB3FORMS_ACCESS_KEY`.
- **Out-of-Scope Pre-Existing Observations:** Missing `/favicon.ico` (`public/` & `index.html`), static raster `og:image` in `index.html`, and 1 moderate aria landmark inside untouched `PolicyModal.tsx`.

---

## 4. Completed Tasks (Task 005 — Bundle 2)

- [x] **T1:** Locked `OwnershipSection.tsx` to ONLY `Source Code` and `Design Files`, explicitly stating `"Handed over after full payment."` (`c98121f`).
- [x] **T2:** Built reusable `ServiceTemplate.tsx` matching Charter 5.2 section sequence (`58c2c64`).
- [x] **T3 & T4:** Rebuilt `Web.tsx` on `ServiceTemplate` with full `OwnershipSection` and exact verified school production proof (`8b1e0bf`).
- [x] **T5:** Rebuilt `Contact.tsx` with dynamic prefilled WhatsApp (`+256 762 336 559`) and single-column no-backend quote form pointing to `archcomputing3@gmail.com` (`c71766d`).
- [x] **T6:** Polished `src/app/components/policies.tsx` with accessible Prototype D warm paper styling while keeping minimal Uganda-neutral legal copy (`73768d7`).

---

## 5. Next Actions

1. Supervisor review of `REPORT-005.md` and contact sheets for `Web`, `Contact`, and `Legal`.
2. Next Builder prompt: **Bundle 3** (Automation & AI `/services/aura-ai`, merged Software and Data Systems `/services/software-development`, Design `/services/design`, About `/about`, and Case Studies).
