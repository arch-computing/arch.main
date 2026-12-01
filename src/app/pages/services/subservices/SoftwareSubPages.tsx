import {
  ServicePageTemplate,
  ServicePageConfig,
} from "../../../components/shared/ServicePageTemplate";
import {
  CustomSaaSWidget,
  InternalToolsWidget,
  PosInventoryWidget,
  ApiPaymentsWidget,
} from "../../../components/interactive/SoftwareSubWidgets";

const SHARED_PRODUCTION_PROOF = {
  eyebrow: "VERIFIED PRODUCTION PROOF",
  title: "Smart Report Engine & Academic Control Room",
  desc: "Engineered and deployed in live production for a Ugandan school — uniting strict role isolation, cohort administration, marks pipelines, and printable PDF reports into one reliable system.",
  metrics: [
    { value: "1", label: "System in live production" },
    { value: "207", label: "Enrolled learners managed" },
    { value: "19", label: "Active staff & 19 active cohorts" },
    { value: "1,600+", label: "Marks records across 20+ teachers" },
  ],
  image: "/images/showcase/control-room.jpg",
  note: "Verified production metrics from our active Ugandan deployment (school name kept private).",
};

/* -------------------------------------------------------------------------- */
/* 1. CustomSaaSPage                                                          */
/* -------------------------------------------------------------------------- */

const CUSTOM_SAAS_CONFIG: ServicePageConfig = {
  themeKey: "brand",
  deliveryPreset: "software",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "insights",
  midPageCta: {
    headline: "Turning an internal workflow into a multi-tenant SaaS product?",
    subtext: "Bring us your tenant roles, subscription tiers, and MoMo billing flow — we architect RLS isolation and ship a v1 platform in 2–4 weeks.",
    buttonLabel: "Scope your SaaS platform",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try Academic Control Room Demo",
    secondaryHref: "/demos/academic-control-room",
  },
  ctaConfig: {
    eyebrow: "MULTI-TENANT SAAS ARCHITECTURE",
    title: "Ready to launch a customer-isolated SaaS platform?",
    subtitle: "Let’s map your PostgreSQL Row-Level Security policies, workspace invites, and Mobile Money or Card billing milestones.",
    primaryLabel: "Scope your SaaS build",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Explore Software Capabilities",
    secondaryHref: "/services/software-development",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "Custom SaaS & Multi-Tenant Platforms" },
  ],
  eyebrow: "SOFTWARE SPECIALTY 01",
  badge: "MULTI-TENANT SAAS",
  title: "Custom SaaS & multi-tenant platforms built for real customer isolation.",
  subtitle:
    "Launch a B2B software product or multi-organization portal with strict PostgreSQL row-level isolation, workspace roles, subscription tiers, and Mobile Money or Card billing.",
  primaryCtaLabel: "Scope your SaaS platform",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Kampala and Mukono, Arch Computing builds custom multi-tenant SaaS platforms in 2–4 weeks — complete with tenant-isolated PostgreSQL schemas, role-based workspace access, subscription logic, and MTN MoMo, Airtel Money, or Card billing. You pay by milestone and receive 100% of the Source Code and Design Files upon full payment.",
  interactiveProof: {
    eyebrow: "MULTI-TENANT ISOLATION SANDBOX",
    title: "Switch workspaces, toggle roles, and test row-level security.",
    subtitle:
      "Inspect how each tenant workspace stays isolated at the database layer while enforcing role-scoped permissions and subscription tier limits.",
    widget: <CustomSaaSWidget />,
  },
  whoItIsFor: [
    "Founders and product teams in Uganda launching a B2B SaaS product for schools, clinics, pharmacies, or distributors.",
    "Service companies turning an internal spreadsheet or manual workflow into a subscription platform for external clients.",
    "Organizations operating multiple semi-independent branches or franchise partners that need separate workspaces under one codebase.",
    "Teams outgrowing fragile no-code tools that hit limits on permissions, data isolation, or local Mobile Money billing.",
  ],
  problemsSolved: [
    {
      before:
        "Spinning up separate databases or manual spreadsheets for every new client, making updates slow and error-prone.",
      after:
        "One unified multi-tenant codebase with database-enforced Row-Level Security (RLS) so each organization sees only its own records.",
    },
    {
      before:
        "Shared admin logins with no separation between organization owners, branch operators, and finance staff.",
      after:
        "Granular workspace invitations, scoped permissions, and audit trails tracking every sensitive action by user and tenant.",
    },
    {
      before:
        "Foreign SaaS templates that only support Stripe USD cards, blocking Ugandan B2B customers from paying easily.",
      after:
        "Subscription and invoice workflows engineered for MTN MoMo, Airtel Money, and Card rails in UGX or USD.",
    },
    {
      before:
        "Getting locked into closed agency hosting or proprietary builders where you cannot inspect or own your platform.",
      after:
        "Full Source Code and Design Files transferred to your team upon full payment — zero vendor lock-in.",
    },
  ],
  deliverables: [
    {
      title: "Multi-Tenant Schema & RLS Policies",
      desc: "PostgreSQL tenant isolation rules enforced at the database layer so cross-tenant data leaks are structurally blocked.",
    },
    {
      title: "Workspace Onboarding & Invites",
      desc: "Self-serve or admin-led organization creation, email/token staff invitations, and clean workspace switching.",
    },
    {
      title: "Role-Based Access Control (RBAC)",
      desc: "Owner, operations, and billing role boundaries verified on both the UI and backend API routes.",
    },
    {
      title: "Subscription Tiers & Billing Hooks",
      desc: "Plan entitlements, seat limits, and payment callbacks supporting MTN MoMo, Airtel Money, and Card gateways.",
    },
    {
      title: "Tenant Admin & Audit Console",
      desc: "Activity logs, exportable usage records, and clear error states so support teams troubleshoot issues fast.",
    },
    {
      title: "Full Source Code & Design Handover",
      desc: "Editable Figma Design Files, typed TypeScript repositories, deployment docs, and walkthrough training on full payment.",
    },
  ],
  techStack: [
    {
      category: "Frontend & UI",
      items: ["React", "TypeScript", "Tailwind CSS", "Responsive Portals"],
    },
    {
      category: "Multi-Tenancy & DB",
      items: ["PostgreSQL", "Supabase RLS", "JWT Claims", "Audit Logging"],
    },
    {
      category: "Billing & Payments",
      items: ["MTN MoMo API", "Airtel Money", "Card Gateways", "Idempotent Webhooks"],
    },
    {
      category: "Delivery & IP",
      items: ["Typed APIs", "2–4 Week Sprints", "Role Verification", "100% Source Repo"],
    },
  ],
  proofHighlight: SHARED_PRODUCTION_PROOF,
  pricingNote: {
    headline: "Scoped around tenant complexity, paid by milestone.",
    detail:
      "Standard multi-tenant SaaS MVPs and operational platforms ship in 2–4 weeks. Milestones are agreed in writing upfront and payable via Mobile Money (MTN MoMo & Airtel Money) or Card.",
    factors: [
      "Number of tenant roles and permission boundaries",
      "Subscription tier rules and billing automation depth",
      "Data migration from existing client spreadsheets",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "How do you guarantee one customer cannot see another customer's data?",
      a: "We enforce tenant isolation directly in PostgreSQL using Row-Level Security (RLS) tied to authenticated tenant claims, rather than relying only on frontend filters.",
    },
    {
      q: "Can our SaaS platform bill Ugandan clients via MTN MoMo and Airtel Money?",
      a: "Yes. We build subscription and invoice flows supporting MTN MoMo, Airtel Money, and Card payments so local customers can pay in UGX without friction.",
    },
    {
      q: "How long does it take to launch a v1 multi-tenant platform?",
      a: "Focused multi-tenant MVPs ship in 2–4 weeks with weekly milestone demos so you can onboard pilot organizations early.",
    },
    {
      q: "Will we own the codebase and Figma files if we hire an in-house team later?",
      a: "Yes. Upon full payment, 100% of the Source Code and Design Files belong to you with clean documentation for future engineers.",
    },
    {
      q: "Can we start with one core workflow and add extra SaaS modules later?",
      a: "Yes. We structure the schema and API cleanly so you can launch your primary workflow in 2–4 weeks and layer on reporting, billing tiers, or integrations in follow-up sprints.",
    },
  ],
};

export function CustomSaaSPage() {
  return <ServicePageTemplate config={CUSTOM_SAAS_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 2. InternalToolsERPPage                                                    */
/* -------------------------------------------------------------------------- */

const INTERNAL_TOOLS_CONFIG: ServicePageConfig = {
  themeKey: "brand",
  deliveryPreset: "software",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "highlights",
  midPageCta: {
    headline: "Tired of chasing approvals and totals across spreadsheets and WhatsApp?",
    subtext: "Share your current Excel sheets or sign-off rules — we build a role-based operational portal with zero per-seat fees.",
    buttonLabel: "Scope your internal portal",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Inspect Academic Control Room",
    secondaryHref: "/demos/academic-control-room",
  },
  ctaConfig: {
    eyebrow: "INTERNAL DASHBOARDS & ERPS",
    title: "Ready to replace scattered spreadsheets with one calm control room?",
    subtitle: "Get a written milestone scope tailored to your staff roles, PDF reporting, and reconciliation workflows.",
    primaryLabel: "Design your internal ERP",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "View Case Studies",
    secondaryHref: "/resources/case-studies",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "Internal Dashboards, ERPs & Operational Portals" },
  ],
  eyebrow: "SOFTWARE SPECIALTY 02",
  badge: "INTERNAL ERP & PORTALS",
  title: "Internal dashboards, ERPs & operational portals that teams actually use.",
  subtitle:
    "Unify approvals, department workflows, finance reconciliation, and reporting into one calm web portal tailored to your Ugandan organization — without enterprise bloat.",
  primaryCtaLabel: "Scope your internal portal",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "With 3 years of engineering experience serving teams in Kampala, Mukono, and across Uganda, Arch Computing builds custom internal dashboards, ERPs, and operational portals in 2–4 weeks. Replace fragmented Excel sheets and WhatsApp approvals with one role-based system, pay by milestone via MTN MoMo, Airtel Money, or Card, and receive 100% of your Source Code and Design Files upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE APPROVAL QUEUE",
    title: "Filter department requests, approve items, and watch KPIs update live.",
    subtitle:
      "Test how finance, logistics, and academic teams move approvals out of WhatsApp chats into an auditable operational queue.",
    widget: <InternalToolsWidget />,
  },
  whoItIsFor: [
    "Schools, training institutes, and registrars managing cohorts, marks, staff workflows, and parent or student reports.",
    "Operations managers tired of chasing purchase approvals, expense sign-offs, and task handoffs across WhatsApp groups.",
    "Finance teams reconciling cash, bank transfers, MTN MoMo, and Airtel Money receipts against department budgets.",
    "Growing Ugandan SMEs that find off-the-shelf ERPs too rigid, expensive per seat, or poorly suited to local workflows.",
  ],
  problemsSolved: [
    {
      before:
        "Five different spreadsheet versions circulating by email and flash drives with broken formulas and overwritten rows.",
      after:
        "One browser-based system of record with validated inputs, real-time totals, and instant search across departments.",
    },
    {
      before:
        "Managers losing track of who approved a disbursement, print run, or stock order in long chat threads.",
      after:
        "Structured approval queues with timestamps, requester details, and immutable sign-off logs.",
    },
    {
      before:
        "Bloated enterprise software that charges per user seat and takes months of configuration for basic tasks.",
      after:
        "Lean, purpose-built screens mapped directly to your staff roles — shipped in 2–4 weeks with zero per-seat fees.",
    },
    {
      before:
        "Manual end-of-month compilation of PDF reports, marks sheets, or department summaries taking days of staff time.",
      after:
        "One-click printable PDFs, CSV exports, and live KPI dashboards generated directly from verified database rows.",
    },
  ],
  deliverables: [
    {
      title: "Department Workflow & Role Mapping",
      desc: "Clear permissions separating registrars, finance officers, department leads, and executive reviewers.",
    },
    {
      title: "Approval Queues & Action Logs",
      desc: "Filterable queues for requisitions, expense approvals, or batch sign-offs with complete audit history.",
    },
    {
      title: "Live KPI & Reconciliation Views",
      desc: "Clean operational metrics showing pending bottlenecks, cleared spend, and department status at a glance.",
    },
    {
      title: "Printable PDF & CSV Reporting",
      desc: "Automated report generation, receipts, and structured exports formatted for management and compliance.",
    },
    {
      title: "Offline-Friendly Data Entry",
      desc: "Resilient forms built to handle modest office laptops and intermittent mobile connectivity without data loss.",
    },
    {
      title: "Staff Walkthroughs & Full IP Transfer",
      desc: "Team training sessions plus 100% of Source Code and Design Files delivered after final milestone payment.",
    },
  ],
  techStack: [
    {
      category: "Portal Frontend",
      items: ["React", "TypeScript", "Tailwind CSS", "Keyboard-Fast Forms"],
    },
    {
      category: "Database & Auth",
      items: ["PostgreSQL", "Row-Level Security", "Role Policies", "Audit Trails"],
    },
    {
      category: "Reporting & Sync",
      items: ["PDF Generation", "CSV / Excel Export", "IndexedDB Cache", "Webhook Alerts"],
    },
    {
      category: "Payment & Handover",
      items: ["MTN MoMo / Airtel", "Card Milestones", "2–4 Week Delivery", "Full Source Code"],
    },
  ],
  proofHighlight: SHARED_PRODUCTION_PROOF,
  pricingNote: {
    headline: "Built around your exact departments, with zero per-seat lock-in.",
    detail:
      "You pay once per scoped milestone — not forever per staff seat. Standard internal portals launch in 2–4 weeks with milestone payments via Mobile Money (MTN MoMo & Airtel Money) or Card.",
    factors: [
      "Number of department modules (e.g., approvals, finance, registrar)",
      "Custom PDF report templates and export formats",
      "Historical Excel or CSV data cleanup and import",
      "Full Source Code & Design Files handed over on completion",
    ],
  },
  faqs: [
    {
      q: "Why build a custom internal portal instead of buying an off-the-shelf ERP?",
      a: "Off-the-shelf ERPs charge recurring per-user fees and force your staff into rigid forms. A custom portal matches your exact Ugandan workflows, carries zero per-seat fees, and ships in 2–4 weeks.",
    },
    {
      q: "Can you import our existing Excel spreadsheets into the new portal?",
      a: "Yes. We clean, validate, and migrate your existing records into PostgreSQL during the build so your team starts with live historical data.",
    },
    {
      q: "Will non-technical staff be comfortable using it daily?",
      a: "Yes. Just like our Smart Report Engine used daily by 20+ teachers and 19 active staff, we design focused screens around daily tasks and train your team at handover.",
    },
    {
      q: "How are milestone payments handled?",
      a: "Milestones are defined in writing upfront. As each working stage is demonstrated, you release the milestone via MTN MoMo, Airtel Money, or Card.",
    },
    {
      q: "Do we keep full ownership of the internal system?",
      a: "Yes. Upon full payment, 100% of the Source Code and Design Files are transferred to your organization.",
    },
  ],
};

export function InternalToolsERPPage() {
  return <ServicePageTemplate config={INTERNAL_TOOLS_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 3. PosInventoryPage                                                        */
/* -------------------------------------------------------------------------- */

const POS_INVENTORY_CONFIG: ServicePageConfig = {
  themeKey: "retail",
  deliveryPreset: "retail",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "POS & MOMO SANDBOX",
    title: "Test cashier checkout & MoMo settlement live",
    subtitle: "Open our clickable retail counter and branch stock audit sandbox.",
    href: "/demos/commerce-pos-momo",
    highlights: [
      "Clickable UGX cart",
      "MTN MoMo / Airtel Money push",
      "Live stock deduction",
    ],
  },
  midPageCta: {
    headline: "Managing stock and shift cash-ups across multiple shop branches?",
    subtext: "Unify Kampala counters and upcountry depots with live reorder alerts, split-tender receipts, and immutable stock logs.",
    buttonLabel: "Scope your POS & stock system",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Open POS & MoMo Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  ctaConfig: {
    eyebrow: "POS, INVENTORY & BRANCH OPS",
    title: "Ready to own your retail POS without monthly per-terminal fees?",
    subtitle: "Scope your branch counters, SKU import, and MTN MoMo / Airtel Money reconciliation in a clear 2–4 week build.",
    primaryLabel: "Plan your POS build",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try Live POS Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "POS, Inventory & Branch Operations" },
  ],
  eyebrow: "SOFTWARE SPECIALTY 03",
  badge: "POS & STOCK CONTROL",
  title: "POS, inventory & branch operations built for speed and stock accountability.",
  subtitle:
    "Track stock across Kampala and upcountry branches in real time, trigger automatic low-stock alerts, speed up cashier checkouts, and reconcile cash alongside Mobile Money.",
  primaryCtaLabel: "Scope your POS & stock system",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Arch Computing engineers custom POS, inventory, and multi-branch operations software in 2–4 weeks, drawing on 3 years of engineering experience in Uganda. Manage Kampala and regional depots from one ledger with live low-stock alerts, cashier accountability, and MTN MoMo, Airtel Money, or Card tracking. Milestone payments and 100% Source Code & Design Files upon full payment.",
  interactiveProof: {
    eyebrow: "MULTI-BRANCH STOCK SIMULATOR",
    title: "Switch branches and adjust SKU stock to test live reorder alerts.",
    subtitle:
      "Toggle between Kampala Flagship and Mukono Depot below, increment or deduct SKU units, and see threshold alerts trigger immediately.",
    widget: <PosInventoryWidget />,
  },
  whoItIsFor: [
    "Retail shops, pharmacies, hardware stores, and wholesale depots operating across multiple branches or counters.",
    "Distributors losing margin to unrecorded stock adjustments, shrinkage, or delayed restock notifications.",
    "Shop owners in Kampala and Mukono reconciling daily cash drawer totals against MTN MoMo and Airtel Money sales.",
    "Businesses that need custom unit conversions (cartons to pieces, batch expiry, or wholesale vs. retail pricing).",
  ],
  problemsSolved: [
    {
      before:
        "Discovering fast-moving items are out of stock only when a customer asks at the counter.",
      after:
        "Automated per-branch reorder thresholds that highlight low-stock SKUs before shelves run empty.",
    },
    {
      before:
        "Calling branch attendants on the phone to check whether stock is available at another depot.",
      after:
        "Live multi-branch inventory visibility and logged inter-branch stock transfer records.",
    },
    {
      before:
        "End-of-day shift handovers where cash, MTN MoMo, and Airtel Money totals fail to match printed receipts.",
      after:
        "Split-tender checkout logging and cashier shift summaries tying every receipt to its exact payment method.",
    },
    {
      before:
        "Generic POS apps that freeze when internet drops or fail to support custom wholesale pricing tiers.",
      after:
        "Fast browser-based POS workflows with offline resilience and pricing rules tailored to your business.",
    },
  ],
  deliverables: [
    {
      title: "Fast Cashier & Checkout Terminal",
      desc: "Clean search, barcode-ready SKU lookup, split cash/Mobile Money tender, and thermal or PDF receipts.",
    },
    {
      title: "Multi-Branch Stock & Transfer Ledger",
      desc: "Separate stock counts per branch with tracked stock-in, stock-out, damages, and inter-branch transfers.",
    },
    {
      title: "Low-Stock Threshold Alerts",
      desc: "Configurable reorder minimums per SKU and branch so purchasing teams restock on time.",
    },
    {
      title: "Supplier & Purchase Order Tracking",
      desc: "Record supplier deliveries, unit cost changes, and pending balances cleanly against incoming inventory.",
    },
    {
      title: "Shift Reconciliation & Margin Reports",
      desc: "Daily cashier close-outs comparing expected cash, Mobile Money, and Card totals against actual counts.",
    },
    {
      title: "Onboarding & 100% Code Handover",
      desc: "Cashier and manager training plus full Source Code and Design Files transferred after final payment.",
    },
  ],
  techStack: [
    {
      category: "POS Interface",
      items: ["React", "TypeScript", "Keyboard Shortcuts", "Receipt Printing"],
    },
    {
      category: "Stock Ledger",
      items: ["PostgreSQL", "Immutable Stock Moves", "Multi-Branch RLS", "Offline Queue"],
    },
    {
      category: "Payments & Hardware",
      items: ["MTN MoMo", "Airtel Money", "Card Terminals", "USB Barcode Scanners"],
    },
    {
      category: "Delivery & IP",
      items: ["2–4 Week Build", "Role Permissions", "CSV Catalog Import", "Full Source Code"],
    },
  ],
  pricingNote: {
    headline: "Tailored to your branches and SKUs — no perpetual license tax.",
    detail:
      "Own your POS and inventory platform outright. Builds ship in 2–4 weeks with clear milestone payments accepted via Mobile Money (MTN MoMo & Airtel Money) and Card.",
    factors: [
      "Number of branches, warehouses, or sales counters",
      "Custom unit rules (wholesale packs, batch/expiry, price tiers)",
      "Receipt printer, barcode scanner, or Mobile Money verification hooks",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "Can one system manage both our Kampala shop and a Mukono depot?",
      a: "Yes. Every branch gets its own stock ledger, reorder thresholds, and cashier shift logs while management sees consolidated reports in one place.",
    },
    {
      q: "Does it handle split payments across cash, MTN MoMo, and Airtel Money?",
      a: "Yes. Cashiers can record cash, MTN MoMo, Airtel Money, and Card amounts on each sale so end-of-day shift reconciliation matches reality.",
    },
    {
      q: "What happens if the shop's internet connection drops mid-shift?",
      a: "We build resilient browser queuing with IndexedDB where needed so critical transactions are preserved locally and synced cleanly once connectivity returns.",
    },
    {
      q: "Can you import our existing product list and opening stock counts?",
      a: "Yes. We prepare an import pipeline from your spreadsheets so your SKUs, prices, and opening balances are loaded before launch.",
    },
    {
      q: "Do we pay monthly per-terminal fees to Arch Computing?",
      a: "No. You pay scoped build milestones via Mobile Money or Card and receive 100% of the Source Code and Design Files upon full payment.",
    },
  ],
};

export function PosInventoryPage() {
  return <ServicePageTemplate config={POS_INVENTORY_CONFIG} />;
}

/* -------------------------------------------------------------------------- */
/* 4. ApiPaymentIntegrationsPage                                              */
/* -------------------------------------------------------------------------- */

const API_PAYMENTS_CONFIG: ServicePageConfig = {
  themeKey: "brand",
  deliveryPreset: "software",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "PAYMENT LEDGERING",
      title: "Idempotent Mobile Money callbacks without double-posting invoices",
      body: "Mobile network gateways frequently retry delayed webhook deliveries. Every callback hits an atomic transaction keyed on provider reference so retried payloads return 200 OK without duplicating customer balances.",
      role: "Finance & Billing Teams",
      discipline: "MTN MoMo · Airtel Money",
      metricTag: "0 duplicate ledger entries",
      href: "/demos/commerce-pos-momo",
      linkLabel: "Try MoMo sandbox",
    },
    {
      eyebrow: "SECURITY ARCHITECTURE",
      title: "HMAC SHA-256 verification before any database write executes",
      body: "Raw webhook bodies are checked against rotating signing secrets with constant-time signature comparison, rejecting spoofed payment confirmations before an order moves to fulfilled.",
      role: "Engineering & Security Leads",
      discipline: "Webhook Hardening",
      metricTag: "100% signed payloads",
      href: "/contact?service=Software%20%26%20Data%20Systems",
      linkLabel: "Scope integration",
    },
    {
      eyebrow: "RESILIENT RETRIES",
      title: "Dead-letter queues keep partner API outages from losing sales",
      body: "When an external inventory, SMS, or card gateway times out under congestion, exponential-backoff workers replay pending jobs safely with complete operator visibility.",
      role: "Operations Managers",
      discipline: "REST & Queue Workers",
      metricTag: "1–3 week integration",
      href: "/services/software-development",
      linkLabel: "Explore Software stack",
    },
  ],
  midPageCta: {
    headline: "Need reliable MTN MoMo, Airtel Money, or Card webhooks in 1–3 weeks?",
    subtext: "Stop verifying payment SMS screenshots by hand — we wire HMAC-signed callbacks and idempotent ledger reconciliation.",
    buttonLabel: "Scope your API integration",
    href: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Try MoMo Settlement Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  ctaConfig: {
    eyebrow: "API & PAYMENT INTEGRATIONS",
    title: "Ready for zero-duplicate Mobile Money and API reconciliation?",
    subtitle: "Connect your app or ERP to MTN MoMo, Airtel Money, Card gateways, and REST APIs with full source handover.",
    primaryLabel: "Discuss your integration",
    primaryHref: "/contact?service=Software%20%26%20Data%20Systems",
    secondaryLabel: "Explore Software Systems",
    secondaryHref: "/services/software-development",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "API Engineering & Payment Integrations" },
  ],
  eyebrow: "SOFTWARE SPECIALTY 04",
  badge: "1–3 WEEK INTEGRATION",
  title: "API engineering & Mobile Money integrations built for zero duplicate charges.",
  subtitle:
    "Connect your app, storefront, or internal ledger to MTN MoMo, Airtel Money, Card gateways, and third-party REST APIs with HMAC-verified webhooks and idempotent retries.",
  primaryCtaLabel: "Scope your API integration",
  deliveryWindow: "1–3 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Uganda, Arch Computing delivers production-ready API engineering and payment integrations in 1–3 weeks. We wire MTN MoMo, Airtel Money, Card gateways, and external REST APIs with HMAC SHA-256 webhook verification, idempotency keys, and audit logs. Milestone payments via Mobile Money or Card, with 100% Source Code & Design Files upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE WEBHOOK VERIFIER",
    title: "Switch payment rails and dispatch a signed HMAC SHA-256 webhook.",
    subtitle:
      "Select MTN MoMo, Airtel Money, or Card below and trigger a simulated callback to inspect the signature header, idempotency key, and reconciled payload.",
    widget: <ApiPaymentsWidget />,
  },
  whoItIsFor: [
    "Web apps, SaaS platforms, and e-commerce stores in Uganda adding automated MTN MoMo, Airtel Money, and Card checkout.",
    "Finance and operations teams tired of staff manually verifying Mobile Money SMS screenshots before fulfilling orders.",
    "Engineering teams connecting an existing frontend or ERP to third-party logistics, SMS, WhatsApp, or accounting APIs.",
    "Businesses that experienced duplicate payment records, missed webhooks, or brittle retry logic in earlier integrations.",
  ],
  problemsSolved: [
    {
      before:
        "Staff manually reading Mobile Money SMS messages on a company phone to confirm whether a customer actually paid.",
      after:
        "Automated payment callbacks that verify transaction signatures and mark invoices or orders paid in seconds.",
    },
    {
      before:
        "Duplicate ledger entries or double-fulfilled orders whenever a payment provider retries a slow webhook.",
      after:
        "Idempotency keys and database constraints ensuring every transaction reference settles exactly once.",
    },
    {
      before:
        "Unauthenticated webhook endpoints vulnerable to spoofed POST requests pretending a payment succeeded.",
      after:
        "Constant-time HMAC SHA-256 signature verification and server-side status re-checks before updating balances.",
    },
    {
      before:
        "Silent integration failures where an external API times out and nobody notices until a customer complains.",
      after:
        "Structured delivery logs, dead-letter retry queues, and clear status endpoints for fast troubleshooting.",
    },
  ],
  deliverables: [
    {
      title: "Payment Rail Endpoints (MoMo, Airtel, Card)",
      desc: "Clean initiation, status polling, and callback handlers tailored to MTN MoMo, Airtel Money, and Card rails.",
    },
    {
      title: "HMAC SHA-256 Webhook Verification",
      desc: "Cryptographic signature checks and replay protection rejecting unverified or tampered webhook payloads.",
    },
    {
      title: "Idempotent Ledger Reconciliation",
      desc: "Unique transaction constraints so network retries never create duplicate receipts, fees, or stock deductions.",
    },
    {
      title: "Third-Party REST & Sync Bridges",
      desc: "Typed API clients connecting your database to SMS gateways, accounting exports, or external vendor APIs.",
    },
    {
      title: "Webhook & Error Audit Console",
      desc: "Filterable payload logs showing request status, retry attempts, and exact provider references.",
    },
    {
      title: "Sandbox Testing & Code Handover",
      desc: "End-to-end test scripts, API documentation, and 100% Source Code & Design Files transferred on full payment.",
    },
  ],
  techStack: [
    {
      category: "Payment Rails",
      items: ["MTN MoMo API", "Airtel Money", "Card Gateways", "UGX / Multi-Currency"],
    },
    {
      category: "Security & Crypto",
      items: ["HMAC SHA-256", "Idempotency Keys", "Replay Protection", "Env Secret Hygiene"],
    },
    {
      category: "API Runtime",
      items: ["Node / TypeScript", "Edge Functions", "PostgreSQL Transactions", "Retry Queues"],
    },
    {
      category: "Handover & QA",
      items: ["1–3 Week Delivery", "Sandbox Verification", "Typed Contracts", "Full Source Code"],
    },
  ],
  pricingNote: {
    headline: "Focused 1–3 week integration sprints with clear acceptance tests.",
    detail:
      "Standalone API and payment integrations typically ship in 1–3 weeks. Pay per verified milestone using Mobile Money (MTN MoMo & Airtel Money) or Card.",
    factors: [
      "Number of payment rails or external APIs integrated",
      "Webhook signature, retry, and reconciliation complexity",
      "Target codebase language and database transaction needs",
      "100% Source Code & Design Files included on full payment",
    ],
  },
  faqs: [
    {
      q: "How fast can you integrate MTN MoMo, Airtel Money, and Card payments?",
      a: "Focused API and payment integrations ship in 1–3 weeks, including sandbox testing, HMAC webhook verification, and ledger reconciliation.",
    },
    {
      q: "How do you prevent duplicate payments or missed callbacks?",
      a: "We pair cryptographic webhook verification with idempotency keys, database unique constraints, and fallback status verification for interrupted mobile networks.",
    },
    {
      q: "Can you integrate payments into an existing React, Node, or Supabase app?",
      a: "Yes. We can add clean payment endpoints and reconciliation tables directly into your existing repository or deploy an isolated API bridge.",
    },
    {
      q: "Do we need live merchant credentials before starting?",
      a: "We can build and verify the entire flow in provider sandboxes right away while your merchant or API keys are provisioned for production cutover.",
    },
    {
      q: "Do we keep full ownership of the integration code?",
      a: "Yes. Upon full payment, 100% of the Source Code, API schemas, and documentation are handed over to your team.",
    },
  ],
};

export function ApiPaymentIntegrationsPage() {
  return <ServicePageTemplate config={API_PAYMENTS_CONFIG} />;
}
