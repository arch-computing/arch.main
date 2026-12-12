# 02 — Zero-Cost Stack Comparison & 2026 Integrations Blueprint

> **Mandate:** Recommend the highest-reliability **$0/month launch stack** backed by verified 2026 free-tier quotas, explicit commercial-use legal compliance, clear gotchas, and predictable upgrade triggers for an engineering studio operating in Uganda and serving global clients.

---

## 1. Hosting, Edge CDN & WAF: **Cloudflare Pages + Workers** (Winner) vs. Vercel

| Dimension | **Cloudflare Pages + Workers (Recommended)** | Vercel Hobby (Current Preview) |
| :--- | :--- | :--- |
| **Commercial Use Allowed on Free Tier?** | **YES.** Explicitly permitted for commercial websites, agencies, and SaaS APIs. | **NO.** Vercel Hobby ToS strictly restricts usage to *"personal, non-commercial"* projects. Commercial agencies risk sudden suspension or forced upgrade to Pro ($20/user/mo). |
| **Static Bandwidth & Requests** | **Unlimited** static asset bandwidth & requests across 300+ global PoPs (including African/European edge caching critical for low-latency Uganda 3G/4G loads). | Hard cap of **100 GB/month** Fast Data Transfer & **1M** Edge requests/month (hard project pause on breach). |
| **Static Bundle Limits** | Up to **20,000 files** per deployment, **25 MiB** max per file; **500 builds/month**, **100 projects**. *(Largest asset in `arch.main` is now ~368 KB PNG — well inside 25 MiB).* | 100 deployments/day. |
| **Serverless Compute (API / Webhooks)** | **Cloudflare Workers / Pages Functions:** **100,000 requests/day** (~3M/mo), **10 ms CPU time** per invocation, **128 MB RAM**. | **1M** function invocations/mo, **4 CPU-hours/mo**; **Cron jobs capped at 1x/day** (cannot run frequent health/sync jobs). |
| **WAF, DDoS & Bot Defense** | Included enterprise-grade L3/L4/L7 DDoS mitigation, SSL/TLS, HTTP/3, plus free native **Turnstile**. | Basic protection only; advanced WAF/Firewall rules gated behind Pro/Enterprise. |
| **Upgrade Trigger & Next Tier** | When Worker CPU time consistently exceeds 10 ms (e.g., heavy PDF rendering) or >100k API req/day -> **Workers Paid: $5/mo flat floor** (10M req/mo + 30s CPU time). | **$20/seat/mo** immediately upon launching any commercial site. |

**Architecture Decision:** Serve the static React/Vite SPA on **Cloudflare Pages** (`dist/`), with all API routes (`/api/*`), webhook receivers, Turnstile verification, and Aura AI orchestration running in **Cloudflare Workers / Pages Functions** (`Hono` + TypeScript — sub-5ms cold starts!).

---

## 2. Primary Database, Auth & Vector Search: **Supabase vs. Neon Serverless Postgres**

| Dimension | **Supabase (Free Tier)** | **Neon Serverless Postgres (Free Tier)** |
| :--- | :--- | :--- |
| **Active Free Projects** | **2 active projects** per org. | **100 projects** on Free tier (with 10 branches/project + 6-hr instant PITR history). |
| **Database Storage & Network** | **500 MB** database storage; **1 GB** file storage; **5 GB/month** egress. | **1 GB** storage per project (20 GB total cap across account); **5 GB/month** public transfer. |
| **Serverless Functions / Compute** | **500,000** Edge Function invocations/month; **50,000 MAUs** Auth included. | **100 CU-hours/month** compute (~always-on small dev or bursts). |
| **`pgvector` Support (for Aura AI RAG)** | Native `vector` extension pre-packaged. | Native `pgvector` extension pre-packaged. |
| **Idle / Inactivity Policy (CRITICAL)** | **Pauses after 7 consecutive days of inactivity** — API & DB freeze until manual resume in dashboard! | **Scales compute to zero after 5 minutes of inactivity** and **auto-wakes automatically in <500ms** on the next SQL query (never manually locked!). |
| **Upgrade Trigger** | Exceeding 500 MB DB / 5 GB egress, or needing zero-pause SLA -> **Supabase Pro ($25/mo)**. | Exceeding 1 GB DB or 100 CU-hrs/mo -> **Neon Launch (~$19/mo usage-based)**. |

**Pragmatic Recommendation for Arch Computing:**
- **Option A (Recommended Primary for Pure Backend/API):** Use **Neon Free Tier** as the primary marketing/CRM + Aura AI `pgvector` database connected cleanly over HTTPS `@neondatabase/serverless` WebSocket/HTTP fetch driver directly inside **Cloudflare Workers**. Why? **Zero 7-day manual pause failure risk**, instant git-like branching (`staging` vs `production` branches), `1 GB` storage (2x Supabase Free), and sub-second auto-wake.
- **Option B (If Kept on Existing Supabase Project):** Since `src/utils/supabaseClient.ts` and `supabase/` already exist, we *can* deploy on Supabase Free **if** our Cloudflare Cron Trigger hits a lightweight `SELECT 1` keepalive every 48 hours *and* our Uptime monitor hits `/api/health` every 3–5 minutes (which keeps Supabase permanently active!). However, **zero frontend keys should perform unauthenticated direct table writes** — all writes still route through our Cloudflare Worker using `SUPABASE_SERVICE_ROLE_KEY` or a strict RPC, keeping Supabase Auth/Storage optional until Client Portal v2 launches.

---

## 3. Transactional & Inbound Domain Email: **Resend + Cloudflare Email Routing**

Our current brand config uses `archcomputing3@gmail.com`. Moving to custom `@archcomputing.ug` (or `.com`) addresses builds immediate institutional credibility at **$0/month**:

1. **Inbound Routing (Free Forever): Cloudflare Email Routing**
   - **Quotas (2026):** **Free** on any Cloudflare-managed DNS zone; **200 custom addresses/rules**, **200 destination addresses**, **25 MiB max attachment/message size**.
   - **Setup:** Route `hello@`, `support@`, `projects@`, `security@`, and `dpo@` either directly to your verified Gmail (`archcomputing3@gmail.com`) **OR** trigger an **Email Worker** that parses incoming client replies, stores them into the unified Aura AI `messages` table, and optionally forwards a copy to founder Gmail.
   - **Important Caveat:** Cloudflare’s native *Email Sending* inside Workers Free can **only send to verified destination addresses** (you cannot send outbound replies to arbitrary buyers from a free Worker directly). Therefore, **always route outbound transactional & AI reply emails through Resend**.
2. **Outbound + Programmatic Email: Resend (Free Tier)**
   - **Quotas (2026):** **3,000 emails/month**, capped at **100 emails/day** (UTC day; counts **combined** outbound sent + Resend inbound received; multiple `To`/`CC`/`BCC` count separately; **no overages** — hard `429` block at 100/day). Up to **3 verified custom domains**, **3 inboxes**, and **1,000 Marketing Contacts** with unlimited broadcasts.
   - **DNS Hardening in Cloudflare (Grey-Cloud `DNS Only`):**
     - **SPF TXT:** `v=spf1 include:_spf.resend.com ~all`
     - **DKIM CNAME/TXT:** Resend-generated `resend._domainkey` keys (cryptographic signing)
     - **DMARC TXT (`_dmarc`):** Start at `v=DMARC1; p=none; rua=mailto:dmarc@archcomputing...; pct=100`, then tighten to `p=quarantine` -> `p=reject` once confirmed in Gmail/Outlook!
   - **Upgrade Trigger:** >100 transactional emails/day or >3,000/month -> **Resend Pro ($20/mo)**.

---

## 4. Official WhatsApp Business Cloud API (+256 Uganda Setup & Pricing)

Many Ugandan businesses run WhatsApp manually on a phone, which blocks team routing, audit logging, and automated Aura AI responses. Meta’s official **WhatsApp Business Cloud API** integrates cleanly for near-zero cost:

### Verified 2026 Uganda (+256 / "Rest of Africa") Pricing & Free Tier
- **No monthly Meta API subscription fee** (connect directly from our Cloudflare Worker to `graph.facebook.com` — avoid middleman SaaS BSP markups like Wati/Twilio!).
- **Inbound user messages:** Always **$0.00 (Free)**.
- **Free Service Tier:** First **1,000 free-form service replies per phone number per month are $0.00** inside the 24-hour customer service window.
- **Click-to-WhatsApp Free Entry Points:** **72-hour free messaging window** when leads click Meta ads or Page buttons.
- **Post-Free-Tier Per-Message Rates (`+256` Rest of Africa):**
  - Service reply (after 1,000/mo): **$0.0040** / message (~UGX 15)
  - Utility / Appointment / Invoice confirmation template: **$0.0040** / message
  - Authentication OTP template: **$0.0040** / message
  - Marketing broadcast template: **$0.0225** / message

### Uganda Registration & Verification Checklist (`+256` Dedicated Number)
1. **Dedicated `+256` SIM/Number:** Must **NOT** currently have an active consumer WhatsApp or WhatsApp Business App account (delete in-app account first if reusing an old number; otherwise keep `+256 762 336 559` as founder personal/direct fallback and register a dedicated API line, or migrate carefully). Must receive SMS or Voice OTP during registration.
2. **Meta Business Portfolio Verification:** Submit URSB Certificate of Incorporation / Trading License + URA TIN or Utility Bill (`Umeme`/`NWSC`). Legal business name & physical Mukono/Kampala address must match character-for-character across documents, Meta Portfolio, and footer.
3. **API Activation:** Create App in `developers.facebook.com`, attach WhatsApp product, link System User Permanent Access Token, set Two-Step PIN, and call `POST /v21.0/{PHONE_NUMBER_ID}/register`.
4. **Webhook Endpoint:** Point Meta App Webhooks to `https://api.archcomputing.../webhooks/whatsapp` with `VERIFY_TOKEN` handshake (`GET`) and mandatory `X-Hub-Signature-256` HMAC validation (`POST`).

---

## 5. Bot Protection, Rate Limiting, Error Tracking, Analytics & Uptime Status

| Layer | Recommended Zero-Cost Service | 2026 Verified Free-Tier Quotas & Hard Limits | Enterprise Value |
| :--- | :--- | :--- | :--- |
| **Bot Defense** | **Cloudflare Turnstile** | **Unlimited challenges** in Managed mode; up to **20 widgets**, **10 hostnames/widget**, 7-day analytics. Zero user puzzles in ~95% of visits. | Blocks spam bots on `/contact`, newsletter, and `/api/aura/chat` without hurting mobile UX or privacy. |
| **Rate Limiting** | **Upstash Redis** (`@upstash/ratelimit`) | **500,000 commands/month**, **256 MB** storage, **10–200 GB** bandwidth via HTTP REST (native to Cloudflare Workers, zero TCP pool exhaustion!). | Enforces strict IP + session sliding-window limits (e.g., 5 form submits/10 min, 15 AI chat msgs/hr) before touching Gemini or Resend quotas. |
| **Error Tracking** | **Sentry (Developer Plan)** | **5,000 errors/month**, **5M spans / 10k transactions**, **50 session replays/mo**, **5 GB logs**, **30-day retention**, 1 seat. | Immediate stack traces for React runtime errors and Worker API exceptions (`RouteErrorBoundary` telemetry). |
| **Privacy Analytics** | **Cloudflare Web Analytics** | **Completely free**, **unlimited zones** when DNS-proxied through Cloudflare (10 sites JS-only), **0 cookies**, **0 localStorage**, 7d unsampled / 6mo sampled. | Preserves our exact **"0 Ad Pixels · Zero Surveillance"** badge while giving founders real traffic, Core Web Vitals, and Ugandan 3G/4G LCP metrics. |
| **Public Status Page** | **Better Stack** *(or UptimeRobot)* | **Better Stack:** **10 monitors @ 3-min intervals**, **custom domain** (`status.archcomputing...`) **supported free**, 3-day log retention.<br>**UptimeRobot:** **50 monitors @ 5-min intervals**, free status page (custom domain requires paid ~$7+/mo). | **Better Stack wins** for custom-domain status page (`status.archcomputing...`) — huge trust signal on RFP & `/trust` evaluations! |

---

## 6. Consolidated Monthly Cost Summary (Launch Day -> Growth)

| Stack Component | Day-1 Cost | Capacity Covered Free | First Upgrade Trigger & Cost |
| :--- | :---: | :--- | :--- |
| **Cloudflare Pages + Workers + DNS + Turnstile + Web Analytics** | **$0/mo** | Unlimited static traffic + 100k API req/day + WAF | `$5/mo` Workers Paid (heavy CPU / >100k req/day) |
| **Neon Serverless Postgres** *(or Supabase w/ keepalive)* | **$0/mo** | 1 GB DB + `pgvector` + 100 CU-hrs/mo (zero idle pause) | `$19/mo` Neon Launch (or `$25/mo` Supabase Pro) |
| **Resend + Cloudflare Email Routing** | **$0/mo** | 3,000 emails/mo (100/day) + 200 domain routing rules | `$20/mo` Resend Pro (>100/day) |
| **Meta WhatsApp Business Cloud API** | **$0/mo** | 1,000 service messages/mo + all inbound messages | `$0.0040/msg` (~15 UGX) past 1,000 replies/mo |
| **Upstash Redis + Sentry + Better Stack** | **$0/mo** | 500k rate-limit ops + 5k errors/mo + 10 uptime monitors | Usage-based / `$24–29/mo` team tiers |
| **Google Gemini API (`2.5-flash` / `flash-lite` / `embedding-001`)** | **$0/mo** | 10–15 RPM, 500–1,500 RPD chat + 1,000 RPD embeddings | Tier 1 Pay-As-You-Go billing when enterprise volume or strict zero-training SLA needed |
| **TOTAL DAY-1 INFRASTRUCTURE BILL** | **$0 / month** | Supports ~10,000+ monthly visitors, hundreds of leads, and active Aura AI concierge | Scales smoothly under ~$5–$25/mo only when revenue-generating demand arrives |
