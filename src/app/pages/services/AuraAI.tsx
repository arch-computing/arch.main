import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";

const ARCH_AI_CONFIG: ServicePageConfig = {
  eyebrow: "AUTOMATION & ARCH AI",
  badge: "Beta",
  title: "Practical AI automation connected to your real business workflows.",
  subtitle:
    "Arch AI (Beta) helps Ugandan SMEs, schools, and growing teams automate WhatsApp lead replies, scheduled reporting, receipt and record matching, and live database queries — with clear human guardrails.",
  primaryCtaLabel: "Scope an automation pilot",
  deliveryWindow: "1–2 weeks",
  heroVisual: (
    <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-3 md:p-4">
      <div className="rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.08)] bg-[#121317]">
        <img
          src="/images/aura_ai_chat.png"
          alt="Arch AI Beta workflow assistant interface"
          className="w-full h-auto object-cover"
        />
      </div>
      <div className="pt-3.5 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">Arch AI · Operational Assistant (Beta)</span>
        <span className="font-['JetBrains_Mono'] text-[11px] text-[#CD5E33]">
          BETA · 1–2 WEEK SPRINTS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch AI (Beta) is Arch Computing's practical automation layer — built in focused 1–2 week sprints to solve everyday operational bottlenecks. We connect structured AI workflows directly to your WhatsApp channels and databases for lead replies, automated reporting, receipt and record matching, and read-scoped live database queries. Milestone payments via Mobile Money or Card; Source Code handed over upon full payment.",
  whoItIsFor: [
    "Businesses losing enquiries because WhatsApp messages arrive after hours or faster than staff can reply.",
    "Operations managers and school administrators spending hours compiling weekly summaries from raw logs.",
    "Finance and admin teams manually matching Mobile Money receipts or payment screenshots to records.",
    "Decision-makers who want plain-language answers from their live database without writing SQL.",
    "Teams ready for a scoped, human-supervised AI pilot rather than hype or bloated enterprise software.",
  ],
  problemsSolved: [
    {
      before: "Prospective customers waiting hours on WhatsApp for basic pricing, availability, or intake questions.",
      after: "Structured WhatsApp lead replies that answer verified FAQs, collect details, and route warm leads to staff.",
    },
    {
      before: "Staff manually copying figures from logs and spreadsheets every Friday or end of month.",
      after: "Automated reporting pipelines that generate clean summaries from live records on schedule.",
    },
    {
      before: "Manually reading payment confirmations and cross-checking names, amounts, and references one by one.",
      after: "Receipt and record matching workflows that pre-match entries and flag exceptions for human approval.",
    },
    {
      before: "Waiting on a technical person every time management wants a quick breakdown from the database.",
      after: "Read-only live database query assistants constrained to approved tables and verified calculations.",
    },
  ],
  deliverables: [
    {
      title: "WhatsApp Lead Reply Workflows",
      desc: "Grounded, policy-checked automated replies that qualify enquiries and hand off smoothly to your team.",
    },
    {
      title: "Automated Scheduled Reporting",
      desc: "Daily, weekly, or termly operational digests compiled directly from your structured database.",
    },
    {
      title: "Receipt & Record Matching",
      desc: "Assistive extraction and matching of payment references against invoices or fee balances with review flags.",
    },
    {
      title: "Live Database Query Assistant",
      desc: "Natural-language question answering over read-only database views with strict permission boundaries.",
    },
    {
      title: "Guardrails & Human Escalation",
      desc: "Clear fallback rules, logging, and approval checkpoints so uncertain cases always route to staff.",
    },
    {
      title: "Deployment & Source Code Handover",
      desc: "Team walkthrough, prompt/workflow documentation, and full Source Code handed over on completion.",
    },
  ],
  pricingNote: {
    headline: "Focused 1–2 week Beta automation sprints.",
    detail:
      "Because Arch AI is offered in Beta, we keep scopes tight, measurable, and strictly bounded to one or two high-value workflows at a time. Paid by milestone via Mobile Money (MTN MoMo & Airtel Money) and Card, with full Source Code handed over after full payment.",
    factors: [
      "Target workflow: WhatsApp replies, reporting, receipt matching, or DB queries",
      "Cleanliness and structure of your connected database or records",
      "Direct AI model API usage billed transparently at cost",
      "Human review rules and Source Code handover included",
    ],
  },
  faqs: [
    {
      q: "Why is Arch AI labeled Beta?",
      a: "We label Arch AI as Beta to be transparent about boundaries: AI workflows are best deployed on well-defined tasks with human oversight, clear logs, and fallback escalation rather than unchecked autonomy.",
    },
    {
      q: "How fast can an Arch AI automation be deployed?",
      a: "Focused automation sprints typically ship in 1–2 weeks when connected to a structured spreadsheet, API, or PostgreSQL / Supabase database.",
    },
    {
      q: "Can Arch AI answer customer enquiries on WhatsApp?",
      a: "Yes. We build WhatsApp reply flows grounded in your verified business information, collecting customer requirements and escalating complex questions to your staff.",
    },
    {
      q: "Is it safe to connect an assistant to our live database?",
      a: "Yes, when scoped properly. We restrict query assistants to read-only database views and role-safe fields so the assistant cannot modify or delete your underlying records.",
    },
    {
      q: "How does receipt and record matching work?",
      a: "The workflow extracts key details such as payer name, reference ID, date, and amount, suggests matches against your fee or order records, and flags mismatches for a staff member to confirm.",
    },
    {
      q: "Who owns the automation code after the sprint?",
      a: "Your organization owns 100% of the custom integration and Source Code once full payment is completed.",
    },
  ],
};

export function AuraAI() {
  return <ServicePageTemplate config={ARCH_AI_CONFIG} />;
}
