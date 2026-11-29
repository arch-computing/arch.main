# 08 — Frontend Engineering Plan, Quality Gates & Pre-Mortem

> **Epistemic Tagging Legend**
> - **[Fact]** — Verified directly from `package.json`, `vite.config.ts`, or `npm run build` output.
> - **[Assumption]** — Inferred from repository setup; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Architectural standard, folder structure, quality gate, or risk mitigation for the build phase.

---

## 1. Target Folder Structure & Component Layering

**[Fact]** Currently, `src/app/components/` is a flat directory containing 28 mixed files: layout shells (`Root.tsx`, `Navbar.tsx`, `Footer.tsx`), homepage sections (`ServicesSection.tsx`, `TrustSection.tsx`), dead components from previous iterations (`SKDigitechHero.tsx`, `HeroSection.tsx`, `CTABand.tsx`, `SignatureSection.tsx`), broken components (`CTASection.tsx`), and 4 separate custom CSS files (`Navbar.css`, `Footer.css`, `AntigravityHero.css`, `VideoShowcase.css`). Copy and data are hardcoded directly inside JSX across 15+ files.

**[Recommendation]** Organize `src/` into a strict 4-layer architecture (**Primitives → Patterns → Sections → Pages**) with **Content-as-Data** (`src/app/data/`) completely decoupled from presentation components so copy updates or future CMS integration require zero JSX edits:

```text
src/
├── assets/                          # Resolved by figmaAssetResolver() in vite.config.ts (keep intact)
│   └── brand/                       # Vectorized SVG lockups, marks, favicons copied from docs/plan/assets/logo/
├── styles/
│   ├── fonts.css                    # @font-face declarations for self-hosted Space Grotesk, Inter, JetBrains Mono (WOFF2)
│   ├── theme.css                    # Single source of truth: Dark-first CSS variables + @theme inline tokens
│   ├── tailwind.css                 # @import 'tailwindcss'; base layer resets, focus-visible ring, reduced-motion rules
│   └── index.css                    # Entry CSS (@import './fonts.css'; @import './tailwind.css'; @import './theme.css';)
├── app/
│   ├── App.tsx                      # Mounts RouterProvider
│   ├── routes.tsx                   # React Router v7 routes + legacy redirects + 404 catch-all
│   ├── brand.ts                     # Canonical brand constants, contact links, social URLs, SLA metrics
│   ├── data/                        # CONTENT-AS-DATA (100% typed, zero JSX markup)
│   │   ├── companyMetrics.ts        # Single source of truth for stats (20+ systems, 98% retention, etc.)
│   │   ├── navigation.ts            # Unified header, mobile sheet, and footer navigation items
│   │   ├── services.ts              # Typed content for all 5 service pillars (deliverables, pricing factors, FAQs)
│   │   ├── caseStudies.ts           # Typed case studies + sector use cases (challenge, architecture, outcomes, stack)
│   │   ├── faqs.ts                  # Categorized FAQ items (Process, Pricing, Technical, Support)
│   │   └── legal.ts                 # Clean Uganda + GDPR compliant Privacy, Terms, and Cookie policy data
│   ├── services/                    # FRONTEND SERVICE INTERFACES (Zero backend coupling)
│   │   ├── leadService.ts           # LeadService interface + MockLeadService + WebhookLeadService + URL builders
│   │   └── analytics.ts             # Privacy-friendly analytics facade (Plausible/Cloudflare no-op placeholder)
│   ├── components/
│   │   ├── primitives/              # LAYER 1: Atomic design-system building blocks (44x44px min targets)
│   │   │   ├── Button.tsx           # Primary (#CD5E33), Secondary (#121215), Ghost variants with all 7 states
│   │   │   ├── Badge.tsx            # Monospace index pill ([01 // SYS]) & status badge
│   │   │   ├── FilterPill.tsx       # Accessible filter chip with aria-pressed
│   │   │   ├── FormField.tsx        # Label + Input/Textarea + inline error + aria-describedby
│   │   │   ├── Container.tsx        # 1360px max-width + responsive fluid gutter wrapper
│   │   │   └── SectionHeader.tsx    # Standardized Eyebrow + H2 + Lead layout
│   │   ├── patterns/                # LAYER 2: Reusable multi-primitive UI compositions
│   │   │   ├── SeoHead.tsx          # Per-route <title>, meta description, canonical, OG tags, JSON-LD injection
│   │   │   ├── RouteErrorBoundary.tsx # Graceful error recovery boundary per route
│   │   │   ├── BentoCard.tsx        # Dark structural card with 1px hairline border & hover keystone accent
│   │   │   ├── CaseStudyCard.tsx    # Outcome-first case card + expandable Architecture Breakdown drawer
│   │   │   ├── KeystoneArchDiagram.tsx # Interactive SVG 5-pillar system architecture schematic
│   │   │   ├── AgentConsoleDemo.tsx # Interactive Arch AI live ticket resolution & workflow health console
│   │   │   └── LeadCaptureForm.tsx  # 1-screen, 5-field conversion form + focusable error summary + instant handoff
│   │   ├── sections/                # LAYER 3: Page-level sections composed from patterns + data
│   │   │   ├── Navbar.tsx           # Unified dark glass header + flat 100dvh mobile sheet
│   │   │   ├── MobileStickyBar.tsx  # Thumb-zone sticky bottom CTA bar on mobile (<768px)
│   │   │   ├── Footer.tsx           # Dark architectural footer with verified routes & legal triggers
│   │   │   ├── HeroSection.tsx      # Instant-paint dark hero + KeystoneArchDiagram
│   │   │   ├── ProofBarSection.tsx  # Canonical metrics + client/sector strip
│   │   │   ├── CapabilitiesSection.tsx # 5-pillar bento grid
│   │   │   ├── SelectedWorkSection.tsx # Featured case studies
│   │   │   ├── ProcessSection.tsx   # 4-stage engineering methodology timeline
│   │   │   └── ConversionCTASection.tsx # High-impact bottom lead capture band (fixes blank CTASection.tsx)
│   │   └── layout/
│   │       ├── Root.tsx             # App shell, Skip-to-Content link, Navbar, Outlet, Footer, LeadDrawer
│   │       └── ScrollToTop.tsx      # Route scroll & focus reset
│   └── pages/                       # LAYER 4: Route entry points
│       ├── Home.tsx
│       ├── Capabilities.tsx
│       ├── ServiceDetail.tsx        # Parameterized or shared template for Design, Web, Software, Database, Arch AI
│       ├── Work.tsx                 # Unified Case Studies & Sector Use Cases page
│       ├── About.tsx                # Studio story, principles, Kampala hub, and FAQs
│       ├── Contact.tsx              # Full conversion page (Form + Booking + WhatsApp + Direct Email)
│       ├── Legal.tsx                # Privacy, Terms, Cookies page
│       ├── StyleGuide.tsx           # Living "/style-guide" route showcasing all tokens, states & components
│       └── NotFound.tsx             # Custom 404 recovery page
├── utils/
│   └── supabaseClient.ts            # ISOLATED: Kept untouched per Constraint #1, never imported by active UI
└── main.tsx
```

---

## 2. Routing, Code-Splitting, Image Pipeline & SEO Architecture

### 2.1 Routing & Code-Splitting
- **[Fact]** `routes.tsx` already uses React Router v7 `lazy: async () => ...` for route-level code splitting.
- **[Recommendation]**
  1. Add a top-level `ErrorBoundary: RouteErrorBoundary` on the root route in `routes.tsx` so network chunk failures or runtime exceptions render a branded recovery screen instead of a blank crash.
  2. Add `<Navigate replace />` redirects for all legacy paths (`/use-cases` → `/work`, `/resources/case-studies` → `/work`, `/case-studies` → `/work`, `/resources/faqs` → `/about#faqs`, `/services/pro` → `/services/software-development`, `/services/Database` → `/services/database`, `/services/Design` → `/services/design`, `/support` → `/contact`).
  3. Add the `/style-guide` living design system verification route and the `*` (`NotFound`) catch-all route.

### 2.2 Image & Asset Pipeline
- **[Fact]** Current `public/` and `public/images/` contain **25+ MB** of uncompressed PNG files (`1.1 MB` to `1.7 MB` each).
- **[Recommendation]**
  1. Run a build-time image optimization script (`scripts/optimize-images.mjs` using `sharp` or `cwebp`/`avifenc`) to generate `.avif` (quality 65) and `.webp` (quality 78) derivatives at `640w` and `1280w` in `public/images/optimized/`.
  2. Create a `<ResponsiveImage />` primitive that renders `<picture><source type="image/avif" srcSet="..." /><source type="image/webp" srcSet="..." /><img loading="lazy" decoding="async" width={...} height={...} /></picture>`.
  3. Replace the 5 CSS `backgroundImage` PNGs on `ServicesSection.tsx` with inline SVG architectural schematics or `<ResponsiveImage />` (<40 kB each).

### 2.3 SEO, Open Graph, Sitemap & JSON-LD Specification
- **Immediate Fix in `index.html`:**
  - Change `<meta name="robots" content="noindex, nofollow" />` to `<meta name="robots" content="index, follow, max-image-preview:large" />`.
  - Add default Open Graph tags (`og:type`, `og:site_name="Arch Computing"`, `og:image="/og-default.png"` `1200×630`), Twitter Card (`summary_large_image`), and `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`.
- **Per-Route `<SeoHead />` Component:**
  - Updates `document.title`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:description`, `og:url`, and injects route-specific `<script type="application/ld+json">` (`Organization` + `WebSite` on `/`, `Service` on `/services/*`, `FAQPage` on `/about`, `ContactPage` on `/contact`).
- **Static `public/robots.txt` & `public/sitemap.xml`:**
  - Generated automatically during `npm run build` listing all 10 canonical v1 URLs.

### 2.4 Privacy-Friendly Analytics Facade
- **[Recommendation]** Create `src/app/services/analytics.ts` exposing `trackEvent(eventName: 'cta_click' | 'lead_submit' | 'whatsapp_click' | 'booking_click' | 'service_filter', props?: Record<string, string>)`. In Launch v1, it logs structured events in development and forwards to `window.plausible` or Cloudflare Web Analytics if present—requiring zero cookie banners or GDPR tracking consent popups.

---

## 3. Quality Gates & Performance Budgets

### 3.1 Proposed & Justified Initial JS Budget

**[Fact]** Current production build (`npm run build`) produces:
- `index-BowEHcgI.js`: `461.93 kB` raw / **`147.26 kB` gzipped**
- `Home-DuNSUN9X.js`: `75.70 kB` raw / **`26.29 kB` gzipped**
- `SupportParticleEngine-3dooIbFU.js`: `510.92 kB` raw / **`129.58 kB` gzipped** (loaded on `/capabilities`, `/support`, and `Home.tsx` via `CTASection.tsx`!)
- **Current Homepage Total JS:** **`1,048.55 kB` raw / `303.13 kB` gzipped**!

**[Recommendation]** Establish a strict **Initial JS Budget of `≤ 160 kB` gzipped (`≤ 480 kB` uncompressed)** for the Homepage critical path (a **47% reduction** from current):
- **How we hit `≤ 160 kB` gzipped:**
  1. Remove `three` and `SupportParticleEngine.ts` (`-129.6 kB` gzipped immediately).
  2. Switch all Motion imports to `LazyMotion` + `domAnimation` (`-18 kB` gzipped).
  3. Tree-shake unused Radix UI packages and dead components (`-15 kB` gzipped).

### 3.2 Mandatory Release Quality Gates

| Gate Category | Metric / Tool | Target Threshold | Verification Command |
|---|---|---|---|
| **1. Lighthouse Mobile** | Performance, Accessibility, Best Practices, SEO (Simulated Moto G Power, 4G throttling) | **≥ 90** in all 4 categories (**≥ 95** Accessibility & SEO) | `npx lighthouse http://127.0.0.1:4173 --only-categories=performance,accessibility,best-practices,seo` |
| **2. Core Web Vitals (Mobile)** | Largest Contentful Paint (**LCP**)<br>Interaction to Next Paint (**INP**)<br>Cumulative Layout Shift (**CLS**) | **LCP ≤ 2.5s** (Target: `< 1.8s`)<br>**INP ≤ 200ms** (Target: `< 80ms`)<br>**CLS ≤ 0.10** (Target: `< 0.02`) | Playwright CDP throttled mobile performance harness |
| **3. Bundle Size Budget** | Initial JS (gzip) on `/` \| Total CSS (gzip) \| Max single image asset | **JS ≤ 160 kB gzip**<br>**CSS ≤ 28 kB gzip**<br>**Image ≤ 120 kB (AVIF/WebP)** | `npm run build` + `scripts/check-budgets.mjs` |
| **4. Accessibility (axe-core)** | WCAG 2.2 Level A & AA automated scan across all 10 routes (mobile + desktop) | **0 Critical, 0 Serious** violations; 100% keyboard focus visibility | Playwright + `axe-core` suite across all routes |
| **5. Responsive Smoke Tests** | Horizontal overflow (`scrollWidth <= innerWidth`), tap target `≥ 44×44px`, zero header collision | **100% pass** at `320, 360, 390, 430, 768, 1024, 1440 px` | Playwright multi-breakpoint smoke test suite |
| **6. Static Analysis & Build** | TypeScript (`tsc --noEmit`), Vite production build, broken link checker | **0 errors** | `npm run typecheck && npm run build && npm run test:smoke` |
| **7. Living Style Guide** | `/style-guide` route rendering all tokens, contrast badges, and 7 component states | Live & verified in build | Visual + axe check on `/style-guide` |

---

## 4. Pre-Mortem: Top 10 Reasons This Project Slips Again & Mitigations

| Rank | Failure Mode (Why It Slipped for a Year) | Probability | Impact | Concrete Mitigation Built Into This Plan |
|---|---|---|---|---|
| **1** | **Waiting on Backend / Database / Auth Setup before launching the marketing site** | High | Fatal | **Mitigated:** Constraint #1 enforced. `LeadService` ships with `MockLeadService` + instant WhatsApp/Email/Calendar handoff and optional 1-line webhook key. Zero backend dependency for Milestone 1 launch. |
| **2** | **Chasing Heavy 3D/WebGL Particle Gimmicks instead of Conversion Copy & Proof** | High | High | **Mitigated:** Three.js (`SupportParticleEngine.ts`) and continuous particle canvases are placed on the **Kill List**. Replaced by lightweight, deterministic SVG architectural schematics (`<15 kB`). |
| **3** | **Brand & Color Thrashing (SK Digitech vs. Digitall Group vs. Antigravity vs. Arch)** | High | High | **Mitigated:** Logo and palette (`#CD5E33`, `#0A0A0C`, `#F5F5F3`) are **LOCKED**. All legacy purple (`#4e26ff`), blue (`#0016e0`), and neon green (`#00ff66`) tokens are eradicated in Milestone 1 Ticket M1-02. |
| **4** | **Waiting for Real Case Study Long-Form Essays or Gated PDF Guides** | Medium | High | **Mitigated:** Hollow pages (`/resources/guides` `"Coming Soon"`, `/resources/insights` stub cards) are cut from Launch v1. Case studies use a concise, high-impact **Challenge → Architecture → Quantified Outcome** card + drawer pattern using existing data. |
| **5** | **Unverified Bulk Regex Edits Breaking Contrast (like `text-white` → `text-black`)** | High | High | **Mitigated:** Every ticket requires running the Playwright + `axe-core` color-contrast check and attaching mobile (`390px`) and desktop (`1440px`) screenshots before marking done. |
| **6** | **Desktop-First Layout Work That Breaks on `320px–390px` Mobile Screens** | Medium | High | **Mitigated:** Mobile (`390×844px` and `320×568px`) is coded and screenshotted *first* in every ticket; desktop `md:` / `lg:` enhancements are layered second. |
| **7** | **Framework Migration Churn (Rewriting to Next.js or Astro Mid-Sprint)** | Medium | Fatal | **Mitigated:** Rendering Strategy ADR (in `02-research-benchmarks.md`) locks Vite 6 + React Router v7 + build-time static prerendering. Zero framework migration. |
| **8** | **Over-Complicated Intake Forms Reducing Lead Conversion to Zero** | Medium | High | **Mitigated:** The 4-step, 16-field `ContactSection.tsx` modal is replaced in Milestone 1 by a single-screen, 5-field form + 1-tap WhatsApp and calendar booking. |
| **9** | **Shipping with `<meta name="robots" content="noindex, nofollow" />` Still in `index.html`** | Medium | Fatal | **Mitigated:** Ticket `M1-01` explicitly removes `noindex, nofollow` and adds a CI assertion verifying `index, follow` in `dist/index.html`. |
| **10** | **All-or-Nothing "Big Bang" Release Mindset** | High | Fatal | **Mitigated:** Roadmap (`09-roadmap-and-backlog.md`) is structured so **Milestone 1 (48–72 hours of engineering)** ships a complete, live, lead-capturing production site (`Home`, `Contact`, `Navbar/Footer`, `404`), and Milestones 2 & 3 iterate on a live revenue-generating URL. |
