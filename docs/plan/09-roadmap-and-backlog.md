# 09 — Ruthless Roadmap, Ordered Backlog & Execution Workflow

> **Epistemic Tagging Legend**
> - **[Fact]** — Grounded in existing repository files and current build state.
> - **[Assumption]** — Estimated engineering effort assuming 1 full-time senior frontend developer / AI-assisted engineering loop; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Scope boundary, milestone sequencing, or ticket specification designed to ship a revenue-generating site in the shortest realistic time.

---

## 1. Ruthless Scope Triage & Explicit KILL LIST

**[Fact]** This website has remained unlaunched for 12 months because the scope expanded into a 16-route multi-theme experiments playground (3 different hero components, 2 Three.js GPGPU shader engines, 5 अलग-अलग 2D particle canvases, a 4-step 16-field intake wizard, an incomplete blog, and a `"Coming Soon"` gated PDF guide shelf) before the core conversion loop was even functional.

### 1.1 Scope Tiers: Launch v1 vs. v1.1 vs. Later

| Feature / Area | Launch v1 (Milestones 1–3: Target 5–7 Days) | Fast-Follow v1.1 (Week 2–3 Post-Launch) | Later v1.2+ (Month 2+) |
|---|---|---|---|
| **Theme & Brand** | **Dark-First Only (`#0A0A0C` / `#121215` / `#CD5E33` / `#F5F5F3`)** + Vectorized SVG Logo Lockups & Favicons. | Refined SVG animations & micro-interactions per service card. | Optional Light-Mode reader toggle for long-form blog/documentation articles. |
| **Core Conversion Pages** | **`/` (Home)**, **`/contact`** (1-screen 5-field brief + WhatsApp + Calendar link), **`/capabilities`**, **`/work`** (merged Case Studies + Use Cases), **`/about`** (with merged FAQs), **`/legal`**, **`/*` (404)**. | Case study individual deep-dive pages (`/work/:slug`) with full architecture diagrams. | Interactive ROI / Project Cost Estimator tool. |
| **Service Landing Pages** | All 5 unified under `<ServiceDetailTemplate />`: **`/services/design`**, **`/services/web`**, **`/services/software-development`**, **`/services/database`**, **`/services/aura-ai`**. | Interactive live sandbox widget for Arch AI (`AgentConsoleDemo` with custom prompt input). | Vertical-specific landing pages for paid ad campaigns (`/solutions/healthcare`, `/solutions/fintech`). |
| **Lead Capture & Backend** | **`LeadService` interface** with `MockLeadService` (`localStorage` outbox + 1-tap WhatsApp / Email / Calendar handoff) + built-in `WebhookLeadService` (Web3Forms / Formspree env key). | Wire `SupabaseLeadService` or CRM webhook (HubSpot / Linear / Slack alert) once production credentials are provided. | Client portal or automated PDF proposal generator. |
| **SEO & Rendering** | Remove `noindex`, per-route `<SeoHead />`, JSON-LD (`Organization`, `Service`, `FAQPage`), `sitemap.xml`, `robots.txt`, build-time static prerendering of all v1 routes. | Custom per-page Open Graph social cards (`1200×630` PNGs generated at build time). | Full MDX-powered engineering blog (`/insights/:slug`) once 3+ real technical articles are written. |

### 1.2 The Explicit KILL LIST (What We Will NOT Do Before Launch)

**[Recommendation]** The following items are **strictly banned** from Launch v1. Do not spend a single minute building, debugging, or polishing them before Milestone 1 is live:
1. **KILL: Light Mode & Theme Switcher.** (We ship Dark-First only in v1; `next-themes` toggle is excluded).
2. **KILL: Three.js (`three`) & WebGL GPGPU Particle Shaders (`ParticleEngine.ts`, `SupportParticleEngine.ts`).** Removes `510.92 kB` (`129.58 kB` gzip) of blocking JS and eliminates mobile GPU thermal throttling.
3. **KILL: The YouTube Video Theatre & Rickroll Modal (`VideoShowcase.tsx`, `OrbitalDock.tsx`, `ParticleLogoFormation.tsx`).** Currently embeds `youtube.com/embed/dQw4w9WgXcQ` (Rick Astley) and runs 13 concurrent `useAnimationFrame` loops. Do not ship a fake video player; replace with the interactive SVG `<KeystoneArchDiagram />` and `<AgentConsoleDemo />`.
4. **KILL: Typewriter Text Delays Blocking Hero CTAs.** Never hide the H1, subtitle, or primary CTA buttons behind a 2.2-second `setInterval` typing animation.
5. **KILL: The 4-Step, 16-Field Intake Wizard & Fake File Dropzones (`ContactSection.tsx`).** Replace with a 1-screen, 5-field form + direct WhatsApp and booking buttons.
6. **KILL: Hollow Content Hubs (`/resources/guides` `"Coming Soon"` page and `/resources/insights` stub cards with no article body).** Redirect `/resources/guides` → `/capabilities` and `/blog` / `/resources/insights` → `/work` until real full-text articles exist.
7. **KILL: Backend, Database, Auth, or Edge Function Development (`supabase/`).** Keep `supabase/` and `utils/supabase/` isolated and untouched.
8. **KILL: Unverified Legal & Compliance Claims.** Remove `ISO-27001 certified`, Russian Federal Law `152-FZ`, and `Yandex.Metrics` from `policies.tsx`.

---

## 2. Milestone Architecture (Every Milestone Independently Deployable)

- **Milestone 1 — "Live & Capturing Leads" (Target: Day 1–2 / ~16 hours):**
  - **Goal:** Ship a live, indexable, dark-first, mobile-verified production site with the locked SVG logo, `#CD5E33` token system, unified Navbar/Footer, refactored Homepage (`/`), rewritten 1-screen Contact page (`/contact` + drawer), Legal (`/legal`), 404 (`/*`), and legacy URL redirects. **After Milestone 1, Arch Computing is LIVE and can accept clients.**
- **Milestone 2 — "Full Capability & Proof Depth" (Target: Day 3–4 / ~16 hours):**
  - **Goal:** Ship the unified `/work` case study showcase (with expandable architecture breakdowns and fixed contrast), `/capabilities`, all 5 `/services/*` pages using `<ServiceDetailTemplate />`, and `/about` (with merged FAQs and fixed Kampala hub card).
- **Milestone 3 — "Performance, SEO Prerender & Quality Gate Lock" (Target: Day 5 / ~8 hours):**
  - **Goal:** Convert all remaining raster PNGs to responsive AVIF/WebP, add build-time static route prerendering + `sitemap.xml` + `robots.txt`, ship `/style-guide`, and lock in Playwright responsive + `axe-core` + Lighthouse 90+ CI gates.

---

## 3. Ordered Engineering Backlog (20 Tickets)

> **Sizing Key:** **S** = 1–2 hours | **M** = 3–4 hours | **L** = 5–6 hours

### Milestone 1: Foundation, Locked Brand System & Live Conversion Loop (Deployable v1.0-alpha)

| Ticket ID | Title | Size | Dependencies | Files Likely Touched | Acceptance Criteria |
|---|---|---|---|---|---|
| **M1-01** | **SEO Unlock, Self-Hosted Variable Fonts & HTML Shell** | **S** | None | `index.html`, `public/fonts/*`, `src/styles/fonts.css`, `public/favicon.svg`, `public/robots.txt` | 1. `<meta name="robots" content="noindex, nofollow">` removed and replaced with `index, follow`.<br>2. Self-hosted `Space Grotesk Variable`, `Inter Variable`, and `JetBrains Mono` WOFF2 loaded with `font-display: swap`; 7-family Google Fonts `@import` removed.<br>3. `viewport-fit=cover` and vectorized `favicon.svg` + `app-icon-512.svg` wired in `index.html`. |
| **M1-02** | **Dark-First Design Tokens (`#CD5E33` / `#0A0A0C` / `#F5F5F3`) & Theme Consolidation** | **M** | M1-01 | `src/styles/theme.css`, `src/styles/tailwind.css`, `src/app/brand.ts`, `src/assets/brand/*` | 1. Copies vectorized SVG logos from `docs/plan/assets/logo/` to `src/assets/brand/` and updates `BRAND` in `src/app/brand.ts`.<br>2. Defines full dark-first CSS variables (`--color-bg-canvas: #0A0A0C`, `--color-bg-surface-1: #121215`, `--color-brand: #CD5E33`, `--color-brand-hover: #E06D40`, `--color-brand-text-light: #A84620`, semantic status tokens, fluid type scale) in `src/styles/theme.css`.<br>3. Removes `:root` mobile font-size shrinking (`15px`/`14px` media queries) so `1rem = 16px` across all viewports.<br>4. Zero `#4e26ff`, `#0016e0`, `#00ff66`, or `#dfff00` tokens remain in `src/styles/`. |
| **M1-03** | **Core Primitives & Accessibility Foundation (`44×44px` Targets, Focus Rings)** | **M** | M1-02 | `src/app/components/primitives/Button.tsx`, `Badge.tsx`, `FilterPill.tsx`, `FormField.tsx`, `Container.tsx`, `SectionHeader.tsx`, `src/app/components/patterns/SeoHead.tsx`, `RouteErrorBoundary.tsx` | 1. All primitives implement all 7 states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`).<br>2. Primary button uses `#CD5E33` fill with `#0A0A0C` dark bold text (`4.94:1` contrast) and `min-h-[48px]`.<br>3. `<FormField />` enforces explicit `<label htmlFor>`, `16px` input text, `border-input` `#63636E` (`3.45:1`), `aria-invalid`, and `aria-describedby`.<br>4. `<SeoHead />` dynamically sets `<title>`, `<meta name="description">`, canonical URL, OG tags, and JSON-LD. |
| **M1-04** | **Typed Content-as-Data Layer (`src/app/data/*`) & Copy Hygiene Fix** | **M** | M1-02 | `src/app/data/companyMetrics.ts`, `navigation.ts`, `services.ts`, `caseStudies.ts`, `faqs.ts`, `legal.ts` | 1. Extracts all page copy, metrics, nav links, service deliverables, case studies, FAQs, and legal policies into strictly typed TypeScript data modules.<br>2. Fixes every spelling/grammar error found in the audit (`"worflows"`, `"critic design"`, `"rebost"`, `"intergrated"`, `"AI gent"`, `"cohensive"`).<br>3. Standardizes company metrics across the entire site (`3+ Years`, `20+ Systems`, `98% Retention`, `2–12 Weeks`).<br>4. Replaces Russian `152-FZ` / `Yandex.Metrics` / unverified `ISO-27001` legal text with accurate Uganda + GDPR privacy and terms copy. |
| **M1-05** | **Unified Dark Navbar, Flat `100dvh` Mobile Sheet, Sticky Mobile CTA & Footer** | **M** | M1-03, M1-04 | `src/app/components/sections/Navbar.tsx`, `MobileStickyBar.tsx`, `Footer.tsx`, `src/app/components/layout/Root.tsx` | 1. Desktop and mobile nav share the exact same 5 primary destinations (`Capabilities`, `Work`, `Arch AI`, `About`, `Contact`) + Primary CTA (`Book Call` / `Start Project`).<br>2. Mobile menu opens a flat `100dvh` dark sheet with `56px` row targets and pinned bottom CTA + WhatsApp/Email links respecting `env(safe-area-inset-bottom)`.<br>3. All broken footer links (`/case-studies`, `/docs`, `/infrastructure`, `/careers`) removed or pointed to valid v1 routes.<br>4. Includes keyboard Skip-to-Content link (`<a href="#main-content" className="sr-only focus:not-sr-only ...">`). |
| **M1-06** | **`LeadService` Interface, 1-Screen `<LeadCaptureForm />`, `/contact` Page & Drawer** | **M** | M1-03, M1-04 | `src/app/services/leadService.ts`, `src/app/components/patterns/LeadCaptureForm.tsx`, `src/app/pages/Contact.tsx` | 1. Implements `LeadService` with `MockLeadService` (`localStorage` outbox + formatted WhatsApp, mailto, and booking URLs) and env-switched `WebhookLeadService`.<br>2. Replaces the 4-step, 16-field `ContactSection.tsx` modal with a 1-screen, 5-field form + focusable error summary (`role="alert"`) + inline blur validation.<br>3. `/contact` renders the full form and direct channels (Book Call, WhatsApp, Email, Kampala address) immediately on page load; `?contact=true` opens the same form in a slide-over drawer. |
| **M1-07** | **Homepage (`/`) Refactor: Instant Hero, `<KeystoneArchDiagram />`, Bento Capabilities, Proof & Fixed Bottom CTA** | **L** | M1-03, M1-04, M1-05 | `src/app/pages/Home.tsx`, `src/app/components/sections/HeroSection.tsx`, `ProofBarSection.tsx`, `CapabilitiesSection.tsx`, `SelectedWorkSection.tsx`, `ProcessSection.tsx`, `ConversionCTASection.tsx`, `src/app/components/patterns/KeystoneArchDiagram.tsx` | 1. Hero renders H1, subtitle, primary/secondary CTAs, and interactive SVG `<KeystoneArchDiagram />` immediately at `t = 0ms` (no typewriter delay).<br>2. Removes `VideoShowcase.tsx` (and its Rickroll URL `dQw4w9WgXcQ`) and `TargetAudienceSection.tsx` 1,500-particle canvas from `/`.<br>3. Implements `ConversionCTASection.tsx` at bottom of `/` (fixing the blank `CTASection.tsx` bug and removing the Three.js `SupportParticleEngine` import).<br>4. Verified at `320, 360, 390, 430, 768, 1024, 1440 px` with zero overflow and zero axe critical/serious violations. |
| **M1-08** | **Custom 404 (`NotFound.tsx`), `/legal` Route & Route Redirect Table** | **S** | M1-05, M1-06 | `src/app/routes.tsx`, `src/app/pages/NotFound.tsx`, `src/app/pages/Legal.tsx` | 1. Adds `*` catch-all route rendering `NotFound.tsx` with recovery links.<br>2. Adds `/legal` route and wires footer modal/page links.<br>3. Configures `<Navigate replace />` redirects for all legacy paths (`/use-cases`, `/resources/*`, `/services/pro`, `/services/Database`, `/services/Design`, `/support`). |

---

### Milestone 2: Service Depth, Case Studies & Studio Story (Deployable v1.0-beta)

| Ticket ID | Title | Size | Dependencies | Files Likely Touched | Acceptance Criteria |
|---|---|---|---|---|---|
| **M2-01** | **Unified `<ServiceDetailTemplate />` & `/capabilities` Page (Zero Three.js)** | **M** | M1-07 | `src/app/pages/Capabilities.tsx`, `src/app/pages/ServiceDetail.tsx` | 1. Removes `SupportParticleEngine` (Three.js) from `/capabilities` and fixes the `clamp(20px,5vw,90px)` mobile H1 bug.<br>2. Builds `<ServiceDetailTemplate />` with mobile-first `pt-24` spacing, deliverables bento, interactive system schematic slot, pricing factors, related cases, and pre-selected `?service=` CTA. |
| **M2-02** | **Service Pages Migration: Design, Web, Software Development & Database** | **M** | M2-01 | `src/app/pages/services/Design.tsx`, `Web.tsx`, `SoftwareDevelopment.tsx`, `Database.tsx` | 1. Migrates all 4 service pages to the dark-first `<ServiceDetailTemplate />` and locked `#CD5E33` token palette.<br>2. Fixes the `32px`-tall `"Explore"` button tap target violations on `Design.tsx` and `Web.tsx`.<br>3. Adds the interactive Schema & Migration flow diagram to `/services/database`. |
| **M2-03** | **Flagship `/services/aura-ai` Page & Interactive `<AgentConsoleDemo />`** | **M** | M2-01 | `src/app/pages/services/AuraAI.tsx`, `src/app/components/patterns/AgentConsoleDemo.tsx` | 1. Replaces `#00ff66` neon green and invisible `#dfff00`-on-white outcome stats (`1.15:1` contrast failure!) with dark-first `#121215` cards and `#CD5E33` / `#F5F5F3` typography (`≥4.94:1` & `18.1:1`).<br>2. Upgrades the Agent Console into an interactive 3-scenario switcher (`Order Recovery`, `Database Triage`, `Lead Qualification`).<br>3. Fixes broken `/docs` button to scroll to `#agent-console`. |
| **M2-04** | **Unified `/work` Page (Merging Case Studies & Sector Use Cases + Architecture Drawer)** | **L** | M1-04, M1-05 | `src/app/pages/Work.tsx`, `src/app/components/patterns/CaseStudyCard.tsx` | 1. Merges `CaseStudies.tsx` (`WorkShowcase.tsx`) and `UseCases.tsx` into `/work` with accessible sector filter pills (`min-h-[44px]`, `aria-pressed`).<br>2. Wires the `"View Architecture Breakdown"` button on every case card to open an accessible drawer showing Challenge, System Architecture Diagram, Stack, and Quantified Outcomes.<br>3. Fixes all 12 `text-black`-on-dark-background contrast bugs across the sector UI mockups. |
| **M2-05** | **Refactored `/about` Page (Studio Story, Principles, Kampala Hub & Merged FAQs)** | **M** | M1-04, M1-05 | `src/app/pages/About.tsx` | 1. Converts `/about` to dark-first tokens and fixes the unreadable `text-black` over `#0A0A0C/90` overlay bugs on the Uganda Map card and Team card.<br>2. Replaces the mobile-hostile 3D `rotateX: 60deg` scroll-fade on Values with a clean, readable architectural grid.<br>3. Embeds the searchable/filterable FAQ accordion (`#faqs`) with fixed active pill contrast (`#CD5E33` fill, `#0A0A0C` text). |

---

### Milestone 3: Asset Optimization, Static Prerendering & Quality Gates (Deployable v1.0 GA)

| Ticket ID | Title | Size | Dependencies | Files Likely Touched | Acceptance Criteria |
|---|---|---|---|---|---|
| **M3-01** | **Image Pipeline Optimization (PNG → Responsive AVIF/WebP) & Dead Asset Purge** | **M** | M2-04, M2-05 | `scripts/optimize-images.mjs`, `public/images/optimized/*`, `src/app/components/primitives/ResponsiveImage.tsx`, `package.json` | 1. Converts all used `public/images/*.png` (`1.1–1.7 MB` each) to responsive `.avif` and `.webp` (`640w`, `1280w`), cutting per-image weight to `<120 kB`.<br>2. Removes `three` and `@types/three` from `package.json` dependencies (or verifies zero imports in `src/`), confirming production build outputs zero `SupportParticleEngine` chunk. |
| **M3-02** | **Living Style Guide Route (`/style-guide`)** | **S** | M1-03 | `src/app/pages/StyleGuide.tsx`, `src/app/routes.tsx` | 1. Renders live color swatches with computed WCAG contrast badges, typography scale specimens, logo lockups, and all primitives in all 7 states (`default`, `hover`, `focus`, `active`, `disabled`, `loading`, `error`). |
| **M3-03** | **Build-Time Static Prerender (`scripts/prerender.mjs`), `sitemap.xml` & `robots.txt`** | **M** | M2-01..05 | `scripts/prerender.mjs`, `public/sitemap.xml`, `public/robots.txt`, `package.json` | 1. Running `npm run build` pre-renders static HTML + route-specific `<head>` meta/OG/JSON-LD into `dist/<route>/index.html` for all 10 public routes.<br>2. Generates valid `dist/sitemap.xml` and `dist/robots.txt`. |
| **M3-04** | **Playwright Multi-Breakpoint, Axe-Core & Bundle Budget CI Test Suite** | **M** | M3-01, M3-02, M3-03 | `tests/responsive-and-a11y.spec.ts`, `scripts/check-budgets.mjs`, `package.json` | 1. Automated Playwright check verifies every route at `320, 360, 390, 430, 768, 1024, 1440 px` for zero horizontal overflow, tap targets `≥44×44px`, and zero `axe-core` critical/serious violations.<br>2. `scripts/check-budgets.mjs` asserts initial JS `≤ 160 kB` gzipped and CSS `≤ 28 kB` gzipped.<br>3. All Lighthouse mobile categories score `≥ 90`. |

---

## 4. Execution Workflow for the Build Phase

1. **Branching & Commit Strategy:**
   - Branch per milestone from `master`: `feat/m1-foundation-and-conversion`, `feat/m2-services-and-work`, `feat/m3-perf-and-prerender`.
   - Conventional Commits tied to ticket IDs: `feat(M1-02): implement dark-first #CD5E33 design tokens and SVG brand lockups`.
2. **Mandatory Per-Ticket Verification Loop:**
   - **Step A (Plan & Check Data):** Confirm copy and tokens come from `src/app/data/*` and `src/styles/theme.css` (zero hardcoded hex or inline copy).
   - **Step B (Mobile-First Build):** Implement for `320px–390px` first, then layer `md:` (`768px`) and `lg:` (`1024px–1440px`).
   - **Step C (Automated Multi-Breakpoint & Axe Verification):** Run `npm run build` + Playwright breakpoint screenshot & `axe-core` check at `320, 360, 390, 430, 768, 1024, 1440 px`.
   - **Step D (Evidence Attachment):** Save before/after screenshots and commit only when overflow = `0`, small tap targets = `0`, and axe critical/serious violations = `0`.
