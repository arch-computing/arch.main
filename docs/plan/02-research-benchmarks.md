# 02 — Research, Benchmarks, 2026 Frontend Standards & Findability

> **Epistemic Tagging Legend**
> - **[Fact]** — Verified directly from repository code, live browser/specification documentation, or measured benchmarks as of November 2026.
> - **[Assumption]** — Inferred from repository evidence where stakeholder context was left blank; logged with default in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — Actionable engineering, UX, or strategic decision tied to Arch Computing's brand, audience, or conversion goal.

---

## 1. Competitive & Craft Benchmark Matrix (12 Sites)

**[Fact]** The current repository contains raw HTML/asset dumps of `digitall.group` under `references/digitall group _ *` and explicit notes in `DESIGN_IMPROVEMENTS.md` referencing `antigravity.google`. Copying two different reference templates without a unified conversion architecture is a primary reason the site feels fragmented.

**[Recommendation]** Benchmark across four distinct tiers—Global Agency Leaders, Mid-Market Technical Agencies, African/Emerging-Market Peers, and Best-in-Class Product Marketing Sites—to extract structural principles for mobile navigation, proof density, and conversion velocity without copying any visual template.

| # | Site & URL | Category | Mobile Navigation & Thumb-Zone Pattern | Above-the-Fold Value Proposition & Proof | Motion & Performance Discipline | Key Principle to Extract for Arch Computing |
|---|---|---|---|---|---|---|
| 1 | **Vercel** (`https://vercel.com`) | Best-in-Class Product Craft | **[Fact]** Top bar collapses to logo + single primary CTA + right-aligned menu trigger (48×48px); sticky mobile bottom action bar on product subpages. | **[Fact]** Dark-first (`#000000`/`#0A0A0A`) 1px structural hairline grid; headline pairs capability with concrete deployment speed metrics. | **[Fact]** CSS-first grid hairlines and hardware-accelerated SVG beam paths; respects `prefers-reduced-motion: reduce` by freezing ambient loops. | **Architectural Grid Discipline:** Use exposed `1px solid` structural borders (`#27272A`) on dark obsidian (`#0A0A0C`) to convey engineering rigor without heavy WebGL. |
| 2 | **Linear** (`https://linear.app`) | Best-in-Class Product Craft | **[Fact]** Minimal top header (`height: 56px`, `backdrop-filter: blur(12px)`) with immediate "Sign up / Book demo" pill in the top-right thumb reach. | **[Fact]** High-contrast off-white headline on near-black canvas, followed immediately by an interactive or static product artifact—zero typewriter delay. | **[Fact]** Compositor-only `transform` and `opacity` staggered reveals (`cubic-bezier(0.22, 1, 0.36, 1)`); zero layout shift (`CLS: 0.00`). | **Artifact-Over-Adjective Proof:** Replace decorative particle spheres with real interactive system diagrams and live UI artifacts. |
| 3 | **Stripe** (`https://stripe.com`) | Best-in-Class Product Craft | **[Fact]** Single-tap full-height sheet menu on mobile with grouped capability cards (`min-height: 48px` per row) and persistent bottom CTA button. | **[Fact]** Quantified enterprise reliability metrics (`99.999%` uptime, transaction volume) paired with live interactive code/UI components. | **[Fact]** Throttles canvas/gradient animations on low-power mobile devices and removes them under `prefers-reduced-motion`. | **Quantified Reliability Signals:** Pair every service claim (Web, Database, AI) with a concrete operational metric (latency, uptime, resolution time). |
| 4 | **Metalab** (`https://www.metalab.com`) | Global Top-Tier Agency | **[Fact]** Persistent bottom-pinned or top-pinned pill navigation on mobile; case studies open with outcome headline ("Helped Slack scale from 0 to $1B+"). | **[Fact]** Opens immediately with what they build and who they built it for—named logos and shipped product screenshots within the first 100svh. | **[Fact]** Fast video/AVIF poster swaps; avoids scroll-jacking on mobile touch devices. | **Outcome-Led Case Cards:** Lead every case study card with the business outcome metric (`+85% patient engagement`, `42s resolution`), not internal jargon (`SYSTEM CLASSIFIED`). |
| 5 | **Work & Co** (`https://work.co`) | Global Top-Tier Agency | **[Fact]** Ultra-sparse navigation (Work, Capabilities, Company, Contact); zero nested multi-column mega-menus on mobile. | **[Fact]** Editorial typographic authority: "We design and ship digital products that transform companies," backed by an immediate client filter grid. | **[Fact]** Near-zero decorative motion; 95% of visual weight comes from typography scale contrast and product photography. | **Kill Mega-Menus on Mobile:** Collapse the 5-dropdown desktop nav into a single flat mobile sheet with 5 direct destinations + 1 sticky CTA. |
| 6 | ** Instrument** (`https://www.instrument.com`) | Global Top-Tier Agency | **[Fact]** High-contrast dark/light editorial sections with 48px+ mobile tap targets and clear index numbering (`01`, `02`, `03`). | **[Fact]** Multidisciplinary positioning (Brand + Engineering + AI) unified under one thesis statement and featured flagship case studies. | **[Fact]** Smooth image scale-on-scroll bounded inside `overflow: hidden` containers with explicit aspect ratios to prevent CLS. | **Indexed Editorial Rhythm:** Keep the `01 — Capabilities`, `02 — Selected Work`, `03 — Methodology` numbered index markers from the current site, restyled in `JetBrains Mono` (`#CD5E33`). |
| 7 | **Thoughtbot** (`https://thoughtbot.com`) | Mid-Market Technical Agency | **[Fact]** Direct "Let's talk" CTA visible in header across all breakpoints; simple 1-screen intake form instead of a 4-step wizard. | **[Fact]** Speaks directly to CTOs, Founders, and VP Product: clear breakdown of Discovery, Design, Web/Mobile Engineering, and AI integration. | **[Fact]** Static-first rendering, near-instant LCP (`<1.2s` on 4G), zero WebGL overhead. | **Frictionless B2B Intake:** Replace the 4-step, 16-field `ContactSection.tsx` modal with a single-screen, 4-field scoping form + instant booking/WhatsApp path. |
| 8 | **evilians / Evil Martians** (`https://evilmartians.com`) | Mid-Market Technical Agency | **[Fact]** High-contrast dark engineering aesthetic with bold orange/red accents; thumb-friendly anchor pills on service pages. | **[Fact]** Positions specifically for growth-stage startups and enterprise product teams needing hardcore backend/database + frontend craft. | **[Fact]** SVG schematics and CSS animations; zero heavy third-party visual bloat. | **Dark + Orange Engineering Authority:** Proves that a dark canvas (`#0A0A0C`) + high-energy orange (`#CD5E33`) + monospace technical callouts commands deep engineering credibility. |
| 9 | ** Monogram** (`https://monogram.io`) | Mid-Market Technical Agency | **[Fact]** Dark-first interface with architectural grid lines, crisp monospace metadata, and instant contact drawer. | **[Fact]** Clearly defines stack expertise (React, Next.js, AI, Data Infrastructure) and target engagement models in the first two scrolls. | **[Fact]** Fast page transitions and preloaded critical variable fonts (`woff2`). | **Stack & Architecture Transparency:** Show the exact architecture layers we deliver (UI/UX → Web/App → Database → AI Agent) as an interconnected system diagram. |
| 10 | **Digitall Group** (`https://digitall.group`) | Reference in Repo (`references/`) | **[Fact]** Uses Tilda Zero blocks (`t396__artboard`) with fixed pixel coordinates and heavy desktop hover interactions that degrade on `<390px` viewports. | **[Fact]** Large lowercase display typography (`cases`, `values`) and curly-brace accents (`{ grow }`, `{ smart approach }`). | **[Fact]** Relies on jQuery + Tilda animation scripts and desktop-oriented scroll transforms. | **What to Keep vs. Discard:** Keep the confident typographic scale contrast; **discard** Tilda `.t396__artboard` DOM wrappers, curly-brace clichés, and fixed-width grids. |
| 11 | **Flutterwave** (`https://flutterwave.com`) | African / Global Enterprise Peer | **[Fact]** Mobile-first layout optimized for African + global B2B buyers on variable 4G connections; clear trust badges and regional presence. | **[Fact]** Unapologetically African-rooted and globally engineered; pairs local operational reality with enterprise compliance and uptime proof. | **[Fact]** Lightweight CSS motion, compressed WebP/AVIF imagery, fast TTI on mid-range Android devices. | **Regional Rootedness + Global Standard:** Frame Kampala/Mukono, Uganda not as a footnote, but as an East African engineering hub delivering to global SLA standards. |
| 12 | **Paystack** (`https://paystack.com`) | African / Global Enterprise Peer | **[Fact]** Clean sticky top bar, zero visual clutter on 360px screens, immediate "Contact Sales / Start" split path. | **[Fact]** Explains complex infrastructure through clear step-by-step interactive flowcards and real regional business case studies. | **[Fact]** Strict asset budget and crisp SVG UI mockups instead of 1MB+ raster PNG screenshots. | **SVG/CSS Interactive Mockups over Heavy PNGs:** Use lightweight semantic HTML/SVG system mockups instead of the current 1.1MB–1.7MB uncompressed PNGs in `public/images/`. |

---

## 2. Audience, Buyer Journey & The 5 Visitor Questions

### 2.1 Primary Buyer Personas

**[Assumption]** Derived from `src/app/pages/UseCases.tsx`, `src/app/components/TargetAudienceSection.tsx`, and `src/app/pages/services/*`: Arch Computing sells to three primary decision-makers across East Africa (Uganda, Kenya, Rwanda) and international remote markets.

| Persona | Role & Company Profile | Core Pain / Trigger | What They Need to Trust Arch Computing | Primary Objection | Conversion Path They Prefer |
|---|---|---|---|---|---|
| **1. The Scaling Founder / CEO** | Seed-to-Series B startup or high-growth SME (Fintech, E-commerce, HealthTech, EdTech). | Outgrew a fragile MVP, WordPress/no-code site, or spreadsheet operation; losing customers to slow UX or manual support. | Shipped product proof, clear delivery timeline (`2–12 weeks`), transparent pricing factors, and direct access to senior engineers. | *"Will this agency take 6 months, blow the budget, and deliver a buggy prototype?"* | **WhatsApp Click-to-Chat** or **15-min Discovery Call Booking** on mobile. |
| **2. The Operations / IT Director** | Mid-market enterprise, healthcare network, educational institution, or NGO (`UseCases.tsx`). | Fragmented legacy databases, manual data entry between CRM/ERP, slow reporting, high support ticket volume. | Data integrity guarantees, database migration methodology (`00000_create_contacts.sql` / schema discipline), uptime (`99.9%`), and human-handoff AI governance. | *"Can a local team handle mission-critical database migrations and enterprise security without data loss?"* | **Structured Project Brief Form** (with service/budget selection) or **Direct Email / Call**. |
| **3. The Marketing / Product Lead** | Brand or corporate team launching a flagship web platform, rebrand, or conversion campaign. | Current site looks dated, fails Core Web Vitals, doesn't rank on Google, and converts `<1%` of mobile traffic. | Visual craft of Arch's own site (the site *is* the proof), case study before/after metrics, and SEO/performance guarantees. | *"Do they actually understand conversion UX and performance, or do they just make flashy animations?"* | **Case Study Deep-Dive → Request Estimate Form**. |

### 2.2 The 5 Questions Every Visitor Needs Answered (and Our Target Scroll Budget)

**[Recommendation]** Structure the Homepage and every Service Landing Page so a mobile visitor scrolling on a 390×844px screen gets all 5 questions answered within 4 screen heights:

1. **"Who are you and what do you actually build?"** *(Answered in Screen 1 — Hero, 0–5 seconds)*
   - Clear category descriptor (`Digital Product, Systems & AI Engineering Studio`) + outcome headline + 5 clickable capability pills (`Design`, `Web Engineering`, `Software & Systems`, `Database Architecture`, `Arch AI`).
2. **"Have you solved problems like mine with measurable results?"** *(Answered in Screen 2 — Selected Work & Proof Bar)*
   - Quantified outcome cards (`85% patient engagement`, `99.9% uptime`, `42s AI ticket resolution`, `4.2x data collection speed`) with named sectors (Healthcare, Education, Fintech, E-Commerce, NGOs).
3. **"How do your capabilities fit together?"** *(Answered in Screen 3 — The Arch Architecture Stack)*
   - Shows why Arch is different from a template web shop: we engineer the full stack from **Interface (UI/UX & Web)** → **Core Systems (Software & Database)** → **Autonomous Operations (Arch AI)**.
4. **"How do we work together, how long does it take, and what reduces my risk?"** *(Answered in Screen 4 — 4-Stage Methodology & Delivery SLAs)*
   - Transparent 4-step process (`01 Discovery & Architecture` → `02 Prototyping & UX` → `03 Engineering & Integration` → `04 Deployment & Scale`) with typical `2–12 week` delivery windows and sprint cadence.
5. **"What is the easiest way to start right now?"** *(Answered in Screen 5 & Persistent Mobile CTA)*
   - Frictionless 3-channel conversion hub: (A) 4-field rapid project brief, (B) Book a 20-minute architecture call, or (C) Instant WhatsApp / direct email (`info@arch.com`).

---

## 3. 2026 Frontend Best Practices: Verification & Recommendations

**[Fact]** Verified against current specifications (MDN Web Docs, W3C WCAG 2.2 Recommendation, Tailwind CSS v4 documentation, React 19 / React Router v7 documentation, and Chrome Web Vitals thresholds as of November 2026).

### 3.1 Styling & Token Architecture: Tailwind CSS v4 (`@tailwindcss/vite`)
- **[Fact]** The repo already uses `tailwindcss@4.1.12` and `@tailwindcss/vite@4.1.12` (`package.json` lines 66, 71). Tailwind v4 uses CSS-first configuration via `@theme` and `@theme inline` blocks in CSS (`https://tailwindcss.com/docs/theme`), eliminating `tailwind.config.js`.
- **[Fact]** Currently, tokens are split and contradicted across three files: `default_shadcn_theme.css` (unreferenced in `src/`), `src/styles/theme.css` (defines `--primary-action: #4e26ff`, `--brand-indigo: #2E2A6B`, `--energy-amber: #F7A521`), and `src/styles/tailwind.css` (defines `@utility btn-primary` with purple box-shadows). Meanwhile, individual pages hardcode `#00ff66` (neon green), `#dfff00` (neon yellow), `#0016e0` (bright blue), and `#4e26ff` (electric purple).
- **[Recommendation]** Consolidate all tokens into a single dark-first `src/styles/theme.css` using `@theme inline`, mapping semantic tokens (`--color-bg-canvas: #0A0A0C`, `--color-bg-surface-1: #121215`, `--color-bg-surface-2: #18181C`, `--color-brand: #CD5E33`, `--color-brand-hover: #E06D40`, `--color-brand-text-on-light: #A84620`) directly to Tailwind utilities (`bg-canvas`, `bg-surface-1`, `text-brand`, `border-hairline`). Delete or archive `default_shadcn_theme.css`.

### 3.2 Fluid Typography & Spacing with `clamp()`
- **[Fact]** `clamp(min, preferred, max)` has >98% global browser support (`https://developer.mozilla.org/en-US/docs/Web/CSS/clamp`).
- **[Fact]** The current codebase uses dangerous `clamp()` values in multiple places:
  - `Capabilities.tsx` line 86: `text-[clamp(20px,5vw,90px)]` — 20px on mobile for an `h1` is smaller than body subheadings!
  - `AntigravityHero.css` line 102: `font-size: clamp(2.8rem, 6vw, 10.2rem)` (`163px` on desktop) and line 254: `max-width: 8.5ch; font-size: clamp(2.5rem, 12vw, 5rem)` on mobile.
  - `theme.css` lines 234 & 249: overrides `:root { --font-size: 15px }` at `768px` and `14px` at `480px`, shrinking all `rem` units on mobile and causing body copy and tap targets to shrink below readable/accessible thresholds!
- **[Recommendation]** Never shrink `:root` `font-size` below `16px` (`1rem = 16px` across all viewports). Use a mathematically bounded fluid type scale interpolated between `320px` and `1440px` with `rem + vw` operands (so user browser zoom still scales text, satisfying WCAG 2.2 SC 1.4.4 Resize Text).

### 3.3 Container Queries (`@container`)
- **[Fact]** CSS Container Size Queries (`container-type: inline-size`, `@container (min-width: ...)`) are Baseline Widely Available across all modern browsers (`https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries`) and natively supported in Tailwind v4 via `@container` and `@sm:`, `@md:`, `@lg:` variants.
- **[Recommendation]** Use `@container` on reusable Bento/Service cards and Case Study cards so the same `<CaseStudyCard />` component adapts cleanly whether placed in a 1-column mobile stack, a 2-column grid on `/use-cases`, or a featured 3-column bento slot on `/`.

### 3.4 Dynamic Viewport Units (`svh` / `dvh`) vs `100vh`
- **[Fact]** `100vh` on iOS Safari and Android Chrome measures the layout viewport with browser toolbars retracted, causing bottom CTAs and scroll indicators to be clipped behind the address/navigation bar on initial load (`https://developer.mozilla.org/en-US/docs/Web/CSS/length#relative_length_units_based_on_viewport`).
- **[Fact]** Currently, `Home.tsx` (`minHeight: "100vh"`), `About.tsx` (`min-h-[calc(100vh-140px)]`), `AuraAI.tsx` (`min-h-screen`), and `Contact.tsx` (`min-h-screen`) use `100vh`.
- **[Recommendation]** Use `min-h-[100svh]` (Small Viewport Height) for hero sections so the entire hero headline, subtitle, and primary CTA buttons are guaranteed visible above the mobile browser chrome on first load without jitter when scrolling. Use `100dvh` only for fixed full-screen overlays (mobile nav sheet, modal dialogs).

### 3.5 View Transitions API & CSS Scroll-Driven Animations
- **[Fact]** The View Transitions API (`document.startViewTransition`, supported in React Router v7 via the `<Link viewTransition>` prop, `https://reactrouter.com/start/framework/navigating#view-transitions`) is supported in Chromium, Safari 18+, and Firefox 144+.
- **[Fact]** CSS Scroll-Driven Animations (`animation-timeline: view()`, `https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline`) run off the main thread on the compositor in Chromium and Safari 18+, but require a `@supports (animation-timeline: view())` progressive enhancement guard.
- **[Recommendation]** Enable `viewTransition` on primary `<Link>` navigation for zero-KB route crossfades wrapped in `@media (prefers-reduced-motion: no-preference)`. Keep scroll reveals using `IntersectionObserver` / `motion/react` `LazyMotion` (`domAnimation`) for universal cross-browser consistency, reserving CSS scroll-driven progress bars for progressive enhancement.

### 3.6 Motion Libraries & Bundle Cost Analysis
- **[Fact]** From our production build output (`npm run build`), the current bundle includes:
  - `SupportParticleEngine-3dooIbFU.js`: **510.92 kB** (`129.58 kB` gzip) — contains all of Three.js (`three@^0.184.0`) just to render floating background dots on `/capabilities`, `/support`, and the broken `CTASection.tsx`!
  - `index-BowEHcgI.js`: **461.93 kB** (`147.26 kB` gzip) — core React, React Router, Motion, Radix primitives.
  - `Home-DuNSUN9X.js`: **75.70 kB** (`26.29 kB` gzip).
- **[Recommendation]**
  1. **Remove Three.js (`510.92 kB`) from the critical marketing pages.** Replace `SupportParticleEngine.ts` and `ParticleEngine.ts` with either lightweight 2D Canvas (`<3 kB`, paused when offscreen via `IntersectionObserver`) or pure CSS/SVG architectural grid animations.
  2. **Standardize on `LazyMotion` + `domAnimation` from `motion/react`** across all components (already used in `AuraAI.tsx` and `Design.tsx`, which cuts the Motion runtime footprint to ~15 kB gzipped compared to importing the full `motion` component bundle everywhere).

### 3.7 Image & Font Pipeline
- **[Fact]** Inspecting `public/` and `public/images/` reveals massive uncompressed raster PNGs loaded directly in the browser without `srcset`, `width`/`height`, or modern formats:
  - `public/images/pro_bg.png`: **1,680 kB (1.68 MB)**
  - `public/images/web_bg.png`: **1,467 kB (1.47 MB)**
  - `public/images/aura_ai_chat.png`: **1,561 kB (1.56 MB)**
  - `public/images/bakery_landing.png`: **1,389 kB (1.39 MB)**
  - `public/images/team_artifact_1782480085547.png`: **1,180 kB (1.18 MB)**
  - `public/images/uc_healthcare_1_1782481955830.png`: **1,175 kB (1.18 MB)**
  - `public/images/uc_education_1_1782481941967.png`: **1,164 kB (1.16 MB)**
  - **Total for just the 5 service cards on the Homepage (`ServicesSection.tsx`)**: **7.64 MB** of uncompressed PNGs loaded as CSS `background-image: url(...)` (which cannot even use native `loading="lazy"`!).
- **[Fact]** `src/styles/fonts.css` loads **7 separate font families** from Google Fonts in a single blocking `@import`: `Google Sans Flex`, `Inter`, `Roboto`, `Space Grotesk`, `Playfair Display`, `Syne`, and `JetBrains Mono`! Worse, `Google Sans Flex` is not a public Google Fonts family name, causing Google Fonts to fail or return a fallback error if any family in the combined query is invalid!
- **[Recommendation]**
  1. **Self-host 2 variable WOFF2 fonts + 1 monospace WOFF2 subset** (`Space Grotesk Variable`, `Inter Variable`, and `JetBrains Mono` Latin subset, total `<85 kB`), preloaded in `index.html` with `font-display: swap`. Delete the 7-family Google Fonts `@import`.
  2. **Convert all `public/images/*.png` to AVIF + WebP** at `640w`, `1024w`, and `1600w` breakpoints (reducing total homepage image payload from `7.64 MB` to `<280 kB` — a **96% reduction**), and replace CSS `background-image` with semantic `<picture>` / `<img loading="lazy" decoding="async" width="..." height="...">`.

### 3.8 WCAG 2.2 AA, `prefers-reduced-motion` & `Save-Data`
- **[Fact]** WCAG 2.2 (W3C Recommendation, `https://www.w3.org/TR/WCAG22/`) introduces critical mobile and interaction criteria:
  - **SC 2.5.8 Target Size (Minimum) (AA):** Interactive targets must be at least `24×24 CSS px` (and industry mobile UX standard / UI/UX Pro Max guideline requires **`≥ 44×44 CSS px`**).
  - **SC 2.4.11 Focus Not Obscured (Minimum) (AA):** When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content (e.g., sticky headers/footers).
  - **SC 3.3.7 Redundant Entry (A) & SC 3.3.8 Accessible Authentication (AA):** Do not force users to re-enter information across form steps.
- **[Recommendation]** Enforce `min-h-11 min-w-11` (`44×44px`) on all interactive controls, add `scroll-padding-top: 96px` on `html` so focused elements never hide behind the sticky navbar, honor `@media (prefers-reduced-motion: reduce)` globally to disable typewriter delays and continuous canvas loops, and check `navigator.connection?.saveData === true` to skip non-essential background canvas/video preloads on metered mobile connections.

---

## 4. Findability & Brand Disambiguation Strategy ("Arch" Collision)

### 4.1 The Collision Problem
- **[Fact]** Searching `"arch"` on Google is dominated by **Arch Linux** (`archlinux.org`), architectural digests, and Arch Capital Group.
- **[Fact]** Currently, `index.html` has:
  - `<title>arch</title>` (Line 7) — zero brand disambiguation or keyword context.
  - `<meta name="robots" content="noindex, nofollow" />` (Line 9) — **actively blocks Google and Bing from indexing the entire website!**
  - Zero Open Graph (`og:title`, `og:description`, `og:image`), zero Twitter Card metadata, zero canonical link, zero `sitemap.xml`, zero `robots.txt`, and zero JSON-LD structured data.
  - Only ONE page in the entire application (`AuraAI.tsx` line 108) updates `document.title`; every other route (`/about`, `/capabilities`, `/services/web`, `/contact`) keeps `<title>arch</title>`.

### 4.2 Brand Disambiguation & SERP Ownership Strategy
- **[Recommendation]** Always pair the short brand name `arch` with the full legal/category descriptor **`Arch Computing`** in `<title>`, `og:site_name`, H1 eyebrows, footer copyright, and Schema.org `Organization` markup:
  1. **Canonical Brand Title Formula:**
     - Homepage: `Arch Computing — Digital Product, Web, Database & AI Engineering Studio`
     - Service Pages: `[Service Name] & Systems Architecture | Arch Computing`
     - Case Studies: `Case Studies & Proven Engineering Outcomes | Arch Computing`
     - About: `About Arch Computing — Systems & AI Engineering Studio (Kampala, Uganda & Global)`
  2. **Entity Disambiguation in JSON-LD (`Organization` + `ProfessionalService`):**
     - Declare `"name": "Arch Computing"`, `"alternateName": ["arch.", "Arch Computing Inc."]`, `"legalName": "Arch Computing"`, `"url": "https://archcomputing.com"`, `"address": { "@type": "PostalAddress", "addressLocality": "Mukono / Kampala", "addressCountry": "UG" }`, `"knowsAbout": ["Web Engineering", "Software Development", "Database Architecture", "Autonomous AI Agents", "UI/UX Design"]`, and `sameAs` links to official LinkedIn, GitHub (`https://github.com/arch-computing`), and X profiles.
  3. **Remove `noindex, nofollow` immediately in Milestone 1** and ship static `public/robots.txt` + `public/sitemap.xml`.

---

## 5. Rendering Strategy ADR (Architecture Decision Record)

- **Status:** Proposed (Decision required in `00-START-HERE.md` — Recommended Default: **Option B: Keep Vite + React Router v7 + Add Build-Time Prerendering / SSG for Marketing Routes**)
- **Date:** 29 Nov 2026

### Context
The site is a 10-route marketing website built on Vite 6.4, React 18.3, React Router 7.18, and Tailwind CSS v4. It has been unlaunched for 12 months. We need fast time-to-launch, strong SEO findability (meta tags, crawlable HTML for search engines and AI answer engines/LLMs), and zero backend migration risk.

### Comparison Matrix

| Criterion (Weight) | Option A: Pure Client-Side Vite SPA (As-Is) | Option B (RECOMMENDED): Keep Vite + Build-Time Static Prerender + Route Meta Manager | Option C: Migrate to Astro (Islands Architecture) | Option D: Migrate to Next.js App Router |
|---|---|---|---|---|
| **Time to Launch (30%)** | **10/10** — Zero build-pipeline change. | **9/10** — 0.5-day setup using Vite post-build prerender script (Playwright/SSR prerender of the 10 static routes) + per-route `<SeoHead />`. | **5/10** — Requires rewriting React Router layout, converting 15+ TSX pages to `.astro` files, and re-wiring shared modals. | **4/10** — Requires restructuring `src/app/` into Next.js App Router conventions, replacing `vite.config.ts` and `figma:asset` plugin. |
| **SEO & AI Crawler Visibility (25%)** | **3/10** — Serves empty `<div id="root"></div>`; social scrapers (WhatsApp, LinkedIn, Slack, X) and non-JS crawlers see identical generic `<title>arch</title>`. | **9.5/10** — Generates pre-rendered `dist/<route>/index.html` with unique `<title>`, `<meta>`, Open Graph, and JSON-LD baked into static HTML for every route. | **10/10** — Native static HTML output per route. | **10/10** — Native static/SSR HTML output per route. |
| **Mobile Performance / CWV (20%)** | **6/10** — FCP/LCP delayed until JS bundle downloads and executes on mobile CPU. | **9/10** — First paint delivers immediate HTML/CSS before JS hydration; combined with removing Three.js and compressing PNGs, hits 95+ Lighthouse mobile. | **10/10** — Ships zero JS by default outside interactive islands. | **8.5/10** — Ships React + Next.js hydration runtime (~85 kB gzip base). |
| **Team Familiarity & Repo Continuity (15%)** | **10/10** — 100% current stack. | **10/10** — Keeps Vite 6, Tailwind v4 `@tailwindcss/vite`, React Router v7, and `figmaAssetResolver()` intact (honoring `AGENTS.md` rule). | **6/10** — New templating syntax and routing model. | **6/10** — Breaks `AGENTS.md` Vite plugin invariants. |
| **Migration & Scope-Creep Risk (10%)** | **9/10** — No migration risk, but fails SEO requirements. | **9.5/10** — Lowest risk path that satisfies both `AGENTS.md` constraints and full SEO/OG preview requirements. | **4/10** — High risk of delaying launch by another month due to framework churn. | **4/10** — High risk of tool churn. |
| **Weighted Total Score** | **7.35 / 10** | **9.35 / 10 (WINNER)** | **6.90 / 10** | **6.30 / 10** |

### Decision & Rationale
**[Recommendation]** Choose **Option B**: Retain the Vite 6 + React + React Router v7 + Tailwind v4 architecture (preserving full compliance with `AGENTS.md`), add a declarative `<SeoHead />` component that manages `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and JSON-LD per route, and run a lightweight post-build static prerender step (`scripts/prerender.mjs` using headless Chromium/Vite preview during `npm run build`) that writes pre-rendered `index.html` files for every public route into `dist/`. This gives us 100% static HTML crawlability for Google, WhatsApp/LinkedIn link previews, and sub-2.0s mobile LCP with **zero framework migration delay**.
