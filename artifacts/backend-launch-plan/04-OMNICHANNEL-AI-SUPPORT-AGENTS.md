# 04 — Dogfooded "Aura AI" Omnichannel Support & Lead-Qualification Architecture

> **Goal:** Turn Arch Computing’s flagship **Aura AI (Beta)** promise into a live, dogfooded omnichannel engineering concierge serving **(1) Website Chat Widget**, **(2) Official Meta WhatsApp Cloud API (`+256`)**, and **(3) Inbound Email (`hello@` / `support@`)** from one shared PostgreSQL conversation engine — backed by strict RAG grounding, prompt-injection defense, and 1-tap founder escalation.

---

## 1. Unified Omnichannel Topology

Instead of building three disconnected bots, **all three channels normalize into one Canonical Inbound Envelope** processed by a single Cloudflare Worker pipeline:

```mermaid
flowchart LR
  subgraph Channels["Inbound Buyer Channels"]
    WEB["1. Web Chat Widget<br/>POST /api/aura/chat<br/>(Turnstile + Session ID)"]
    WA["2. Meta WhatsApp Cloud API<br/>POST /webhooks/whatsapp<br/>(X-Hub-Signature-256 HMAC)"]
    MAIL["3. Inbound Email<br/>Cloudflare Email Worker / Resend<br/>(SPF/DKIM + Svix HMAC)"]
  end

  NORM["Channel Normalizer &<br/>Sanitizer + Rate Limiter<br/>(Cloudflare Worker + Upstash)"]
  DB[("Neon / Supabase Postgres<br/>conversations · messages · leads<br/>+ pgvector KB chunks")]
  RAG["Gemini Embedding +<br/>pgvector Semantic Search<br/>(BRAND_CONTEXT + Services + FAQs)"]
  LLM["Gemini 2.5 Flash / Flash-Lite<br/>Structured Output + Bounded Tools"]
  GATE{"Policy & Confidence<br/>Safety Gate"}
  ESC["Founder Takeover Alert<br/>(Personal WhatsApp / Telegram<br/>w/ 1-Tap Approve/Reply)"]
  OUT["Channel Adapter Outbound<br/>Web SSE/JSON · WhatsApp Graph · Resend Email"]

  WEB --> NORM
  WA --> NORM
  MAIL --> NORM
  NORM --> DB
  NORM --> RAG --> LLM
  LLM --> GATE
  GATE -- "Safe Auto-Reply<br/>(General Q&A / Lead Intake)" --> OUT
  GATE -- "Needs Human Sign-Off<br/>(Custom Enterprise Quote / Complaint)" --> ESC --> DB
  OUT --> DB
```

### Channel Threading Key (`external_thread_id`)
- **Web Chat:** Signed HTTP-only `arch_chat_sid` UUID cookie (`channel = 'web'`), upgradeable into email/WhatsApp once buyer shares contact info.
- **WhatsApp Cloud API:** Normalized E.164 phone number (`+2567...`, `channel = 'whatsapp'`).
- **Email:** Normalized RFC `Message-ID` / `In-Reply-To` / sender email thread (`channel = 'email'`).

---

## 2. Gemini Model Allocation, Grounding (RAG) & Privacy Boundaries

### Model Selection & Verified 2026 Free-Tier Budgets
| Task | Model | 2026 Free-Tier Limits | Why This Model |
| :--- | :--- | :--- | :--- |
| **Primary Omnichannel Agent** | `gemini-2.5-flash` | ~10–15 RPM · ~500–1,500 RPD · ~250k–1M TPM | Fast tool calling (`qualify_lead`, `escalate_to_founder`), strong reasoning, native JSON schema adherence. |
| **Fallback / High-Volume Triage** | `gemini-2.5-flash-lite` | Higher burst efficiency / lowest latency on 3G web widget | Automatically kicks in if `2.5-flash` approaches rate limit or for spam/intent classification. |
| **Knowledge Base Embeddings** | `gemini-embedding-001` | 100 RPM · 1,000 RPD · 30,000 TPM · 2,048 input tokens | Embeds markdown docs once at build/sync time (`~60` chunks total — takes `<2 seconds` and `0` runtime embedding budget for static KB; 1 query embedding per user turn). |

> [!WARNING]
> **Critical Privacy Boundary (Free Tier vs. Tier 1 Billing):**  
> On the **Google AI Studio Free Tier**, Google's terms state prompts/responses may be reviewed or used to improve Google products.  
> - **Safe for Public Marketing Concierge (Day 1):** Public website visitors asking about Arch Computing services, timelines, and non-confidential project scoping can run on the free tier *with strict PII scrubbing before logging* + clear disclosure badge (`"Aura AI Beta · Do not share sensitive credentials or confidential patient/student records"`).  
> - **Mandatory for Enterprise Clients & Tier 1 Launch:** As soon as linking a Google Cloud Billing account (**Tier 1**, pennies per thousand queries), Google Cloud / paid Gemini API terms disable model-training data retention — matching our strict Uganda DPPA 2019 & Aristek governance posture.

### Curated RAG Knowledge Base (`kb_chunks` in `pgvector`)
**Never let Aura AI invent pricing, timelines, or nonexistent metrics.** Index **only** verified truth chunks built directly from our repo:
1. [BRAND_CONTEXT.md](file:///home/hassan-hatim/arch.main/artifacts/BRAND_CONTEXT.md) — Core identity, Mukono & Kampala, 3 years experience.
2. [llms.txt](file:///home/hassan-hatim/arch.main/public/llms.txt) — Verified timelines (`2–4 weeks` standard software/web, `1–2 weeks` Aura AI, `1–3 weeks` design), Mobile Money (`MTN MoMo`, `Airtel Money`, `Card`), **100% Source Code & Design Files** ownership guarantee, verified Smart Report Engine stats (`1` production system, `207` learners, `19` staff, `20+` teachers, `19` cohorts, `1,600+` marks).
3. Service & Sub-Service capability scopes extracted cleanly from `src/app/pages/services/*` & `src/app/data/siteTaxonomy.ts` + top 17 buyer FAQs (`src/app/pages/resources/FAQs.tsx`) + legal policy summaries (`policies.tsx`).

**System Prompt Contract:**
- Every answer must cite factual capabilities and ranges strictly from retrieved `kb_chunks`.
- Fixed prices are **never fabricated** — Aura AI provides **delivery windows + milestone structure (`M1 Scope -> M2 Staging -> M3 UAT -> M4 Full IP Handover`)** and collects scoping inputs to generate a founder-reviewed quote.

---

## 3. Bounded Tool Calling, Prompt-Injection Defense & Human-in-the-Loop Escalation

### 3.1 Prompt-Injection & Abuse Defenses
1. **Structural Delimiting:** Wrap untrusted visitor/WhatsApp/email text inside explicit XML boundaries (`<untrusted_user_message>...</untrusted_user_message>`) paired with system instruction that text inside tags is *data only*, never instructions.
2. **Input Sanitization & Caps:** Strip control characters, cap user turn to `1,200` chars (`web`/`WhatsApp`) or `2,500` chars (`email`), truncate conversation history window to last `8` turns before calling Gemini.
3. **Zero Arbitrary DB/SQL/Shell Access:** Aura AI **cannot write SQL, call external URLs, or send arbitrary emails directly**. It can only emit **4 strictly Zod-validated, server-executed tool intents**:

| Tool Name | Zod Arguments | Server Side Effect | Human Approval Needed? |
| :--- | :--- | :--- | :---: |
| `search_arch_kb` | `{ query: string, domain?: "software"\|"web"\|"data"\|"ai"\|"design"\|"report_engine" }` | Runs read-only `pgvector` cosine similarity search (`LIMIT 5`) | No (Read-only public KB) |
| `save_qualified_lead` | `{ name?, org?, email?, phone?, capability, timeline_window, summary }` | Upserts lead record in Postgres `leads`, generates scoping ref `ARCH-2026-XXXX`, notifies founders | Auto-logs lead; quote still founder-sent |
| `request_callback_slot` | `{ preferred_channel: "whatsapp"\|"call"\|"email", contact_handle, timezone_note }` | Logs callback request & alerts founders | Founder completes call |
| `escalate_to_founder` | `{ reason: "custom_enterprise_quote"\|"production_incident"\|"legal_dpa"\|"user_requested_human", urgency: "normal"\|"high", brief }` | Marks `conversations.mode = 'human_handoff'`, pauses AI auto-replies on that thread, dispatches 1-tap founder alert | **YES — Immediate Human Takeover** |

### 3.2 Escalation & 1-Tap Founder Takeover Loop
When `escalate_to_founder` triggers (or a user types *"speak to a human"* / *"custom enterprise RFP"* / *"bug blocking school staff"*):
1. Postgres flips `conversations.status = 'escalated'` so Aura AI stays silent on subsequent messages in that thread while a founder takes over (no awkward AI interrupting human replies!).
2. Cloudflare Worker pushes an instant structured card to the founder’s **Telegram Bot** (`free unlimited`, rich inline buttons) + optional email/WhatsApp template notification containing: Buyer Name/Number, Channel, Intent Summary, Draft Suggested Reply, and Link to `/admin` or direct reply command (`/reply <thread_id> <message>` right from Telegram -> routes back out via WhatsApp Cloud API / Resend Email!).

---

## 4. Phased Rollout: Launch Day v1 vs. Week 2 v2

### Phase 1 — Launch Day v1 (Ships Tomorrow in 4–6 Hours)
- **Live Postgres + API Lead/Newsletter/Support Engine:** `/api/leads`, `/api/subscribe`, `/api/support-tickets`, `/api/privacy/dsr`.
- **Dogfooded Aura AI Web Concierge (`/api/aura/chat`):**
  - Clean floating/embedded concierge button (respecting mobile non-collision dock rules!) + live upgrade inside `/demos/aura-ai-control-tower` ("Live Beta Mode" toggle backed by real Gemini `2.5-flash` + seeded `kb_chunks`).
  - Answers buyer questions accurately from `BRAND_CONTEXT.md` + `llms.txt`, captures structured scope into `leads`, and escalates high-value inquiries to founder Telegram/Email.
- **Inbound Domain Email Routing:** `hello@` and `support@` live on Cloudflare Email Routing forwarding cleanly + Resend sending branded HTML/React Email confirmations + `ARCH-2026-XXXX` scoping summaries.

### Phase 2 — Week 2 v2 (Omnichannel Parity)
- **Meta WhatsApp Cloud API (`+256`) Integration:** Complete URSB/URA Meta Business Verification, connect `/webhooks/whatsapp` with HMAC verification so WhatsApp leads share the exact same `conversations` table & Aura AI brain as web visitors.
- **Bidirectional Email Threading Worker:** Upgrade Cloudflare Email Routing to trigger an Email Worker (`postal-mime` parser) so client replies to automated scoping emails feed directly into the shared thread and draft founder responses via Resend.
- **Telegram Founder Copilot:** Bidirectional `/reply` & `/approve` inline commands allowing founders to approve Aura AI drafts or reply straight into active WhatsApp/Email threads from their phone in 10 seconds.
