# 06 — Information Architecture, Sitemap & Page-by-Page Specifications

> **Epistemic Tagging Legend**
> - **[Fact]** — Verified directly from `src/app/routes.tsx`, `src/app/components/Navbar.tsx`, and `src/app/components/Footer.tsx`.
> - **[Assumption]** — Inferred from repository context; logged in [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md).
> - **[Recommendation]** — IA restructuring, route consolidation, or page specification for Launch v1.

---

## 1. Diagnosis of Current IA Defects

**[Fact]** Auditing `src/app/routes.tsx`, `Navbar.tsx`, and `Footer.tsx` reveals severe structural fragmentation:
1. **Desktop vs. Mobile Navbar Mismatch (`Navbar.tsx`):**
   - Desktop nav has **5 mega-dropdowns**: `ARCH AI`, `Capabilities`, `Portfolio`, `Pricing`, `Company` (with duplicate links: `/resources/insights` appears under 3 different dropdowns—`ARCH AI`, `Portfolio`, and `Company`!).
   - Mobile nav has a completely different set of **5 items**: `Capabilities` (dropdown), `Use Cases` (dropdown), `About` (link), `Blog` (link to `/blog` redirect), `Resources` (dropdown).
2. **Dead & Unhandled 404 Links in Live UI:**
   - `Footer.tsx` (lines 21–29) links to `/case-studies` (broken; route is `/resources/case-studies`), `/docs` (broken), `/infrastructure` (broken), and `/careers` (broken).
   - `AuraAI.tsx` (line 75) has a primary hero CTA *"View Documentation"* that navigates to `/docs` (broken).
   - `AntigravityHero.tsx` (lines 11–12) links to `/services/Database` and `/services/Design` with uppercase letters.
   - `routes.tsx` has **no `*` catch-all 404 route**, so clicking any of those 5 broken links triggers an unstyled React Router `"404 Not Found"` error screen.
3. **Hollow / Redundant Pages Delaying Launch:**
   - `/resources/guides` (`Guides.tsx`) is an empty placeholder page with a locked `"Coming Soon — The Enterprise AI Playbook"` box.
   - `/resources/case-studies` (`CaseStudies.tsx`) and `/use-cases` (`UseCases.tsx`) split portfolio proof across two separate routes with inconsistent card styles (`SYSTEM CLASSIFIED` military jargon on one, inline CSS mockups with `text-black` on dark backgrounds on the other).
   - `/contact` (`Contact.tsx`) is a nearly empty white screen with a single button (`"Become a client →"`) that just sets `?contact=true` to open the 4-step modal.

---

## 2. Sitemap Split: Launch v1 vs. v1.1 / Later

**[Recommendation]** Consolidate the sitemap into **10 high-density, zero-dead-end routes for Launch v1** (plus redirects from legacy URLs so zero existing links break). Defer hollow content hubs (`Guides`, individual long-form blog articles, `Careers`, `Docs`) to v1.1+.

### 2.1 Launch v1 Sitemap & Navigation Hierarchy

```mermaid
flowchart TD
    Root["/ (Homepage — Hero, Proof, Capabilities, Work, Process, Arch AI, CTA)"]
    
    subgraph PrimaryNav["Top-Level Navigation (5 Direct Links + 1 Primary CTA)"]
      Cap["/capabilities (Capabilities & Process Overview)"]
      Work["/work (Case Studies & Sector Use Cases — merges /use-cases + /resources/case-studies)"]
      AI["/services/aura-ai (Arch AI Flagship Product & Service Page)"]
      About["/about (Studio Story, Engineering Principles, Kampala Hub, FAQ)"]
      Contact["/contact (Dedicated Conversion Page: Rapid Brief + Book Call + WhatsApp)"]
    end

    subgraph ServiceDetail["Service Detail Pages (Consistent Template under /services/*)"]
      S1["/services/design (Brand Systems & Product UI/UX)"]
      S2["/services/web (Web Engineering & E-Commerce Platforms)"]
      S3["/services/software-development (Custom Software & Systems Integration)"]
      S4["/services/database (Database Architecture & Legacy Migration)"]
    end

    subgraph SystemRoutes["System & Legal Routes"]
      Legal["/legal (Dedicated Privacy, Terms & Cookie Policy Route + Modal Support)"]
      NotFound["/* (Custom 404 Page with Quick Recovery Links)"]
    end

    Root --> PrimaryNav
    Cap --> ServiceDetail
    Root --> SystemRoutes
```

### 2.2 Route Consolidation & Redirect Map

| Route Path | Launch Tier | Source / Disposition | Redirect / Legacy Alias |
|---|---|---|---|
| `/` | **Launch v1** | **Refactor** `Home.tsx` | — |
| `/capabilities` | **Launch v1** | **Refactor** `Capabilities.tsx` (includes 4-step Process + 5 Service Pillars + Tech Stack) | `/services` → `/capabilities` |
| `/services/design` | **Launch v1** | **Refactor** `Design.tsx` into unified `<ServiceDetailTemplate />` | `/services/Design` → `/services/design` |
| `/services/web` | **Launch v1** | **Refactor** `Web.tsx` into unified `<ServiceDetailTemplate />` | — |
| `/services/software-development` | **Launch v1** | **Refactor** `SoftwareDevelopment.tsx` into unified `<ServiceDetailTemplate />` | `/services/pro` → `/services/software-development` |
| `/services/database` | **Launch v1** | **Refactor** `Database.tsx` into unified `<ServiceDetailTemplate />` | `/services/Database` → `/services/database` |
| `/services/aura-ai` | **Launch v1** | **Refactor** `AuraAI.tsx` (Flagship AI product/service page with interactive console) | `/arch-ai` → `/services/aura-ai` |
| `/work` | **Launch v1** | **Merge & Refactor** `CaseStudies.tsx` (`WorkShowcase.tsx`) + `UseCases.tsx` + `FAQs.tsx` filter pattern | `/use-cases` → `/work`, `/resources/case-studies` → `/work`, `/case-studies` → `/work` |
| `/about` | **Launch v1** | **Refactor** `About.tsx` + embed curated `FAQs.tsx` accordion section | `/resources/faqs` → `/about#faqs` |
| `/contact` | **Launch v1** | **Rewrite** `Contact.tsx` into a self-contained 1-screen conversion page (also accessible via `?contact=true` slide-over drawer) | `/support` → `/contact#support` |
| `/legal` | **Launch v1** | **Refactor** `policies.tsx` into a linkable route (`/legal?tab=privacy\|terms\|cookies`) + modal trigger | — |
| `*` (404) | **Launch v1** | **New** `NotFound.tsx` | Catches `/docs`, `/careers`, `/infrastructure` with helpful recovery CTAs |
| `/resources/insights` | **Later (v1.1)** | **Defer** until 3+ real full-text articles exist (currently `blogPosts.ts` only has 1-sentence excerpts and no `/blog/:slug` detail page!) | In v1, redirect `/blog` & `/resources/insights` to `/work` or keep hidden from primary nav |
| `/resources/guides` | **Kill List (Later v1.2)** | **Cut from v1** — currently a `"Coming Soon"` empty box (`Guides.tsx`). Never ship `"Coming Soon"` pages. | Redirect `/resources/guides` → `/capabilities` |

---

## 3. Page-by-Page Specifications & Acceptance Criteria

### 3.1 Homepage (`/`)
- **Primary Purpose:** Establish 5-second positioning clarity, prove engineering and design authority across all 5 capabilities, and convert visitors into discovery calls or scoped briefs.
- **Visitor Question Answered:** *"Who is Arch Computing, what do they build, have they delivered real results, and how do I start?"*
- **Content Blocks (in scroll order):**
  1. **Hero (`<HeroSection />`):** Eyebrow (`ARCH COMPUTING // DIGITAL PRODUCT, SYSTEMS & AI STUDIO`), instant H1 (zero typewriter delay blocking CTAs), subtitle, Primary CTA (`Book Architecture Call →`), Secondary CTA (`Explore Selected Work`), and **Interactive 5-Pillar Architecture Diagram** (`Design`, `Web`, `Software`, `Database`, `Arch AI`).
  2. **Proof & Metrics Bar (`<ProofBar />`):** 4 canonical metrics (`20+ Production Systems`, `98% Client Retention`, `99.9% Uptime Architecture`, `2–12 Week Delivery Windows`) + named client/sector trust strip (`Pharmalink`, `Many United`, `Upserve`, `Replay`, `Pharmalys`).
  3. **Capabilities Bento Grid (`<CapabilitiesBento />`):** 5 dark architectural cards (`#121215` surface, `1px solid #222226` border, `#CD5E33` hover accent) with lightweight AVIF/SVG system previews instead of 7.64 MB of uncompressed PNGs.
  4. **Selected Work Showcase (`<SelectedWorkSection />`):** Top 3 quantified case studies (`Many United HealthTech — 85% patient engagement`, `Upserve EMR Scheduling — 99.9% uptime`, `Replay Field Research — 4.2x data collection speed`) with Challenge → Architecture → Measurable Outcome structure.
  5. **Flagship Highlight — Arch AI (`<ArchAiHighlight />`):** Interactive 2-pane Agent Console preview showing real-time customer query → CRM/Carrier API lookup → 42-second resolution.
  6. **4-Stage Engineering Methodology (`<ProcessTimeline />`):** `01 Discovery & Architecture` → `02 Prototyping & UX` → `03 Engineering & Integration` → `04 Deployment & Scale`.
  7. **Conversion Footer CTA (`<ConversionCTA />`):** High-contrast dark card with `#CD5E33` keystone border, direct link to `/contact`, and instant WhatsApp/booking triggers *(replaces the broken empty `CTASection.tsx`!)*.
- **Responsive Layout:**
  - **Mobile (`320–430px`):** Single-column stack, `min-h-[100svh]` hero, full-width `48px`-tall CTA buttons stacked vertically (`gap-3`), horizontal swipeable filter pills with `scroll-snap-type: x mandatory`.
  - **Tablet (`768px`):** 2-column bento grid for Capabilities and Selected Work; side-by-side hero CTAs.
  - **Desktop (`1024–1440px`):** 12-column structural grid (`max-w-[1360px]`); 60/40 hero split with interactive SVG system stack on the right; 3-column bento grid.
- **Interactions & States:** Tapping/hovering a capability pillar in the hero highlights its node in `#CD5E33` and updates the live metric preview; all cards expose focus rings (`2px solid #E06D40`).
- **Accessibility & SEO:**
  - Single `<h1>`, sequential `<h2>` → `<h3>` hierarchy.
  - `<title>Arch Computing — Digital Product, Web, Database & AI Engineering Studio</title>`
  - JSON-LD: `Organization` + `WebSite`.
- **Acceptance Criteria:**
  - [ ] Hero H1, subtitle, and both CTA buttons render at `t = 0ms` without waiting for a typewriter timer.
  - [ ] Bottom `ConversionCTA` renders visibly above the footer (fixing the blank `CTASection.tsx` defect).
  - [ ] Zero YouTube Rickroll (`dQw4w9WgXcQ`) or broken iframe embeds anywhere on the page.
  - [ ] Total homepage image weight `< 300 kB` (AVIF/WebP + SVG).
  - [ ] Zero horizontal overflow at `320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`.

---

### 3.2 Capabilities & Process Overview (`/capabilities`) + Service Detail Pages (`/services/:slug`)
- **Routes Covered:** `/capabilities`, `/services/design`, `/services/web`, `/services/software-development`, `/services/database`, `/services/aura-ai`.
- **Primary Purpose:** Give technical and commercial evaluators a clear breakdown of scope, deliverables, technology stack, pricing factors, and relevant case studies for each service line.
- **Visitor Question Answered:** *"Does Arch Computing have the technical depth to build our specific system, how does their engineering process work, and what drives the cost?"*
- **Unified `<ServiceDetailTemplate />` Content Blocks:**
  1. **Service Hero:** Monospace index (`01 // CAPABILITY — [SERVICE]`), H1, outcome lead paragraph, primary metric card (`98% Client Win Rate` / `2–12 Weeks` / `24/7 Agent Availability`), and `Scope This Service →` CTA button (`#CD5E33`).
  2. **Deliverables & Sub-Capabilities Grid (6 Cards):** Specific deliverables, tech tags, and architectural standards.
  3. **Interactive System Artifact / Demo:**
     - On `/services/aura-ai`: Live interactive Agent Console (Order Recovery / Knowledge Base / CRM Sync).
     - On `/services/database`: Schema & Migration Architecture flow (`Legacy/Spreadsheets → Normalized SQL/NoSQL → Real-Time BI`).
     - On `/services/web` & `/services/design`: Performance & Conversion comparison (`<2.0s LCP`, WCAG 2.2 AA, responsive component preview).
     - On `/services/software-development`: 4-stage Systems Integration Workflow (`Infrastructure Analysis → Roadmap → ERP/CRM Implementation → Governance`).
  4. **Transparent Pricing & Scoping Factors:** 4 clear drivers (`Functional Scope`, `System Complexity`, `Content & Assets`, `Third-Party Integrations`) + link to request a tailored estimate.
  5. **Related Case Studies (2 Cards):** Filtered by the active service pillar.
  6. **Service-Specific CTA Band:** Pre-selects the service (`?service=database`) when navigating to `/contact`.
- **Responsive Layout:**
  - **Mobile (`320–430px`):** `pt-24 pb-16 px-4` (replacing the current `pt-[200px] pb-[100px]` in `Design.tsx` and `Web.tsx` that pushes content 200px down on mobile screens!).
  - **Tablet (`768px`):** 2-column deliverables grid.
  - **Desktop (`1024–1440px`):** 3-column deliverables grid; sticky left header on Pricing Factors and Process Timeline.
- **Acceptance Criteria:**
  - [ ] Zero Three.js `SupportParticleEngine` loaded on `/capabilities` (saves `510.92 kB` JS).
  - [ ] All 5 service pages use the locked `#0A0A0C` / `#121215` / `#CD5E33` / `#F5F5F3` token palette (eliminating `#4e26ff` purple, `#00ff66` neon green, and `#dfff00` invisible yellow-on-white stats in `AuraAI.tsx`).
  - [ ] Mobile top padding is `96px` (`pt-24`), keeping the H1 and primary CTA above the fold on `390×844px`.
  - [ ] Secondary CTA on `/services/aura-ai` points to `#agent-console` or `/work` instead of the non-existent `/docs` route.

---

### 3.3 Work & Case Studies (`/work` — consolidating `/use-cases` and `/resources/case-studies`)
- **Primary Purpose:** Provide undeniable proof of execution across target industries (Healthcare, Education, Fintech/Professional Services, E-Commerce, NGOs).
- **Visitor Question Answered:** *"What has Arch Computing actually built, for which industries, and what were the measurable business outcomes?"*
- **Content Blocks:**
  1. **Page Header:** Eyebrow (`02 // PROVEN OUTCOMES`), H1 (`Systems in production.`), and summary of sectors served.
  2. **Accessible Sector Filter Bar:** `All`, `Healthcare`, `Education`, `Fintech & Enterprise`, `E-Commerce`, `NGOs` (`min-h-[44px]` filter pills with `aria-pressed` state and URL `?filter=` sync).
  3. **Featured Deep-Dive Case Studies (3 Flagship Cards):** `Many United (Healthcare)`, `Upserve (Clinical EMR Scheduling)`, `Replay (Field Research Automation)` — showing **Client Context**, **The Bottleneck (Challenge)**, **The Arch Solution (Architecture)**, **Quantified Impact Metrics**, and an expandable **Architecture & Stack Breakdown Drawer**.
  4. **Sector Solution Showcases (Interactive UI Previews):** Clean, dark-first refactored interactive mockups (`Pharmalink Dashboard`, `Elite Academy Portal`, `Campus System CRM`, `Torque Legal`, `Global Care Network`) with **all `text-black`-on-dark-background contrast bugs fixed**.
  5. **Client Trust & CTA Band.**
- **Acceptance Criteria:**
  - [ ] Replaces military jargon (`"SYSTEM CLASSIFIED"`, `"DECRYPT CASE STUDY"`) with clear B2B labels (`"HEALTHCARE SYSTEMS"`, `"VIEW ARCHITECTURE BREAKDOWN"`).
  - [ ] Clicking `"View Architecture Breakdown"` opens a detail modal/drawer with the architecture stack, deliverables, and outcome metrics (currently the `"DECRYPT CASE STUDY"` button in `WorkShowcase.tsx` line 133 has **no `onClick` handler and does nothing!**).
  - [ ] Every inline UI mockup passes `4.5:1` text contrast (fixing all 12 instances of `text-black` on dark `#0A1128` / `#0E1E15` / `#111` backgrounds in `UseCases.tsx`).
  - [ ] Legacy URLs `/use-cases`, `/resources/case-studies`, and `/case-studies` redirect cleanly to `/work` (preserving `?filter=` query params).

---

### 3.4 About & FAQs (`/about`)
- **Primary Purpose:** Humanize the engineering studio, establish credibility from Kampala/Mukono to global markets, articulate our 4 operating principles, and answer common procurement/process FAQs.
- **Visitor Question Answered:** *"Who is behind Arch Computing, where are they based, what are their standards, and how do contracts/timelines work?"*
- **Content Blocks:**
  1. **Studio Thesis Hero:** H1 (`Engineered in Uganda. Built for global production load.`), studio narrative (with all typos in `About.tsx` lines 179–183 fixed), and 4 canonical stat cards (`3+ Years`, `20+ Systems`, `98% Retention`, `5 Core Disciplines`).
  2. **4 Engineering Principles (`Integrity`, `Transparency`, `Systems Teamwork`, `Operational Agility`):** Clean 2×2 architectural grid on mobile/tablet and sticky split-scroll on desktop (without the 3D `rotateX: 60deg` scroll-fade bug that makes values unreadable at viewport edges on mobile).
  3. **Location & Delivery Model Card:** Kampala / Mukono, Uganda engineering hub (`EAT / UTC+3`, overlapping European and African business hours + async global sprint model), with readable `#F5F5F3` text on the dark glass overlay (fixing `About.tsx` line 219 where `text-black` was rendered over `#0A0A0C/90`!).
  4. **Procurement & Engineering FAQ Accordion (`id="faqs"`):** Merged from `FAQs.tsx` (Process, Pricing, Technical Stack, Ownership & Post-Launch Support), fixing the `bg-[#111] text-black` active tab bug (`FAQs.tsx` line 105).
- **Acceptance Criteria:**
  - [ ] Zero spelling/grammar errors (fixes `"critic design"`, `"rebost"`, `"intergrated"`).
  - [ ] All text over dark image overlays uses `#F5F5F3` (`≥15:1` contrast) instead of `text-black`.
  - [ ] FAQ category pills and accordion triggers meet `44×44px` minimum target size and expose `aria-expanded`.

---

### 3.5 Contact & Project Scoping (`/contact` + `?contact=true` Drawer)
- **Primary Purpose:** Capture qualified leads immediately with zero friction and zero dependency on an active backend database.
- **Visitor Question Answered:** *"How can I talk to Arch Computing today, book a call, or send my project requirements?"*
- **Diagnosis of Current Defect (`Contact.tsx` + `ContactSection.tsx`):**
  - **[Fact]** Navigating to `/contact` shows a blank page that forces the user to click *"Become a client →"* just to open a modal (`?contact=true`).
  - **[Fact]** The modal (`ContactSection.tsx`) is a **4-step wizard with 16 inputs** (including mandatory `company name*`, `what does the company do*`, `describe the task*`, `deadlines*`, `planned budget*`, two fake `"Add files"` buttons that do nothing on click, and hardcoded developer placeholders like `placeholder="Hassan"` and `placeholder="hardinderuz@gmail.com"` on lines 376–377!).
- **New Specification:**
  - `/contact` renders the **complete conversion experience directly on the page** (no extra click required!), while `?contact=true` from any other page opens the same `<LeadCaptureForm />` inside a clean slide-over drawer.
  - **2-Column Layout (Desktop) / Stacked (Mobile):**
    - **Column A — Direct Instant Channels (Zero-Form Option):**
      1. **Book a 20-Min Architecture Call:** Direct Cal.com / Calendly link or modal embed.
      2. **WhatsApp Direct Engineering Line:** One-tap `https://wa.me/...` click-to-chat with pre-filled starter message.
      3. **Direct Email:** `info@arch.com` with one-click copy-to-clipboard + `mailto:` link.
      4. **Studio Address & Hours:** Mukono / Kampala, Uganda (`EAT / UTC+3`, Mon–Fri 08:30–18:00).
    - **Column B — Single-Screen Rapid Project Brief (`<LeadCaptureForm />`, 5 Fields Total):**
      1. **Your Name\*** (`type="text"`, `autocomplete="name"`, placeholder `"e.g. Sarah Namuli"`)
      2. **Work Email\*** (`type="email"`, `inputmode="email"`, `autocomplete="email"`, placeholder `"sarah@company.com"`)
      3. **Phone / WhatsApp** *(Optional)* (`type="tel"`, `inputmode="tel"`, `autocomplete="tel"`, default country `+256 UG` with accessible selector)
      4. **What do you need to build?\*** (Multi-select pill checkboxes, `min-h-[44px]`: `Web / E-Commerce`, `Software / Integration`, `Database Architecture`, `Arch AI Agent`, `Product UI/UX & Brand`)
      5. **Project Context & Timeline\*** (`textarea`, 3 rows, placeholder `"Briefly describe your goals, timeline, or current bottleneck..."`)
      - *Optional collapsible disclosure:* `"Add budget range"` (`<$5k`, `$5k–$15k`, `$15k–$50k`, `$50k+`, `Not sure yet`).
      - **Submit Button (`#CD5E33` fill, `#0A0A0C` bold text, `52px` height):** `"Send Project Brief →"` wired to `LeadService.submitLead()` with instant confirmation state + fallback option to open the formatted brief in WhatsApp or Email in one tap.
- **Acceptance Criteria:**
  - [ ] `/contact` renders the form and direct contact channels immediately on load without requiring a button click to open a modal.
  - [ ] Form has 5 core fields on a single screen (replacing the 4-step, 16-field wizard) and zero non-functional `"Add files"` buttons or developer email placeholders (`hardinderuz@gmail.com`).
  - [ ] Every input has an explicit `<label htmlFor="...">`, valid `autocomplete` attribute, `font-size: 16px` (preventing iOS zoom), inline blur/submit validation with `aria-invalid` and `aria-describedby`, and a focusable error summary on failed submit.

---

### 3.6 Custom 404 (`/*`) & Legal (`/legal`)
- **404 Page (`NotFound.tsx`) Content Blocks:**
  - Monospace error badge (`404 // ROUTE NOT FOUND`), headline (`This endpoint doesn't exist in our architecture.`), and 4 direct recovery links (`/`, `/capabilities`, `/work`, `/contact`).
- **Legal Page (`/legal` & `<PolicyModal />`) Content Blocks:**
  - Accessible tabbed view (`Privacy Policy`, `Terms of Service`, `Cookie Policy`).
  - Replaces Russian Federal Law `152-FZ`, `Yandex.Metrics`, and unverified `ISO-27001` boilerplate with accurate Arch Computing privacy and terms copy governed by the laws of Uganda and standard international data protection principles.
- **Acceptance Criteria:**
  - [ ] Visiting `/docs`, `/careers`, or any unknown path renders `NotFound.tsx` with HTTP/meta robots `noindex` and working navigation links.
  - [ ] Legal text renders with `#F5F5F3` headings and `#A1A1AA` body copy on `#121215` dark surface (`≥7.3:1` contrast, fixing the `text-black` heading inside `prose-invert` bug in `policies.tsx`).
