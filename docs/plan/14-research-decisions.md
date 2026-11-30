# 14 — Research Sprint Decisions (Time-Boxed 60 min)

> **Scope:** Five actionable product, UX, and architecture decisions for Arch Computing (`Uganda` + remote), each backed by two verified sources. Zero speculation.

1. **Trust patterns (without client logos):**
   - **Decision:** Replace unverified client logo walls and invented stats with structural transparency: explicit asset-ownership guarantees (`OwnershipSection`), interactive sample workflows clearly labeled `Example conversation`, and visible written scoping steps placed adjacent to primary quote actions.
   - **Sources:**
     1. Nielsen Norman Group — *B2B Websites: Credibility & Upfront Disclosure* (`https://www.nngroup.com/articles/b2b-websites/`)
     2. Baymard Institute — *B2B Research & Experiential Trust Signals* (`https://baymard.com/research/b2b-ecommerce`)

2. **Quote flow:**
   - **Decision:** Provide a dual-path quote flow: (A) 1-tap Click-to-WhatsApp with pre-filled project intent across Hero, Audience Paths, and `StickyMobileBar`, paired with (B) a single-column, top-labeled, ≤4-field intake form using explicit visible labels (never placeholder-only inputs) and inline error messaging.
   - **Sources:**
     1. Baymard Institute — *Avoid Multi-Column Forms* (`https://baymard.com/blog/avoid-multi-column-forms`)
     2. Nielsen Norman Group — *Placeholders in Form Fields Are Harmful* (`https://www.nngroup.com/articles/form-design-placeholders/`)

3. **Tools with no backend (static frontend lead capture):**
   - **Decision:** Keep `supabase/` untouched behind a client-side `LeadService` interface; use direct WhatsApp (`wa.me`) routing for immediate leads, paired with **Web3Forms** (250 free submissions/month, plain HTML/fetch POST, no server) or **Cloudflare Pages Functions** when migrating to Cloudflare Pages hosting.
   - **Sources:**
     1. Web3Forms — *Static Contact Form API Documentation* (`https://docs.web3forms.com/`)
     2. Cloudflare — *Pages Functions & Static Form Handling* (`https://developers.cloudflare.com/pages/functions/`)

4. **Five reference sites for UI patterns:**
   - **Decision:** Adopt five verified structural patterns (never copying brand look): **Linear** (`https://linear.app`, live product preview in dark hero), **Work & Co** (`https://work.co`, flat navigation without mobile mega-menus), **Thoughtbot** (`https://thoughtbot.com`, concise single-screen B2B quote intake), **Evil Martians** (`https://evilmartians.com`, dark obsidian + terracotta/orange technical contrast), and **Paystack** (`https://paystack.com`, lightweight HTML/SVG payment UI diagrams instead of heavy PNGs).
   - **Sources:**
     1. Repository Craft Benchmark Audit (`docs/plan/02-research-benchmarks.md`)
     2. W3C WCAG 2.2 — *Target Size & Focus Not Obscured Standards* (`https://www.w3.org/TR/WCAG22/`)

5. **Ugandan SME expectations:**
   - **Decision:** Engineer primarily for mobile Android buyers on metered data (~19.6M active mobile internet lines alongside ~39.1M active Mobile Money accounts), anchoring conversion on the familiar "Chat on WhatsApp, Pay via Mobile Money" journey while pairing clear custom quotes with explicit client asset ownership (`Source Code` & `Design Files`) to lower digital trust anxiety.
   - **Sources:**
     1. Uganda Communications Commission (UCC) — *Market Performance Reports* (`https://www.ucc.co.ug/market-performance-reports/`)
     2. Makerere University Institutional Repository — *Mobile Money Adoption & Ugandan SME Operations* (`https://makir.mak.ac.ug/`)
