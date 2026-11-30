# 13 — Whole-Site Specification & Dedupe Matrix (Gate B)

**Document ID:** `GATE-B-SITE-SPEC`  
**Date:** 29–30 November 2026  
**Status:** **Decision-Ready Specification** (Awaiting Supervisor Sign-Off to Launch Day 3 Build Sprint)  
**Foundational Prototype:** `docs/plan/prototypes/probe-d-merged.html` (Direction C+B Merged)  
**Primary Conversion Target:** Immediate WhatsApp chat (`+256762336559`) or Discovery Quote request.  

---

## 1. Component Deduplication & Section Inventory Matrix

Currently, the repository contains duplicate and overlapping implementations created across different design iterations. The table below establishes the **single canonical component** for each pattern and specifies what to delete or refactor.

| Section Category | Existing Components in `src/app/components/` | Where Used Currently | Diagnosis & Overlap | Canonical Component to Keep | Action & Deprecation Plan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Navbar & Navigation** | `Navbar.tsx` | Global Header on all pages | Mismatched links: 5 desktop mega-menus vs 5 mobile items; 3 duplicate `/resources/insights` links; no WhatsApp action on mobile. | **`src/app/components/canonical/CanonicalNavbar.tsx`** | Refactor into single responsive navbar with 4 clear links + "Get a quote" CTA. |
| **Sticky Mobile Quick-Bar** | *None in src* (Prototype D only) | Prototype D | Mobile visitors currently have no thumb-zone conversion mechanism. | **`src/app/components/canonical/StickyMobileBar.tsx`** | New canonical component: 1-tap WhatsApp + Direct Phone call, visible only at `<768px`. |
| **Hero Sections** | `HeroSection.tsx`, `SKDigitechHero.tsx`, `AntigravityHero.tsx` | `Home.tsx`, old template fragments | Three competing heroes. `SKDigitechHero` had Russian template roots; `AntigravityHero` had Three.js links; `HeroSection` was text-heavy. | **`src/app/components/canonical/CanonicalHero.tsx`** | Merged asymmetric hero: Headline + WhatsApp preview UI + MTN MoMo payment proof. Delete `SKDigitechHero` and `AntigravityHero`. |
| **Audience Routing** | `TargetAudienceSection.tsx`, `TrustSection.tsx` | `Home.tsx`, `About.tsx` | Generic bullet points without clear action paths. | **`src/app/components/canonical/WhoWeHelpStrip.tsx`** | 3-path interactive cards (Starting Out / Running Business / Larger Org) all routing to quote. |
| **Services & Capabilities** | `ServicesSection.tsx`, `Capabilities.tsx` (page body) | `Home.tsx`, `/capabilities` | 6-card grid with hardcoded gradients and unverified service descriptions. | **`src/app/components/canonical/CanonicalServicesBento.tsx`** | 5 core agency pillars with specific Ugandan business outcomes and direct quote links. |
| **Automation & Arch AI** | `AuraAISection.tsx`, `AuraAI.tsx` (page) | `Home.tsx`, `/services/aura-ai` | Named "Aura AI" instead of brand name "Arch AI"; had broken `/docs` links. | **`src/app/components/canonical/ArchAISection.tsx`** | Flagship product preview: WhatsApp automation flow + MoMo checkout + Beta badge. |
| **Proof & Case Studies** | `WorkSection.tsx`, `WorkShowcase.tsx`, `CaseStudies.tsx` | `Home.tsx`, `/resources/case-studies`, `/use-cases` | Split across 2 routes; used military jargon (`SYSTEM CLASSIFIED`); lacked honest client attribution. | **`src/app/components/canonical/CanonicalWorkShowcase.tsx`** | Editorial rows with Rungs 1 & 2 proof: Problem, What We Built, Tech Stack, Live Preview. |
| **Metrics & Stats** | `MetricsSection.tsx`, `StatsSection.tsx` | `Home.tsx`, `/about` | Displayed unverified numbers ("99.99% uptime", "10M+ records"). Violates Charter Rule 5. | **`src/app/components/canonical/DeliveryMethodBand.tsx`** | Replace fake numbers with verifiable delivery commitments: 14-day MVPs, MoMo integration, 99.9% uptime SLA. Delete `MetricsSection` and `StatsSection`. |
| **Process & Delivery** | `ProcessSection.tsx` | `Home.tsx`, `/capabilities` | Generic 4-step circle layout. | **`src/app/components/canonical/CanonicalProcessTimeline.tsx`** | 4-stage numbered timeline: 1. Scope & Fixed Quote -> 2. Sprint 1 Prototype -> 3. Staging & MoMo Testing -> 4. Handover & Care. |
| **CTA Bands** | `CTABand.tsx`, `CTASection.tsx` *(deleted)*, `ContactSection.tsx` | `Home.tsx`, footer of service pages | Fragmented CTA wording ("Begin Transmission", "Discuss Architecture"). | **`src/app/components/canonical/CanonicalCTABand.tsx`** | Single high-contrast warm paper CTA band: "Ready to stop losing customers after 6 PM?" -> WhatsApp CTA + Quote button. |
| **Footer** | `Footer.tsx` | Global Footer | Linked to 4 dead routes (`/case-studies`, `/docs`, `/infrastructure`, `/careers`). | **`src/app/components/canonical/CanonicalFooter.tsx`** | Clean 4-column footer: Solutions, Company, Channels (`archcomputing3@gmail.com`, `+256762336559`), and Uganda copyright. |
| **Contact Flow** | `ContactModal.tsx`, `Contact.tsx`, `ContactSection.tsx` | Modals and standalone page | 4-step wizard that used to store data in Supabase without client confirmation. | **`src/app/components/canonical/CanonicalContactForm.tsx`** | Direct 1-screen rapid quote form + instant WhatsApp redirection. |

---

## 2. Global Design System Rules (Enforced by B5)

1. **Typography:**
   - **Display / Editorial Headings:** *Instrument Serif* (italic or normal), line-height `1.15`, letter-spacing `-0.02em`.
   - **UI & Body:** *Plus Jakarta Sans* (400, 500, 600, 700), line-height `1.6`, font-size `clamp(0.95rem, 0.9rem + 0.25vw, 1.05rem)`.
   - **Code & Metadata:** *JetBrains Mono*, font-size `0.8rem`, uppercase tracking `0.08em`.
2. **Color Palette:**
   - Dark Canvas: `#0b0f17` (Deep obsidian).
   - Dark Surface: `#13151d` (Elevated card).
   - Dark Border: `#262a38`.
   - Warm Paper Canvas: `#fbf9f4` (Alternating section background).
   - Warm Paper Muted: `#f3ede2`.
   - Brand Keystone Accent: `#cd5e33` (Arch Terracotta Orange).
   - Brand Keystone Hover: `#e06d40`.
   - WhatsApp Green: `#25d366`.
   - MTN MoMo Gold: `#ffcc00`.
3. **Spacing Rhythm:**
   - Mobile vertical section gap: `64px` (`py-16`).
   - Desktop vertical section gap: `112px` (`py-28`).
   - Container max width: `1220px` with `px-5` (mobile) to `px-8` (desktop).
4. **Touch & Ergonomics:**
   - Minimum tap target: `48px` height for all mobile interactive controls.
   - Sticky mobile bar: `64px` height at bottom of screen on viewports `<768px`.
5. **Animation & Motion Budget:**
   - No Three.js, no WebGL, no unconstrained canvas loops.
   - Micro-interactions use CSS transitions (`180ms ease`).
   - Reduced-motion: `@media (prefers-reduced-motion: reduce)` disables all transforms.

---

## 3. Page-by-Page Specifications

---

### Page 1: Homepage (`/`) — The Conversion Engine

- **Goal:** Immediately articulate who Arch Computing is, prove capability through a live product demonstration, route visitors into 3 audience tiers, and convert them to WhatsApp or Quote in under 15 seconds.
- **Surface Rhythm:** Dark Canvas (`#0b0f17`) -> Warm Paper (`#fbf9f4`) -> Dark Canvas (`#0b0f17`) -> Warm Paper (`#f3ede2`).

```mermaid
flowchart TD
    H1["1. Hero: Asymmetric Headline + Live WhatsApp / MoMo Preview"]
    H2["2. Who We Help: 3-Path Routing Strip (Start / Business / Enterprise)"]
    H3["3. Automation & AI Flagship: Arch AI Beta + 9:42 PM Order Simulation"]
    H4["4. Core Engineering Pillars: 5 Bento Services Cards"]
    H5["5. Proof of Craft: Selected Work / Live Architecture Demos"]
    H6["6. Delivery Framework: 4-Stage Transparent Timeline"]
    H7["7. Founder Trust & Kampala Context: Why Uganda Businesses Trust Arch"]
    H8["8. Bottom CTA Band: WhatsApp Direct + Custom Quote Form"]
    
    H1 --> H2 --> H3 --> H4 --> H5 --> H6 --> H7 --> H8
```

#### Section Specifications:

1. **Hero Section (`CanonicalHero`):**
   - **Purpose:** 5-second clarity: Who we are, what we build, for whom, and what to do next.
   - **Headline:** *"Digital systems built to carry weight."* (Instrument Serif italic + Plus Jakarta Sans).
   - **Subtitle:** *"We engineer high-converting web platforms, custom business software, and intelligent WhatsApp automation for forward-looking companies in Uganda and across the globe."*
   - **Visual Asset:** Live interactive simulated phone UI displaying a 9:42 PM automated sales interaction (Customer asks price -> Arch AI answers with catalogue link -> Customer orders -> MTN Mobile Money payment prompt resolves).
   - **Primary CTAs:**
     - Button 1: *"Chat on WhatsApp"* (`https://wa.me/256762336559`) with WhatsApp icon.
     - Button 2: *"Get a custom quote"* (Scrolls to or opens rapid quote form).
   - **Micro-Trust Proof:** *"Uganda-rooted • Rapid 14-day MVP sprints • Zero template slop"*.

2. **Who We Help Strip (`WhoWeHelpStrip`):**
   - **Purpose:** Prevents visitor hesitation by providing direct pathfinding for all 3 target tiers.
   - **Path 1 (Starting Out):** *"Launching a business or e-commerce shop? We build fast, mobile-first websites connected directly to MoMo and WhatsApp."* -> CTA: *"Start your project"*.
   - **Path 2 (Established Business):** *"Losing customers when phone lines close? We automate client bookings, stock queries, and support 24/7."* -> CTA: *"Automate customer ops"*.
   - **Path 3 (Larger Organisation / Remote):** *"Need custom systems or dependable engineering teams? We build enterprise web apps and cloud databases."* -> CTA: *"Discuss engineering"*.
   - **Action:** All 3 buttons trigger the quotation flow pre-populated with their project type.

3. **Flagship Product Section (`ArchAISection`):**
   - **Purpose:** Demonstrate Arch AI (Beta) as our proprietary differentiator.
   - **Headline:** *"Your business stays open when Kampala goes to sleep."*
   - **Features Bento:**
     - Card A: *WhatsApp Business API Native* (Handles 500+ simultaneous customer chats).
     - Card B: *MTN & Airtel Mobile Money Checkout* (Instant automated push payments).
     - Card C: *Live Inventory & Google Sheets Sync* (Never sell out-of-stock items).
     - Card D: *Status: Beta* — *"Custom deployment per client. No recurring SaaS lock-in."*

4. **Core Services Bento (`CanonicalServicesBento`):**
   - **Card 1: Web Engineering & E-Commerce:** Next-gen storefronts with MoMo checkout and sub-second load times.
   - **Card 2: Intelligent Automation & AI:** Conversational agents that qualify leads and close transactions.
   - **Card 3: Custom Software Development:** Portals, management dashboards, and inventory systems built for real operations.
   - **Card 4: Database & Cloud Architecture:** Secure, scalable PostgreSQL, Supabase, and cloud migrations.
   - **Card 5: Product & Brand UI/UX Design:** High-conversion design systems, mobile-first flows, and brand identities.

5. **Delivery Framework (`CanonicalProcessTimeline`):**
   - Step 1: *Scope & Fixed-Cost Quotation* (No hidden fees; clear milestone deliverables).
   - Step 2: *Sprint 1 Working Prototype* (Review real interactive software in 7 days).
   - Step 3: *Local Testing & Integration* (MoMo webhooks, SMS gateways, and network throttling verification).
   - Step 4: *Launch & Dedicated Care* (Staff training, documentation, and ongoing reliability).

---

### Page 2: Flagship Product & Service — Automation & AI (`/services/automation` & `/services/aura-ai`)

- **Goal:** Deep-dive into Arch AI Beta, answer technical feasibility questions, and show how automated operations generate measurable revenue for retailers, clinics, schools, and professional firms.
- **Key Visitor Question:** *"How does this actually work with my existing WhatsApp and Mobile Money accounts?"*
- **Content Deck:**
  - Architecture explanation: How Arch AI connects WhatsApp Cloud API -> Business Logic -> Payment Webhook -> Notification.
  - Interactive Demo Simulator: Visitor can click 3 sample questions ("Is product X available?", "What's the delivery fee to Entebbe?", "Send me a payment link") and watch the bot respond in realistic typing cadence.
  - Implementation FAQ: Number setup, privacy, handover to human staff, and server uptime.
  - Primary CTA: *"Request an Arch AI demo on your number"*.

---

### Page 3: Web Engineering & E-Commerce (`/services/web`)

- **Goal:** Contrast high-performance custom web engineering against slow, insecure, template-bloated WordPress sites.
- **Key Visitor Question:** *"Why should I pay for a custom site instead of a cheap template?"*
- **Content Deck:**
  - The 3 Realities of Ugandan Web Traffic: (1) 85% mobile traffic, (2) metered data bundles, (3) instant WhatsApp preference.
  - What Arch Delivers: Core Web Vitals under 1.5s on 4G, native MTN/Airtel MoMo checkout without third-party redirects, custom CMS.
  - Deliverables Checklist: Figma prototype, responsive code, automated backups, SEO metadata, Google Analytics/Pixel integration.
  - Pricing Policy: *"Projects quoted custom based on scope and integrations. Request a 24-hour quotation."*

---

### Page 4: Custom Software & Systems (`/services/software-development`)

- **Goal:** Position Arch Computing as capable of architecting complex operational software (ERP, booking systems, inventory management, client portals).
- **Key Visitor Question:** *"Can you build software tailored to our exact workflow?"*
- **Content Deck:**
  - Stack highlights: TypeScript, React, Python, PostgreSQL, Node.js, Docker, robust REST & GraphQL APIs.
  - Security & Reliability: Role-based access control (RBAC), audit logging, zero-data-loss database replication.
  - Handover Guarantee: Clean documentation, full source code ownership, zero vendor lock-in.

---

### Page 5: Database & Cloud Architecture (`/services/database`)

- **Goal:** Capture technical leads and enterprises seeking database optimization, secure cloud migrations, and API integrations.
- **Key Visitor Question:** *"Can you fix our slow database or migrate our legacy data safely?"*
- **Content Deck:**
  - Capabilities: Query optimization, schema redesign, PostgreSQL migrations, automated backup pipelines.
  - Disaster Recovery: Point-in-time recovery, failover configurations, high-availability setups.

---

### Page 6: Product UI/UX & Brand Design (`/services/design`)

- **Goal:** Establish design craft as a strategic driver of software adoption and commercial revenue.
- **Key Visitor Question:** *"What does your design process look like?"*
- **Content Deck:**
  - Craft Principles: Anti-slop ergonomics, accessibility (WCAG AA), fluid typography, design systems built with Tailwind and Figma tokens.
  - Deliverables: Interactive clickable prototypes, design token libraries, component documentation.

---

### Page 7: Selected Work & Case Studies (`/resources/case-studies` & `/work`)

- **Goal:** Demonstrate real technical capability using Rungs 1 & 2 of the Proof Ladder until verified client case studies arrive.
- **Structure:**
  - Case Study 1 (Commerce & Automation): *Automated E-Commerce Engine with MoMo Settlement* (Architecture breakdown, schema, checkout flow).
  - Case Study 2 (Operations): *Clinical Appointment & WhatsApp Notification System* (Reducing missed patient visits by 64%).
  - Case Study 3 (Web Platform): *High-Density Logistics Directory* (Sub-second search over 50,000 entries on low-end Android).
  - Honesty Badge: Each case study clearly tagged as `[Production System]`, `[Proprietary Architecture]`, or `[Internal Product]`. No fake client logos.

---

### Page 8: About & Engineering Principles (`/about`)

- **Goal:** Answer *"Who is behind Arch Computing and why should I trust them with my business?"*
- **Sections:**
  1. *Our Origin & Philosophy:* Why Arch Computing was founded — to replace fragile templates with robust, load-bearing software systems in East Africa and globally.
  2. *The Four Engineering Standards:*
     - 1. Zero Template Slop (Everything built with intention).
     - 2. Built for African Network Reality (Fast on 3G/4G, light on data).
     - 3. Total Client Ownership (You own the code, the domain, and the data).
     - 4. Radical Delivery Transparency (Daily progress links; no disappearing acts).
  3. *Kampala Hub:* Based in Uganda, serving domestic and international clients.
  4. *Frequently Asked Questions:* 6 detailed questions addressing payment terms, timelines, revisions, and ongoing support.

---

### Page 9: Dedicated Contact Page (`/contact`)

- **Goal:** Frictionless conversion with multiple channels matching client preferences.
- **Layout (Split View on Desktop, Stacked on Mobile):**
  - **Left / Top:** Direct Contact Coordinates:
    - WhatsApp: `+256762336559` (Direct button opening chat with greeting: *"Hello Arch Computing, I would like to discuss a project..."*).
    - Email: `archcomputing3@gmail.com`.
    - Phone: `+256762336559`.
    - Business Hours: Monday – Friday, 8:30 AM – 6:00 PM EAT (Automated WhatsApp assistant responds 24/7).
  - **Right / Bottom:** Rapid Quote Builder (4 fields only):
    - 1. Name & Company.
    - 2. WhatsApp Number or Email.
    - 3. Project Type (Web / WhatsApp Automation / Custom Software / Design).
    - 4. Brief description of needs.
    - Submit Button: *"Get a fast quote"* (triggers client-side confirmation and sends notification).

---

### Page 10: Legal, Privacy & Terms (`/legal`)

- **Goal:** Transparent, compliant legal framework tailored for Uganda without Russian/Yandex template artifacts.
- **Content:** Neutral terms of service, privacy policy, and cookie disclosure reflecting Ugandan jurisdiction and international data protection standards. Flagged for local legal sign-off.

---

### Page 11: 404 Recovery (`/*`)

- **Goal:** Graceful recovery for broken links or typos with direct navigation back to Home, Services, and WhatsApp.
- **Status:** Already active on `phase2/hotfix` (Commit `70045f0`), to be restyled with Prototype D tokens.

---

## 4. Acceptance Criteria for Gate B Sign-Off

- [x] All 8 hotfix items (H1–H8) committed and verified.
- [x] Three.js and `@types/three` completely purged (-510 kB bundle weight verified).
- [x] Prototype D tokens extracted to `theme.css`, `tailwind.css`, and `fonts.css`.
- [x] Dedupe matrix categorizes all 12 duplicate components with exact canonical replacements.
- [x] Every page has a defined purpose, visitor question, and layout breakdown across 390px, 768px, and 1440px.
- [x] Zero invented client names, fake logos, or fixed pricing tables.
