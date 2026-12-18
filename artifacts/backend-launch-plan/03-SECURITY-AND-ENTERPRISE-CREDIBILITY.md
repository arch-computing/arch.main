# 03 — Defense-in-Depth Security & Enterprise Credibility Blueprint

> **Benchmarks:** Google Cloud / Antigravity Trust Model · Cloudflare Edge Security · Linear Trust Center · Stripe Security & Payment Hygiene · Aristek Systems AI Governance · Hurain Delivery Assurance.  
> **Legal Jurisdiction:** Uganda Data Protection and Privacy Act, 2019 (Cap. 97) & 2021 Regulations (PDPO / NITA-U) + EU/UK GDPR alignment.

---

## 1. Benchmark Insights Adapted for a Lean Engineering Studio

Enterprise buyers (banks, hospitals, universities, NGOs, international founders) do not expect a 5-person studio to buy $50k SOC 2 compliance tooling on Day 1—they look for **verifiable architectural discipline** and **zero amateur negligence**:

| Enterprise Benchmark | What They Prove Publicly | Concrete Zero-Cost Equivalent for Arch Computing |
| :--- | :--- | :--- |
| **Google Cloud / Antigravity** | Clear consumer vs. enterprise AI data boundaries, defense-in-depth, RFC 9116 `security.txt`, live status dashboard | Publish `/trust` detailing exact encryption, zero public-AI training commitment, `/.well-known/security.txt`, and `status.archcomputing...` |
| **Linear** | Explicit Sub-Processor list, concise Data Processing terms, clear vulnerability disclosure contact, zero bloated dark-pattern banners | Expand [policies.tsx](file:///home/hassan-hatim/arch.main/src/app/components/policies.tsx) with exact infrastructure sub-processors (Cloudflare, Neon/Supabase, Resend, Google Cloud/Gemini, Meta) + live DSR form |
| **Stripe** | Strict HTTPS/HSTS, webhook HMAC verification (`Stripe-Signature`), strict input validation, zero unisolated sensitive data | Enforce HSTS + CSP headers at edge, timing-safe HMAC-SHA256 verification on Meta/Resend webhooks, `zod` schema validation on every endpoint, zero raw MoMo/Card secrets in frontend or LLM logs |
| **Aristek Systems** | Human-in-the-loop gates, RBAC + RLS tenant isolation, EU AI Act / GDPR transparency | Live interactive Aura AI governance (`READ_ONLY` RAG + human escalation), PostgreSQL Row-Level Security policies, AI disclosure banner |

---

## 2. Layer 1 — Edge & HTTP Hardening (`public/_headers` + Worker Middleware)

Replace the current headerless [vercel.json](file:///home/hassan-hatim/arch.main/vercel.json) deployment with strict Cloudflare Pages response headers (`public/_headers`):

```text
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; media-src 'self'; connect-src 'self' https://challenges.cloudflare.com https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;

/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=86400
```

> **CSP Note:** Because our Vite CSS bundle is single-file (`cssCodeSplit: false`) and Google Fonts are loaded asynchronously via `fonts.googleapis.com`, the CSP above tightly restricts `script-src` exclusively to `'self'`, Cloudflare Turnstile, and Cloudflare Web Analytics—neutralizing XSS payload injection even if a third-party dependency misbehaves. *(Before enforcing, test once with `Content-Security-Policy-Report-Only` to confirm zero inline-script violations from Framer Motion / Tailwind / Turnstile).*

### Lock Down CORS (Fixing `supabase/functions/server/index.tsx`)
Currently `supabase/functions/server/index.tsx` uses `origin: "*"`. All Workers/Edge APIs must validate exact origins:
```ts
const ALLOWED_ORIGINS = new Set([
  "https://archcomputing.ug",
  "https://www.archcomputing.ug",
  "http://localhost:5173", // dev only via env flag
]);
```

---

## 3. Layer 2 — RFC 9116 `security.txt` (`public/.well-known/security.txt`)

Publish at `https://archcomputing.../.well-known/security.txt` (used by Google, Stripe, and Cloudflare):

```text
# Arch Computing Vulnerability Disclosure Policy (RFC 9116)
Contact: mailto:security@archcomputing.ug
Expires: 2027-12-31T23:59:00.000Z
Preferred-Languages: en
Canonical: https://archcomputing.ug/.well-known/security.txt
Policy: https://archcomputing.ug/trust#vulnerability-disclosure
```

*(Never allow `Expires` to lapse—renew annually alongside PDPO registration renewal).*

---

## 4. Layer 3 — API Gateway, Validation & Webhook Cryptography

Every `/api/*` route runs through a mandatory 5-step security pipeline in our Cloudflare Worker (`Hono`):

1. **Upstash Sliding-Window Rate Limiter:**
   - `/api/leads`: `5 requests / 10 min` per `CF-Connecting-IP` (hashed before DB logging).
   - `/api/subscribe` & `/api/privacy/dsr`: `3 requests / 10 min` per IP.
   - `/api/aura/chat`: `15 messages / hour` per IP + `40 / day` ceiling + emergency global daily token circuit breaker.
2. **Cloudflare Turnstile Server Verification:**
   - Every form submission or chat session initiation submits `cf-turnstile-response`.
   - Worker calls `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `TURNSTILE_SECRET_KEY` and asserts `outcome.success === true`.
3. **Strict `zod` Schema Validation & Length Bounds:**
   - Reject unknown keys (`.strict()`), trim strings, cap field lengths (`brief <= 2500 chars`, `email <= 160 chars`, reject CRLF header injection in email names/subjects).
   - Store a clean `metadata` JSON object without rendering unescaped user HTML into admin dashboards or outbound email templates (React Email escapes JSX props automatically).
4. **Cryptographic Webhook Verification (Timing-Safe HMAC):**
   - **Meta WhatsApp Cloud API (`POST /webhooks/whatsapp`):** Compute HMAC-SHA256 of raw request body using `META_APP_SECRET`, compare against `X-Hub-Signature-256` (`sha256=<hex>`) using `crypto.subtle.verify` / constant-time buffer comparison. Reject `401` on mismatch *before* parsing JSON.
   - **Resend / Svix Webhooks (`POST /webhooks/email`):** Verify `svix-id`, `svix-timestamp` (5-minute replay window), and `svix-signature` HMAC against `RESEND_WEBHOOK_SECRET`.
5. **Secret Hygiene & Zero Client Exposure:**
   - Frontend bundle contains **ZERO** database write secrets (`GEMINI_API_KEY`, `RESEND_API_KEY`, `META_ACCESS_TOKEN`, `META_APP_SECRET`, `NEON_DATABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `UPSTASH_REDIS_REST_TOKEN`, `TURNSTILE_SECRET_KEY` live **exclusively** in encrypted Cloudflare Worker Secrets!).

---

## 5. Layer 4 — Database Schema & PostgreSQL Row-Level Security (RLS)

Fixing the current permissive `00000_create_contacts.sql` vulnerability:

- **Default-Deny Public RLS:** Enable RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) on **all** tables (`leads`, `newsletter_subscribers`, `support_tickets`, `conversations`, `messages`, `audit_events`, `dsr_requests`) and create **ZERO public `anon` `SELECT` or unrestricted `INSERT` policies** for sensitive tables. All public intake happens exclusively via the Cloudflare Worker connecting with server credentials after Turnstile + Zod + Rate-Limit verification.
- **PII Minimization & Hash Hygiene:**
  - Store `ip_hash = SHA256(ip + daily_rotating_salt)` instead of raw visitor IP addresses in rate-limit/audit logs (Uganda DPPA 2019 & GDPR alignment).
  - Never persist sensitive client attachments inside public `kv_store` tables.
- **Immutable Audit Trail (`audit_events`):** Record actor (`system`, `aura_agent`, `founder:<id>`), event type (`lead.created`, `dsr.exported`, `aura.escalated`, `lead.brief_emailed`), target ID, timestamp, and non-PII summary.

---

## 6. Layer 5 — Uganda DPPA 2019 Compliance & Enterprise Credibility Features to Build Tomorrow

Your legal foundation in [policies.tsx](file:///home/hassan-hatim/arch.main/src/app/components/policies.tsx) is already strong. Complete institutional readiness with **4 high-signal deliverables**:

1. **Live Trust & Security Posture Page (`/trust` or `/security`):**
   - Mirrors Linear & Google Cloud Trust Centers cleanly in Arch Computing’s warm-editorial system:
     - **Architecture Controls:** Edge TLS 1.3 + HSTS, CSP, RBAC + PostgreSQL RLS, Timing-Safe HMAC webhooks, Zero client secrets.
     - **Uganda DPPA 2019 (Cap. 97) & GDPR:** Explains Controller vs. Processor separation (e.g., for Smart Report Engine schools), named Sub-Processor Registry (`Cloudflare`, `Neon/Supabase`, `Resend`, `Google Gemini`, `Meta WhatsApp Cloud API`), and **72-hour breach reporting workflow** (PDPO Form 7).
     - **Client Ownership Guarantee:** Signed IP assignment, Git repository handover, and database export portability on milestone completion.
     - **Live Infrastructure Health Card:** Embeds status link (`https://status.archcomputing...`) powered by Better Stack free tier.
2. **Data Processing Agreement (DPA) & Sub-Processor Appendix (`/legal/dpa` or `/trust#dpa`):**
   - Procurement teams at NGOs, clinics, and schools frequently require a downloadable/print-ready DPA summary before signing SOWs.
3. **Working Self-Serve Data Subject Request (DSR) Flow (`POST /api/privacy/dsr`):**
   - Embedded inside `/legal/privacy` and `/trust` allowing anyone to submit an Access / Correction / Erasure request with email OTP verification and tracked ticket ID (directly satisfies Part IV/Section 24–28 of Uganda DPPA 2019 & Art. 15–17 GDPR).
4. **Founder Governance Action Items (Legal/Admin Tomorrow Morning):**
   - Confirm or complete annual **PDPO Data Collector / Controller / Processor registration** at `https://www.pdpo.go.ug` and designate a compliance contact email (`dpo@archcomputing...`).
   - Add downloadable branded **PDF / HTML Scoping Dossier** attached/linked inside the Resend confirmation email triggered whenever a buyer submits `/contact` — turning every website inquiry into an immediate showcase of Arch Computing’s engineering craft.
