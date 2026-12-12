# Arch Computing — Enterprise Backend, Security & Aura AI Master Plan

> **Status:** Ready for Founder Review & `"Approve & Build"` Sign-Off  
> **Execution Rule Enforced Tonight:** Zero code edits inside `src/`, `public/`, or `package.json`.  
> **Zero-Dollar Monthly Cost Target:** **$0/month** on Launch Day with commercially legal hosting, enterprise security headers, PostgreSQL + `pgvector`, transactional emails, uptime monitoring, and live Gemini-powered Aura AI.

---

## 1. Deep-Dive Architecture Documents

1. **[01-CODEBASE-REALITY-GAP-AUDIT.md](file:///home/hassan-hatim/arch.main/artifacts/backend-launch-plan/01-CODEBASE-REALITY-GAP-AUDIT.md)** — Complete audit of all `57` route entries (`52` active leaf routes + `5` redirects), unbacked forms (`/contact`, `?contact=true`, `/support`, `StayInSyncSection`), unused `supabase/` scaffolding, missing HTTP security headers, `vercel.json` / SEO gaps, and `archcomputing3@gmail.com` credibility upgrade.
2. **[02-ZERO-COST-STACK-AND-INTEGRATIONS.md](file:///home/hassan-hatim/arch.main/artifacts/backend-launch-plan/02-ZERO-COST-STACK-AND-INTEGRATIONS.md)** — Verified 2026 free-tier limits, caveats, and upgrade triggers: **Cloudflare Pages + Workers**, **Neon Serverless Postgres** *(or Supabase with keepalive)*, **Resend + Cloudflare Email Routing**, **Meta WhatsApp Business Cloud API (`+256` Uganda)**, **Turnstile**, **Upstash Redis**, **Sentry**, **Cloudflare Web Analytics**, and **Better Stack (`status.`)**.
3. **[03-SECURITY-AND-ENTERPRISE-CREDIBILITY.md](file:///home/hassan-hatim/arch.main/artifacts/backend-launch-plan/03-SECURITY-AND-ENTERPRISE-CREDIBILITY.md)** — Defense-in-depth HTTP CSP/HSTS headers, strict CORS lockdown, RFC 9116 `/.well-known/security.txt`, timing-safe HMAC webhook validation, default-deny PostgreSQL RLS, Uganda DPPA 2019 / PDPO compliance, `/trust` security center, and automated DSR intake.
4. **[04-OMNICHANNEL-AI-SUPPORT-AGENTS.md](file:///home/hassan-hatim/arch.main/artifacts/backend-launch-plan/04-OMNICHANNEL-AI-SUPPORT-AGENTS.md)** — Dogfooded Aura AI engine uniting Web Chat, WhatsApp Cloud API, and Inbound Email via Gemini `2.5-flash` + `gemini-embedding-001` (`pgvector`), XML prompt-injection defense, Zod bounded tool calls, and 1-tap founder takeover via Telegram.

---

## 2. End-to-End Enterprise System Architecture

```mermaid
flowchart TB
  subgraph Edge["Edge Layer · $0/mo (Cloudflare)"]
    DNS["Cloudflare DNS + HTTP/3 + WAF"]
    PAGES["Cloudflare Pages<br/>dist/ Static SPA + _headers (CSP/HSTS) + security.txt"]
    TURN["Cloudflare Turnstile<br/>(Invisible Bot Gate)"]
    EROUTE["Cloudflare Email Routing<br/>hello@ · support@ · security@"]
  end

  subgraph API["Serverless API & AI Gateway (Cloudflare Workers · Hono + Zod)"]
    GW["/api/leads · /api/subscribe · /api/support-tickets · /api/privacy/dsr · /api/aura/chat"]
    WH["/webhooks/whatsapp · /webhooks/email<br/>(Timing-Safe HMAC Verification)"]
    RL["Upstash Redis<br/>Sliding-Window Rate Limiter"]
  end

  subgraph Data["Persistence & Vector Store · $0/mo (Neon / Supabase Postgres + RLS)"]
    TBL[("leads · newsletter_subscribers · support_tickets<br/>dsr_requests · audit_events")]
    VEC[("conversations · messages · kb_chunks (pgvector)")]
  end

  subgraph Intelligence["AI & Dispatch Integrations"]
    GEM["Google Gemini API<br/>2.5-flash + embedding-001"]
    RES["Resend + React Email<br/>SPF/DKIM/DMARC Domain Mail"]
    WA["Meta WhatsApp Cloud API (+256)<br/>1,000 Free Service Msgs/mo"]
    TG["Founder Telegram Copilot +<br/>Sentry + Better Stack status."]
  end

  DNS --> PAGES
  PAGES --> TURN --> GW
  EROUTE --> WH
  GW <--> RL
  GW --> TBL
  GW --> VEC
  WH --> VEC
  GW <--> GEM
  WH <--> GEM
  GW --> RES
  WH --> WA
  GW --> TG
  WH --> TG
```

---

## 3. Core PostgreSQL Schema Overview (Strict RLS, Default-Deny Anon)

- `public.leads` (`id`, `reference_code`, `source` [`contact_wizard` | `modal` | `aura_ai`], `name`, `email`, `phone`, `organization`, `service`, `specialties[]`, `integrations[]`, `timeline`, `engagement_model`, `brief`, `milestones_json`, `status`, `ip_hash`, `created_at`)
- `public.newsletter_subscribers` (`id`, `email`, `topics[]`, `verified`, `verify_token_hash`, `unsubscribe_token`, `created_at`, `unsubscribed_at`)
- `public.support_tickets` (`id`, `ticket_code`, `issue_type`, `severity`, `continuity_track`, `summary`, `requester_email`, `status`, `created_at`)
- `public.conversations` & `public.messages` (`channel` [`web` | `whatsapp` | `email`], `external_thread_id`, `mode` [`ai_active` | `human_handoff`], `role`, `content`, `tool_calls_json`, `created_at`)
- `public.kb_chunks` (`id`, `source_doc`, `title`, `content`, `embedding vector(768)` / `3072` HNSW index)
- `public.dsr_requests` & `public.audit_events` (Uganda DPPA 2019 access/erasure queue + append-only event trace)

---

## 4. Founder Account & Secret Setup Checklist (< 20 Minutes Tomorrow Morning)

Complete these 7 free-tier signups and paste keys into Cloudflare Worker Secrets (`npx wrangler secret put ...`) before giving **"Approve & Build"**:

| # | Account / Resource | Free Tier to Select | Key / Config to Grab | Est. Time |
| :---: | :--- | :--- | :--- | :---: |
| **1** | **Domain + Cloudflare** | Cloudflare Free Plan | Add custom domain DNS, enable **Cloudflare Web Analytics** + **Turnstile** (`SITE_KEY` + `SECRET_KEY`) + configure **Email Routing** (`hello@`, `support@`, `security@`, `dpo@`) | 5 min |
| **2** | **Neon Postgres** *(or keep Supabase)* | Neon Free (`1 GB`, `pgvector`) | Copy pooled `DATABASE_URL` (`@neondatabase/serverless`) | 2 min |
| **3** | **Resend** | Free (`3,000/mo`, `100/day`) | Verify domain SPF/DKIM/DMARC records (`DNS Only` in Cloudflare) + generate `RESEND_API_KEY` | 3 min |
| **4** | **Upstash Redis** | Free (`500k cmds/mo`) | Create 1 regional DB + copy `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` | 2 min |
| **5** | **Google AI Studio** | Free Gemini API Key | Generate `GEMINI_API_KEY` (check AI Studio Rate Limits tab) | 1 min |
| **6** | **Better Stack + Sentry** | Better Stack Free + Sentry Developer | Create Uptime monitor on `/api/health` + custom domain `status.archcomputing...`; copy `SENTRY_DSN` | 3 min |
| **7** | **Telegram Escalation Bot** *(+ Meta WABA prep)* | Free BotFather bot | Message `@BotFather` -> `/newbot` -> grab `TELEGRAM_BOT_TOKEN` & `FOUNDER_CHAT_ID`; gather URSB + URA TIN docs for Week 2 Meta WABA verification | 3 min |

---

## 5. Hour-by-Hour Launch Day Implementation Schedule (Upon "Approve & Build")

| Window | Milestone | Concrete Deliverables Shipped | Verification Gate |
| :--- | :--- | :--- | :--- |
| **Hour 1** | **Edge Hosting, Security Headers & SEO** | Connect Cloudflare Pages; add `public/_headers`, `public/.well-known/security.txt`, `public/robots.txt`, `public/sitemap.xml`, OG meta tags in `index.html` + full `RouteMeta.tsx` coverage (`52` routes); update `BRAND.contactEmail` to `@archcomputing...` | `curl -I` confirms HSTS/CSP/`nosniff`; Mozilla Observatory / SecurityHeaders >= A |
| **Hour 2** | **Database Schema + Worker Core (`Hono` + `Zod`)** | Apply SQL migrations (`leads`, `newsletter_subscribers`, `support_tickets`, `conversations`, `messages`, `kb_chunks`, `dsr_requests`, `audit_events`) with strict RLS; deploy Cloudflare Worker `/api/health`, Turnstile verification, Upstash sliding-window limiter | Unit & curl tests confirm 429 rate-limit, 400 Zod reject, 403 bad Turnstile |
| **Hour 3** | **Lead Capture, React Email & Support / Newsletter** | Implement `POST /api/leads`, `POST /api/subscribe` (double opt-in + signed unsubscribe), `POST /api/support-tickets`, `POST /api/privacy/dsr`; wire React Email transactional templates (`ARCH-2026-XXXX` scoping summary to buyer + founder Telegram/Email alert); connect frontend forms in `Contact.tsx`, `ContactSection.tsx`, `Support.tsx`, `StayInSyncSection.tsx` | Live test submission writes Postgres row, sends branded email to test inbox, triggers Telegram founder alert |
| **Hour 4** | **Enterprise `/trust` Page & Live Telemetry** | Ship `/trust` (Security Posture, Uganda DPPA 2019 & GDPR controls, Sub-Processor Registry, downloadable DPA summary, live DSR modal, Better Stack `status.` badge); remove unused `kv_store` / wildcard CORS; add Sentry client+worker error reporting | Playwright end-to-end sweep across desktop + mobile; 0 console errors |
| **Hours 5–6** | **Dogfooded Aura AI Web Concierge (`v1`)** | Chunk & embed `BRAND_CONTEXT.md` + `llms.txt` + service specs into `kb_chunks` via `gemini-embedding-001`; launch `POST /api/aura/chat` (`gemini-2.5-flash` + prompt-injection wrapper + 4 bounded tools + 1-tap Telegram founder handoff); connect Web Concierge widget + "Live Beta" toggle inside `/demos/aura-ai-control-tower` | Adversarial prompt-injection test (0 leaked prompts/hallucinated prices); live lead escalation reaches Telegram cleanly |

---

## 6. Post-Launch Week 2 Expansion (`v2`)

1. Complete **Meta Business Portfolio Verification** (URSB + URA TIN) and attach dedicated `+256` number to **WhatsApp Business Cloud API** (`POST /webhooks/whatsapp` w/ `X-Hub-Signature-256`).
2. Activate **Cloudflare Email Routing Worker** (`postal-mime`) for inbound client email thread ingestion into `conversations` + founder `/reply` from Telegram.
3. Link **Google Cloud Billing Tier 1** before onboarding paying institutional tenants so Gemini API zero-training enterprise data governance applies globally.
