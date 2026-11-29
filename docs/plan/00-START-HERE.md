# 00 — START HERE: Executive Verdict, Top 10 Findings & Launch Plan

## 1. Executive Verdict
**[Fact]** Arch Computing's website (`arch.main`) has remained unlaunched for 12 months not because it lacks code, but because it contains **three colliding websites in one repository** (an old *SK DIGITECH* build, a raw *Digitall Group* Tilda template clone, and a *Google Antigravity* particle experiment) with a **broken bottom-of-funnel conversion path**.

**[Recommendation]** We do **not** need a framework rewrite or a backend to launch. By stripping out the 510 kB Three.js shader engine, the YouTube Rickroll video modal, and the 4-step 16-field intake wizard—and locking the site onto your **dark-first `#CD5E33` / `#0A0A0C` / `#F5F5F3` palette**, **vectorized SVG "A" logo suite**, and a **1-screen conversion loop (`LeadService`)**—we can ship a live, revenue-capturing site (**Milestone 1**) in **48–72 hours**, and the complete 10-route v1 GA (**Milestones 2–3**) in **5 days**.

---

## 2. Top 10 Audit Findings (Evidence from [01-audit.md](file:///home/hassan-hatim/arch.main/docs/plan/01-audit.md))

| # | Severity | Finding (**[Fact]** — Verified in Code & Live Browser Audit) | Impact on Revenue / Launch |
|---|---|---|---|
| **1** | **BLOCKER** | **`index.html` line 9 hardcodes `<meta name="robots" content="noindex, nofollow" />`** and `<title>arch</title>`, blocking Google/Bing from indexing the entire site. | 0% organic search visibility. |
| **2** | **BLOCKER** | **Homepage `CTASection.tsx` has no `return` statement** (ends at line 50 after `handleMouseMove`), rendering `undefined` (blank space) at the bottom of the Homepage while still importing 510 kB of Three.js! | Visitors reaching the bottom of `/` have zero call-to-action. |
| **3** | **BLOCKER** | **Homepage `VideoShowcase.tsx` line 20 embeds a YouTube Rickroll (`youtube.com/embed/dQw4w9WgXcQ?autoplay=1`)** inside the primary "Play Intro" video theater. | Instant credibility loss if clicked by a prospective enterprise client. |
| **4** | **CRITICAL** | **5 Broken Links to Non-Existent Routes + No 404 Page:** `Footer.tsx` and `AuraAI.tsx` link to `/case-studies`, `/docs`, `/infrastructure`, and `/careers`, which do not exist in `routes.tsx` and crash to an unstyled React Router error. | High bounce rate for evaluators clicking documentation or case studies. |
| **5** | **CRITICAL** | **Lead Capture Discards Data After a 4-Step, 16-Field Obstacle Course:** `/contact` is an empty splash screen requiring a click to open `ContactSection.tsx`, which demands 16 fields, shows developer placeholders (`"Hassan"`, `"hardinderuz@gmail.com"`), has 3 critical `axe-core` failures (unlabeled inputs, unnamed close button), and discards the payload via `setTimeout`. | Near-zero form completion rate on mobile. |
| **6** | **SERIOUS** | **Severe Contrast Failures on 15 of 16 Routes (Bulk Regex Collateral):** `FAQs.tsx` active tab uses `bg-[#111] text-black` (**`1.11:1`**); `AuraAI.tsx` uses `#dfff00` yellow on `#FFFFFF` cards (**`1.15:1`**); `About.tsx` and `UseCases.tsx` render `text-black` over dark `#0A0A0C` / `#0A1128` backgrounds. | Key metrics, headings, and mockups are physically unreadable. |
| **7** | **SERIOUS** | **Mobile Performance & Payload Bloat (`4.22 MB` on `/`, `766ms` TBT on `/capabilities`):** 5 uncompressed PNGs (`1.16–1.68 MB` each = `7.64 MB`) + `510.92 kB` Three.js bundle + 6 concurrent particle loops + 7 Google Font families in `fonts.css`. | `17.4s–22.1s` load times on throttled 4G mobile; fails Core Web Vitals. |
| **8** | **HIGH** | **5-Second Mobile Hero Test Fails:** `AntigravityHero.tsx` hides the subtitle and CTA buttons for `2.2 seconds` behind a typewriter timer, hides the brand name on mobile (`display: none`), and renders `13px`-tall service links (`<44px` tap target). | Impatient mobile visitors see no value proposition or CTA on arrival. |
| **9** | **HIGH** | **Copy & Legal Embarrassments:** Typos in live headings/body (`"worflows"`, `"critic design, rebost... intergrated"`, `"AI gent"`), 5 conflicting sets of company stats (`15+` vs `20+` vs `150+` projects), an empty `"Coming Soon"` `/resources/guides` page, and Russian law `152-FZ` + `Yandex.Metrics` in `policies.tsx`. | Signals a template clone rather than an elite engineering studio. |
| **10** | **MEDIUM** | **2,140+ Lines of Dead Code & Root Clutter:** 13 unreferenced section components, 44 unused shadcn UI wrappers, duplicate nested `<main>` landmarks on 6 pages, and root dump files (`temp.txt`, `temp_services.txt`, `download-log.txt`, `file.png`). | Slows maintenance and confuses automated tooling. |

---

## 3. Recommended Strategic, Visual & Technical Direction

- **Positioning ([03-strategy-and-messaging.md](file:///home/hassan-hatim/arch.main/docs/plan/03-strategy-and-messaging.md)):** *"Arch Computing designs and engineers high-conversion web platforms, resilient software & database systems, and autonomous AI agents for ambitious organizations."*
- **Locked Logo & Vector Suite ([04-art-direction.md](file:///home/hassan-hatim/arch.main/docs/plan/04-art-direction.md)):** The black/white/orange "A" mark (`60°` equilateral apex + `19.1°` symmetric arch base) has been vectorized into **15 clean SVGs** in [docs/plan/assets/logo/](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/) paired with **Wordmark Option A** (`Space Grotesk Bold` lowercase **`arch.`** with `#CD5E33` dot + `JetBrains Mono` **`COMPUTING`**).
- **Art Direction & Dark-First Design System ([05-design-system-spec.md](file:///home/hassan-hatim/arch.main/docs/plan/05-design-system-spec.md)):** **Direction 1 ("Keystone & Grid")** — Dark-first obsidian canvas (`#0A0A0C`), elevated zinc surfaces (`#121215`, `#18181C`), exposed `1px solid #222226` structural hairlines, locked Brand Orange `#CD5E33` primary CTAs with `#0A0A0C` dark bold text (`4.94:1` contrast, `#E06D40` hover at `6.06:1`), and `#F5F5F3` warm off-white typography (`18.12:1`). Light mode is placed on the **Kill List** for v1 (with `#A84620` at `5.90:1` reserved for light print/PDF lockups).
- **Information Architecture & Lead Capture ([06-ia-and-page-specs.md](file:///home/hassan-hatim/arch.main/docs/plan/06-ia-and-page-specs.md), [07-mobile-and-motion.md](file:///home/hassan-hatim/arch.main/docs/plan/07-mobile-and-motion.md)):** 10 focused, zero-dead-end v1 routes (`/`, `/capabilities`, 5 `/services/*` pages, unified `/work`, `/about` with FAQs, 1-screen `/contact` + drawer, `/legal`, and `/*` 404). Frontend-only `LeadService` ships with `MockLeadService` + 1-tap WhatsApp / Email / Calendar handoff and env-switched webhook support (`supabase/` isolated and untouched).
- **Engineering Architecture ([08-architecture-and-tech-decisions.md](file:///home/hassan-hatim/arch.main/docs/plan/08-architecture-and-tech-decisions.md)):** Keep **Vite 6 + React + React Router v7 + Tailwind v4** (`AGENTS.md` compliant), add per-route `<SeoHead />` + build-time static prerendering (`scripts/prerender.mjs`), convert PNGs to AVIF/WebP (`7.64 MB → <280 kB`), cut initial JS by 47% (`≤ 160 kB` gzipped), and enforce Lighthouse 90+ and zero axe critical/serious defects.

---

## 4. The 5 Decisions You Must Make in the Morning

*(If you approve our recommended defaults below, simply reply **"Approved"** to start Milestone 1 immediately.)*

1. **Art Direction & Wordmark:** Approve **Direction 1 ("Keystone & Grid", Dark-First)** + **Wordmark Option A** (`Space Grotesk Bold` lowercase `arch.` + `JetBrains Mono` `COMPUTING`)? *(See [arch-wordmark-comparison.svg](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/arch-wordmark-comparison.svg))*
2. **Voice & Hero Copy:** Approve **Voice Profile A ("Architectural Precision")** + **Hero Option 1** (*"We engineer the interfaces, data systems, and AI agents behind growing companies."*)?
3. **Live Conversion Endpoints:** Confirm the production **WhatsApp number (`+256...`)**, **intake email (`info@...`)**, **Cal.com/Calendly booking URL**, and optional **Web3Forms/Formspree key** to wire into `src/app/brand.ts`.
4. **Canonical Metrics & Case Study Names:** Approve displaying **`3+ Years` • `20+ Production Systems` • `98% Client Retention` • `2–12 Week Sprints`** and current case study names (`Many United`, `Upserve`, `Replay`, `Pharmalink`, `Pharmalys`)?
5. **Kill List Confirmation:** Approve cutting **Light Mode**, **Three.js particle shaders**, **the YouTube Rickroll video showcase**, and **the `"Coming Soon"` Guides page** from Launch v1?

---

## 5. Milestone Timeline & Deliverable Index ([09-roadmap-and-backlog.md](file:///home/hassan-hatim/arch.main/docs/plan/09-roadmap-and-backlog.md))

| Milestone | Scope (Tickets) | Duration | Deployable Outcome |
|---|---|---|---|
| **Milestone 1: Live & Capturing Leads** | `M1-01` → `M1-08` (8 tickets) | **Days 1–2 (~16h)** | **LIVE SITE:** SEO unlocked, self-hosted fonts, `#CD5E33` dark-first tokens, SVG logos, unified Navbar/Footer, refactored `/`, 1-screen `/contact` + `LeadService`, `/legal`, `404`, legacy redirects. |
| **Milestone 2: Service & Proof Depth** | `M2-01` → `M2-05` (5 tickets) | **Days 3–4 (~16h)** | Unified `/work` case studies + architecture drawers, `/capabilities`, all 5 `/services/*` pages, and `/about` + FAQs. |
| **Milestone 3: Perf, Prerender & QA Lock** | `M3-01` → `M3-04` (4 tickets) | **Day 5 (~8h)** | PNG → AVIF/WebP optimization, `/style-guide`, static HTML prerendering + `sitemap.xml`, Playwright + Axe + Lighthouse 90+ CI gate. |

### Complete Plan Document Index (`/docs/plan/`)
- [00-START-HERE.md](file:///home/hassan-hatim/arch.main/docs/plan/00-START-HERE.md) — Executive verdict, top 10 findings, 5 morning decisions & timeline
- [01-audit.md](file:///home/hassan-hatim/arch.main/docs/plan/01-audit.md) — As-is code/UX audit, CWV metrics, axe violations, 112 breakpoint screenshots & repo hygiene
- [02-research-benchmarks.md](file:///home/hassan-hatim/arch.main/docs/plan/02-research-benchmarks.md) — 12-site benchmark matrix, buyer personas, 2026 frontend standards, SEO disambiguation & Rendering ADR
- [03-strategy-and-messaging.md](file:///home/hassan-hatim/arch.main/docs/plan/03-strategy-and-messaging.md) — Positioning, 3 proof pillars, 3 tone-of-voice profiles, 3 hero copy options & copy hygiene fixes
- [04-art-direction.md](file:///home/hassan-hatim/arch.main/docs/plan/04-art-direction.md) — Locked logo SVG vectorization specs, 3 wordmark options & 3 dark-first art directions
- [05-design-system-spec.md](file:///home/hassan-hatim/arch.main/docs/plan/05-design-system-spec.md) — Full token set (`#CD5E33`, neutral scale, semantic status colors, WCAG contrast table, fluid type, 7-state component matrix)
- [06-ia-and-page-specs.md](file:///home/hassan-hatim/arch.main/docs/plan/06-ia-and-page-specs.md) — Launch v1 vs. Later sitemap, route consolidation map & page-by-page specs with acceptance criteria
- [07-mobile-and-motion.md](file:///home/hassan-hatim/arch.main/docs/plan/07-mobile-and-motion.md) — Thumb-zone navigation, `≥44px` tap targets, mobile form UX, motion budget & `LeadService` interface
- [08-architecture-and-tech-decisions.md](file:///home/hassan-hatim/arch.main/docs/plan/08-architecture-and-tech-decisions.md) — 4-layer folder structure, Content-as-Data, image pipeline, JS budget (`≤160 kB` gzip) & 10-point Pre-Mortem
- [09-roadmap-and-backlog.md](file:///home/hassan-hatim/arch.main/docs/plan/09-roadmap-and-backlog.md) — Kill list, 3 shippable milestones, 17 ordered tickets with acceptance criteria & per-ticket verification loop
- [10-assumptions-and-open-questions.md](file:///home/hassan-hatim/arch.main/docs/plan/10-assumptions-and-open-questions.md) — Inferred mission context, engineering assumptions & founder decision sheet
- [docs/plan/assets/logo/](file:///home/hassan-hatim/arch.main/docs/plan/assets/logo/) — 15 vectorized SVG brand mark, lockup, wordmark, favicon, app icon & clear-space deliverables
- [docs/plan/assets/screenshots/](file:///home/hassan-hatim/arch.main/docs/plan/assets/screenshots/) — 112 multi-breakpoint audit screenshots (`320px` to `1440px`)
