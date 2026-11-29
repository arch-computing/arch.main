# 10 — Assumptions Log, Inferred Context & Open Founder Decisions

> **Epistemic Tagging Legend**
> - **[Fact]** — Directly observed in repository files (`src/app/brand.ts`, `Footer.tsx`, `About.tsx`, `package.json`, `references/brand/logo-source.png`).
> - **[Assumption]** — Inferred default used to keep planning unblocked while you were asleep.
> - **[Recommendation]** — Our recommended default setting. If you agree with the recommended defaults below, no action is needed other than approving Milestone 1.

---

## 1. Resolution of Blank Mission Context Fields

The mission prompt provided six blank context fields (`[ ]`). Here is how each was inferred from the repository evidence and locked with a recommended default:

| Context Field | Repository Evidence (**[Fact]**) | Inferred **[Assumption]** & **[Recommendation]** Default for Launch v1 |
|---|---|---|
| **1. Target Clients** | `TargetAudienceSection.tsx` splits buyers into **"Startups (Launch & Grow)"** and **"Organizations (Enterprise Scale)"**. `UseCases.tsx` and `WorkShowcase.tsx` highlight **Healthcare, Education, NGOs, Professional Services/Fintech, and E-Commerce**. `AboutSection.tsx` and `Footer.tsx` identify headquarters in **Mukono / Kampala, Uganda** serving regional and international clients. | **[Assumption]** B2B decision-makers in two segments:<br>1. **Growth-Stage Startups & SMEs** (Founders, CEOs, Product Leads needing web/e-commerce platforms, UI/UX, and AI support automation).<br>2. **Mid-Market Enterprises, Healthcare/Education Institutions & NGOs** in East Africa (Uganda, Kenya, Rwanda) and global remote markets (IT/Operations Directors needing custom software, database modernization, and ERP/CRM integration). |
| **2. Primary Conversion Goal** | Prompt gives example `[e.g. book a discovery call]`. Repo uses `"Talk to our team"` (`AntigravityHero.tsx`), `"Start Project"` (`Navbar.tsx`), `"Book a Strategy Session"` (`AuraAI.tsx`), and a project brief modal (`ContactSection.tsx`). | **[Recommendation]** Dual-track high-intent B2B conversion:<br>- **Primary CTA:** **Book a 20-Minute Architecture Call** / **Submit a 1-Screen Rapid Project Brief** on `/contact` (or via the `?contact=true` slide-over drawer).<br>- **Secondary / Regional Fast-Track CTA:** **1-Tap WhatsApp Engineering Chat** (pre-filled with project context) + direct email (`info@arch.com`). |
| **3. Target Markets / Languages** | `index.html` sets `<html lang="en">`. `ContactSection.tsx` (lines 6–21) lists **Uganda (`+256`)** first, followed by **US, UK, Singapore, South Africa, Kenya, Tanzania, Rwanda, Nigeria**. All copy is in English. | **[Assumption]** **English (`en`) only** for Launch v1. Primary geographic positioning: **Headquartered in Kampala / Mukono, Uganda (`EAT / UTC+3`), engineering for East African and global English-speaking markets.** (Multilingual/RTL localization deferred to Later). |
| **4. Launch Target Date** | Today is **29 Nov 2026**. The site has been unlaunched for a year, and *"every week offline costs us clients and revenue."* | **[Recommendation]**<br>- **Milestone 1 (Live, Lead-Capturing Site):** **Within 48–72 hours of plan approval (Target: 2 Dec 2026).**<br>- **Milestone 2 (All 5 Service Pages, Work & About):** **Target: 4 Dec 2026.**<br>- **Milestone 3 (Full Image Optimization, Prerender & GA):** **Target: 5 Dec 2026.** |
| **5. Existing Assets** | - **Logo:** Locked `references/brand/logo-source.png` (now vectorized into 15 SVGs in `docs/plan/assets/logo/`).<br>- **Case Studies:** 3 detailed cards in `WorkShowcase.tsx` (`Many United`, `Upserve`, `Replay`), 8 sector cards in `Design.tsx`/`Web.tsx` (`Helio`, `Aura Skincare`, `Merida Labs`, `Vanguard`, `CMMZE`, `Zero E`, `Revo`, `Lamar`), and 12 use-case mockups in `UseCases.tsx`.<br>- **Testimonials:** 1 quote in `StatsSection.tsx` (*"David Harrison, CTO, Vanguard Financial"*).<br>- **Photos/Graphics:** 25+ generated/mockup PNGs in `public/` and `public/images/` (no real team headshots). | **[Recommendation]**<br>1. Use the newly vectorized **SVG Logo Suite** (`docs/plan/assets/logo/`).<br>2. Consolidate the strongest **6–8 case studies** into `/work` using real interactive HTML/SVG system mockups + optimized AVIF/WebP product renders (no stock team photos).<br>3. Mark the `"David Harrison, CTO, Vanguard Financial"` testimonial in `StatsSection.tsx` as **requires founder verification**—do not display unverified placeholder quotes on the live homepage unless confirmed real. |
| **6. Brand Tone** | `brand.ts` uses *"Build Reliable Systems."* `SignatureSection.tsx` uses *"Most agencies build pages. We build systems."* `AuraAI.tsx` and `Database.tsx` use sober, technical B2B language. | **[Recommendation]** **Profile A: "Architectural Precision"** (80% technical clarity and structural authority, 20% challenger contrast from `SignatureSection.tsx`). |

---

## 2. Full Log of Engineering, Design & Content Assumptions

| ID | Area | Assumption Made During Planning | Recommended Default (Used If Not Overridden) | Impact If Changed |
|---|---|---|---|---|
| **A-01** | **Company Metrics** | The repo contains 5 conflicting sets of company statistics (`15+` vs `20+` vs `150+` projects; `3+` vs `6+` years; `7+` partners vs `160+` specialists). We assume the realistic studio metrics from `About.tsx` (`3+ Years`, `20+ Projects/Systems`, `98% Retention`, `2–12 Week Delivery`) are the truthful baseline rather than the template-inflated `150+ Projects / 160+ Specialists`. | **`3+ Years` \| `20+ Production Systems` \| `98% Client Retention` \| `2–12 Week Sprints`** | Low (1 file edit in `src/app/data/companyMetrics.ts`). |
| **A-02** | **Canonical Domain & Contact Details** | `brand.ts` lists `info@arch.com` (note: `arch.com` is a high-value 4-letter domain that may or may not be owned by the team), while `ContactSection.tsx` has `+256` Uganda phone defaults. | Configure domain, email, WhatsApp number, and booking URL in `src/app/brand.ts` via environment variables (`VITE_SITE_URL`, `VITE_CONTACT_EMAIL`, `VITE_WHATSAPP_NUMBER`, `VITE_BOOKING_URL`) defaulting to `info@archcomputing.com` / `info@arch.com`. | Low (single config file `src/app/brand.ts`). |
| **A-03** | **Color Theme in Launch v1** | Prompt UPDATE states: *"Design dark-first. Use dark text on orange buttons. Decide whether light mode ships in v1 (recommend: kill list)."* | **Dark Mode Only (`#0A0A0C` canvas, `#121215` surfaces, `#CD5E33` brand orange, `#F5F5F3` text)** in Launch v1. Light mode is placed on the Kill List. | Low (tokens are already structured so light mode could be added in v1.2+ if desired). |
| **A-04** | **Flagship AI Product Naming (`Arch AI` vs `Aura AI`)** | The route is `/services/aura-ai` and file is `AuraAI.tsx`, but the visible UI copy in `Navbar.tsx`, `AuraAI.tsx`, and `ServicesSection.tsx` was already updated to **`Arch AI`**. | Use **`Arch AI`** in all user-facing copy and navigation; support both `/services/arch-ai` and `/services/aura-ai` routes via alias/redirect so zero links break. | Low. |
| **A-05** | **Legal & Compliance Claims** | `policies.tsx` claims `ISO-27001 certified`, cites Russian Federal Law `152-FZ`, and states the site uses `Yandex.Metrics`. We assume this was copied from the `digitall.group` reference template. | Strip `152-FZ`, `Yandex.Metrics`, and `ISO-27001` claims; replace with clean Uganda Data Protection and Privacy Act (2019) + GDPR compliant privacy and terms copy. | Prevents legal/compliance misrepresentation on launch. |
| **A-06** | **Supabase Isolation** | Constraint #1 forbids backend/DB work and requires isolating `supabase/` and `utils/supabase/`. Furthermore, no UI component currently imports `src/utils/supabaseClient.ts`. | Keep `supabase/` and `utils/supabase/` untouched on disk; wire `<LeadCaptureForm />` exclusively to `LeadService` (`MockLeadService` + optional `WebhookLeadService`). | Zero risk to existing files; 100% frontend-only deploy. |

---

## 3. The 5 Morning Decisions for the Founder (Also Summarized in `00-START-HERE.md`)

You only need to confirm or override these **5 items** before we begin executing **Milestone 1**:

1. **Art Direction & Wordmark Lock:**
   - *Recommended Default:* **Direction 1 ("Keystone & Grid")** using dark `#0A0A0C` obsidian surfaces, `1px solid #222226` structural hairlines, `#CD5E33` orange primary actions with `#0A0A0C` dark bold text, and **Wordmark Option A** (`Space Grotesk Bold` lowercase **`arch.`** with `#CD5E33` period + `JetBrains Mono` **`COMPUTING`**).
2. **Tone of Voice Profile:**
   - *Recommended Default:* **Profile A ("Architectural Precision")** + Hero Copy Option 1 (*"We engineer the interfaces, data systems, and AI agents behind growing companies."*).
3. **Production Contact Endpoints (for `src/app/brand.ts`):**
   - Provide your live **WhatsApp business number** (`+256...`), **primary intake email** (`info@...`), **Cal.com/Calendly booking URL**, and optional **Web3Forms/Formspree webhook key** (if omitted, `MockLeadService` + WhatsApp/mailto handoff works out of the box).
4. **Canonical Studio Metrics & Client Names:**
   - Confirm whether **`3+ Years` / `20+ Production Systems` / `98% Client Retention`** and the named case studies (`Many United`, `Upserve`, `Replay`, `Pharmalink`, `Pharmalys`) are approved for public display on Launch v1.
5. **Kill List Sign-Off:**
   - Confirm cutting **Light Mode**, **Three.js particle backgrounds**, **the YouTube Rickroll video modal (`VideoShowcase.tsx`)**, and **the empty `"Coming Soon"` Guides page (`/resources/guides`)** for Launch v1.
