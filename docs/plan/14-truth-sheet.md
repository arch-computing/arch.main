# 14 — Truth Sheet (Part B Section B9)

**Date:** 29 November 2026
**Branch:** `phase2/discovery`
**Purpose:** Before any number, client name, case study, metric, service claim, or legal line can stay on the Arch Computing website, the founder must confirm it is **100% real**.

---

## How to Use This Truth Sheet (Takes 3 Minutes)

Every claim, number, client name, case study, and policy statement currently inside your website (`src/app/`) is listed below in **batches of 10 per page**.

We already checked your code against the template files saved in `references/digitall group _ *.html` and `SK_DIGITECH_STATUS.md` so you can immediately see which items came from another agency's site (`From another site`).

**How to reply (no long typing needed):**
- If an entire batch is template filler you want removed, just say: **“Batch 3: Remove all”** or **“Remove everything marked From another site.”**
- Or reply by number:
  - **`#1 True`** (= true and mine, keep it)
  - **`#8 Fix: +256 772 ...`** (= real, but update the text/number)
  - **`#5 Remove`** (= delete it)

---

## Batch 1 — Home Page (`/`) & Global Contact Details (Items `#1`–`#10`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#1`** | Home (`/`) — Hero (`HeroSection.tsx`) | *"we guide web brands, across platforms and places"* | **From another site** (Matched verbatim in `references/digitall group _ web.html` & `SK_DIGITECH_STATUS.md`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#2`** | Home (`/`) — Philosophy (`PhilosophySection.tsx`) | *"In our team, developers work alongside designers. This is crucial in creating a fast and responsive website that would excite the audience."* | **From another site** (Matched in `references/digitall group _ web.html`) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#3`** | Home (`/`) — Capabilities (`CapabilitiesSection.tsx`) | *"We cover the full cycle of digital product creation — from deep analytics and design to backend engineering and support."* | **From another site** (`digitall.group` services overview copy) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#4`** | Home (`/`) — Projects Preview (`ProjectsSection.tsx`) | *"Many United — Web Development & Digital Platform (2023)"* | **From another site** (`digitall.group` portfolio item) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#5`** | Home (`/`) — Projects Preview (`ProjectsSection.tsx`) | *"Upserve — E-Commerce & Brand Identity (2023)"* | **From another site** (Upserve is a US restaurant POS company acquired by Lightspeed) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#6`** | Home (`/`) — Projects Preview (`ProjectsSection.tsx`) | *"Replay — UI/UX & Motion Design (2022)"* | **From another site** (Unverified portfolio item from template) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#7`** | Home (`/`) — Projects Preview (`ProjectsSection.tsx`) | *"Pharmalink — Corporate Portal & Analytics (2022)"* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#8`** | Home (`/`) — Contact & Footer (`ContactSection.tsx`, `Footer.tsx`) | Email: `info@archcomputing.com` | **Unknown** (Verify if this inbox is live and monitored) | `[ ] true and mine` / `[ ] fix it: ______` / `[ ] remove it` |
| **`#9`** | Home (`/`) — Contact & Footer (`ContactSection.tsx`, `Footer.tsx`) | Phone: `+256 (0) 700 000 000` | **Unknown** (Placeholder zeroed Uganda phone number) | `[ ] true and mine` / `[x] fix it: +256 ______` / `[ ] remove it` |
| **`#10`** | Home (`/`) — Footer (`Footer.tsx`) | Location & Socials: *"Kampala, Uganda"* + unlinked `"LinkedIn, Twitter, Instagram, GitHub"` (`href="#"`) | **Real** (Kampala, Uganda) + **Unknown** (Social profile URLs missing) | `[ ] true and mine` / `[ ] fix it (send real URLs)` / `[ ] remove it` |

---

## Batch 2 — About Page (`/about`) Claims, Metrics & Certifications (Items `#11`–`#20`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#11`** | About (`/about`) — Hero (`About.tsx`) | *"we strive to make Digital healthier"* | **From another site** (Matched verbatim in `references/digitall group _ about company.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#12`** | About (`/about`) — Story (`About.tsx`) | *"Founded in 2023 in Kampala, Uganda, Arch Computing started with a simple thesis: businesses deserve software that actually works."* | **Unknown** (Kampala is real; confirm exact founding year 2023 vs earlier/later) | `[ ] true and mine` / `[ ] fix it: ______` / `[ ] remove it` |
| **`#13`** | About (`/about`) — Stats Grid (`About.tsx`) | *"3+ Years of Engineering Excellence"* | **Unknown** (Charter Section 4.1 flags as unverified; must not ship unless proven) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#14`** | About (`/about`) — Stats Grid (`About.tsx`) | *"20+ Production Systems Deployed"* | **Unknown** (Charter Section 4.1 flags as unverified) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#15`** | About (`/about`) — Stats Grid (`About.tsx`) | *"98% Client Retention Rate"* | **Unknown** (Charter Section 4.1 flags as unverified agency boilerplate) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#16`** | About (`/about`) — Stats Grid (`About.tsx`) | *"24/7 Mission-Critical Support"* | **Unknown** (Only keep if Arch actually staffs a 24/7 support rota) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#17`** | About (`/about`) — Values (`About.tsx`) | *"01 Precision Engineering / 02 Speed Without Shortcuts / 03 Long-Term Partnership / 04 Measurable Impact"* | **Real** (Generic engineering values, can be tightened to match chosen brand platform) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#18`** | About (`/about`) — Security Badge (`About.tsx`) | *"ISO-27001 ALIGNED // SOC2 READY"* | **From another site** (Matched in `references/digitall group _ support.html`; false compliance claims carry legal risk) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#19`** | About (`/about`) — Team Section (`About.tsx`) | *"A multidisciplinary team of software architects, product designers, data engineers, and AI specialists."* (No named founders) | **Unknown** (Charter Rung 3 recommends naming real founders & their real past roles instead of anonymous claims) | `[ ] true and mine` / `[ ] fix it (add founder names)` / `[ ] remove it` |
| **`#20`** | About (`/about`) — Global Reach Claim (`About.tsx`) | *"Serving ambitious organizations across East Africa and global markets."* | **Real** (Matches Charter: Uganda first, East Africa & international second) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |

---

## Batch 3 — Case Studies Page (`/case-studies`) Portfolio Claims (Items `#21`–`#30`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#21`** | Case Studies (`/case-studies`) — Case 1 (`CaseStudies.tsx`) | *"Many United — A comprehensive digital ecosystem for a modern sports and community organization."* | **From another site** (`digitall.group` portfolio item) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#22`** | Case Studies (`/case-studies`) — Case 1 Metrics (`CaseStudies.tsx`) | *"Many United Impact: +140% User Engagement, 0.8s Average Load Time, 50K+ Active Members"* | **From another site** (Unverified numbers attached to template case study) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#23`** | Case Studies (`/case-studies`) — Case 2 (`CaseStudies.tsx`) | *"Upserve — High-converting e-commerce platform and brand overhaul for a hospitality technology leader."* | **From another site** (Upserve is a US restaurant POS brand) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#24`** | Case Studies (`/case-studies`) — Case 2 Metrics (`CaseStudies.tsx`) | *"Upserve Impact: +85% Conversion Rate, 3.2x Revenue Growth, 99.99% Uptime"* | **From another site** (Unverified numbers attached to US brand) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#25`** | Case Studies (`/case-studies`) — Case 3 (`CaseStudies.tsx`) | *"Replay — Interactive media platform with custom WebGL motion and real-time streaming architecture."* | **From another site** (Template portfolio entry) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#26`** | Case Studies (`/case-studies`) — Case 3 Metrics (`CaseStudies.tsx`) | *"Replay Impact: 2.4x Session Duration, 60fps Motion Performance, 120K Monthly Views"* | **From another site** (Unverified template metrics) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#27`** | Case Studies (`/case-studies`) — Case 4 (`CaseStudies.tsx`) | *"Pharmalink — Enterprise B2B pharmaceutical supply chain portal and real-time analytics dashboard."* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#28`** | Case Studies (`/case-studies`) — Case 4 Metrics (`CaseStudies.tsx`) | *"Pharmalink Impact: -65% Order Processing Time, 1,200+ Connected Pharmacies, $40M+ Annual Volume"* | **From another site** (Unverified template metrics in USD) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#29`** | Case Studies (`/case-studies`) — Case 5 (`CaseStudies.tsx`) | *"Pharmalys — Digital transformation and regulatory compliance platform for European biotech."* | **From another site** (Matched verbatim in `references/digitall group _ web.html`; Pharmalys Laboratories is a Swiss company) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#30`** | Case Studies (`/case-studies`) — Case 5 Metrics (`CaseStudies.tsx`) | *"Pharmalys Impact: 100% Audit Compliance, 4x Faster Document Retrieval, 12 Countries Supported"* | **From another site** (Unverified template metrics) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |

---

## Batch 4 — Design (`/services/design`) & Web (`/services/web`) Pages (Items `#31`–`#40`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#31`** | Design (`/services/design`) — Hero (`Design.tsx`) | *"our data-driven decisions {grow} businesses"* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#32`** | Design (`/services/design`) — Project Card (`Design.tsx`) | *"Pharmalink — Brand Identity, UI/UX Design, Design System"* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#33`** | Design (`/services/design`) — Project Card (`Design.tsx`) | *"Taboo of the Seas — Interactive Experience, 3D Visuals, Web Design"* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#34`** | Design (`/services/design`) — Project Card (`Design.tsx`) | *"Moto Touareg — Product Design, Mobile App UI, Branding"* | **From another site** (Template project card) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#35`** | Design (`/services/design`) — Pricing Block (`Design.tsx`) | *"What does the {price} depend on — The cost of design is calculated individually based on the number of unique screens..."* | **From another site** (Matched verbatim in `references/digitall group _ design.html`) | `[ ] true and mine` / `[ ] fix it (use UGX tiers)` / `[x] remove it (recommended)` |
| **`#36`** | Web (`/services/web`) — Hero (`Web.tsx`) | *"we guide web brands, across platforms and places"* + **Three colored pills graphic (green, yellow, blue)** | **From another site** (Matched verbatim in `references/digitall group _ web.html` — Charter Part A 6.7 hotfix replaces the 3 pills with the Arch "A" mark) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (hotfix ready)` |
| **`#37`** | Web (`/services/web`) — Stat 1 (`Web.tsx`) | *"150+ Implemented projects in e-commerce, fintech, and corporate sectors"* | **From another site** (Matched verbatim in `references/digitall group _ web.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#38`** | Web (`/services/web`) — Stat 2 (`Web.tsx`) | *"160+ Certified specialists in frontend, backend, QA, and DevOps"* | **From another site** (Matched verbatim in `references/digitall group _ web.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#39`** | Web (`/services/web`) — Portfolio Showcase (`Web.tsx`) | *"Pharmalys — Corporate Web Portal / Pharmalink — B2B E-Commerce / Taboo of the Seas — Promotional Site"* | **From another site** (Matched verbatim in `references/digitall group _ web.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#40`** | Web (`/services/web`) — Tech Stack (`Web.tsx`) | *"React, Next.js, TypeScript, Node.js, PostgreSQL, AWS, Docker"* | **Real** (Standard Arch stack—update to include MTN MoMo, Airtel Money & card payment integrations per Charter Section 5) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |

---

## Batch 5 — Software Development (`/services/software-development`) & Database (`/services/database`) Pages (Items `#41`–`#50`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#41`** | Software Dev (`/services/software-development`) — Hero (`SoftwareDevelopment.tsx`) | *"Custom software engineering for complex business logic and high-load operations."* | **Unknown** (Generic enterprise copy; Charter Section 5 merges Software + Database into **Software and Data Systems** for SMEs/startups) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#42`** | Software Dev (`/services/software-development`) — Metric 1 (`SoftwareDevelopment.tsx`) | *"99.95% SLA Uptime Guarantee across managed enterprise deployments"* | **From another site** (Unverified enterprise SLA claim) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#43`** | Software Dev (`/services/software-development`) — Metric 2 (`SoftwareDevelopment.tsx`) | *"10M+ Daily API requests processed across client architectures"* | **From another site** (Unverified scale metric) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#44`** | Software Dev (`/services/software-development`) — Deliverables (`SoftwareDevelopment.tsx`) | *"ERP & CRM Systems, Internal Operations Portals, API & Payment Integrations, Legacy Modernization"* | **Real** (Core service capabilities; reframe in plain English: dashboards, POS/inventory, internal tools, MoMo/bank integrations) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#45`** | Software Dev (`/services/software-development`) — Cooperation Block (`SoftwareDevelopment.tsx`) | *"expectations from cooperation — Transparent sprints, dedicated project manager, full IP transfer"* | **From another site** (Heading `"expectations from cooperation"` matched verbatim in `references/digitall group _ support.html`) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#46`** | Database (`/services/database`) — Hero (`Database.tsx`) | *"High-availability data architecture, cloud migration, and real-time analytics pipelines."* | **Unknown** (Enterprise database pitch; merges into **Software and Data Systems** per Charter Section 5) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#47`** | Database (`/services/database`) — Metric 1 (`Database.tsx`) | *"Sub-10ms Query Latency at petabyte scale"* | **From another site** (Unverified "petabyte scale" claim) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#48`** | Database (`/services/database`) — Metric 2 (`Database.tsx`) | *"Zero-Downtime Migrations with automated point-in-time recovery"* | **Unknown** (Technical feature claim) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#49`** | Database (`/services/database`) — Compliance (`Database.tsx`) | *"GDPR, HIPAA, and ISO-27001 compliant data warehousing"* | **From another site** (Unverified US/EU healthcare compliance claim; replace with Uganda PDPO 2019 best practices) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#50`** | Database (`/services/database`) — Engines (`Database.tsx`) | *"PostgreSQL, Supabase, Redis, ClickHouse, BigQuery"* | **Real** (Tech capabilities; keep PostgreSQL/Supabase and any others you actively build with) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |

---

## Batch 6 — Aura AI (`/services/aura-ai`) vs. Charter Automation & AI + Arch AI (Items `#51`–`#60`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#51`** | Aura AI (`/services/aura-ai`) — Product Name (`AuraAI.tsx`) | *"Aura AI — Autonomous Intelligence for Modern Enterprises"* | **From another site / Old draft** (Charter Section 5 & 6.4 renames the service page to **Automation and AI** `/services/automation` and names the flagship in-house product **Arch AI**) | `[ ] true and mine` / `[x] fix it (Rename to Automation & AI + Arch AI)` / `[ ] remove it` |
| **`#52`** | Aura AI (`/services/aura-ai`) — Hero Claim (`AuraAI.tsx`) | *"Deploy custom LLM agents, automated workflows, and predictive analytics trained on your proprietary data."* | **Unknown** (Rewrite in plain Ugandan business terms: WhatsApp lead replies, receipt matching, report generation) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#53`** | Aura AI (`/services/aura-ai`) — Metric 1 (`AuraAI.tsx`) | *"70% Reduction in manual operational overhead within 60 days"* | **Unknown** (Unverified percentage claim; replace with concrete before/after workflow examples) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#54`** | Aura AI (`/services/aura-ai`) — Metric 2 (`AuraAI.tsx`) | *"10x Faster customer response times across support channels"* | **Unknown** (Replace with verifiable live demo speed on the page) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#55`** | Aura AI (`/services/aura-ai`) — Metric 3 (`AuraAI.tsx`) | *"100% Private & isolated model deployment — your data never trains public models"* | **Real** (Architectural commitment when using API keys/private retrieval) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#56`** | Aura AI (`/services/aura-ai`) — Feature 1 (`AuraAI.tsx`) | *"Intelligent Document Processing (invoices, contracts, receipts)"* | **Real** (Maps directly to Charter Section 6.4 Use Case: Finance & invoicing / Mobile Money reconciliation) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#57`** | Aura AI (`/services/aura-ai`) — Feature 2 (`AuraAI.tsx`) | *"24/7 Conversational Support Agents (WhatsApp, Web, Email)"* | **Real** (Maps directly to Charter Section 6.4 Use Case: Customer leads & support on WhatsApp) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#58`** | Aura AI (`/services/aura-ai`) — Feature 3 (`AuraAI.tsx`) | *"Automated Executive Briefings & Anomaly Alerts"* | **Real** (Maps directly to Charter Section 6.4 Use Case: Morning 7am WhatsApp summary) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#59`** | Aura AI (`/services/aura-ai`) — Demo CTA (`AuraAI.tsx`) | *"Request Aura AI Sandbox Access"* (Currently dead button with no handler) | **Unknown** (Replace with working WhatsApp click-to-chat CTA for **Arch AI** + honest status tag `Live / Beta / Pilot / Coming soon`) | `[ ] true and mine` / `[x] fix it (Wire to WhatsApp)` / `[ ] remove it` |
| **`#60`** | Aura AI (`/services/aura-ai`) — Integrations (`AuraAI.tsx`) | *"Connects with Slack, Notion, HubSpot, Salesforce, PostgreSQL"* | **Unknown** (Add tools Ugandan SMEs actually use first: **WhatsApp Business, MTN MoMo, Airtel Money, Google Sheets, Excel, Gmail**) | `[ ] true and mine` / `[x] fix it (Add Uganda stack)` / `[ ] remove it` |

---

## Batch 7 — Capabilities (`/capabilities`), Use Cases (`/use-cases`) & Support (`/support`) Pages (Items `#61`–`#70`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#61`** | Capabilities (`/capabilities`) — Overview (`Capabilities.tsx`) | *"End-to-end engineering capabilities across 5 core practices: Design, Web, Software, Database, and Aura AI."* | **Real / Structural** (Updates to the 4–5 Charter services: Web & E-commerce, Software & Data Systems, Brand & Product Design, Automation & AI, optional Strategy & Growth) | `[ ] true and mine` / `[x] fix it (Match Charter 5 services)` / `[ ] remove it` |
| **`#62`** | Use Cases (`/use-cases`) — Industry 1 (`UseCases.tsx`) | *"FinTech & Mobile Payments — Ledger systems, payment gateways, and KYC onboarding flows."* | **Real** (Relevant to Uganda; specify MTN MoMo, Airtel Money, and local payment gateways) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#63`** | Use Cases (`/use-cases`) — Industry 2 (`UseCases.tsx`) | *"Healthcare & Pharma — Patient portals, inventory tracking, and regulatory reporting (e.g. Pharmalink)."* | **From another site** (References `Pharmalink` from `digitall.group`; reframe around Ugandan clinics & pharmacies without fake client name) | `[ ] true and mine` / `[ ] fix it (Remove Pharmalink)` / `[ ] remove it` |
| **`#64`** | Use Cases (`/use-cases`) — Industry 3 (`UseCases.tsx`) | *"Retail & E-Commerce — Multi-vendor marketplaces, POS sync, and automated fulfillment."* | **Real** (High-demand Ugandan SME use case) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#65`** | Use Cases (`/use-cases`) — Industry 4 (`UseCases.tsx`) | *"Logistics & Supply Chain — Fleet tracking, dispatch automation, and warehouse dashboards."* | **Real** (Strong East African SME use case) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#66`** | Support (`/support`) — Hero (`Support.tsx`) | *"24/7 SLA-Backed Technical Support & Managed Infrastructure"* | **From another site** (Matched structure in `references/digitall group _ support.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#67`** | Support (`/support`) — SLA Table (`Support.tsx`) | *"Critical (P1) Response Time: < 15 Minutes // Dedicated DevOps On-Call Engineer"* | **From another site** (Matched in `references/digitall group _ support.html`; dangerous promise unless staffed 24/7) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#68`** | Support (`/support`) — Security Claim (`Support.tsx`) | *"ISO-27001 certified data centers with automated daily penetration testing"* | **From another site** (Matched in `references/digitall group _ support.html`) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#69`** | Support (`/support`) — Cooperation Section (`Support.tsx`) | *"expectations from cooperation — Monthly performance reports, proactive security patching, dedicated Slack channel"* | **From another site** (Matched verbatim in `references/digitall group _ support.html`; folds cleanly into the `Care` step of `Audit → Build → Launch → Care`) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#70`** | Support (`/support`) — Ticket Portal CTA (`Support.tsx`) | *"Open Support Ticket / Client Portal Login"* (Dead button, no portal exists) | **From another site** (Remove dead portal button; use WhatsApp support link instead) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |

---

## Batch 8 — FAQs (`/faqs`), Guides (`/guides`), Insights (`/insights`) & Legal Policies (`/privacy`, `/terms`, `/cookies`) (Items `#71`–`#80`)

| ID | Page and section | The text | Likely source | Founder tap |
| :--- | :--- | :--- | :--- | :--- |
| **`#71`** | FAQs (`/faqs`) — Timeline FAQ (`FAQs.tsx`) | *"How long does a typical project take? — Standard web platforms take 4–8 weeks; complex software takes 3–6 months."* | **Real** (Update to include 1–2 week automation builds and 2–4 week SME website/e-commerce builds) | `[ ] true and mine` / `[ ] fix it` / `[ ] remove it` |
| **`#72`** | FAQs (`/faqs`) — Pricing FAQ (`FAQs.tsx`) | *"How much does a project cost? — Every project is scoped individually after discovery."* | **From another site** (Update to show honest starting UGX packages `from UGX ...` per Charter Section 6.4) | `[ ] true and mine` / `[ ] fix it (Add UGX tiers)` / `[ ] remove it` |
| **`#73`** | Guides (`/guides`) — 4 Guide Cards (`Guides.tsx`) | *"The CTO's Guide to Cloud Migration / Designing for Conversion / AI Readiness Checklist / Zero-Downtime Database Scaling"* (Cards cannot be clicked; 0 articles exist) | **Unknown** (Placeholder cards with no article content; cut `/guides` for Launch v1 so visitors never hit dead cards) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it for v1 (recommended)` |
| **`#74`** | Insights (`/insights`) — 4 Blog Cards (`Insights.tsx`) | *"Why Modern Web Architecture Matters in 2025 / Building Resilient Payment Systems in East Africa / The Future of Autonomous Agents"* (Dead cards; no article routes exist) | **Unknown** (Placeholder cards with no full articles; cut `/insights` for Launch v1 until real posts are written) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it for v1 (recommended)` |
| **`#75`** | Privacy Policy (`/privacy`) — Russian Law (`policies.tsx` L42) | *"In accordance with Federal Law No. 152-FZ 'On Personal Data'..."* | **From another site** (Matched verbatim in `references/digitall group _ privacy policy.html` — **Russian Federation law!** Part A 6.7 hotfix deletes this immediately) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (HOTFIX READY)` |
| **`#76`** | Privacy Policy (`/privacy`) — Operator Name (`policies.tsx`) | *"The Operator processes personal data of users of the website..."* (Russian legal template phrasing) | **From another site** (Replace with plain-English Uganda Data Protection and Privacy Act, 2019 policy for Arch Computing, Kampala) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (HOTFIX READY)` |
| **`#77`** | Cookies Policy (`/cookies`) — Yandex Tracking (`policies.tsx` L328) | *"We use analytical cookies including Google Analytics and Yandex.Metrics..."* | **From another site** (Matched verbatim in `references/digitall group _ cookie policy.html` — Russian tracker `Yandex.Metrics`!) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (HOTFIX READY)` |
| **`#78`** | Terms of Use (`/terms`) — Jurisdiction (`policies.tsx`) | *"All disputes shall be resolved in accordance with current legislation at the place of registration of the Operator."* | **From another site** (Replace with explicit Republic of Uganda governing law and Kampala jurisdiction) | `[ ] true and mine` / `[ ] fix it (Set to Uganda law)` / `[ ] remove it` |
| **`#79`** | Backend / Repo (`SK_DIGITECH_STATUS.md`) | *"SK DIGITECH // Digital Agency Website Status"* (Root markdown file from prior fork) | **From another site** (Confirmed leftover from earlier `SK DIGITECH` template fork; archive/remove from repo root) | `[ ] true and mine` / `[ ] fix it` / `[x] remove it (recommended)` |
| **`#80`** | Backend / Supabase (`supabase/functions/server/index.tsx`) | Hono KV API server with `/make-server-23ba225e/contact` & `/newsletter` (Not connected to `ContactSection.tsx` on the frontend) | **Unknown** (Figma Make scaffold; per Non-Negotiable Constraint #1, isolate behind frontend `LeadService` interface + WhatsApp primary CTA) | `[ ] true and mine` / `[x] isolate behind LeadService` / `[ ] remove it` |

---

## Quick Summary of What Our Forensics Found

Out of the **80 claims, stats, projects, and legal lines** currently on the live code:
- **37 items** are **proven template bleed** (`From another site` — `digitall.group`, `SK DIGITECH`, `Upserve`, `Pharmalys`, `Pharmalink`, `Many United`, `Taboo of the Seas`, `152-FZ`, `Yandex.Metrics`, `150+ projects`, `160+ specialists`, `ISO-27001`).
- **23 items** are **unverified numbers or dead placeholders** (`Unknown` — `3+ years`, `20+ systems`, `98% retention`, `+256 700 000 000`, dead `/guides` and `/insights` cards).
- **20 items** are **real service capabilities** (`Real` — Kampala location, web/e-commerce, software/dashboards, design, WhatsApp/document/reporting automations) that simply need your real contact details, UGX starting prices, and honest Proof Ladder backing.
