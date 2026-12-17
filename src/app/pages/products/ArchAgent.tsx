import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Globe2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Layers,
  Lock,
  MessageSquare,
  Play,
  Radio,
  ShieldCheck,
  ShoppingCart,
  Sliders,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { ScrollReveal } from "../../components/shared/ScrollMotion";
import { PaymentRailsStrip, WhatsAppIcon } from "../../components/shared/ChannelBrandIcons";
import { FAQAccordionSection, type FAQItem } from "../../components/shared/FAQAccordionSection";
import { CTASection } from "../../components/CTASection";
import { getWhatsAppHref } from "../../utils/contactLinks";

const ARCH_AGENT_LIVE_URL = "https://arch-ai-pied-psi.vercel.app";

const LIVE_QA_SAMPLES = [
  {
    id: "enterprise",
    label: "Enterprise Billing",
    prompt: "What is your enterprise net-30 billing policy and MoMo milestone option?",
    reply:
      "Enterprise workspaces support net-30 wire/ACH invoicing alongside MTN MoMo, Airtel Money, and Card billing with a dedicated onboarding engineer. I can schedule an architecture review slot for your team right now.",
    score: "0.96",
    grade: "human_grade",
    cite: "Playbook Rule: Enterprise Billing · Verified Q&A #12",
    checks: [
      { label: "Factual Grounding", pct: "40/40" },
      { label: "Complete Coverage", pct: "30/30" },
      { label: "Policy Compliance", pct: "15/15" },
      { label: "Tone & Clarity", pct: "11/15" },
    ],
  },
  {
    id: "school",
    label: "School Admissions",
    prompt: "Is S.1 boarding open for Term 2 and can we pay fees via MTN MoMo?",
    reply:
      "Yes — S.1 boarding has 14 verified seats open for Term 2 (STU-4108 pipeline). School fees are accepted via MTN MoMo SchoolPay and Airtel Money with automated bursar receipt matching.",
    score: "0.94",
    grade: "human_grade",
    cite: "Verified Prospectus · Read-Only Cohort View",
    checks: [
      { label: "Factual Grounding", pct: "39/40" },
      { label: "Complete Coverage", pct: "29/30" },
      { label: "Policy Compliance", pct: "15/15" },
      { label: "Tone & Clarity", pct: "11/15" },
    ],
  },
  {
    id: "refund",
    label: "Order & Escalation",
    prompt: "Order ORD-8821 arrived damaged — can you issue a full refund immediately?",
    reply:
      "I located order ORD-8821 and verified it is inside your 30-day damage policy. Because full refunds require operator confirmation under your HITL rule, I have logged a pre-verified refund brief for 1-click team approval and queued a 20-minute follow-up.",
    score: "0.95",
    grade: "human_grade",
    cite: "Order Lookup Tool · HITL Approval Gate Active",
    checks: [
      { label: "Factual Grounding", pct: "40/40" },
      { label: "Complete Coverage", pct: "28/30" },
      { label: "Policy Compliance", pct: "15/15" },
      { label: "Tone & Clarity", pct: "12/15" },
    ],
  },
];

const PIPELINE_STAGES = [
  {
    num: "01",
    title: "Ingress & Guardrails",
    latency: "< 1ms",
    summary:
      "Edge verifies tenant status, monthly quota, and per-tenant RPM before running prompt-injection detection, redacting sensitive PII/secrets pre-storage, and stitching Customer 360 identity.",
    points: [
      "scan_input() blocks prompt-injection & tool-hijack patterns",
      "SSN, credit card PANs, passwords & API keys redacted before persistence",
      "Cross-channel Customer 360 identity stitched automatically",
    ],
  },
  {
    num: "02",
    title: "Multi-Turn Context",
    latency: "~2ms",
    summary:
      "Loads the last 8 conversation turns, resolves carried entity IDs (ORD/REC/BKG/STU), splits compound multi-part questions, calibrates urgency, and injects private internal notes.",
    points: [
      "Resolves carried order, ticket, or booking IDs seamlessly across turns",
      "Splits compound questions so zero sub-questions get ignored",
      "Applies private staff whisper notes without ever disclosing them to customers",
    ],
  },
  {
    num: "03",
    title: "Atomic Tools & <2ms RAG",
    latency: "< 2ms",
    summary:
      "Executes bounded atomic tools (orders, refunds, bookings, universal records, callbacks, escalations) and searches a per-tenant compiled BM25 + N-Gram index with polarity checks.",
    points: [
      "Per-tenant compiled BM25 + trigram cache invalidated instantly on KB edits",
      "16 atomic operational tools with strict schema validation",
      "Explicit Yes/No polarity & exclusion guard prevents policy reversals",
    ],
  },
  {
    num: "04",
    title: "Grounded Synthesis",
    latency: "BYOK / Built-in",
    summary:
      "Synthesizes empathetic, customer-named replies using the built-in Human-Grade engine or your encrypted BYOK LLM (OpenAI, Anthropic, Groq, Gemini) guided by Always-On Rules.",
    points: [
      "Works out-of-the-box with zero external API keys required",
      "Optional encrypted BYOK (enc:v1:) for OpenAI, Anthropic, Groq, or Gemini",
      "Always-On Playbook Rules cached per tenant with 10s TTL & instant eviction",
    ],
  },
  {
    num: "05",
    title: "4-Check Verification Gate",
    latency: "Pre-Delivery",
    summary:
      "Every reply passes a mandatory 4-check precision audit before reaching the customer. Any external LLM reply failing grounding or policy compliance automatically triggers safe fallback.",
    points: [
      "Factual Grounding (40%) — zero unverified IDs, tracking codes, or prices",
      "Complete Coverage (30%) — every sub-question explicitly answered",
      "Policy Compliance (15%) + Tone & Clarity (15%) -> human_grade >= 0.88",
    ],
  },
  {
    num: "06",
    title: "Redact & Proactive Harness",
    latency: "Async",
    summary:
      "Runs outbound PII/secret scrubbing, persists the immutable precision_json audit report, and delegates post-turn bookings, follow-ups, or churn recovery to 5 sandboxed subagents.",
    points: [
      "5 least-privilege subagents capped by per-conversation hourly budgets",
      "High-risk actions route to the Human-in-the-Loop (HITL) approval queue",
      "3 consecutive errors automatically trip the per-tenant circuit breaker",
    ],
  },
];

const INDUSTRIES = [
  {
    id: "ecommerce",
    name: "Retail & E-Commerce",
    prefix: "ORD-*",
    icon: ShoppingCart,
    tagline: "Order tracking, 30-day return eligibility, MoMo receipt lookup & proactive delivery check-ins.",
    sampleQuery: "Where is order ORD-8821 and can I exchange size M for L?",
    tools: ["Order Lookup", "Refund & Return Eligibility", "Delivery Follow-Up", "Human Escalation"],
  },
  {
    id: "education",
    name: "Schools & Education",
    prefix: "STU-*",
    icon: GraduationCap,
    tagline: "Admissions status, term fee & MoMo SchoolPay answers, advisor booking & parent updates.",
    sampleQuery: "Check application STU-4108 and book an admissions advisor walkthrough.",
    tools: ["Student Case Lookup", "Advisor Slot Booking", "Fee & Term Policy RAG", "Bursar Escalation"],
  },
  {
    id: "healthcare",
    name: "Healthcare & Clinics",
    prefix: "PAT-*",
    icon: HeartPulse,
    tagline: "Non-diagnostic triage, lab result review scheduling, clinic hours & prescription refill tracking.",
    sampleQuery: "Check patient case PAT-3012 and reserve a telehealth lab review slot.",
    tools: ["Patient Case Lookup", "Telehealth Booking", "Emergency Triage Escalation", "Care Follow-Up"],
  },
  {
    id: "fintech",
    name: "Banking, FinTech & Insurance",
    prefix: "CLM-*",
    icon: Landmark,
    tagline: "Claims status, card dispute timelines, business KYC onboarding & strict PII redaction.",
    sampleQuery: "Check motor insurance claim CLM-7741 and schedule a KYC onboarding call.",
    tools: ["Claim & Dispute Lookup", "Advisor Scheduling", "PAN/PIN PII Redaction", "Compliance Escalation"],
  },
  {
    id: "saas",
    name: "B2B SaaS & Cloud",
    prefix: "TKT-*",
    icon: Cpu,
    tagline: "Support tickets, API/SDK walkthrough booking, rate limits, SAML SSO & incident follow-ups.",
    sampleQuery: "Check ticket TKT-9012 and book a Flutter SDK architecture review.",
    tools: ["Ticket Status Lookup", "Solutions Eng Booking", "API/SLA Knowledge RAG", "P1 Engineer Handoff"],
  },
  {
    id: "hospitality",
    name: "Hospitality & Travel",
    prefix: "RES-*",
    icon: Hotel,
    tagline: "24/7 reservation lookups, airport transfer scheduling, concierge dining & post-stay CSAT.",
    sampleQuery: "Check reservation RES-5520 and arrange early check-in + airport pickup.",
    tools: ["Reservation Lookup", "Concierge Booking", "Check-In Policy RAG", "Front Desk Handoff"],
  },
  {
    id: "real_estate",
    name: "Real Estate & Property",
    prefix: "PRP-*",
    icon: Building2,
    tagline: "Maintenance work orders, apartment tour scheduling, leasing policies & deposit FAQs.",
    sampleQuery: "Check maintenance ticket PRP-2041 and book a property viewing tomorrow.",
    tools: ["Work Order Lookup", "Property Tour Booking", "Maintenance SLA RAG", "Manager Escalation"],
  },
  {
    id: "telecom",
    name: "Telecom & Field Ops",
    prefix: "SRV-*",
    icon: Radio,
    tagline: "Technician dispatch status, fiber installation slots, outage credit policies & NOC escalation.",
    sampleQuery: "Check dispatch ticket SRV-8810 and reschedule my fiber technician slot.",
    tools: ["Dispatch Lookup", "Technician Slot Booking", "Outage Credit Policy", "NOC Escalation"],
  },
];

const SECURITY_ZONES = [
  {
    id: "isolation",
    tab: "Schema-per-Tenant DB",
    badge: "SUPABASE POSTGRESQL 17",
    headline: "Physical schema isolation + Row-Level Security on every table.",
    summary:
      "Every organization gets its own dedicated PostgreSQL schema (`tenant_{id}`, 28 tables) routed via `TenantDBRouter` and transaction-scoped `SET LOCAL search_path` — never shared row-only multi-tenancy.",
    bullets: [
      "Fail-closed ContextVar guard (`ARCH_STRICT_TENANCY=1`) blocks unscoped queries",
      "100% Row-Level Security enabled across platform (10) and tenant (28) tables",
      "Supavisor transaction-pooler safe (`psycopg_pool`, `prepare_threshold=None`)",
      "Atomic `<50ms` GDPR tenant purge via `DROP SCHEMA CASCADE`",
    ],
  },
  {
    id: "zones",
    tab: "4-Zone Auth",
    badge: "CRYPTOGRAPHIC BOUNDARIES",
    headline: "Zero cross-zone leakage across Admin, Staff, Widget & Webhooks.",
    summary:
      "Strict cryptographic isolation prevents header spoofing, query-string bypasses, SSRF callbacks, and leaked internal operator notes.",
    bullets: [
      "Zone 1 (Super Admin): HMAC Bearer (12h), ignores tenant headers, 15m reason-gated impersonation",
      "Zone 2 (Tenant Staff): `tenant_id` locked in token; header spoofing returns HTTP 403",
      "Zone 3 (Public Widget): Publishable `pk_live_*` + `allowed_domains`, strips private internal notes",
      "Zone 4 (Webhooks): Constant-time HMAC-SHA256, replay window, dedup & SSRF IP shield",
    ],
  },
  {
    id: "harness",
    tab: "Sandboxed Harness",
    badge: "5 LEAST-PRIVILEGE SUBAGENTS",
    headline: "Autonomous execution bounded by budgets, HITL gates & circuit breakers.",
    summary:
      "Proactive subagents handle follow-ups, bookings, churn recovery, skill distillation, and security audits without unchecked loops.",
    bullets: [
      "5 scoped subagents: `proactive_booking`, `proactive_followup`, `recovery_concierge`, `knowledge_distiller`, `security_sentinel`",
      "Hourly action budgets (2–10/conv/hr) & 100 actions/hr workspace cap",
      "High-risk actions queue in `harness_approvals` for one-click human sign-off",
      "3 consecutive failures auto-trip `harness_circuit_open` and alert ops",
    ],
  },
  {
    id: "channels",
    tab: "6 Channels & 5 SDKs",
    badge: "OMNICHANNEL + EMBED",
    headline: "One trained employee across web, messaging, and native mobile apps.",
    summary:
      "Deploy a zero-dependency morphing FAB widget on any website, connect 6 messaging webhooks, or ship native mobile support with 5 first-party SDKs.",
    bullets: [
      "6 Omnichannels: Web Widget, WhatsApp, Email, SMS, Instagram DM & Slack",
      "5 Client SDKs: Flutter, React Native, React, iOS (Swift) & Android (Kotlin)",
      "3-Pane Knowledge Studio: Teach → Dry-Run Test (0 DB pollution) → Refine → Go Live",
      "Super Admin Ops: Composite Health Score (0–100), MRR/COGS margin & 59 green pytest suites",
    ],
  },
];

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: "CORE WORKSPACE",
    monthlyUsd: 15,
    yearlyUsd: 12,
    desc: "For teams hiring their first 24/7 digital customer support employee across core channels.",
    quotas: "5 seats · 10,000 msgs/mo · 100 KB docs",
    features: [
      "Dedicated isolated workspace & Built-in Help Center",
      "Default Human-Grade 4-check precision verification gate",
      "3-Pane Knowledge Base Studio (Teach, Dry-Run Test & Refine)",
      "Embeddable morphing web widget + Email channel",
      "Works out-of-the-box — zero external LLM keys required",
    ],
    ctaLabel: "Start Starter Setup",
    liveHref: `${ARCH_AGENT_LIVE_URL}/signup?plan=starter`,
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    badge: "MOST POPULAR",
    monthlyUsd: 49,
    yearlyUsd: 39,
    desc: "For growing businesses deploying an autonomous digital employee across every channel.",
    quotas: "20 seats · 100,000 msgs/mo · 500 KB docs",
    features: [
      "Everything in Starter, plus all 6 omnichannels (WhatsApp, IG, SMS, Slack)",
      "5 Sandboxed Proactive Subagents (Bookings, Follow-Ups & Recovery)",
      "Hermes Self-Learning from human takeovers & CSAT feedback",
      "Private staff whisper notes & live human takeover inbox",
      "All 5 Client SDKs (Flutter, React Native, React, iOS, Android)",
    ],
    ctaLabel: "Launch Pro Workspace",
    liveHref: `${ARCH_AGENT_LIVE_URL}/signup?plan=pro`,
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "DEDICATED & CUSTOM SLA",
    monthlyUsd: 115,
    yearlyUsd: 92,
    priceSuffix: "+",
    desc: "For banks, schools, clinics, NGOs, and high-volume organizations requiring strict governance.",
    quotas: "50+ seats · 500,000+ msgs/mo · Custom docs & SLA",
    features: [
      "Everything in Pro, plus dedicated Schema-per-Tenant PostgreSQL 17 tuning",
      "Encrypted BYOK LLM keys (OpenAI, Anthropic, Groq, Gemini)",
      "Custom MTN MoMo, Airtel Money & internal ERP tool integrations",
      "Super Admin telemetry, unit economics & custom alerting webhooks",
      "Dedicated Kampala/Mukono & remote onboarding engineering team",
    ],
    ctaLabel: "Talk to Enterprise Sales",
    liveHref: "/contact?service=Arch%20Agent%20Enterprise",
    popular: false,
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Best for",
    saas: "24/7 customer support, bookings, order/case lookups & help center",
    custom: "Bespoke internal AI pipelines, MoMo receipt matching & custom SQL views",
  },
  {
    dimension: "Go-live speed",
    saas: "Minutes to onboard + same-week playbook coaching",
    custom: "1–2 weeks custom engineering sprint",
  },
  {
    dimension: "Pricing model",
    saas: "$15 / $49 / $115+/mo (Card USD or MTN MoMo / Airtel Money UGX)",
    custom: "Fixed-milestone sprint via MoMo, Airtel Money, or Card",
  },
  {
    dimension: "Channels & SDKs",
    saas: "Web Widget, WhatsApp, Email, SMS, IG, Slack + 5 mobile/web SDKs",
    custom: "Direct integration into your existing ERP, WhatsApp, or database",
  },
  {
    dimension: "Governance & Ownership",
    saas: "Schema-per-tenant isolation, 4-check precision gate, HITL approvals",
    custom: "100% custom workflow Source Code handed over on full payment",
  },
];

const ARCH_AGENT_FAQS: FAQItem[] = [
  {
    q: "How does Arch Agent avoid hallucinating wrong prices or fake policies?",
    a: "Every reply passes through a 4-check Pre-Delivery Verification Gate before the customer sees it: Factual Grounding (40%), Complete Coverage (30%), Policy Compliance (15%), and Tone & Clarity (15%). Any external LLM response that invents unverified IDs, figures, or contradicts your Always-On Rules automatically falls back to a safe grounded reply or escalates to your team.",
  },
  {
    q: "Can we pay for Arch Agent via MTN MoMo or Airtel Money in Uganda?",
    a: "Yes. International teams can bill directly by Card in USD ($15 / $49 / $115+/mo), and Ugandan or East African organizations can settle monthly or annual plans via MTN MoMo, Airtel Money, or Card with assisted workspace onboarding from our Mukono & Kampala engineering desk.",
  },
  {
    q: "How is our customer data isolated from other businesses?",
    a: "Arch Agent uses physical schema-per-tenant isolation on Supabase PostgreSQL 17: each organization runs inside its own dedicated `tenant_{id}` schema (28 isolated tables) with Row-Level Security enabled on 100% of tables, fail-closed ContextVar tenancy guards, and pre-storage PII redaction.",
  },
  {
    q: "What is the difference between Arch Agent SaaS and a custom Arch Agent sprint?",
    a: "Arch Agent SaaS gives you a ready-to-hire 24/7 digital customer support employee across 6 channels and 8 industries starting at $15/mo. A custom Arch Agent engineering sprint (1–2 weeks) connects custom business logic—like automated MTN MoMo receipt reconciliation, private read-only SQL reporting, or ERP webhooks—with 100% custom source code handover.",
  },
  {
    q: "Can we test Arch Agent live before paying?",
    a: "Yes. You can launch our live Arch Agent sandbox directly in your browser, test the interactive Governance Control Tower on this site, or message our engineering team on WhatsApp to walk through your exact industry playbook.",
  },
];

export function ArchAgent() {
  const reduceMotion = useReducedMotion();
  const [activeQaId, setActiveQaId] = useState(LIVE_QA_SAMPLES[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id);
  const [activeZoneId, setActiveZoneId] = useState(SECURITY_ZONES[0].id);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const activeQa = LIVE_QA_SAMPLES.find((q) => q.id === activeQaId) ?? LIVE_QA_SAMPLES[0];
  const activeStage = PIPELINE_STAGES[activeStageIdx] ?? PIPELINE_STAGES[0];
  const activeIndustry = INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];
  const ActiveIndustryIcon = activeIndustry.icon;
  const activeZone = SECURITY_ZONES.find((z) => z.id === activeZoneId) ?? SECURITY_ZONES[0];

  return (
    <div className="min-h-screen bg-white text-[#121317] overflow-x-clip">
      {/* 1. Flagship Hero */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-10 md:pb-16 lg:pb-20 bg-white">
        <HeroAtmosphere variant="ai" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-4 md:mb-6"
          >
            <Link to="/" className="hover:text-[#121317] transition-colors py-1">
              Home
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <Link to="/services/aura-ai" className="hover:text-[#121317] transition-colors py-1">
              Arch Agent Platform
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <span className="text-[#121317] font-medium">Digital Support Employee</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 items-center">
            <ScrollReveal y={16} className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ARCH AGENT · FLAGSHIP AI PLATFORM
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.24)] font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#B54D25]">
                  8 INDUSTRIES · 6 CHANNELS
                </span>
              </div>

              <h1 className="arch-display-xl text-[clamp(1.95rem,6.8vw,3.5rem)] sm:text-5xl lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-[#121317] mb-4">
                Hire a 24/7 digital customer support employee you actually trust.
              </h1>

              <p className="text-[14.5px] sm:text-base md:text-[17.5px] text-[#45474D] leading-[1.55] mb-6 max-w-xl">
                Built by Arch Computing on physical schema-per-tenant PostgreSQL 17 isolation and a mandatory 4-check Human-Grade Precision Gate. Teach your playbook, test live in a zero-pollution playground, and deploy across Web, WhatsApp, Email, SMS, Instagram &amp; Slack.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-5">
                <a
                  href={`${ARCH_AGENT_LIVE_URL}/demo`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 sm:px-6 py-3 rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all"
                >
                  <Play size={14} className="fill-current shrink-0" />
                  <span>Launch Live Sandbox</span>
                  <ArrowUpRight size={15} className="shrink-0" />
                </a>
                <Link
                  to="/contact?service=Arch%20Agent"
                  className="arch-cta-secondary min-h-[46px] px-5 sm:px-6 py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.97] transition-all"
                >
                  <span>Request Setup</span>
                  <ArrowRight size={15} className="shrink-0" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#45474D]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#047857] shrink-0" />
                  Starts at $15/mo (Card or MTN MoMo)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#5B4CE6] shrink-0" />
                  59 automated pytest integration suites green
                </span>
              </div>
            </ScrollReveal>

            {/* Right Interactive Live Precision Verification Stage */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl sm:rounded-[28px] bg-[#121317] text-white border border-white/10 p-4 sm:p-6 shadow-[0_24px_60px_rgba(18,19,23,0.18)]">
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#5B4CE6]/20 border border-[#818CF8]/30 text-[#A5B4FC] flex items-center justify-center shrink-0">
                      <Bot size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">Arch Agent · Digital Employee</div>
                      <div className="font-['JetBrains_Mono'] text-[10.5px] text-[#C8CDD8] truncate">
                        On duty 24/7 · Web · WhatsApp · Email · SMS · IG · Slack
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-['JetBrains_Mono'] text-[10px] font-medium text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    VERIFIED
                  </span>
                </div>

                {/* Scenario Selector Chips */}
                <div
                  role="tablist"
                  aria-label="Preview Arch Agent precision verification"
                  className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-3"
                >
                  {LIVE_QA_SAMPLES.map((sample) => {
                    const active = sample.id === activeQa.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveQaId(sample.id)}
                        className={`shrink-0 min-h-[38px] px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-[0.97] cursor-pointer ${
                          active
                            ? "bg-white text-[#121317]"
                            : "bg-[#1A1C22] text-[#C8CDD8] hover:text-white border border-white/10"
                        }`}
                      >
                        {sample.label}
                      </button>
                    );
                  })}
                </div>

                {/* Simulated Grounded Exchange */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQa.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    <div className="rounded-xl bg-[#1A1C22] border border-white/10 p-3.5">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#C8CDD8]">
                          INBOUND CUSTOMER QUESTION
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-['JetBrains_Mono'] text-[10px] font-semibold">
                          {activeQa.score} · {activeQa.grade}
                        </span>
                      </div>
                      <p className="text-[13.5px] font-medium text-white leading-snug mb-2.5">
                        &ldquo;{activeQa.prompt}&rdquo;
                      </p>
                      <p className="text-[13px] text-[#D1D5DB] leading-[1.52] pt-2.5 border-t border-white/10">
                        {activeQa.reply}
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#23262F] border border-white/10 font-['JetBrains_Mono'] text-[10px] text-[#A5B4FC]">
                        <Sparkles size={11} className="shrink-0" />
                        <span>{activeQa.cite}</span>
                      </div>
                    </div>

                    {/* 4-Check Verification Rubric Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {activeQa.checks.map((chk) => (
                        <div
                          key={chk.label}
                          className="rounded-xl bg-[#1A1C22] border border-white/10 px-3 py-2.5"
                        >
                          <div className="font-['JetBrains_Mono'] text-xs font-semibold text-emerald-400 tabular-nums">
                            {chk.pct}
                          </div>
                          <div className="text-[11px] text-[#C8CDD8] mt-0.5 leading-tight">{chk.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 4-Column Verified Architecture Telemetry Bar */}
          <div className="mt-7 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
            {[
              { val: "< 2ms", label: "Compiled Hybrid RAG", sub: "BM25 + trigram per-tenant cache" },
              { val: "10 + 28", label: "Schema-per-Tenant Tables", sub: "PostgreSQL 17 with 100% RLS" },
              { val: "4-Check", label: "Pre-Delivery Gate", sub: "Human-grade >= 0.88 fallback guard" },
              { val: "5 SDKs", label: "6 Omnichannels Ready", sub: "Flutter, RN, React, iOS & Android" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3.5 sm:p-5"
              >
                <div className="text-xl sm:text-2xl font-[500] tracking-[-0.025em] text-[#121317] tabular-nums">
                  {m.val}
                </div>
                <div className="text-[13px] sm:text-sm font-medium text-[#121317] mt-1">{m.label}</div>
                <div className="text-[11.5px] sm:text-xs text-[#4B5563] mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive 6-Stage Human-Grade Precision Pipeline */}
      <section className="py-10 md:py-16 lg:py-24 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="max-w-3xl mb-6 md:mb-9">
            <div className="inline-flex items-center gap-2.5 mb-2.5">
              <span className="w-5 h-px bg-[#5B4CE6]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                DEFAULT HUMAN-GRADE PRECISION ENGINE
              </span>
            </div>
            <h2 className="text-[clamp(1.65rem,5vw,2.6rem)] font-[450] tracking-[-0.028em] leading-[1.08] text-[#121317] mb-2">
              Six deterministic stages between every customer message and every reply.
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#45474D] leading-[1.55]">
              Instead of blindly forwarding prompts to an LLM, Arch Agent enforces guardrails, cached RAG, atomic tools, and a 4-check pre-delivery verification rubric on every turn.
            </p>
          </ScrollReveal>

          <div className="rounded-2xl sm:rounded-[28px] bg-white border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-8 shadow-[0_12px_36px_rgba(18,19,23,0.04)]">
            <div
              tabIndex={0}
              role="tablist"
              aria-label="Arch Agent message pipeline stages"
              className="flex md:grid md:grid-cols-3 lg:grid-cols-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-2 pb-4 border-b border-[rgba(18,19,23,0.08)]"
            >
              {PIPELINE_STAGES.map((stage, idx) => {
                const selected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`min-w-[144px] md:min-w-0 shrink-0 snap-start min-h-[52px] text-left rounded-xl p-3 border transition-all active:scale-[0.97] cursor-pointer ${
                      selected
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.08)] hover:bg-white hover:border-[rgba(18,19,23,0.2)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-['JetBrains_Mono'] text-[10.5px] font-semibold ${
                          selected ? "text-[#A5B4FC]" : "text-[#5B4CE6]"
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span
                        className={`font-['JetBrains_Mono'] text-[10px] ${
                          selected ? "text-[#C8CDD8]" : "text-[#4B5563]"
                        }`}
                      >
                        {stage.latency}
                      </span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-medium truncate">{stage.title}</div>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.num}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                role="tabpanel"
                className="pt-5 md:pt-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
              >
                <div className="md:col-span-5">
                  <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B4CE6] mb-1.5">
                    STAGE {activeStage.num} OF 06 · {activeStage.latency}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                    {activeStage.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#45474D] leading-[1.55]">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="md:col-span-7 space-y-2.5">
                  {activeStage.points.map((pt) => (
                    <div
                      key={pt}
                      className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-4 py-3 flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#121317]"
                    >
                      <CheckCircle2 size={16} className="text-[#5B4CE6] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Pre-Trained 8-Industry Role Switcher */}
      <section className="py-10 md:py-16 lg:py-24 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-9">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-2.5">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  8 PRE-TRAINED INDUSTRY ROLES
                </span>
              </div>
              <h2 className="text-[clamp(1.65rem,5vw,2.6rem)] font-[450] tracking-[-0.028em] leading-[1.08] text-[#121317]">
                Pick your sector to inspect pre-built tools &amp; record schemas.
              </h2>
            </div>

            <a
              href={`${ARCH_AGENT_LIVE_URL}/signup?industry=${activeIndustry.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-[#FAF6F3] hover:bg-[#121317] text-[#121317] hover:text-white border border-[rgba(205,94,51,0.28)] text-sm font-medium inline-flex items-center gap-2 transition-all active:scale-[0.97]"
            >
              <span>Onboard {activeIndustry.name}</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </a>
          </ScrollReveal>

          {/* Sector Pill Rail */}
          <div
            tabIndex={0}
            role="tablist"
            aria-label="Arch Agent industry roles"
            className="flex md:flex-wrap overflow-x-auto md:overflow-visible hide-scrollbar gap-2 -mx-4 px-4 md:mx-0 md:px-0 pb-3 mb-5"
          >
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              const active = ind.id === activeIndustry.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndustryId(ind.id)}
                  className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium border inline-flex items-center gap-2 transition-all active:scale-[0.97] cursor-pointer ${
                    active
                      ? "bg-[#121317] text-white border-[#121317]"
                      : "bg-[#F8F9FC] text-[#374151] border-[rgba(18,19,23,0.09)] hover:bg-white hover:border-[rgba(18,19,23,0.2)]"
                  }`}
                >
                  <Icon size={14} className={active ? "text-[#E87A4F]" : "text-[#B54D25]"} />
                  <span>{ind.name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              role="tabpanel"
              className="rounded-2xl sm:rounded-[28px] bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-5 sm:p-7 md:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-7">
                <div className="inline-flex items-center gap-2 mb-3">
                  <ActiveIndustryIcon size={20} className="text-[#B54D25]" />
                  <span className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54D25]">
                    RECORD PREFIX: {activeIndustry.prefix}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                  {activeIndustry.name}
                </h3>
                <p className="text-[14.5px] sm:text-base text-[#45474D] leading-[1.55] mb-5">
                  {activeIndustry.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeIndustry.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.09)] text-xs font-medium text-[#121317]"
                    >
                      <Check size={12} className="text-[#B54D25]" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 rounded-2xl bg-[#121317] text-white p-5 border border-white/10">
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#E87A4F] mb-2">
                  SAMPLE INBOUND PROMPT
                </div>
                <p className="text-sm text-white leading-relaxed mb-4">
                  &ldquo;{activeIndustry.sampleQuery}&rdquo;
                </p>
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-['JetBrains_Mono'] text-[11px] text-[#C8CDD8]">
                    Auto-resolves {activeIndustry.prefix}
                  </span>
                  <a
                    href={`${ARCH_AGENT_LIVE_URL}/demo`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87A4F] hover:text-white transition-colors"
                  >
                    <span>Test in sandbox</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Enterprise Security, Isolation & Sandboxed Harness Explorer */}
      <section className="py-10 md:py-16 lg:py-24 bg-[#121317] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="max-w-3xl mb-6 md:mb-9">
            <div className="inline-flex items-center gap-2.5 mb-2.5">
              <span className="w-5 h-px bg-[#E87A4F]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A4F]">
                ENTERPRISE ARCHITECTURE &amp; SECURITY
              </span>
            </div>
            <h2 className="text-[clamp(1.65rem,5vw,2.6rem)] font-[450] tracking-[-0.028em] leading-[1.08] text-white mb-2">
              Built for banks, clinics, schools &amp; global teams from day one.
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#C8CDD8] leading-[1.55]">
              Inspect the real database isolation, cryptographic boundaries, and autonomous safety controls documented in our v4.0 engineering spec.
            </p>
          </ScrollReveal>

          <div
            tabIndex={0}
            role="tablist"
            aria-label="Arch Agent security and architecture pillars"
            className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible hide-scrollbar gap-2 pb-3 mb-5"
          >
            {SECURITY_ZONES.map((z) => {
              const active = z.id === activeZone.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveZoneId(z.id)}
                  className={`shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all active:scale-[0.97] cursor-pointer ${
                    active
                      ? "bg-white text-[#121317] border-white"
                      : "bg-[#1A1C22] text-[#C8CDD8] border-white/10 hover:bg-[#23262F] hover:text-white"
                  }`}
                >
                  {z.tab}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              role="tabpanel"
              className="rounded-2xl sm:rounded-[28px] bg-[#1A1C22] border border-white/10 p-5 sm:p-7 md:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-5">
                <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#E87A4F] mb-2">
                  <ShieldCheck size={14} />
                  <span>{activeZone.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-white mb-2.5">
                  {activeZone.headline}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#C8CDD8] leading-[1.55]">
                  {activeZone.summary}
                </p>
              </div>

              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeZone.bullets.map((b) => (
                  <div
                    key={b}
                    className="rounded-xl bg-[#23262F] border border-white/10 p-4 flex items-start gap-2.5 text-[13px] text-[#F3F4F6] leading-[1.5]"
                  >
                    <Lock size={14} className="text-[#A5B4FC] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. Commercial SaaS Plans ($15 / $49 / $115+) + SaaS vs Custom Comparison */}
      <section id="pricing" className="py-10 md:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-2.5">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  TRANSPARENT COMMERCIAL PLANS
                </span>
              </div>
              <h2 className="text-[clamp(1.65rem,5vw,2.6rem)] font-[450] tracking-[-0.028em] leading-[1.08] text-[#121317] mb-2">
                Plans built for SMEs, institutions &amp; enterprise teams.
              </h2>
              <p className="text-[14.5px] sm:text-base text-[#45474D] leading-[1.55]">
                Start with an isolated workspace today. Pay via Card (USD) or Mobile Money (MTN MoMo &amp; Airtel Money in UGX).
              </p>
            </div>

            {/* Monthly / Yearly Toggle */}
            <div
              role="group"
              aria-label="Billing interval"
              className="w-fit inline-flex items-center rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] p-1"
            >
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  billingCycle === "monthly" ? "bg-[#121317] text-white" : "text-[#45474D] hover:text-[#121317]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  billingCycle === "yearly" ? "bg-[#121317] text-white" : "text-[#45474D] hover:text-[#121317]"
                }`}
              >
                <span>Yearly</span>
                <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-['JetBrains_Mono'] text-[10px]">
                  -20%
                </span>
              </button>
            </div>
          </div>

          {/* 3 Plan Cards (Mobile Snap Rail -> Tablet/Desktop 3-Col) */}
          <div
            tabIndex={0}
            className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 md:gap-6 -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4 mb-8"
          >
            {PRICING_PLANS.map((plan) => {
              const price = billingCycle === "yearly" ? plan.yearlyUsd : plan.monthlyUsd;
              const isExternal = plan.liveHref.startsWith("http");
              return (
                <article
                  key={plan.id}
                  className={`w-[84vw] max-w-[324px] shrink-0 snap-start md:w-auto md:max-w-none rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between border transition-all ${
                    plan.popular
                      ? "bg-[#121317] text-white border-[#121317] shadow-[0_20px_50px_rgba(18,19,23,0.16)]"
                      : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.09)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full ${
                          plan.popular
                            ? "bg-[#B54D25] text-white"
                            : "bg-white border border-[rgba(18,19,23,0.09)] text-[#45474D]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-[500] tracking-[-0.02em] mb-1.5">
                      {plan.name}
                    </h3>
                    <p
                      className={`text-[13.5px] leading-[1.5] mb-5 ${
                        plan.popular ? "text-[#C8CDD8]" : "text-[#45474D]"
                      }`}
                    >
                      {plan.desc}
                    </p>

                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-3xl sm:text-4xl font-[500] tracking-[-0.03em] tabular-nums">
                        ${price}
                        {plan.priceSuffix ?? ""}
                      </span>
                      <span className={`text-xs ${plan.popular ? "text-[#C8CDD8]" : "text-[#4B5563]"}`}>
                        /month{billingCycle === "yearly" ? " (billed yearly)" : ""}
                      </span>
                    </div>
                    <div
                      className={`font-['JetBrains_Mono'] text-[11px] mb-5 pb-5 border-b ${
                        plan.popular ? "text-[#E87A4F] border-white/10" : "text-[#B54D25] border-[rgba(18,19,23,0.08)]"
                      }`}
                    >
                      {plan.quotas}
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[13px] leading-[1.45] ${
                            plan.popular ? "text-[#E5E7EB]" : "text-[#374151]"
                          }`}
                        >
                          <CheckCircle2
                            size={15}
                            className={`shrink-0 mt-0.5 ${plan.popular ? "text-[#E87A4F]" : "text-[#B54D25]"}`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isExternal ? (
                    <a
                      href={plan.liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full min-h-[46px] px-5 py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-all ${
                        plan.popular
                          ? "bg-white text-[#121317] hover:bg-[#FAF6F3]"
                          : "bg-[#121317] text-white hover:bg-[#B54D25]"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <Link
                      to={plan.liveHref}
                      className="w-full min-h-[46px] px-5 py-3 rounded-full bg-[#121317] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          {/* Payment Rails & Regional Billing Bar */}
          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 md:mb-14">
            <div className="text-[13px] sm:text-sm text-[#121317]">
              <strong className="font-medium">Local &amp; Global Billing:</strong> Settle SaaS subscriptions in USD by Card or in UGX via MTN MoMo &amp; Airtel Money with Kampala/Mukono onboarding support.
            </div>
            <PaymentRailsStrip compact />
          </div>

          {/* SaaS vs Custom Engineering Sprint Comparison (Mobile Stacked + Desktop Hairline Table) */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] mb-1">
                  WHICH TRACK FITS YOUR TEAM?
                </div>
                <h3 className="text-lg sm:text-xl font-[500] text-[#121317]">
                  Arch Agent SaaS Platform vs. Custom Arch Agent Sprint
                </h3>
              </div>
              <Link
                to="/services/aura-ai"
                className="w-fit min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#121317] hover:text-[#B54D25]"
              >
                <span>Inspect custom AI engineering</span>
                <ArrowRight size={14} className="text-[#B54D25]" />
              </Link>
            </div>

            {/* Mobile Stacked Comparison (<640px) */}
            <div className="sm:hidden space-y-2.5">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 space-y-2"
                >
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#4B5563]">
                    {row.dimension}
                  </div>
                  <div className="text-[13px] text-[#121317]">
                    <span className="font-semibold text-[#5B4CE6]">Arch Agent SaaS: </span>
                    {row.saas}
                  </div>
                  <div className="text-[13px] text-[#374151] pt-1.5 border-t border-[rgba(18,19,23,0.06)]">
                    <span className="font-semibold text-[#B54D25]">Custom Sprint: </span>
                    {row.custom}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop/Tablet Hairline Table (sm:+) */}
            <div tabIndex={0} className="hidden sm:block rounded-xl bg-white border border-[rgba(18,19,23,0.08)] overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.1em] text-[#4B5563]">
                    <th className="py-3.5 px-4 font-medium">Dimension</th>
                    <th className="py-3.5 px-4 font-medium text-[#5B4CE6]">Arch Agent SaaS</th>
                    <th className="py-3.5 px-4 font-medium text-[#B54D25]">Custom AI Engineering Sprint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(18,19,23,0.06)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-3.5 px-4 font-medium text-[#121317] whitespace-nowrap">{row.dimension}</td>
                      <td className="py-3.5 px-4 text-[#374151]">{row.saas}</td>
                      <td className="py-3.5 px-4 text-[#374151]">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordionSection
        eyebrow="ARCH AGENT FAQ"
        title="Questions about Arch Agent"
        subtitle="Clear answers on precision verification, data isolation, MoMo billing, and custom workflows."
        items={ARCH_AGENT_FAQS}
        surface="whisper"
      />

      <CTASection
        themeKey="ai"
        eyebrow="DEPLOY ARCH AGENT"
        title="Ready to put a verified 24/7 digital support employee on your front line?"
        subtitle="Test the live Arch Agent sandbox right now or book a quick onboarding call with our Kampala & Mukono engineering team."
        primaryLabel="Request Workspace Setup"
        primaryHref="/contact?service=Arch%20Agent"
        secondaryLabel="Inspect Custom AI Sprints"
        secondaryHref="/services/aura-ai"
      />
    </div>
  );
}
