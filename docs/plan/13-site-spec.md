# 13 — Whole-Site Specification & Dedupe Matrix (Gate B)

**Document ID:** `GATE-B-SITE-SPEC`  
**Date:** 29–30 November 2026  
**Status:** **Decision-Ready Specification** (Updated per Task 004 Spec Cleanup)  
**Foundational Prototype:** `docs/plan/prototypes/probe-d-merged.html` (Direction C+B Merged)  
**Primary Conversion Target:** Immediate WhatsApp chat (`+256762336559`) or Discovery Quote request.  

---

## 1. Executive Summary & Strategic Locks

### 1.1 Locked Art Direction & Visual Grammar
- **Direction:** **Merged C + B (Prototype D)**. Combines Probe C's live workflow-first preview (explicitly labeled **Example conversation**) with Probe B's editorial warmth (alternating `#fbf9f4` / `#f3ede2` warm paper sections, high-legibility typography, plain-language human tone).
- **Canvas & Palette:**
  - Dark Canvas: `#0b0f17` (primary canvas)
  - Dark Surface / Elevated: `#13151d` / `#1b1e28`
  - Warm Paper Surfaces: `#fbf9f4` (cream) / `#f3ede2` (warm sand) / `#ffffff` (card surface)
  - Keystone Accent: `#cd5e33` (brand terracotta orange, dark text `#0a0a0c` on orange buttons; `#9e3f19` on light paper; `#f0855b` on dark)
  - Borders: `#262a38` (dark) / `#d8d4ca` (paper)
  - **No blue, green, yellow, or purple brand accents** (Charter Section 3.1).
- **Typography (Self-Hosted Latin-Subset WOFF2 under `public/fonts/`):**
  - Primary UI & Body: **Plus Jakarta Sans** (variable weight `400..800`)
  - Editorial Serifs / Accents: **Instrument Serif** (regular & italic)
  - Monospace Metadata: System monospace (`ui-monospace`)
- **Audience & Routing:**
  - **Primary:** Businesses in Uganda.
  - **Secondary:** Remote clients and larger organisations, served through the same pages.
  - **"Who We Help" Strip:** 3 distinct paths (*Starting Out*, *Running a Business*, *Larger Organisation or Outside Uganda*) all leading directly to the custom quotation action.
- **Conversion & Pricing:**
  - Primary CTA: **'Get a quote'** (direct 1-tap WhatsApp link `https://wa.me/256762336559` + `/contact`).
  - Pricing Model: Custom quotation agreed in writing after discovery; no invented pricing tables.
  - Product Catalogue: **Arch AI** labeled explicitly as `Beta`.

---

## 2. Section Inventory & Canonical Deduplication Matrix

Currently, the repository contains overlapping components created across earlier iterations. The table below locks the **single canonical component** per pattern and defines what is retired or consolidated.

| Component Category | Existing Components in `src/app/components/` | Where Used Currently | Diagnosis & Overlap | Canonical Component to Keep | Action & Deprecation Plan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Navbar & Navigation** | `Navbar.tsx` | Global Header on all pages | Desktop vs mobile nav mismatch; mega-menus; missing mobile quote action. | **`src/app/components/Nav.tsx`** *(re-exported as `Navbar` for layout compatibility)* | Single responsive header with 4 clear links (`Services`, `Automation & AI`, `About`, `Contact`) + `Get a quote` CTA. |
| **Sticky Mobile Bar** | *New in Bundle 1* | Global Mobile Bottom Bar (`<768px`) | Mobile visitors lacked a 1-tap thumb-zone contact bar. | **`src/app/components/StickyMobileBar.tsx`** | 2 equal 48px thumb-zone buttons: `WhatsApp Us` + `Call Us`. |
| **Hero Sections** | `HeroSection.tsx`, `SKDigitechHero.tsx`, `AntigravityHero.tsx` | `Home.tsx`, legacy fragments | 3 competing heroes with conflicting styles. | **`Home.tsx` Hero (Prototype D layout)** | Merged asymmetric hero: headline + **Example conversation** workflow simulator (no telecom logos). |
| **Audience Routing** | `TargetAudienceSection.tsx`, `TrustSection.tsx` | `Home.tsx`, `About.tsx` | Generic bullet lists without action routing. | **Who We Help 3-Path Strip** | 3-card warm paper strip routing Starting Out, Running a Business, and Larger Organisations to `'Get a quote'`. |
| **Ownership & Trust** | *New in Bundle 1* | `Home.tsx` (short strip) & `About.tsx` (full) | No transparent client asset-ownership breakdown existed. | **`src/app/components/OwnershipSection.tsx`** | Eyebrow, headline, 1-sentence intro, 6 deliverable check-cards (`Source Code`, `Design Files` confirmed; 4 marked `[NEEDS-FOUNDER: confirm]`), and 1 dark callout card with 3 short promises. |
| **Services & Capabilities** | `ServicesSection.tsx`, `Capabilities.tsx` | `Home.tsx`, `/capabilities` | Overlapping capability grids; Database split from Software. | **Four Core Practices Grid** | Consolidates into 4 clear practices: Web & E-Commerce, Automation & AI, **Software and Data Systems**, Product & UX Design. |
| **Automation & Arch AI** | `AuraAISection.tsx`, `AuraAI.tsx` | `Home.tsx`, `/services/aura-ai` | Legacy naming; needs clear `Beta` status. | **Automation & Arch AI (Beta) Section** | Before/After operational cards + Warm Paper Arch AI (`Beta`) catalogue block. |
| **Proof & Case Studies** | `WorkSection.tsx`, `WorkShowcase.tsx`, `CaseStudies.tsx` | `Home.tsx`, `/resources/case-studies`, `/use-cases` | Split across 2 routes without Truth Sheet confirmation. | **Canonical Work Showcase** | Rungs 1 & 2 craft breakdowns + `[NEEDS-FOUNDER]` verified projects. Delete unverified claims. |
| **Metrics & Stats** | `MetricsSection.tsx`, `StatsSection.tsx` | `Home.tsx`, `/about` | Unverified numeric claims violate Truth Sheet rules. | **Removed / Replaced by Ownership & Method** | Never promise internal metrics or unverified SLA percentages to clients. |
| **CTA Bands & Forms** | `CTABand.tsx`, `ContactSection.tsx` | `Home.tsx`, `/contact` | Fragmented CTA copy and 4-step modal. | **Closing Quote Band + Rapid Intake** | Unified `'Get a quote'` copy linking directly to WhatsApp or `/contact`. |
| **Footer** | `Footer.tsx` | Global Footer | Legacy blue accents, fake newsletter form, unverified badges. | **`src/app/components/Footer.tsx`** | Dark `#080a10` footer with Brand summary (`Uganda`), 4 merged Services links, Direct Contact channels, and Policy modal triggers. |

---

## 3. Page-by-Page Detailed Specifications

### Page 1: Home (`/`) — Built in Bundle 1
- **Purpose:** Answer in 5 seconds who Arch Computing is, what we build, for whom, and the clear next step (`Get a quote`), backed by an honest workflow preview and transparent handover terms.
- **Content Single Source of Truth:** `src/app/brand.ts` + `src/app/pages/Home.tsx` + `src/app/components/OwnershipSection.tsx`.
- **Section Flow:**
  1. **Asymmetric Hero (`#0b0f17`):** Headline (*"Turn your website and WhatsApp line into a system that never drops a customer."*), plain-language summary covering Ugandan operations and Mobile Money readiness, `'Get a quote'` + `'See who we help'` CTAs, and the interactive **Example conversation** widget (2 switchable tabs: after-hours inquiry & payment confirmation; explicitly labeled `Example conversation`, `Arch AI (Beta)`, zero MTN/Airtel logos).
  2. **Who We Help (`#fbf9f4`):** 3 cards (*Starting Out*, *Running a Business*, *Larger Organisation or Outside Uganda*) all pointing to custom quotation CTAs.
  3. **Flagship Automation & AI (`#0b0f17`):** 3 Before/After contrast cards (*After-Hours WhatsApp Quoter*, *Payment & Receipt Tracking*, *Morning Summary*) + inset `#fbf9f4` **Arch AI (Beta)** catalogue block explaining custom-quoted setup.
  4. **What We Build (`#f3ede2`):** 4 core service cards linking to `/services/web`, `/services/aura-ai`, `/services/software-development` (*Software and Data Systems*), and `/services/design`.
  5. **Client Ownership Strip (`OwnershipSection`):** Eyebrow, headline, 1-sentence intro, 6 deliverable check-cards (`Source Code` and `Design Files` confirmed; 4 flagged `[NEEDS-FOUNDER: confirm]`), and 1 dark handover-promise card with 3 short promises.
  6. **Closing Quote CTA (`#0b0f17`):** Direct invitation to request a custom scope & quotation via WhatsApp or `/contact`.
- **Responsive Layout:** 320px/390px single-column stack with sticky bottom bar; 768px 2–3 col grids; 1440px split hero (`1.12fr / 0.88fr`) + 3–4 col grids.
- **SEO & Accessibility:** One `<h1>`, ordered `<h2>`–`<h3>` hierarchy, semantic landmarks, Organization JSON-LD (`areaServed: "Uganda"`), unique `<title>`, meta description, OG tags.

### Page 2: Automation & AI (`/services/aura-ai` & `/services/automation`)
- **Purpose:** Explain how WhatsApp automation and **Arch AI (Beta)** handle after-hours customer inquiries, stock questions, and payment confirmation workflows.
- **Visitor Question Answered:** *"How does automated WhatsApp support work for my business without losing personal control?"*
- **Disposition:** Rewrite using Prototype D tokens; merge any `/docs` links cleanly to `/contact`.

### Page 3: Web Engineering & E-Commerce (`/services/web`)
- **Purpose:** Present custom mobile-first websites and online stores built for dependable performance on Ugandan mobile networks.
- **Visitor Question Answered:** *"What goes into a reliable website and online checkout built by Arch Computing?"*
- **Disposition:** Refactor copy and styling to Prototype D tokens; clear deliverable breakdown (design, mobile responsiveness, checkout flow, launch handover) and custom quotation policy.

### Page 4: Software and Data Systems (`/services/software-development`)
- **Purpose:** Consolidate custom web applications, internal operations software, APIs, **and database architecture** into one unified practice (merging `/services/database` into Software and Data Systems).
- **Visitor Question Answered:** *"Can you build custom business software and organize our operational data securely?"*
- **Disposition:** **Merge** legacy `/services/database` content directly into this page (`/services/database` route redirects cleanly or renders consolidated Software and Data Systems view). Covers relational data modeling, legacy data migration, portals, and workflow integrations without speculative uptime numbers.

### Page 5: Product & UX Design (`/services/design`)
- **Purpose:** Explain interface design, mobile user flows, and visual brand systems designed for clarity before development starts.
- **Visitor Question Answered:** *"How do we see and approve how our system will look before coding finishes?"*
- **Disposition:** Refactor copy to plain language; focus on clickable prototypes and consistent design tokens.

### Page 6: Work & Case Studies (`/resources/case-studies` & `/use-cases`)
- **Purpose:** Present honest architectural demonstrations and `[NEEDS-FOUNDER]` verified projects.
- **Visitor Question Answered:** *"What kind of systems has Arch Computing designed and built?"*
- **Disposition:** Merge `/use-cases` and `/resources/case-studies`; prohibit unverified numbers or client logos. Every entry explicitly tagged (`Concept Demo`, `In-House Beta`, or `[NEEDS-FOUNDER]`).

### Page 7: About (`/about`)
- **Purpose:** Introduce Arch Computing (`Uganda`), engineering standards, full `OwnershipSection`, and clear answers on how engagements run.
- **Visitor Question Answered:** *"Who is behind Arch Computing, where are they based, and how do we work together?"*
- **Disposition:** Refactor using warm paper & dark editorial blocks; show location `Uganda` only; business hours marked `[NEEDS-FOUNDER]`.

### Page 8: Contact (`/contact`)
- **Purpose:** Frictionless dual-path conversion hub: immediate WhatsApp / phone links paired with a compact single-column quote request form.
- **Visitor Question Answered:** *"How do I get a quote or speak directly with Arch Computing today?"*
- **Disposition:** Replace multi-step modal wizard with a clean 1-screen form backed by mock `LeadService` + Click-to-WhatsApp context passing.

### Page 9: Legal (`/legal` & Policy Modal) & 404 (`/*`)
- **Purpose:** Neutral Uganda privacy/terms disclosures (flagged for Ugandan lawyer review in `STATE.md`) and graceful 404 recovery with direct quote/home links.
- **Disposition:** Keep `policies.tsx` and `NotFound.tsx`; restyle buttons/surfaces with Prototype D tokens when touched. Retire `/resources/guides` ("Coming Soon") placeholder cleanly.

---

## 4. Gate B Acceptance Criteria

- [x] Zero internal tooling metrics, speed guarantees, or SLA percentages promised to clients.
- [x] `Database` merged cleanly into `Software and Data Systems`.
- [x] Location standardized to `Uganda` (zero city/street inventions).
- [x] Zero competitor attacks or disparaging comparisons.
- [x] Ownership section structure and `[NEEDS-FOUNDER: confirm]` flags specified.
- [x] Every page has a defined purpose, canonical disposition, and custom `'Get a quote'` path.
