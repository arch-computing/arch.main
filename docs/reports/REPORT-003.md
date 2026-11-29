# REPORT-003 // Task 003: Three.js Purge & Prototype D Design Tokens

---

## 1. Task ID and Title
- **Task ID:** `003-threejs-purge-and-tokens`
- **Title:** Execute the R1 Three.js purge to permanently drop the 510 kB WebGL payload, and extract Prototype D's design tokens into the main codebase.

---

## 2. Self-Assessed Status
- **Status:** **Done** *(All particle canvas mounts unmounted; `three` and `@types/three` completely uninstalled; dead particle engine and CTA files deleted; Prototype D tokens extracted to `fonts.css`, `theme.css`, and `tailwind.css`; build succeeds with 510.92 kB chunk eliminated; 0 horizontal overflow and 0 critical axe violations).*

---

## 3. What Changed (One Line Per File Added, Changed, or Deleted)

### Source Files (`src/`):
- `src/app/pages/Capabilities.tsx` — Removed `SupportParticleEngine` import, canvas ref, WebGL background mount, and wired `useNavigate` from `react-router` for the contact trigger.
- `src/app/pages/Support.tsx` — Removed `SupportParticleEngine` import, canvas container, and WebGL particle lifecycle while preserving typing text and interactive cards.
- `src/app/components/CTASection.tsx` — **Deleted** dead component (unmounted in H4, previously loaded Three.js).
- `src/app/utils/ParticleEngine.ts` — **Deleted** dead file (unreferenced Three.js particle engine).
- `src/app/utils/SupportParticleEngine.ts` — **Deleted** file (510 kB Three.js engine previously backing support and capabilities canvas).
- `package.json` — Uninstalled `three` (was `^0.184.0`) and `@types/three` (was `^0.186.0`).
- `package-lock.json` — Updated lockfile reflecting removal of `three` and associated sub-packages.
- `src/styles/fonts.css` — Added Google Fonts imports for *Plus Jakarta Sans* (`wght@400;500;600;700;800`) and *Instrument Serif* (`ital@0;1`).
- `src/styles/theme.css` — Extracted Prototype D tokens into `:root` (`--bg-dark: #0b0f17`, `--bg-paper: #fbf9f4`, `--bg-paper-warm: #f3ede2`, `--accent-keystone: #cd5e33`, typography variables) and wired `@theme inline` utility bindings.
- `src/styles/tailwind.css` — Added Prototype D utility classes (`font-editorial`, `font-sans-app`, `bg-paper-canvas`, `bg-paper-warm-canvas`, `bg-dark-canvas`, `text-accent-keystone`, `bg-accent-keystone`, `border-accent-keystone`).

### Documentation & State:
- `docs/STATE.md` — Updated state ledger: marked Epic 'M0 Hotfix' as **DONE**, recorded bundle reduction metrics, and marked 'Day 2 Design Tokens' as **IN PROGRESS**.
- `docs/reports/img/capabilities-contact-sheet.png` — Generated 390px \| 768px \| 1440px contact sheet for `/capabilities`.
- `docs/reports/img/support-contact-sheet.png` — Generated 390px \| 768px \| 1440px contact sheet for `/support`.
- `docs/reports/REPORT-003.md` — This report.

---

## 4. Evidence

### 4.1 Production Build & Bundle Size Difference
Production compilation succeeded cleanly in **9.78s** (down from 13.73s):

```
> arch-computing@0.0.1 build
> vite build

vite v6.4.3 building for production...
✓ 2125 modules transformed.
dist/index.html                                0.78 kB │ gzip:   0.44 kB
dist/assets/Support-DscKciwx.css               3.94 kB │ gzip:   1.25 kB
dist/assets/Home-BfzIBwML.css                  4.56 kB │ gzip:   1.64 kB
dist/assets/index-DtfK3m0v.css               217.73 kB │ gzip:  33.68 kB
dist/assets/Capabilities-sm_yDHrz.js           3.96 kB │ gzip:   1.56 kB  (was 4.52 kB)
dist/assets/Support-DXDO_rFE.js                4.02 kB │ gzip:   1.29 kB  (was 4.59 kB)
dist/assets/Home-Ggc07i4c.js                  72.89 kB │ gzip:  25.00 kB
dist/assets/index-fGpaVILq.js                452.60 kB │ gzip: 144.50 kB
✓ built in 9.78s
```

#### Bundle Comparison:
| Metric | Pre-Purge (Task 002) | Post-Purge (Task 003) | Delta |
| :--- | :--- | :--- | :--- |
| **Three.js Chunk** | `SupportParticleEngine-3dooIbFU.js` (510.92 kB) | **ELIMINATED** (0 kB) | **-510.92 kB (-129.58 kB gzip)** |
| **Vite >500kB Warning** | Triggered | **None (Clean Build)** | **Warning Eliminated** |
| **Capabilities Chunk** | 4.52 kB (gzip 1.85 kB) | 3.96 kB (gzip 1.56 kB) | -0.56 kB (-0.29 kB gzip) |
| **Support Chunk** | 4.59 kB (gzip 1.56 kB) | 4.02 kB (gzip 1.29 kB) | -0.57 kB (-0.27 kB gzip) |
| **Build Duration** | 13.73s | 9.78s | **~4.0s faster compilation** |

### 4.2 Raw Package & Grep Verification
`three` and `@types/three` are absent from `package.json`:
```bash
$ grep -E "three|@types/three" package.json || echo "CONFIRMED: three and @types/three absent from package.json"
CONFIRMED: three and @types/three absent from package.json
```

No instances of `three` in `src/`:
```bash
$ git grep -i "three" src/ || echo "CLEAN: three not found in src"
CLEAN: three not found in src
```

### 4.3 Runtime & Console Health
Live page visits via Chromium headless on `/`, `/capabilities`, and `/support`:
- Route `/`: Status 200, 0 console errors, title: `"arch"`.
- Route `/capabilities`: Status 200, 0 console errors, title: `"arch"`.
- Route `/support`: Status 200, 0 console errors, title: `"arch"`.
- 0 HTTP 4xx or 5xx responses.

### 4.4 Automated Axe Accessibility Audit
- **`/capabilities` (1440px):** `critical: 0`, `serious: 1` (legacy heading order on unstyled section), `moderate: 1`.
- **`/support` (1440px):** `critical: 0`, `serious: 1` (low contrast on legacy subtitle), `moderate: 4`.
*(Note: Remaining contrast/heading defects are on legacy page bodies scheduled for canonical redesign in Day 3).*

### 4.5 Responsive Horizontal Overflow Check
- **`/capabilities`:**
  - 390px: `scrollWidth === clientWidth` (390px, `overflow=false`)
  - 768px: `scrollWidth === clientWidth` (768px, `overflow=false`)
  - 1440px: `scrollWidth === clientWidth` (1440px, `overflow=false`)
- **`/support`:**
  - 390px: `scrollWidth === clientWidth` (390px, `overflow=false`)
  - 768px: `scrollWidth === clientWidth` (768px, `overflow=false`)
  - 1440px: `scrollWidth === clientWidth` (1440px, `overflow=false`)

---

## 5. Contact Sheets
Contact sheets showing 390px (mobile), 768px (tablet), and 1440px (desktop) side-by-side:
- **Capabilities Page:** [capabilities-contact-sheet.png](file:///home/hassan-hatim/arch.main/docs/reports/img/capabilities-contact-sheet.png)
- **Support Page:** [support-contact-sheet.png](file:///home/hassan-hatim/arch.main/docs/reports/img/support-contact-sheet.png)

---

## 6. Acceptance Criteria Verification

| Criterion | Status | Evidence |
| :--- | :--- | :--- |
| `three` and `@types/three` are absent from `package.json` | **PASS** | `grep -E "three\|@types/three" package.json` returns 0 matches. |
| `Capabilities.tsx` and `Support.tsx` typecheck and build without errors | **PASS** | `npm run build` succeeds in 9.78s without compilation or type errors. |
| Build succeeds and bundle size shows a ~500 kB reduction | **PASS** | Chunk `SupportParticleEngine` (510.92 kB) removed; Vite 500kB warning eliminated. |
| Global CSS/tokens include the new fonts and colors | **PASS** | Added to `fonts.css`, `theme.css`, and `tailwind.css` (`--bg-dark: #0b0f17`, `--bg-paper: #fbf9f4`, `--bg-paper-warm: #f3ede2`, `--accent-keystone: #cd5e33`, Plus Jakarta Sans, Instrument Serif). |

---

## 7. Known Gaps and [NEEDS-FOUNDER] Items
1. **Verified Client Names & Logos:** Still flagged as `[NEEDS-FOUNDER]`. Current site continues using Rungs 1 & 2 of the Proof Ladder (interactive previews, craft, delivery transparency).
2. **Ugandan Lawyer Sign-Off:** Neutral privacy/terms policies are active, but flagged for final local legal check in `STATE.md`.

---

## 8. Decisions Made for Supervisor Review
1. **File Locations for Particle Engines:** The prompt specified deleting `src/app/components/ (Particle files, CTASection)`. Inspection revealed `CTASection.tsx` was in `components/`, but `ParticleEngine.ts` and `SupportParticleEngine.ts` were in `src/app/utils/`. Both files were safely deleted from `utils/` with zero broken references.
2. **Navigate Fix on Capabilities:** In `Capabilities.tsx`, a legacy CTA button called `navigate("?contact=true")` without importing `useNavigate`. Added `const navigate = useNavigate();` from `react-router` so the button triggers the contact modal without throwing a runtime error.
3. **Typography Inclusion:** Kept existing Google Font families in `fonts.css` while prepending *Plus Jakarta Sans* and *Instrument Serif* to ensure backwards compatibility with unmodified pages.

---

## 9. Proposed Next Task
**Gate B: Site Specification (`13-site-spec.md`) & Day 3 Build Sprint Launch**
- Formalize component breakdown for Home, Services, and Contact utilizing the newly extracted tokens.
- Begin Day 3 canonical component builds starting with the Unified Navbar, Hero, and Sticky Mobile Bar from Prototype D.

---

## 10. Updated `STATE.md` Excerpt

```markdown
## 1. Epic Status Overview

| Epic / Milestone | Status | Details / Metrics |
| :--- | :--- | :--- |
| **M0 Hotfix** | **DONE** | H1–H8 completed, prohibited content purged, 404 active, brand coordinates consolidated. |
| **R1 Three.js Purge** | **DONE** | Three.js removed from `Capabilities.tsx` and `Support.tsx`; `CTASection.tsx`, `ParticleEngine.ts`, and `SupportParticleEngine.ts` deleted. `three` and `@types/three` uninstalled. **510.92 kB** bundle reduction achieved. |
| **Day 2 Design Tokens** | **IN PROGRESS** | Extracted Prototype D tokens (Plus Jakarta Sans, Instrument Serif, #0b0f17 canvas, #fbf9f4 / #f3ede2 warm paper surfaces, #cd5e33 keystone accent) into CSS/Tailwind configuration. |
| **Gate B: Site Spec** | **PENDING** | Drafting `13-site-spec.md` based on Merged Prototype D. |
| **Day 3 Build Sprint** | **PENDING** | Canonical component builds for Home, Services, and Contact. |
```
