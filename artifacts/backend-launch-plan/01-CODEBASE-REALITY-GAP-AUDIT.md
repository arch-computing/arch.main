# 01 — Codebase Reality & Enterprise Backend Gap Audit

> **Scope:** Read-only forensic audit of `/home/hassan-hatim/arch.main` (`build/master-homepage`) covering all routes, interactive forms, sandboxes, Supabase scaffolding, headers, SEO metadata, legal compliance, and deployment posture.  
> **Audit Date:** 2026-12-07  
> **Anchor Documents:** [BRAND_CONTEXT.md](file:///home/hassan-hatim/arch.main/artifacts/BRAND_CONTEXT.md) · [routes.tsx](file:///home/hassan-hatim/arch.main/src/app/routes.tsx) · [package.json](file:///home/hassan-hatim/arch.main/package.json)

---

## 1. Executive Summary of Current Reality

Arch Computing’s frontend is visually and structurally mature: `src/app/routes.tsx` defines **57 route entries** (**52 active leaf routes** including the branded `*` 404 page, plus **5** legacy `<Navigate>` redirects: `/blog`, `/services/pro`, `/privacy`, `/terms`, `/cookies`). Every major buyer surface renders crisp interactive UIs.

However, under the hood, the entire site is currently a **100% client-only static bundle** with zero live backend execution:

- `src/utils/supabaseClient.ts` initializes a Supabase client from `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY`, yet **is imported zero times across all of `src/`**.
- `supabase/functions/server/index.tsx` contains only a placeholder Hono `/make-server-13a999b9/health` stub with wide-open `origin: "*"` CORS and a generic Figma Make `kv_store_13a999b9` helper.
- `supabase/migrations/00000_create_contacts.sql` defines `public.contacts` with an unrestricted `WITH CHECK (true)` anonymous `INSERT` policy and is **never called by any component**.
- Every lead capture form (`/contact`, `?contact=true` modal, `/support`, and `StayInSyncSection`) either opens `wa.me` / `mailto:` links or writes strictly to `window.localStorage`. If an enterprise buyer submits a scoping brief from a workstation without a desktop mail client or closes WhatsApp Web before hitting Send, **Arch Computing captures zero record of the lead**.

---

## 2. Complete Route & Interactive Surface Inventory (`src/app/routes.tsx`)

| Category | Count | Routes | Current Runtime Behavior |
| :--- | :---: | :--- | :--- |
| **Core Marketing & Discovery** | 10 | `/`, `/about`, `/capabilities`, `/use-cases`, `/contact`, `/support`, `/site-map`, `/resources/insights`, `/resources/faqs`, `/resources/guides`, `/resources/case-studies` *(11 routes)* | Static client React views + in-memory FAQ/topic filters; `/contact` & `/support` build text packets for `wa.me` / `mailto:` |
| **Flagship Capabilities & Product** | 6 | `/services/software-development`, `/services/aura-ai`, `/services/database`, `/services/web`, `/services/design`, `/products/smart-report-engine` | 5 stateful client-side architecture simulators (`SoftwareArchitectureSim`, `AuraAIControlTowerWidget`, `DatabaseSchemaExplorer`, `WebCommercePreview`, `DesignTokenInspector`) + showcase gallery |
| **Unbundled Sub-Services** | 17 | 4 Software + 4 Aura AI + 3 Database + 3 Web + 3 Design (`/services/*/*`) | Interactive micro-widgets running pure React state + deterministic `window.setTimeout` transitions |
| **Interactive Product Sandboxes** | 8 | `/demos`, `/demos/academic-control-room`, `/demos/commerce-pos-momo`, `/demos/aura-ai-control-tower`, `/demos/clinic-patient-ops`, `/demos/kasra-luxury-atelier`, `/demos/eddy-motors`, `/demos/restaurant-food-ops` | Rich synthetic role-switching demos persisted in React state only (safe synthetic mode) |
| **Vertical Solutions** | 5 | `/solutions/education`, `/solutions/retail-smes`, `/solutions/healthcare`, `/solutions/ngos-field-ops`, `/solutions/professional-services` | Static vertical value propositions + prefilled `/contact?service=...` links |
| **Legal & Fallback** | 4 | `/legal/privacy`, `/legal/terms`, `/legal/cookies`, `*` (`NotFound`) | Comprehensive Uganda DPPA 2019 + GDPR static policy clauses + cookie preference drawer |
| **Legacy Redirects** | 5 | `/blog`, `/services/pro`, `/privacy`, `/terms`, `/cookies` | Client-side `<Navigate replace />` redirects |

---

## 3. Forensic Gap Matrix: Client-Only vs. Production Enterprise Requirements

### 3.1 Lead Capture, Newsletter & Support Flows

| Surface & Source File | Current Mechanism | Concrete Failure / Credibility Risk | Required Production Backend Behavior |
| :--- | :--- | :--- | :--- |
| **3-Step Project Scoping Form** (`/contact` in [Contact.tsx](file:///home/hassan-hatim/arch.main/src/app/pages/Contact.tsx#L462-L479)) | Builds a text string via `buildSummary()`, calls `window.open("https://wa.me/...")` or `window.location.href = "mailto:archcomputing3@gmail.com..."`, and immediately sets `submittedVia` | Zero DB persistence; silent drop if user has no local mail handler or cancels WhatsApp tab; zero reference ticket ID; exposes personal Gmail `@gmail.com` instead of custom domain | `POST /api/leads` Edge/Worker validates Cloudflare Turnstile + Zod payload, inserts into Postgres `leads` with tracking ref (`ARCH-2026-XXXX`), dispatches branded **React Email scoping PDF/summary** to buyer + instant alert to founders, AND keeps WhatsApp deep-link optional |
| **Quick Consultation Modal** (`?contact=true` in [ContactSection.tsx](file:///home/hassan-hatim/arch.main/src/app/components/ContactSection.tsx#L60-L73)) | Identical `wa.me` + `mailto:` pattern; no server submit, no Turnstile, no confirmation email | Duplicate unbacked flow; modal says *"Send via Email"* but relies on OS `mailto:` protocol | Unified submission to `POST /api/leads` (`source: "modal"`) with optimistic confirmation state + fallback WhatsApp handoff |
| **Stay in Sync Newsletter** ([StayInSyncSection.tsx](file:///home/hassan-hatim/arch.main/src/app/components/shared/StayInSyncSection.tsx#L62-L88)) | Writes `{ email, topics, subscribedAt }` to `window.localStorage["arch_sync_sub"]` and shows green `"Dispatch preferences saved"` check | **Critical integrity gap:** Tells buyers `"Unsubscribe anytime"` and `"Get notified when we ship..."`, yet **zero data ever leaves the browser** | `POST /api/subscribe` writes double-opt-in token to Postgres `newsletter_subscribers`, syncs topic tags to Resend Audiences, sends verification email with one-click signed unsubscribe URL (`/api/unsubscribe?token=...`) |
| **Client Support Triage Helper** ([Support.tsx](file:///home/hassan-hatim/arch.main/src/app/pages/Support.tsx#L325-L348)) | Copies `formattedTicket` string to clipboard + opens `wa.me` | No ticket ID, no timestamped SLA audit log, no auto-acknowledgement, and *"Blocking Staff"* severity never pages engineers automatically | `POST /api/support-tickets` persists ticket (`INC-XXXX`), checks Turnstile/rate limit, sends instant receipt email to client, and routes high-priority `Blocking Staff` alerts directly to founder WhatsApp/Telegram |
| **Domain & Contact Identity** ([brand.ts](file:///home/hassan-hatim/arch.main/src/app/brand.ts#L15)) | Uses `archcomputing3@gmail.com` across all CTAs, JSON-LD, `llms.txt`, legal notices, and email links | Consumer `@gmail.com` undermines institutional procurement trust for banks, NGOs, hospitals, and schools | Upgrade to domain mailboxes routed via Cloudflare Email Routing + Resend (`hello@archcomputing...`, `support@archcomputing...`, `security@archcomputing...`) while continuing to forward cleanly to founder inbox |

### 3.2 Interactive Demos & Aura AI Surfaces

| Component / Route | Current Behavior | Verdict: Keep Synthetic vs. Upgrade with Real AI |
| :--- | :--- | :--- |
| `/demos/academic-control-room`, `/demos/commerce-pos-momo`, `/demos/clinic-patient-ops`, `/demos/kasra-luxury-atelier`, `/demos/eddy-motors`, `/demos/restaurant-food-ops`, `/demos` | Client-side React state using deterministic Uganda/global scenarios (`INITIAL_LEARNERS`, MoMo simulator, KDS board) | **Keep synthetic locally** (never expose real client DBs to anonymous demo traffic), optionally logging anonymized CTA interactions (`cta_clicks`) and letting Aura AI answer questions *about* these architectures |
| `/demos/aura-ai-control-tower`, [AuraAIControlTowerWidget.tsx](file:///home/hassan-hatim/arch.main/src/app/components/interactive/AuraAIControlTowerWidget.tsx), [AuraAISubWidgets.tsx](file:///home/hassan-hatim/arch.main/src/app/components/interactive/AuraAISubWidgets.tsx) | Uses hardcoded arrays and `setTimeout(..., 220/440/660)` to fake multi-step agent execution (`Step 1 -> 2 -> 3 -> 4`) | **High-impact upgrade target:** Keep deterministic preset traces *plus* add a live, rate-limited **"Ask Aura AI (Live Gemini + RAG)"** floating concierge & sandbox tester backed by `POST /api/aura/chat` grounded strictly in `BRAND_CONTEXT.md` + service specs! |

### 3.3 Unused / Misconfigured Database & Server Scaffolding

1. **`supabase/migrations/00000_create_contacts.sql`**:
   - Missing columns: `phone`, `organization`, `timeline`, `engagement_model`, `specialties[]`, `integrations[]`, `reference_code`, `status`, `turnstile_verified`, `ip_hash`, `updated_at`.
   - Security flaw: `CREATE POLICY "Allow anonymous inserts" ON public.contacts FOR INSERT TO anon WITH CHECK (true);` enables unthrottled anonymous spam flooding if `PUBLIC_SUPABASE_ANON_KEY` is ever set in the frontend bundle.
2. **`supabase/functions/server/index.tsx` & `kv_store.tsx`**:
   - Wildcard `origin: "*"` CORS on `/*`.
   - Legacy Figma Make auto-generated `kv_store_13a999b9` snippet (referencing hardcoded project slug `nxusybghixcueeqwdpcu` in comments). Should be replaced cleanly with schema-typed normalized Postgres tables and locked-down origin allowlists.
3. **Environment Configuration Gap**:
   - No `.env.example` exists at repository root despite `utils/supabase/info.tsx` explicitly telling developers *"See .env.example for usage."*

### 3.4 Hosting, Edge Security Headers, SEO & Discovery Gaps

| Area | Current State in Repo | Enterprise & Search Impact |
| :--- | :--- | :--- |
| **Hosting Terms Risk** | Deployed to `vercel.app` previews (`vite.config.ts` + [vercel.json](file:///home/hassan-hatim/arch.main/vercel.json)) | **Critical policy violation:** Vercel Hobby ToS strictly forbids commercial business websites; forced jump to Vercel Pro ($20/seat/mo). Cloudflare Pages explicitly allows commercial sites for $0/mo. |
| **HTTP Security Headers** | `vercel.json` contains **zero `headers` block**; no `public/_headers` exists | Missing `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`. Enterprise security scanners flag this as `F` grade. |
| **Security Disclosure** | No `public/.well-known/security.txt` | Fails RFC 9116 compliance checks common in fintech/enterprise vendor assessments. |
| **SEO / Social / Crawling** | [index.html](file:///home/hassan-hatim/arch.main/index.html) has title, description, favicon, and JSON-LD `Organization` + `FAQPage`, **but zero `og:image`, `og:url`, `og:type`, `twitter:card`, or `<link rel="canonical">`**. `public/` has **no `robots.txt`** and **no `sitemap.xml`**. [RouteMeta.tsx](file:///home/hassan-hatim/arch.main/src/app/components/shared/RouteMeta.tsx) covers only **16 of 52 active routes** cleanly in `EXACT_META` and never updates canonical/OG tags. | Broken/blank link previews when enterprise buyers share links on WhatsApp, LinkedIn, Slack, or X; unindexed deep sub-service & vertical pages. |
| **Legal & Trust Posture** | Strong foundation in [policies.tsx](file:///home/hassan-hatim/arch.main/src/app/components/policies.tsx) (`Privacy Policy` aligned with Uganda DPPA 2019 Cap. 97 & GDPR; `Terms`; `Cookies` + zero-ad-pixel `CookieConsentBanner`). | Missing: (1) Named live sub-processors once backend ships (Cloudflare, Supabase/Neon, Resend, Google Gemini, Meta Cloud API), (2) Downloadable/clickable **Standard DPA Summary**, (3) Live **PDPO Data Subject Request (DSR)** workflow (`POST /api/privacy/dsr`), (4) Public `/trust` or `/security` posture page + `status.` page link. |

---

## 4. Prioritized Gap Closure Summary

1. **P0 (Critical Commercial & Legal Compliance):** Migrate production hosting to **Cloudflare Pages + Workers** on custom domain (`archcomputing...`), add security headers (`public/_headers`) + `security.txt`, custom domain email routing (`hello@` / `support@` / `security@`), `robots.txt` + `sitemap.xml` + full OG tags.
2. **P0 (Zero-Drop Lead & Newsletter Backend):** Wire `/contact`, `?contact=true`, `/support`, and `StayInSyncSection` to a Cloudflare Worker (`Hono` + `Zod` + Turnstile + Upstash rate limit) writing into normalized Postgres tables (`leads`, `newsletter_subscribers`, `support_tickets`) and sending real transactional emails via **Resend**.
3. **P1 (Enterprise Credibility & Observability):** Launch `/trust` security architecture page, Better Stack / UptimeRobot public status page, Sentry error telemetry, and Cloudflare Web Analytics (`0` cookies).
4. **P1 (Dogfooded Aura AI Omnichannel Agent):** Ship Gemini `2.5-flash` + `pgvector` RAG live concierge + Meta WhatsApp Cloud API (`+256`) + inbound email webhook feeding one unified `conversations` ledger with founder escalation.
