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
    eyebrow: "ARCH AGENT · CUSTOM AI ARCHITECTURE",
    title: "Practical AI workflows grounded in read-only data and human approval.",
    subtitle:
      "Need a ready-to-hire 24/7 digital customer support employee? Launch Arch Agent SaaS ($15/$49/$115+/mo) — or commission tightly bounded 1–2 week custom AI engineering sprints anchored to your internal stack.",
    cards: [
      {
        eyebrow: "01 · SCHEMA GROUNDING",
        title: "Read-Only SQL & Private RAG",
        description:
          "Arch Agent custom workflows read exclusively from parameterized read-only PostgreSQL views and approved policy docs — designed to prevent invented prices or unchecked mutations.",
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
        accentHex: "#B54D25",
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
    badge: "ARCH AGENT · FLAGSHIP SAAS & SANDBOX",
    title: "Explore Arch Agent SaaS ($15/mo) or test our live Control Tower.",
    subtitle: "Inspect the full multi-tenant Arch Agent platform (8 industries, 6 channels, 4-check precision gate, PostgreSQL 17 isolation) or test human approval gates in our interactive Control Tower.",
    href: "/products/arch-agent",
    highlights: [
      "Ready-to-deploy 24/7 digital support employee starting at $15/mo",
      "4-check pre-delivery verification gate & schema-per-tenant RLS",
      "Custom 1–2 week engineering sprints for internal MoMo & SQL workflows",
    ],
  },
  midPageCta: {
    headline: "Want a ready-to-hire 24/7 digital support employee today?",
    subtext: "Launch Arch Agent SaaS across Web, WhatsApp, Email, SMS, IG & Slack starting at $15/mo — or scope a custom 1–2 week automation sprint.",
    buttonLabel: "Explore Arch Agent SaaS",
    href: "/products/arch-agent",
    secondaryLabel: "Inspect AI Governance specs",
    secondaryHref: "/services/aura-ai/ai-governance-security",
  },
  ctaConfig: {
    eyebrow: "ARCH AGENT · AI PLATFORM & SPRINTS",
    title: "Ready to ship practical, human-governed AI across your operation?",
    subtitle: "Start with Arch Agent SaaS ($15/$49/$115+/mo) or scope custom WhatsApp triage, MoMo receipt matching, and read-only SQL assistants.",
    primaryLabel: "Explore Arch Agent Plans",
    primaryHref: "/products/arch-agent",
    secondaryLabel: "Scope a Custom Sprint",
    secondaryHref: "/contact?service=Arch%20Agent",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Arch Agent", href: "/products/arch-agent" },
    { label: "Custom AI Engineering" },
  ],
  eyebrow: "ARCH AGENT · CUSTOM AI ENGINEERING",
  badge: "Platform + Sprints",
  title: "Controlled AI orchestration anchored to your live data and human guardrails.",
  subtitle:
    "Powered by the same engineering foundations as our flagship Arch Agent platform — combining multi-step agentic workflows, private RAG & read-only SQL grounding, WhatsApp Business triage, and auditable human gates in 1–2 week sprints.",
  primaryCtaLabel: "Scope an Arch Agent Sprint",
  deliveryWindow: "1–2 weeks",
  heroVisual: (
    <div className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-2.5 sm:p-3 md:p-4">
      <ArchAIVisual />
      <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">Arch Agent · Orchestration &amp; Control Tower</span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#B54D25]">
          PLATFORM + 1–2 WK SPRINTS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch Agent combines our ready-to-deploy multi-tenant Digital Customer Support Employee SaaS ($15/$49/$115+/mo across 6 channels & 8 industries) with bespoke 1–2 week custom AI engineering sprints. For custom workflows, we engineer deterministic multi-step pipelines, private RAG and read-only SQL query assistants, WhatsApp Business triage, and Mobile Money receipt matchers wrapped in permission boundaries, PII scrubbing, and human-in-the-loop approval gates. Milestone payments via Mobile Money or Card; 100% custom Source Code handed over on completion.",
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
      badge: "CUSTOM SPRINT",
    },
    {
      title: "Private RAG & Live DB Query Assistants",
      desc: "Natural-language querying over approved internal docs and read-only PostgreSQL / Supabase views.",
      href: "/services/aura-ai/rag-knowledge-systems",
      delivery: "1–2 weeks",
      badge: "CITED GROUNDING",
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
    headline: "Focused 1–2 week custom AI sprints — or launch Arch Agent SaaS from $15/mo.",
    detail:
      "When you need custom internal pipelines beyond Arch Agent SaaS, we scope every sprint strictly around one or two measurable operational workflows with human oversight. Paid by milestone via Card (USD) or Mobile Money (MTN MoMo & Airtel Money, UGX), with 100% custom Source Code handed over on final payment.",
    factors: [
      "Target workflow: WhatsApp triage, RAG/SQL Q&A, receipt matching, or scheduled reporting",
      "Readiness and cleanliness of your underlying spreadsheet or database tables",
      "Transparent direct LLM API token billing with operator cost ceilings",
      "Governance logging, human escalation rules & Source Code included",
    ],
  },
  faqs: [
    {
      q: "Should we choose Arch Agent SaaS ($15+/mo) or a custom AI engineering sprint?",
      a: "Choose Arch Agent SaaS (/products/arch-agent) when you want a ready-to-hire 24/7 digital customer support employee across Web, WhatsApp, Email, SMS, Instagram, and Slack. Choose a 1–2 week custom AI sprint when you need bespoke internal workflows like Mobile Money receipt reconciliation or custom read-only SQL reporting tied to your own database.",
    },
    {
      q: "What makes Arch Agent different from plugging ChatGPT into a widget?",
      a: "Generic chat widgets guess answers and lack live business context. Arch Agent uses deterministic multi-step orchestration, compiled RAG retrieval, a 4-check precision gate, and read-only SQL views so responses come strictly from your actual inventory, pricing, cohorts, or fee ledgers.",
    },
    {
      q: "Is it safe to connect Arch Agent custom assistants to our live database?",
      a: "Yes, because we enforce strict least-privilege isolation: query assistants connect via dedicated read-only PostgreSQL/Supabase views and parameterized queries, making INSERT/UPDATE/DELETE mutations on core tables impossible.",
    },
    {
      q: "Can custom Arch Agent workflows reconcile MTN MoMo and Airtel Money confirmations?",
      a: "Yes. Custom workflows extract payer details, reference numbers, dates, and UGX amounts, propose matches against open invoices or school fee balances, and flag exact confirmations versus discrepancies in an operator queue for human sign-off.",
    },
    {
      q: "How fast can a custom AI sprint go live?",
      a: "Focused custom workflows typically move from written scope to tested staging within 1–2 weeks when connected to a structured spreadsheet, REST API, or relational database.",
    },
    {
      q: "Who owns the custom AI workflow code after deployment?",
      a: "Your organization owns 100% of the custom orchestration code, prompts, and integration logic once full milestone payment is completed.",
    },
  ],
};

export function AuraAI() {
  return <ServicePageTemplate config={AURA_AI_CONFIG} />;
}
