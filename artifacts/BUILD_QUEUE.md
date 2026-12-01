# Arch Computing — Master Build Queue (`BUILD_QUEUE.md`)

> **Brand Truth Anchor:** [BRAND_CONTEXT.md](file:///home/hassan-hatim/arch.main/artifacts/BRAND_CONTEXT.md)  
> **Visual Standard:** Apple & `antigravity.google` (pure light canvas `#FFFFFF` / `#F8F9FC` / `#FAF6F3` + `#121317` obsidian accents, `#CD5E33` Arch Orange restraint, tactile pill geometry, 60fps `framer-motion` interactive previews).  
> **Structural Benchmarks Audited (Phase 0):** `huraintechnologies.com` (93-URL sitemap, unbundled standalone service & solution pages, 7-stage delivery pipeline, multi-role clickable `/demos/*` prototypes) & `aristeksystems.com` (Agentic AI orchestration, RAG knowledge grounding, AI Control Tower governance & human-in-the-loop guardrails).  
> **Honesty Guardrail:** Zero fabricated claims, zero benchmark plagiarism. All proof stays anchored to verified facts (`3 years` engineering experience, `2–4 weeks` standard / `1–2 weeks` automation sprints, Mobile Money MTN MoMo & Airtel Money + Card milestones, 100% Source Code & Design IP ownership, and our live production `Smart Report Engine & Academic Control Room` managing `207 enrolled learners`, `19 active staff`, `20+ teachers`, `19 active cohorts`, and `1,600+ marks records`).

---

## Phase 0 Codebase Audit Summary

| Area | Current State in `src/` | Gaps Identified for Upgrade |
| :--- | :--- | :--- |
| **Routes (`src/app/routes.tsx`)** | 15 routes (Home, Capabilities, 5 flagship services, Case Studies, Use Cases, About, Contact, FAQs, Guides, Insights, Support) | 0 unbundled sub-service pages, 0 standalone vertical solution pages, 0 interactive prototype sandboxes (`/demos/*`). |
| **Navbar (`Navbar.tsx`)** | Flat 2-column dropdowns (2–6 links each) | Needs categorized multi-column mega-menus exposing all flagship capabilities, unbundled sub-services, vertical solutions, and live interactive sandboxes with zero dead links. |
| **Footer (`Footer.tsx`)** | 3 link columns (14 links total) | Needs full multi-column sitemap covering Services, Sub-Services, Solutions, Live Demos, and Company/Trust guarantees. |
| **Homepage (`Home.tsx`, `AntigravityHero.tsx`)** | Strong core layout + Delivery Pipeline, Commercial Trust, FAQs | Mobile (`390px`) hero `LIVE PROOF` badge wraps onto 2 lines; hero top spacing needs polish; missing an **Interactive Prototypes Showcase** section with live clickable role-based previews; service visuals are currently static rather than stateful interactive previews. |
| **Service Template (`ServicePageTemplate.tsx`)** | Hero, Quick Answer, Who It's For, Before/After, Deliverables, Proof, Pricing Signal, Pipeline, Trust, FAQs | Missing: (1) Breadcrumbs & child sub-service cross-linking grid, (2) **Engagement Models** comparison (Fixed-Milestone / Sprint Pod / Architecture Prototype / Support SLA), (3) **Tech Stack & Engineering Standards** block, (4) Dedicated slot for **Interactive Product/Architecture Proof** (`framer-motion` live demos). |
| **Flagship Visuals (`CapabilityVisuals.tsx`)** | 3 static JSX cards (`WebCommerceVisual`, `ArchAIVisual`, `DesignSystemVisual`) | Need stateful, interactive 60fps UI mockups, animated architecture node diagrams, and live terminal/API payload previews across all 5 flagship services and every unbundled sub-service. |
| **AI Depth (`AuraAI.tsx`)** | Basic Beta overview + static 3-row card | Needs consistent **Aura AI** naming (aligned with `BRAND_CONTEXT.md` & `/services/aura-ai`), Aristek-grade depth on **Agentic Orchestration**, **Private RAG & SQL Grounding**, and **AI Governance / Control Tower**, plus an interactive live orchestration & payload simulator. |
| **Conversion & Trust (`Contact`, `About`, `CaseStudies`, `Support`, `FAQs`)** | Single-page contact form, static case study showcase | `Contact` needs a guided multi-step interactive scoping flow with live milestone breakdown; `CaseStudies` needs interactive system architecture & offline-sync explorer; `Support` needs interactive SLA & triage matrix. |

---

## P0 — Global Navigation, Template Foundation & Homepage Polish

- [x] **P0.1 — Upgrade `ServicePageTemplate.tsx` & Brand Naming Consistency**
  - Standardize AI product branding consistently (`Aura AI` — clearly noting Beta pilot guardrails where appropriate) across `brand.ts`, `Navbar.tsx`, `Footer.tsx`, and service configs.
  - Extend `ServicePageTemplate.tsx` with: breadcrumb bar (for parent/child service hierarchy), **Unbundled Sub-Services Explorer** grid (linking parent -> child pages), **Interactive Architecture/Product Proof** stage, **Tech Stack & Engineering Standards** strip, and **Engagement Models** matrix (Fixed-Milestone Build, Dedicated Sprint Pod, Discovery & Prototype Sprint, SLA Continuity).
- [x] **P0.2 — Mega-Menu Navigation (`Navbar.tsx` / `Navbar.css`) & Full Sitemap Footer (`Footer.tsx`)**
  - Rebuild desktop mega-menus (`Capabilities`, `Aura AI`, `Solutions`, `Live Demos`, `Company & Resources`) with categorized columns, crisp `lucide-react` icons, delivery badges, and full mobile accordion parity.
  - Expand `Footer.tsx` into a structured 5-column enterprise sitemap (Core Capabilities, Unbundled Specialties, Vertical Solutions, Interactive Demos & Proof, Company & Legal) with zero dead links.
- [x] **P0.3 — Homepage Polish & Interactive Prototypes Showcase (`Home.tsx`, `AntigravityHero.tsx`)**
  - Fix hero announcement pill spacing and prevent `LIVE PROOF` two-line wrapping on `390px` mobile; refine top spacing and scroll rhythm.
  - Add a new **Interactive Prototypes Showcase** section (`InteractiveDemosSection.tsx`) on `Home.tsx` letting visitors switch tabs and interact with live preview modules (Academic Control Room, Commerce POS & MoMo, Aura AI Control Tower) or launch full-screen `/demos/*` sandboxes.
  - Upgrade homepage capability preview cards (`ServicesSection.tsx` / `CapabilityVisuals.tsx`) with subtle interactive states and animated telemetry indicators.

---

## P1 — Core Flagship Landing Pages (Unbundled Conversion Depth + Interactive Proof)

- [x] **P1.1 — Flagship: Software Development (`/services/software-development`)**
  - Upgrade with interactive **Multi-Role Operational Architecture Simulator** (switch between Role Permissions, Offline Sync Queue, and Milestone API Payload preview), sub-service cards linking to all 4 child software pages, engagement models, and verified `Smart Report Engine` production proof.
- [x] **P1.2 — Flagship: Aura AI & Automation (`/services/aura-ai`)**
  - Blend Hurain's buyer-answering clarity with Aristek Systems' enterprise AI depth: **Agentic Multi-Step Workflows**, **Private RAG & Live DB Grounding**, **AI Governance & Control Tower** (RBAC, audit logs, cost/latency caps, human-in-the-loop escalation).
  - Build bespoke interactive **Aura AI Orchestration & Governance Console** (toggle workflows: WhatsApp Lead Triage, Receipt/MoMo Matching, Read-Only SQL Query Assistant; inspect live animated node flow, JSON tool-call payload, policy check badge, and human approval gate).
  - Cross-link to all 4 child Aura AI sub-service pages.
- [x] **P1.3 — Flagship: Database & Cloud Architecture (`/services/database`)**
  - Build interactive **Relational Schema & RLS Policy Explorer** (clickable tables: `learners`, `cohorts`, `marks_entries`, `payments` showing live SQL constraints, Row-Level Security role simulation, and backup/migration pipeline animation).
  - Cross-link to all 3 child database/cloud pages.
- [x] **P1.4 — Flagship: Web & E-Commerce (`/services/web`)**
  - Build interactive **Storefront & Mobile Money Checkout Preview** (interactive currency UGX/USD toggle, item quantity state, MTN MoMo / Airtel Money / Card payment selector with live webhook status simulation and Core Web Vitals performance telemetry).
  - Cross-link to all 3 child web pages.
- [x] **P1.5 — Flagship: Brand & Product Design (`/services/design`)**
  - Build interactive **Live Design Token & Responsive Viewport Inspector** (switch surface theme Light/Whisper/Obsidian, toggle spacing/radius tokens, preview live button/card component adaptation and Figma-to-Code CSS token export).
  - Cross-link to both child design pages.

---

## P2 — Unbundled Sub-Service Deep-Dive Pages (16 Standalone Routes)

*Each route uses the upgraded `ServicePageTemplate`, includes its own tailored stateful interactive UI/architecture widget, original buyer-answering copy, milestones, 100% IP ownership, engagement models, and targeted FAQs — zero service bundling.*

### Software Development Sub-Services
- [x] **P2.1 — Custom SaaS & Multi-Tenant Platforms** (`/services/software-development/custom-saas`) — Interactive multi-tenant workspace switcher & subscription tier permission preview.
- [x] **P2.2 — Internal Dashboards, ERPs & Operational Portals** (`/services/software-development/internal-tools-erp`) — Interactive approval queue & department KPI filterable dashboard preview.
- [x] **P2.3 — POS, Inventory & Branch Operations Systems** (`/services/software-development/pos-inventory`) — Interactive multi-branch stock counter & low-stock alert ledger preview.
- [x] **P2.4 — API Engineering & Payment Integrations** (`/services/software-development/api-payment-integrations`) — Interactive REST/Webhook simulator for MTN MoMo, Airtel Money & Card callback verification with live JSON response inspector.

### Aura AI & Automation Sub-Services
- [x] **P2.5 — Custom AI Agents & Multi-Step Orchestration** (`/services/aura-ai/agentic-workflows`) — Interactive step-by-step agent execution graph (Plan -> Tool Call -> Validate -> Fallback) with live state replay.
- [x] **P2.6 — Private RAG & Live Database Query Assistants** (`/services/aura-ai/rag-knowledge-systems`) — Interactive natural-language-to-SQL / document citation grounding preview with read-only schema guardrail indicator.
- [x] **P2.7 — WhatsApp Business Automation & Lead Triage** (`/services/aura-ai/whatsapp-automation`) — Interactive WhatsApp conversation simulator showing intent classification, structured intake extraction, and instant human staff handoff.
- [x] **P2.8 — AI Governance, Guardrails & Control Towers** (`/services/aura-ai/ai-governance-security`) — Interactive policy rule toggle & audit log monitor (PII redaction, confidence threshold, human approval queue, cost/token ceiling).

### Database & Cloud Sub-Services
- [x] **P2.9 — PostgreSQL & Supabase Relational Architecture** (`/services/database/postgresql-supabase-architecture`) — Interactive ER node graph & query plan latency indicator.
- [x] **P2.10 — Spreadsheet & Legacy Data Migration Engineering** (`/services/database/legacy-data-migration`) — Interactive "Messy CSV -> Validated Relational Schema" live data-cleaning diff preview.
- [x] **P2.11 — Cloud Modernization, Backups & Security** (`/services/database/cloud-devops-security`) — Interactive automated backup timeline, SSL/health check monitor, and zero-downtime deployment pipeline.

### Web & E-Commerce Sub-Services
- [x] **P2.12 — E-Commerce Platforms with MoMo & Card Checkout** (`/services/web/ecommerce-storefronts`) — Interactive mobile storefront cart & localized checkout flow preview.
- [x] **P2.13 — Authenticated Client, Parent & Partner Portals** (`/services/web/client-portals`) — Interactive role-gated document/statement portal preview with instant status filters.
- [x] **P2.14 — High-Performance Websites & Technical SEO** (`/services/web/high-conversion-sites`) — Interactive bundle weight, Lighthouse/CWV meter & structured JSON-LD schema inspector.

### Brand & Product Design Sub-Services
- [x] **P2.15 — Product UI/UX & Interactive Prototyping Sprints** (`/services/design/product-ui-ux`) — Interactive wireframe-to-polished-UI slider comparison for an operational screen.
- [x] **P2.16 — Tokenized Design Systems & Component Libraries** (`/services/design/design-systems`) — Interactive live component playground (Button / Pill / Input / Badge states + copyable token spec).

---

## P3 — Vertical Solutions & Clickable Interactive Product Sandboxes

### Interactive Prototypes Hub & Role-Based Sandboxes (Inspired by Hurain `/demos/*`)
- [ ] **P3.1 — Interactive Prototypes Hub** (`/demos`) — Filterable gallery of Arch Computing's clickable, role-switching product sandboxes with instant launch links and scoping CTAs.
- [ ] **P3.2 — Sandbox: Academic Control Room & Bilingual Report Engine** (`/demos/academic-control-room`) — Role switcher (`Principal`, `Teacher`, `Bursar`), editable sample marks grid, offline IndexedDB queue toggle + sync simulation, and bilingual LTR/RTL report card preview.
- [ ] **P3.3 — Sandbox: Retail POS & Mobile Money Reconciliation** (`/demos/commerce-pos-momo`) — Role switcher (`Cashier`, `Branch Manager`), clickable SKU cart, MTN MoMo / Airtel Money push simulation, and auto-matched settlement ledger.
- [ ] **P3.4 — Sandbox: Aura AI Control Tower** (`/demos/aura-ai-control-tower`) — Interactive multi-agent operations console with live scenario triggers, animated execution trace, JSON tool payloads, and human-in-the-loop approve/reject controls.
- [ ] **P3.5 — Sandbox: Clinic Intake & Patient Queue Portal** (`/demos/clinic-patient-ops`) — Role switcher (`Reception`, `Clinician`), live queue triage board, role-scoped visit notes, and WhatsApp appointment reminder preview.

### Dedicated Vertical Solution Pages
- [ ] **P3.6 — Schools & Education Institutions** (`/solutions/education`) — Grounded in our live production school system (`207 learners`, `19 cohorts`, `20+ teachers`, `1,600+ marks`) + direct link to `/demos/academic-control-room`.
- [ ] **P3.7 — Retail, Distribution & Growing SMEs** (`/solutions/retail-smes`) — Multi-branch POS, supplier stock, MoMo reconciliation + direct link to `/demos/commerce-pos-momo`.
- [ ] **P3.8 — Clinics, Pharmacies & Healthcare Practices** (`/solutions/healthcare`) — Patient queues, role-scoped records, WhatsApp reminders + direct link to `/demos/clinic-patient-ops`.
- [ ] **P3.9 — NGOs & Field Operations** (`/solutions/ngos-field-ops`) — Offline-first field capture, donor reporting dashboards, and structured audit trails.
- [ ] **P3.10 — Professional Services & Consultancies** (`/solutions/professional-services`) — Client intake portals, milestone billing, document hubs, and Aura AI triage.

---

## P4 — Conversion, Proof & Trust Polish

- [ ] **P4.1 — Contact Page Interactive Project Scoping Flow** (`/contact`) — Multi-step guided scope builder (Capability -> Sub-Services & Integrations -> Timeline & Engagement Model -> Live Milestone Schedule Preview -> One-click WhatsApp / Email handoff with structured brief).
- [ ] **P4.2 — Case Studies Deep Architecture Breakdown** (`/resources/case-studies`) — Upgrade with interactive architecture topology diagram, offline-sync walkthrough, and live link to `/demos/academic-control-room` alongside transparent Labs roadmap.
- [ ] **P4.3 — About Page Founder & Engineering Standards Polish** (`/about`) — Add interactive engineering workflow & IP/Source ownership verification cards and cross-links to `/demos` and `/capabilities`.
- [ ] **P4.4 — Support Page Interactive SLA & Maintenance Matrix** (`/support`) — Add interactive post-launch support tier selector (Launch Warranty, Continuity Retainer, Ad-Hoc Sprint) and structured issue triage checklist.
- [ ] **P4.5 — FAQs Expansion & Deep-Link Anchors** (`/resources/faqs`) — Expand searchable buyer FAQs covering unbundled sub-services, Aura AI governance/data boundaries, and engagement models, with direct anchor links.
- [ ] **P4.6 — Final Full-Site Verification & Launch Summary Artifact** — Zero dead links across all routes, `npm run build` clean, Playwright visual & console QA across `1440x900` and `390x844` on all new/upgraded routes, and final `LAUNCH_SUMMARY.md` artifact.
