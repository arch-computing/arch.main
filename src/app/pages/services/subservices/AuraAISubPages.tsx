import { ServicePageTemplate, ServicePageConfig } from "../../../components/shared/ServicePageTemplate";
import {
  AgenticWorkflowsWidget,
  RagKnowledgeWidget,
  WhatsappTriageWidget,
  AiGovernanceWidget,
} from "../../../components/interactive/AuraAISubWidgets";

/* ============================================================================
 * 1. Custom AI Agents & Multi-Step Orchestration
 * ========================================================================== */

const AGENTIC_WORKFLOWS_CONFIG: ServicePageConfig = {
  themeKey: "ai",
  deliveryPreset: "aura-ai",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "ARCH AGENT CONTROL TOWER · SANDBOX",
    title: "Test multi-step agent traces & human handoffs live.",
    subtitle: "Launch our interactive Arch Agent Control Tower to replay classify -> tool-call -> validate runs and approve or escalate queued actions.",
    href: "/demos/aura-ai-control-tower",
    highlights: [
      "3 live orchestration triggers with step-by-step trace",
      "Schema-validated JSON tool payloads",
      "Interactive Human-in-the-Loop approval queue",
    ],
  },
  midPageCta: {
    headline: "Ready to replace manual copy-paste routines with a typed agent pipeline?",
    subtext: "Pick 1–2 repeatable workflows — fee reminders, lead intake, or reconciliation — and ship a human-gated Arch Agent pilot in 1–2 weeks.",
    buttonLabel: "Scope an agentic workflow",
    href: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Open Control Tower Sandbox",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  ctaConfig: {
    eyebrow: "ARCH AGENT · AGENTIC ORCHESTRATION",
    title: "Ready to ship deterministic AI workflows with human checkpoints?",
    subtitle: "Scope your classify -> tool-call -> schema-validate pipeline with full source ownership and zero unchecked writes.",
    primaryLabel: "Request an automation sprint",
    primaryHref: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Launch Control Tower",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Arch Agent Engineering", href: "/services/aura-ai" },
    { label: "Agentic Workflows" },
  ],
  eyebrow: "ARCH AGENT · MULTI-STEP ORCHESTRATION",
  badge: "Custom Sprint",
  title: "Deterministic multi-step AI agents built around explicit human checkpoints.",
  subtitle:
    "Replace brittle copy-paste routines with typed classify -> tool-call -> schema-validate -> human-handoff pipelines engineered in 1–2 week sprints for Ugandan businesses, schools, and finance desks.",
  primaryCtaLabel: "Scope an agentic workflow",
  deliveryWindow: "1–2 weeks",
  quickAnswer:
    "Arch Computing builds Arch Agent multi-step agentic workflows in focused 1–2 week automation sprints from Kampala & Mukono, backed by 3 years of engineering experience. Rather than fragile single-prompt wrappers, each workflow executes deterministic classify, tool-call, JSON schema validation, and human handoff steps. Paid by milestone via Mobile Money (MTN MoMo & Airtel Money) or Card, with 100% Source Code handed over upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE 4-STEP EXECUTION SANDBOX",
    title: "Watch an agentic workflow classify, fetch, validate, and gate.",
    subtitle:
      "Switch between Fee Reminder and Lead Intake scenarios, replay the 4-step pipeline, inspect the strict JSON tool payload, and test the human handoff checkpoint.",
    widget: <AgenticWorkflowsWidget />,
  },
  whoItIsFor: [
    "Bursar and finance teams reconciling recurring Mobile Money confirmations and sending structured fee reminders.",
    "Operations managers connecting WhatsApp enquiries, spreadsheets, and internal databases without manual re-typing.",
    "Growing businesses in Kampala, Mukono, and across Uganda that need repeatable workflows rather than chat gimmicks.",
    "Product owners who require typed JSON tool calls, deterministic fallbacks, and zero silent autonomous writes.",
    "Organizations seeking a tightly bounded 1–2 week custom AI pilot with 100% Source Code ownership.",
  ],
  problemsSolved: [
    {
      before: "Single-prompt AI scripts that break whenever customer messages or spreadsheet rows vary slightly.",
      after: "Explicit 4-stage execution graphs with JSON schema validation and predictable fallback branches.",
    },
    {
      before: "Staff copying payment refs, order details, or student IDs manually across WhatsApp and back-office tools.",
      after: "Structured tool calls that fetch verified records, propose clean updates, and queue exceptions automatically.",
    },
    {
      before: "Autonomous bots sending unreviewed messages or mutating records without management visibility.",
      after: "Mandatory Human Handoff gates holding sensitive actions for one-click staff approval or edit.",
    },
    {
      before: "Vendor-locked no-code automations that obscure logic and charge per-seat markups forever.",
      after: "Clean, versioned workflow code delivered directly to your repository upon full milestone payment.",
    },
  ],
  deliverables: [
    {
      title: "Typed Orchestration Graph",
      desc: "State-machine workflow covering classification, contextual tool calls, retries, and deterministic exit paths.",
    },
    {
      title: "Strict JSON Schema Contracts",
      desc: "Input and output validators ensuring every extracted lead, amount, or reference matches expected types.",
    },
    {
      title: "Read-Only & Scoped Tool Connectors",
      desc: "Least-privilege connectors to your PostgreSQL views, REST endpoints, or structured Google Sheets.",
    },
    {
      title: "Human Handoff Queue",
      desc: "Clear operator queue where staff inspect proposed dispatches, approve batches, or override edge cases.",
    },
    {
      title: "Execution Trace & Audit Logs",
      desc: "Per-run trace logging inputs, tool calls, confidence checks, and final human approval decisions.",
    },
    {
      title: "Full Source Code Handover",
      desc: "Runbook documentation, staff walkthrough, and 100% custom workflow Source Code transferred on full payment.",
    },
  ],
  techStack: [
    { category: "Orchestration", items: ["Typed State Graphs", "Retry Backoff", "Deterministic Routing", "Timeout Guards"] },
    { category: "Validation", items: ["JSON Schema", "Currency & Phone Checks", "Confidence Gates", "Fallback Branches"] },
    { category: "Integrations", items: ["PostgreSQL / Supabase", "REST Webhooks", "WhatsApp Business", "Email & Cron"] },
    { category: "Ownership", items: ["Git Repo Delivery", "Runbooks", "Zero Lock-In", "Source Handover"] },
  ],
  pricingNote: {
    headline: "Scoped around 1–2 measurable workflows in a 1–2 week custom AI sprint.",
    detail:
      "Every agentic workflow sprint begins with a clear step diagram, schema definition, and human approval policy before code is written. Milestone billing accepts Mobile Money (MTN MoMo & Airtel Money) and Card, with 100% Source Code handed over on completion.",
    factors: [
      "Number of distinct workflow branches and external API or database connectors",
      "Strictness of schema validation and human-in-the-loop approval thresholds",
      "Cleanliness of your existing tables, spreadsheets, or payment reference logs",
      "Direct LLM API usage billed transparently under your own operator caps",
    ],
  },
  faqs: [
    {
      q: "What makes multi-step agentic orchestration better than a single LLM prompt?",
      a: "A single prompt mixes understanding, business rules, and formatting in one fragile call. Splitting execution into Classify -> Tool Call -> Schema Validate -> Human Handoff ensures business data is fetched from real records and validated before any staff member or customer sees it.",
    },
    {
      q: "Can an agent write directly to our fee ledger or inventory database?",
      a: "By default, no. In Arch Agent custom workflows, agents read from scoped views and stage proposed actions in a Human Handoff queue. Write operations only execute after explicit staff confirmation or within strictly bounded, pre-approved rules.",
    },
    {
      q: "What happens if the AI extracts ambiguous data or an unrecognized Mobile Money SMS?",
      a: "Schema validation catches missing or low-confidence fields immediately and routes the item into a manual exception queue instead of guessing or silently dropping the record.",
    },
    {
      q: "How long does a typical agentic workflow sprint take?",
      a: "Most focused 1–2 workflow pilots go from discovery to tested staging in 1–2 weeks when your underlying data source or API credentials are ready.",
    },
    {
      q: "Do we own the workflow code and prompts after launch?",
      a: "Yes. Upon full milestone payment via MTN MoMo, Airtel Money, or Card, Arch Computing transfers 100% of the custom orchestration code, schemas, and documentation to your organization.",
    },
  ],
};

export function AgenticWorkflowsPage() {
  return <ServicePageTemplate config={AGENTIC_WORKFLOWS_CONFIG} />;
}

/* ============================================================================
 * 2. Private RAG & Live DB Query Assistants
 * ========================================================================== */

const RAG_KNOWLEDGE_CONFIG: ServicePageConfig = {
  themeKey: "ai",
  deliveryPreset: "aura-ai",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "insights",
  midPageCta: {
    headline: "Want plain-language reporting without risking core database writes?",
    subtext: "We isolate queries behind READ_ONLY_VIEW PostgreSQL roles and private pgvector indexes so every answer carries a verifiable citation.",
    buttonLabel: "Scope a grounded Q&A sprint",
    href: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Inspect Control Tower Demo",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  ctaConfig: {
    eyebrow: "PRIVATE RAG & READ-ONLY SQL",
    title: "Ready for cited answers from your docs and live PostgreSQL views?",
    subtitle: "Connect leadership and operations teams to approved SOPs and read-only SQL views in a focused 1–2 week custom AI sprint.",
    primaryLabel: "Scope your RAG + SQL assistant",
    primaryHref: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Explore Arch Agent Hub",
    secondaryHref: "/products/arch-agent",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Arch Agent Engineering", href: "/services/aura-ai" },
    { label: "Private RAG & Read-Only SQL" },
  ],
  eyebrow: "ARCH AGENT · PRIVATE RAG & READ-ONLY SQL",
  badge: "Custom Sprint",
  title: "Plain-language answers grounded strictly in private docs and read-only SQL views.",
  subtitle:
    "Let principals, finance leads, and operations staff query live PostgreSQL views and approved internal policies with verifiable citations — grounded citations designed to minimize hallucinations and block database writes.",
  primaryCtaLabel: "Scope a grounded Q&A assistant",
  deliveryWindow: "1–2 weeks",
  quickAnswer:
    "Arch Agent Private RAG & Read-Only SQL assistants connect natural-language questions exclusively to approved internal documents and read-only PostgreSQL/Supabase views (`READ_ONLY_VIEW`). Engineered in 1–2 week sprints by Arch Computing in Kampala & Mukono with 3 years of engineering experience, every answer returns source citations or parameterized `SELECT` traces. Milestone payments via Mobile Money (MTN MoMo & Airtel Money) or Card; 100% Source Code handed over upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE NL-TO-SQL & CITATION INSPECTOR",
    title: "Inspect live read-only SQL generation and private document citations.",
    subtitle:
      "Click any sample operational question below to view the exact `READ_ONLY_VIEW` query or retrieved policy chunk alongside the grounded answer.",
    widget: <RagKnowledgeWidget />,
  },
  whoItIsFor: [
    "School directors and academic heads who need instant cohort, enrollment, or fee-summary counts without writing SQL.",
    "Finance teams reviewing pending Mobile Money references and payment statuses through clean read-only views.",
    "Staff teams searching SOPs, commercial terms, and onboarding manuals without digging through scattered PDFs.",
    "IT and engineering leads insisting on `SELECT`-only Postgres roles and explicit citation grounding.",
    "Organizations migrating away from spreadsheets that want safe natural-language reporting on day one.",
  ],
  problemsSolved: [
    {
      before: "General-purpose AI tools inventing policy terms, cohort numbers, or pricing when they lack context.",
      after: "Strict retrieval and read-only SQL grounding where answers only cite verified documents and live query rows.",
    },
    {
      before: "Managers waiting hours or days for someone technical to export a simple filtered CSV count.",
      after: "Natural-language questions translated into parameterized `SELECT` queries against safe reporting views.",
    },
    {
      before: "Connecting third-party AI assistants with admin credentials that could alter or delete core tables.",
      after: "Dedicated `READ_ONLY_VIEW` database roles where `INSERT`, `UPDATE`, and `DELETE` are blocked at the engine level.",
    },
    {
      before: "No way to verify where an AI answer came from before sharing it with leadership or clients.",
      after: "Every response displays exact SQL view names, document section citations, and masked PII previews.",
    },
  ],
  deliverables: [
    {
      title: "Dedicated Read-Only SQL Views",
      desc: "Curated `ro_*_vw` PostgreSQL views exposing only approved columns while masking sensitive raw PII.",
    },
    {
      title: "Private Vector & Keyword Index",
      desc: "Chunked, permission-scoped indexing of your approved SOPs, policy docs, catalogs, and fee schedules.",
    },
    {
      title: "Parameterized NL-to-SQL Guard",
      desc: "Query planner restricting generated SQL to allow-listed views, bound parameters, and row limits.",
    },
    {
      title: "Citation & Trace Inspector",
      desc: "Every reply attaches its exact source document chunk or SQL view trace for instant human verification.",
    },
    {
      title: "Role-Scoped Access Control",
      desc: "Separate visibility boundaries so academic, bursar, and executive users only query what their role permits.",
    },
    {
      title: "Source Code & Schema Handover",
      desc: "SQL view migrations, RAG ingestion scripts, and 100% application Source Code transferred upon full payment.",
    },
  ],
  techStack: [
    { category: "Database Isolation", items: ["PostgreSQL Views", "READ_ONLY Roles", "Parameterized SQL", "Row Limits"] },
    { category: "Retrieval (RAG)", items: ["pgvector", "Hybrid Search", "Section Chunking", "Citation Linking"] },
    { category: "Privacy", items: ["PII Column Masking", "JWT Role Scoping", "Zero Public Training", "Audit Logs"] },
    { category: "Delivery", items: ["1–2 Week Sprint", "Mobile Money / Card", "Runbook Docs", "Source Ownership"] },
  ],
  pricingNote: {
    headline: "1–2 week custom AI sprint for grounded SQL + private document Q&A.",
    detail:
      "We scope around your priority reporting views and approved document set so you get accurate answers quickly without over-engineering. Paid by milestone via Mobile Money (MTN MoMo & Airtel Money) and Card, with 100% Source Code handed over on completion.",
    factors: [
      "Number of PostgreSQL / Supabase reporting views and role permission tiers",
      "Volume and formatting cleanliness of internal SOPs, PDFs, or policy docs",
      "Required PII masking rules (phone numbers, guardian details, ledger columns)",
      "Transparent direct model API billing under your own token caps",
    ],
  },
  faqs: [
    {
      q: "How do you prevent the AI from modifying or deleting records in our database?",
      a: "We create a dedicated read-only PostgreSQL role granted `SELECT` access solely on explicit reporting views (`READ_ONLY_VIEW`). Even if a prompt tried to request an `UPDATE` or `DELETE`, the database engine rejects it.",
    },
    {
      q: "What happens if a user asks a question not covered by our documents or views?",
      a: "Our grounding layer instructs the assistant to explicitly state that no matching policy chunk or database record was found, rather than guessing or filling gaps from generic training data.",
    },
    {
      q: "Can we restrict financial views so teachers or general staff cannot query MoMo ledgers?",
      a: "Yes. Role-based access checks run before retrieval or SQL execution, separating academic, operational, and finance views cleanly.",
    },
    {
      q: "Are our internal documents used to train public AI models?",
      a: "No. Private RAG indexes stay inside your controlled database/vector store and call API endpoints configured without public model-training retention.",
    },
    {
      q: "How long does setup take and who owns the system afterward?",
      a: "A focused RAG + read-only SQL assistant typically ships in 1–2 weeks. Upon full milestone payment, you receive 100% of the SQL view definitions, ingestion pipeline, and Source Code.",
    },
  ],
};

export function RagKnowledgeSystemsPage() {
  return <ServicePageTemplate config={RAG_KNOWLEDGE_CONFIG} />;
}

/* ============================================================================
 * 3. WhatsApp Business Automation & Lead Triage
 * ========================================================================== */

const WHATSAPP_AUTOMATION_CONFIG: ServicePageConfig = {
  themeKey: "ai",
  deliveryPreset: "aura-ai",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "STRUCTURED INTAKE",
      title: "Turning unstructured WhatsApp voice-notes & text into typed CRM leads",
      body: "Prospects write in mixed phrasing with dates, item quantities, and delivery locations in one paragraph. Arch Agent parses intent into clean JSON fields while preserving the exact raw message for staff context.",
      role: "Sales & Front-Desk Coordinators",
      discipline: "WhatsApp Triage",
      metricTag: "1–2 week AI sprint",
      href: "/demos/aura-ai-control-tower",
      linkLabel: "Open Control Tower",
    },
    {
      eyebrow: "PAYMENT ESCALATION",
      title: "Routing unverified MoMo confirmation screenshots straight to finance",
      body: "Instead of letting an assistant guess payment validity, messages claiming transfer or fee settlement are flagged automatically into a dedicated finance verification lane.",
      role: "Bursar & Accounts Desks",
      discipline: "Human-Gated Routing",
      metricTag: "100% manual sign-off",
      href: "/services/aura-ai/ai-governance-security",
      linkLabel: "Inspect governance spec",
    },
    {
      eyebrow: "INSTANT HANDOVER",
      title: "One-click human takeover on sensitive or complex customer threads",
      body: "When an enquiry turns urgent or requires custom pricing approval, operators pause automated drafting immediately and reply inline without switching tools.",
      role: "Founders & Clinic Managers",
      discipline: "Live Supervisor Queue",
      metricTag: "Zero locked chats",
      href: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
      linkLabel: "Scope WhatsApp triage",
    },
  ],
  midPageCta: {
    headline: "Losing warm enquiries or MoMo confirmations inside busy WhatsApp threads?",
    subtext: "Turn incoming messages into structured JSON lead cards and policy-grounded staff drafts in a 1–2 week custom AI sprint.",
    buttonLabel: "Scope WhatsApp triage",
    href: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Test Control Tower Queue",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  ctaConfig: {
    eyebrow: "WHATSAPP BUSINESS TRIAGE",
    title: "Ready to structure your WhatsApp inbox without losing human control?",
    subtitle: "Capture clean JSON leads, isolate Mobile Money claims for finance review, and keep one-click staff takeover active.",
    primaryLabel: "Start WhatsApp triage sprint",
    primaryHref: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "See AI Governance Specs",
    secondaryHref: "/services/aura-ai/ai-governance-security",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Arch Agent Engineering", href: "/services/aura-ai" },
    { label: "WhatsApp Automation" },
  ],
  eyebrow: "ARCH AGENT · WHATSAPP BUSINESS TRIAGE",
  badge: "Custom Sprint",
  title: "Qualify WhatsApp enquiries fast with grounded replies and clean CRM capture.",
  subtitle:
    "Turn high-volume WhatsApp Business inboxes into structured lead cards, grounded FAQ drafts, and Mobile Money payment triage — with instant staff takeover on every thread.",
  primaryCtaLabel: "Scope WhatsApp triage",
  deliveryWindow: "1–2 weeks",
  quickAnswer:
    "Arch Computing engineers Arch Agent WhatsApp Business triage pipelines in 1–2 week sprints from Kampala & Mukono, drawing on 3 years of engineering experience. Incoming chats are matched against verified business policies to prepare grounded draft replies while extracting structured JSON lead fields (intent, payment rail, sprint scope) for your staff queue. Milestone payments via Mobile Money (MTN MoMo & Airtel Money) or Card; 100% Source Code handed over on full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE WHATSAPP TRIAGE & JSON CAPTURE",
    title: "Test customer WhatsApp prompts and inspect the captured JSON payload.",
    subtitle:
      "Click a sample customer message below to watch Arch Agent draft a policy-grounded response and populate structured intake fields for staff review.",
    widget: <WhatsappTriageWidget />,
  },
  whoItIsFor: [
    "Schools handling admissions enquiries, term fee questions, and Mobile Money confirmation messages on WhatsApp.",
    "Service businesses and retailers in Kampala & Mukono losing warm leads during busy daytime hours or after-hours.",
    "Sales and intake desks drowning in unstructured voice-note/text threads that never make it into a CRM table.",
    "Finance teams needing MTN MoMo and Airtel Money payment claims separated from general support questions.",
    "Founders who want faster response speed without letting an unchecked bot make unapproved price promises.",
  ],
  problemsSolved: [
    {
      before: "Prospects messaging on WhatsApp and waiting hours for basic scope, timeline, or payment details.",
      after: "Instant grounded draft replies anchored strictly to your verified services, delivery windows, and payment rails.",
    },
    {
      before: "Lead details buried inside long chat histories with no structured record of sector, need, or urgency.",
      after: "Automatic extraction of clean JSON intake fields synced to your admin dashboard or spreadsheet.",
    },
    {
      before: "Unchecked AI bots quoting wrong UGX prices or confirming Mobile Money payments blindly.",
      after: "Hard policy boundaries that forbid invented pricing and route payment claims straight to human verification.",
    },
    {
      before: "Clunky handover between automated replies and human staff when a buyer wants to close.",
      after: "One-click staff approval and seamless conversation takeover inside your triage inbox.",
    },
  ],
  deliverables: [
    {
      title: "WhatsApp Business Webhook Pipeline",
      desc: "Reliable message ingestion, deduplication, and queue handling built for real-world network conditions.",
    },
    {
      title: "Catalog-Grounded FAQ & Scope Drafts",
      desc: "Draft replies referencing only your approved offerings, delivery timelines, and Mobile Money / Card terms.",
    },
    {
      title: "Structured JSON Lead Extractor",
      desc: "Captures customer intent, organization type, preferred payment rail, and follow-up priority cleanly.",
    },
    {
      title: "MoMo Claim Separation & Routing",
      desc: "Detects MTN MoMo and Airtel Money payment claims and flags them for finance review instead of auto-confirming.",
    },
    {
      title: "Human-in-the-Loop Staff Desk",
      desc: "Approve-to-send mode or confidence-gated escalation so staff stay in complete control of sensitive threads.",
    },
    {
      title: "Full Source Code Handover",
      desc: "Complete webhook handler, triage prompts, and dashboard Source Code handed over upon full payment.",
    },
  ],
  techStack: [
    { category: "Messaging", items: ["WhatsApp Business API", "Webhook Queues", "Message Deduplication", "EAT Timestamps"] },
    { category: "Extraction", items: ["JSON Lead Schema", "Intent Routing", "MoMo Ref Parser", "Confidence Scoring"] },
    { category: "Grounding", items: ["Approved FAQ Store", "Policy Guardrails", "No-Hallucination Rules", "Staff Takeover"] },
    { category: "Commercial", items: ["1–2 Week Sprint", "MTN MoMo / Airtel", "Card Milestones", "100% Source Code"] },
  ],
  pricingNote: {
    headline: "1–2 week custom AI pilot tailored to your WhatsApp intake volume.",
    detail:
      "We launch with your top enquiry intents and payment-claim routing in a 1–2 week sprint so your team sees immediate relief. Paid in milestones via Mobile Money (MTN MoMo & Airtel Money) and Card, with 100% Source Code ownership on final payment.",
    factors: [
      "Primary triage intents (quote intake, support FAQ, school admissions, or MoMo claims)",
      "Human-review mode (staff approval before send vs approved low-risk FAQ auto-drafts)",
      "Destination system for captured lead JSON (admin dashboard, Postgres, or CRM sheet)",
      "Meta WhatsApp Business API template & direct token costs billed transparently",
    ],
  },
  faqs: [
    {
      q: "Can staff approve replies before they go out to customers on WhatsApp?",
      a: "Yes. We recommend starting in human-approved draft mode where Arch Agent prepares the grounded reply and extracted lead JSON, and your staff member clicks once to approve and send.",
    },
    {
      q: "What happens when a customer says they paid via MTN MoMo or Airtel Money?",
      a: "Arch Agent classifies the message as a payment confirmation claim, asks for or extracts the transaction reference, and routes it to your finance review queue—never marking an invoice paid automatically.",
    },
    {
      q: "Will the bot invent discounts or promise timelines we did not approve?",
      a: "No. Replies are grounded strictly in your verified catalog and policy documents, and pricing questions route into structured discovery quotes rather than guessed figures.",
    },
    {
      q: "Do we need an existing CRM before adding WhatsApp triage?",
      a: "No. Captured JSON lead fields can land in a lightweight Supabase/PostgreSQL inbox view we deploy alongside the webhook or export cleanly to your existing tracker.",
    },
    {
      q: "How quickly can WhatsApp triage go live, and who owns the integration?",
      a: "Once your WhatsApp Business number and approved FAQ facts are ready, pilots typically go live in 1–2 weeks. You receive 100% of the custom Source Code on full milestone payment.",
    },
  ],
};

export function WhatsappAutomationPage() {
  return <ServicePageTemplate config={WHATSAPP_AUTOMATION_CONFIG} />;
}

/* ============================================================================
 * 4. AI Governance, Guardrails & Control Towers
 * ========================================================================== */

const AI_GOVERNANCE_CONFIG: ServicePageConfig = {
  themeKey: "ai",
  deliveryPreset: "aura-ai",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "highlights",
  midPageCta: {
    headline: "Need PII redaction, token caps, and UGX approval gates before launching AI?",
    subtext: "Wrap new or existing LLM automations behind least-privilege SQL views, append-only audit logs, and operator cost ceilings.",
    buttonLabel: "Design your AI Control Tower",
    href: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Launch Control Tower Sandbox",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  ctaConfig: {
    eyebrow: "AI GOVERNANCE & CONTROL TOWER",
    title: "Ready to enforce strict PII, budget, and human-approval guardrails?",
    subtitle: "Ship an auditable AI Control Tower in 1–2 weeks with full Source Code and database migration ownership.",
    primaryLabel: "Scope your governance sprint",
    primaryHref: "/contact?service=Arch%20Agent%20Custom%20AI%20Sprint",
    secondaryLabel: "Open Control Tower Sandbox",
    secondaryHref: "/demos/aura-ai-control-tower",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Arch Agent Engineering", href: "/services/aura-ai" },
    { label: "AI Governance & Control Tower" },
  ],
  eyebrow: "ARCH AGENT · GOVERNANCE & CONTROL TOWER",
  badge: "Custom Sprint",
  title: "Enforce PII redaction, monetary thresholds, and audit trails across every AI action.",
  subtitle:
    "Give leadership and compliance leads an operational AI Control Tower with role boundaries, read-only SQL enforcement, UGX approval gates, and monthly token ceilings.",
  primaryCtaLabel: "Design your AI Control Tower",
  deliveryWindow: "1–2 weeks",
  quickAnswer:
    "Arch Computing builds Arch Agent Control Towers in 1–2 week sprints from Kampala & Mukono, backed by 3 years of engineering experience. Every workflow sits behind configurable safety controls: strict PII redaction, read-only SQL mode, human approval gates above UGX thresholds, monthly token cost ceilings, and immutable audit logs. Milestone payments via Mobile Money (MTN MoMo & Airtel Money) or Card; 100% Source Code handed over upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE CONTROL TOWER POLICY MATRIX",
    title: "Toggle governance guardrails and observe live compliance & audit logs.",
    subtitle:
      "Switch individual policy controls on or off below to see how Arch Agent updates production readiness status and enforces behavior in the audit log stream.",
    widget: <AiGovernanceWidget />,
  },
  whoItIsFor: [
    "Directors and finance controllers who refuse to deploy AI without clear approval thresholds and audit trails.",
    "Schools, clinics, and service firms handling sensitive guardian phone numbers, learner data, or payment logs.",
    "Engineering leads wrapping existing or new LLM automations in strict RBAC and PII scrubbing middleware.",
    "Organizations worried about runaway monthly LLM API bills needing hard token and spend ceilings.",
    "Teams preparing internal AI workflows for transparent governance reviews with full Source Code ownership.",
  ],
  problemsSolved: [
    {
      before: "Raw customer phone numbers, NINs, and sensitive ledger details sent straight into external LLM prompts.",
      after: "Pre-dispatch PII redaction middleware masking identifiers before any external model call occurs.",
    },
    {
      before: "No visibility into why an automation replied a certain way or which user triggered an action.",
      after: "Immutable audit log rows recording actor, timestamp, policy status, and human approval sign-off.",
    },
    {
      before: "High-value Mobile Money or fee adjustments treated identically to low-risk FAQ lookups.",
      after: "Configurable monetary gates (e.g., > UGX 200k) holding consequential items for human review.",
    },
    {
      before: "Unexpected end-of-month API invoices caused by unthrottled retries or prompt loops.",
      after: "Hard monthly token ceilings with 80% alerts and automatic graceful fallback behavior.",
    },
  ],
  deliverables: [
    {
      title: "PII Redaction Middleware",
      desc: "Deterministic masking of +256 phone numbers, email addresses, and sensitive IDs prior to model inference.",
    },
    {
      title: "Least-Privilege DB & Tool RBAC",
      desc: "Read-only SQL roles and per-user permission checks preventing unauthorized cross-department data access.",
    },
    {
      title: "Threshold & Human Gate Engine",
      desc: "Configurable UGX value limits and confidence cutoffs routing edge cases to designated staff approvers.",
    },
    {
      title: "Immutable Audit Log Stream",
      desc: "Append-only operational ledger tracking prompt versions, tool calls, policy flags, and sign-offs.",
    },
    {
      title: "Token & Spend Ceiling Controls",
      desc: "Per-workflow rate limits, monthly token caps, and alert triggers protecting your operating budget.",
    },
    {
      title: "Control Tower Source Handover",
      desc: "Policy config, dashboard UI, and 100% custom governance Source Code transferred upon full payment.",
    },
  ],
  techStack: [
    { category: "Privacy & PII", items: ["Pre-Prompt Redaction", "Column Masking", "Zero Training Retention", "Scoped Context"] },
    { category: "Access & SQL", items: ["PostgreSQL RLS", "Read-Only Roles", "Role-Based Gates", "Signed Actions"] },
    { category: "Observability", items: ["Append-Only Audit", "Prompt Versioning", "Latency Tracking", "Error Alerts"] },
    { category: "Cost & Delivery", items: ["Token Ceilings", "1–2 Week Sprint", "MoMo / Card", "100% Source Code"] },
  ],
  pricingNote: {
    headline: "1–2 week AI governance sprint for safe, auditable AI operations.",
    detail:
      "We can embed the AI Control Tower alongside your first Arch Agent workflow or retrofit it onto an existing prototype. Paid by milestone via Mobile Money (MTN MoMo & Airtel Money) and Card, with 100% Source Code handed over on completion.",
    factors: [
      "Number of workflows, user roles, and monetary or confidence thresholds governed",
      "Required PII redaction patterns and database view isolation rules",
      "Retention and export format needs for your compliance audit logs",
      "Alerting channels (admin dashboard, WhatsApp digest, or email alerts)",
    ],
  },
  faqs: [
    {
      q: "Can we add Arch Agent governance controls on top of an existing AI workflow?",
      a: "Yes. We regularly wrap existing prompt integrations with PII redaction, read-only database views, token ceilings, and human approval queues without rewriting your entire product.",
    },
    {
      q: "How does PII redaction work without breaking the workflow output?",
      a: "Sensitive tokens such as phone numbers or payment references are replaced with deterministic placeholders before model inference and re-bound locally inside your secure server layer after validation.",
    },
    {
      q: "What happens if a workflow hits its monthly token ceiling?",
      a: "Instead of failing silently or generating surprise bills, the Control Tower alerts your operator at 80%, pauses non-critical AI steps at 100%, and switches gracefully to standard manual queues.",
    },
    {
      q: "Who can adjust thresholds like the UGX human-approval limit?",
      a: "Authorized admin roles can review and adjust policy thresholds inside the Control Tower configuration, with every policy change recorded in the audit log.",
    },
    {
      q: "Do we keep full ownership of the Control Tower and audit log schema?",
      a: "Yes. Upon full milestone payment, Arch Computing transfers 100% of the Source Code, database migrations, and operational documentation to your team.",
    },
  ],
};

export function AiGovernanceSecurityPage() {
  return <ServicePageTemplate config={AI_GOVERNANCE_CONFIG} />;
}
