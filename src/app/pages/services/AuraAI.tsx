import { Database, MessageSquare, UserCheck } from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";
import { ArchAIVisual } from "../../components/shared/CapabilityVisuals";
import { AuraAIControlTowerWidget } from "../../components/interactive/AuraAIControlTowerWidget";

const AURA_AI_CONFIG: ServicePageConfig = {
  themeKey: "ai",
  showSectionNav: true,
  deliveryPreset: "aura-ai",
  closingModule: "sandbox",
  featureShowcase: {
    eyebrow: "AURA AI GOVERNANCE ARCHITECTURE",
    title: "Practical AI workflows grounded in read-only data and human approval.",
    subtitle:
      "We ship tightly bounded 1–2 week Beta pilots built around real WhatsApp enquiries, Mobile Money receipts, and audited SQL views.",
    cards: [
      {
        eyebrow: "01 · SCHEMA GROUNDING",
        title: "Read-Only SQL & Private RAG",
        description:
          "Aura AI reads exclusively from parameterized read-only PostgreSQL views and approved policy docs — preventing invented prices or unchecked mutations.",
        icon: Database,
        accentHex: "#8B5CF6",
        spotlightRgba: "rgba(139, 92, 246, 0.28)",
        bgStart: "#100D1E",
        bgEnd: "#1C1636",
        pattern: "node-mesh",
        metaLabel: "SELECT-ONLY VIEWS",
      },
      {
        eyebrow: "02 · HUMAN CONTROL",
        title: "Approval & Escalation Gates",
        description:
          "Financial ledger matches, edge-case replies, and low-confidence intents pause cleanly inside an operator review queue for human confirmation.",
        icon: UserCheck,
        accentHex: "#CD5E33",
        spotlightRgba: "rgba(205, 94, 51, 0.28)",
        bgStart: "#160D0A",
        bgEnd: "#261712",
        pattern: "token-prism",
        metaLabel: "AUDIT-LOGGED GATE",
      },
      {
        eyebrow: "03 · CHANNEL ROUTING",
        title: "WhatsApp & Webhook Automation",
        description:
          "Qualify leads, parse MoMo payment confirmations, and post structured JSON summaries straight into your CRM or school operations desk.",
        icon: MessageSquare,
        accentHex: "#10B981",
        spotlightRgba: "rgba(16, 185, 129, 0.25)",
        bgStart: "#0A1512",
        bgEnd: "#122620",
        pattern: "motion-wave",
        metaLabel: "1–2 WEEK SPRINTS",
      },
    ],
  },
  sandboxSpotlight: {
    badge: "AURA AI CONTROL TOWER · BETA SANDBOX",
    title: "Test orchestrations, PII scrubbing & human gates live.",
    subtitle: "Launch our full-screen Aura AI Control Tower sandbox to switch triggers, toggle read-only SQL guards, and resolve pending items in the human review queue.",
    href: "/demos/aura-ai-control-tower",
    highlights: [
      "3 live orchestration scenarios with animated 4-node trace",
      "Read-only SQL & PII redaction policy switches",
      "Interactive Human-in-the-Loop Approve & Escalate queue",
    ],
  },
  midPageCta: {
    headline: "Have a repetitive WhatsApp or receipt workflow ready to automate?",
    subtext: "Start with one narrowly bounded 1–2 week Beta pilot anchored to your live tables and human approval rules.",
    buttonLabel: "Scope an Aura AI pilot",
    href: "/contact?service=Automation%20%26%20Aura%20AI%20(Beta)",
    secondaryLabel: "Inspect AI Governance specs",
    secondaryHref: "/services/aura-ai/ai-governance-security",
  },
  ctaConfig: {
    eyebrow: "AURA AI · BETA AUTOMATION",
    title: "Ready to ship practical, human-governed AI workflows?",
    subtitle: "Let’s scope your WhatsApp triage, receipt reconciliation, or read-only database assistant with full source ownership.",
    primaryLabel: "Request an automation sprint",
    primaryHref: "/contact?service=Automation%20%26%20Aura%20AI%20(Beta)",
    secondaryLabel: "Launch Control Tower Sandbox",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Platform", href: "/demos" },
    { label: "Aura AI (Beta)" },
  ],
  eyebrow: "AGENTIC AUTOMATION & AURA AI",
  badge: "Beta",
  title: "Controlled AI orchestration anchored to your live data and human guardrails.",
  subtitle:
    "Aura AI (Beta) moves beyond brittle chatbots — combining multi-step agentic workflows, private RAG knowledge & read-only SQL grounding, WhatsApp Business triage, and an auditable AI Control Tower built in focused 1–2 week sprints.",
  primaryCtaLabel: "Scope an automation pilot",
  deliveryWindow: "1–2 weeks",
  heroVisual: (
    <div className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-2.5 sm:p-3 md:p-4">
      <ArchAIVisual />
      <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">Aura AI · Orchestration &amp; Control Tower (Beta)</span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#CD5E33]">
          BETA · HUMAN-GATED SPRINTS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Aura AI (Beta) is Arch Computing's practical enterprise-grade automation practice — delivered in tightly scoped 1–2 week sprints. Instead of unchecked chatbots, we engineer deterministic multi-step workflows, private RAG and read-only SQL query assistants, WhatsApp Business lead triage, and Mobile Money receipt matchers wrapped in permission boundaries, PII scrubbing, and human-in-the-loop approval gates. Milestone payments via Mobile Money or Card; 100% Source Code handed over on completion.",
  interactiveProof: {
    eyebrow: "LIVE ORCHESTRATION & GOVERNANCE SANDBOX",
    title: "Inspect step-by-step agent execution, grounded payloads, and human gates.",
    subtitle:
      "Select an operational scenario below, replay the execution & policy check trace, inspect the structured tool output, and test operator approval or staff escalation.",
    widget: <AuraAIControlTowerWidget />,
  },
  whoItIsFor: [
    "Businesses losing leads because WhatsApp enquiries arrive faster than front-desk staff can qualify them.",
    "Finance & bursar teams spending hours matching Mobile Money (MTN MoMo / Airtel) payment refs to invoices.",
    "Managers wanting plain-language answers from live PostgreSQL or Supabase data without risking accidental edits.",
    "Operations leads tired of generic AI demos that hallucinate prices, leak context, or skip audit logging.",
    "Organizations seeking a tightly bounded 1–2 week pilot with clear ROI and full source ownership.",
  ],
  problemsSolved: [
    {
      before: "Open-ended public chatbots that invent pricing, promise unapproved terms, or confuse customers.",
      after: "Private RAG and schema-grounded workflows constrained strictly to verified business tables and approved policies.",
    },
    {
      before: "Single-turn prompt wrappers that break on real multi-step processes like intake -> verify -> route.",
      after: "Agentic orchestration graphs with deterministic validation, retry backoff, and structured JSON tool calls.",
    },
    {
      before: "Granting opaque third-party AI tools write access or unrestricted visibility across sensitive customer records.",
      after: "Control Tower governance: read-only SQL views, PII redaction, token/cost caps, and immutable audit trails.",
    },
    {
      before: "Autonomous actions executing silently with zero staff visibility when edge cases arise.",
      after: "Explicit human-in-the-loop checkpoints that hold uncertain receipts or high-stakes replies for one-click staff approval.",
    },
  ],
  deliverables: [
    {
      title: "Agentic Multi-Step Workflows",
      desc: "Structured plan -> tool-call -> validate pipelines handling intake, classification, matching, and notifications cleanly.",
    },
    {
      title: "Private RAG & Live DB Grounding",
      desc: "Document retrieval and read-only SQL query views pulling live prices, inventory, and cohort counts accurately.",
    },
    {
      title: "WhatsApp Business Triage & Handoff",
      desc: "Structured enquiry qualification, multilingual tolerance, and clean escalation into staff WhatsApp or CRM views.",
    },
    {
      title: "Receipt & Record Reconciliation",
      desc: "Extraction of payer names, UGX amounts, and MTN MoMo / Airtel refs matched against your ledger with exception flags.",
    },
    {
      title: "AI Control Tower & Governance",
      desc: "Confidence thresholds, PII scrubbing, latency/cost ceilings, prompt versioning, and per-action audit logs.",
    },
    {
      title: "Deployment & Source Code Handover",
      desc: "Walkthrough training, fallback runbooks, and 100% custom workflow Source Code transferred upon full payment.",
    },
  ],
  subServices: [
    {
      title: "Custom AI Agents & Multi-Step Orchestration",
      desc: "Deterministic tool-calling pipelines replacing fragile manual copy-paste routines across systems.",
      href: "/services/aura-ai/agentic-workflows",
      delivery: "1–2 weeks",
      badge: "BETA CORE",
    },
    {
      title: "Private RAG & Live DB Query Assistants",
      desc: "Natural-language querying over approved internal docs and read-only PostgreSQL / Supabase views.",
      href: "/services/aura-ai/rag-knowledge-systems",
      delivery: "1–2 weeks",
      badge: "ZERO HALLUCINATION",
    },
    {
      title: "WhatsApp Business Automation & Lead Triage",
      desc: "Grounded customer qualification, FAQ handling, and instant human staff handoff.",
      href: "/services/aura-ai/whatsapp-automation",
      delivery: "1–2 weeks",
      badge: "HIGH ROI",
    },
    {
      title: "AI Governance, Guardrails & Control Towers",
      desc: "Audit trails, RBAC boundaries, confidence gates, and monthly API cost caps for safe operation.",
      href: "/services/aura-ai/ai-governance-security",
      delivery: "1–2 weeks",
      badge: "GOVERNANCE",
    },
  ],
  techStack: [
    { category: "Orchestration", items: ["Typed Agent Graphs", "JSON Schema Tools", "Deterministic Fallbacks", "Human Gates"] },
    { category: "Grounding & Data", items: ["PostgreSQL Views", "pgvector RAG", "Read-Only DB Roles", "Citation Linking"] },
    { category: "Channels", items: ["WhatsApp Business API", "Webhook Queues", "Scheduled Digests", "Admin Control UI"] },
    { category: "Governance", items: ["PII Redaction", "Token Caps", "Audit Logs", "Source Handover"] },
  ],
  pricingNote: {
    headline: "Focused 1–2 week Beta automation sprints with clear boundaries.",
    detail:
      "Because Aura AI is offered in Beta, we scope every automation strictly around one or two measurable operational workflows with human oversight. Paid by milestone via Mobile Money (MTN MoMo & Airtel Money) and Card, with full Source Code handed over on final payment.",
    factors: [
      "Target workflow: WhatsApp triage, RAG/SQL Q&A, receipt matching, or scheduled reporting",
      "Readiness and cleanliness of your underlying spreadsheet or database tables",
      "Transparent direct LLM API token billing with operator cost ceilings",
      "Governance logging, human escalation rules & Source Code included",
    ],
  },
  faqs: [
    {
      q: "Why is Aura AI labeled Beta, and how do you keep it reliable?",
      a: "We label Aura AI as Beta to be engineering-honest: production AI performs best when constrained to specific operational jobs rather than unchecked autonomy. Every Aura AI workflow ships with strict schema validation, read-only database permissions, audit logs, and one-click human takeover.",
    },
    {
      q: "What makes Aura AI different from plugging ChatGPT into a widget?",
      a: "Generic chat widgets guess answers and lack live business context. Aura AI uses deterministic multi-step orchestration, private RAG retrieval, and read-only SQL views so responses come from your actual inventory, pricing, cohorts, or fee ledgers—and structured tasks trigger verified actions.",
    },
    {
      q: "Is it safe to connect Aura AI to our live database?",
      a: "Yes, because we enforce strict least-privilege isolation: query assistants connect via dedicated read-only PostgreSQL/Supabase views and parameterized queries, making INSERT/UPDATE/DELETE mutations on core tables impossible.",
    },
    {
      q: "Can Aura AI reconcile MTN MoMo and Airtel Money confirmations automatically?",
      a: "Aura AI extracts payer details, reference numbers, dates, and UGX amounts, proposes matches against open invoices or school fee balances, and flags exact confirmations versus discrepancies in an operator queue for fast human sign-off.",
    },
    {
      q: "How fast can an Aura AI pilot go live?",
      a: "Focused workflows typically move from discovery to tested staging pilot within 1–2 weeks when connected to a structured spreadsheet, REST API, or relational database.",
    },
    {
      q: "Who owns the Aura AI workflow code after deployment?",
      a: "Your organization owns 100% of the custom orchestration code, prompts, and integration logic once full milestone payment is completed.",
    },
  ],
};

export function AuraAI() {
  return <ServicePageTemplate config={AURA_AI_CONFIG} />;
}
