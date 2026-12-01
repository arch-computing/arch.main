export interface TaxonomyLink {
  label: string;
  desc?: string;
  href: string;
  badge?: string;
  iconName?:
    | "code"
    | "globe"
    | "database"
    | "bot"
    | "palette"
    | "layers"
    | "shield"
    | "workflow"
    | "message"
    | "terminal"
    | "cart"
    | "building"
    | "stethoscope"
    | "graduation"
    | "briefcase"
    | "globe2"
    | "file"
    | "book"
    | "help"
    | "lifebuoy"
    | "play";
}

export interface MegaMenuColumn {
  heading: string;
  items: TaxonomyLink[];
}

export interface MegaMenuConfig {
  key: "capabilities" | "auraAi" | "solutions" | "demos" | "company";
  label: string;
  statement: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  columns: MegaMenuColumn[];
}

/**
 * Single-source taxonomy driving Navbar Mega-Menus & Enterprise Footer Sitemap.
 * Safe routes in P0 point to verified parent/hub routes until P2/P3 flip dedicated routes live.
 */
export const MEGA_MENUS: Record<MegaMenuConfig["key"], MegaMenuConfig> = {
  capabilities: {
    key: "capabilities",
    label: "Capabilities",
    statement: "Unbundled engineering capabilities",
    description:
      "Every discipline is scoped independently with clear milestones, Mobile Money & Card payments, and 100% Source Code & Design ownership.",
    ctaLabel: "Explore all capabilities",
    ctaHref: "/capabilities",
    columns: [
      {
        heading: "Software & Data",
        items: [
          {
            label: "Software Development",
            desc: "Custom dashboards, ERPs & operational tools",
            href: "/services/software-development",
            badge: "2–4 wks",
            iconName: "code",
          },
          {
            label: "Custom SaaS & Multi-Tenant Platforms",
            desc: "Organization-isolated workspaces & billing logic",
            href: "/services/software-development/custom-saas",
            iconName: "layers",
          },
          {
            label: "POS, Inventory & API Integrations",
            desc: "MTN MoMo, Airtel Money & stock ledgers",
            href: "/services/software-development/pos-inventory",
            iconName: "terminal",
          },
          {
            label: "Database Architecture",
            desc: "PostgreSQL, Supabase, RLS & clean migrations",
            href: "/services/database",
            badge: "2–4 wks",
            iconName: "database",
          },
        ],
      },
      {
        heading: "Web, AI & Design",
        items: [
          {
            label: "Web & E-Commerce",
            desc: "High-speed stores & portals with MoMo checkout",
            href: "/services/web",
            badge: "2–4 wks",
            iconName: "globe",
          },
          {
            label: "Aura AI & Automation (Beta)",
            desc: "Agentic workflows, RAG & WhatsApp triage",
            href: "/services/aura-ai",
            badge: "1–2 wks",
            iconName: "bot",
          },
          {
            label: "Brand & Product Design",
            desc: "Tokenized UI/UX systems & editable assets",
            href: "/services/design",
            badge: "1–3 wks",
            iconName: "palette",
          },
          {
            label: "All Capabilities Matrix",
            desc: "Compare scopes, timelines & deliverables",
            href: "/capabilities",
            iconName: "layers",
          },
        ],
      },
    ],
  },
  auraAi: {
    key: "auraAi",
    label: "Aura AI",
    statement: "Aura AI · Controlled Operations (Beta)",
    description:
      "Practical AI agents, private RAG database assistants, and WhatsApp lead routing governed by read-only boundaries and human handoff.",
    ctaLabel: "Explore Aura AI (Beta)",
    ctaHref: "/services/aura-ai",
    columns: [
      {
        heading: "Core AI Engineering",
        items: [
          {
            label: "Aura AI Platform Overview",
            desc: "Agentic orchestration & Beta automation sprints",
            href: "/services/aura-ai",
            badge: "Beta",
            iconName: "bot",
          },
          {
            label: "Agentic Multi-Step Workflows",
            desc: "Tool-calling automation with fallback rules",
            href: "/services/aura-ai/agentic-workflows",
            iconName: "workflow",
          },
          {
            label: "Private RAG & DB Assistants",
            desc: "Read-scoped natural language queries over live data",
            href: "/services/aura-ai/rag-knowledge-systems",
            iconName: "database",
          },
        ],
      },
      {
        heading: "Channels & Governance",
        items: [
          {
            label: "WhatsApp Lead & Intake Routing",
            desc: "Structured enquiry capture & staff escalation",
            href: "/services/aura-ai/whatsapp-automation",
            iconName: "message",
          },
          {
            label: "AI Governance & Guardrails",
            desc: "Audit logs, PII checks & human approval gates",
            href: "/services/aura-ai/ai-governance-security",
            iconName: "shield",
          },
          {
            label: "Book an AI Automation Pilot",
            desc: "1–2 week scoped sprint with Source Code",
            href: "/contact?service=Automation%20%26%20Aura%20AI%20(Beta)",
            iconName: "terminal",
          },
        ],
      },
    ],
  },
  solutions: {
    key: "solutions",
    label: "Solutions",
    statement: "Built for high-trust sectors",
    description:
      "Vertical software systems tailored for Ugandan connectivity, Mobile Money workflows, and role-based accountability.",
    ctaLabel: "Browse all sector solutions",
    ctaHref: "/use-cases",
    columns: [
      {
        heading: "Primary Verticals",
        items: [
          {
            label: "Schools & Training Institutions",
            desc: "Live production proof: 207 learners, 1,600+ marks",
            href: "/use-cases?filter=education",
            badge: "Verified",
            iconName: "graduation",
          },
          {
            label: "Shops, Retail & Distribution",
            desc: "POS, stock control & MoMo reconciliation",
            href: "/use-cases?filter=smes",
            iconName: "cart",
          },
          {
            label: "Clinics & Health Practices",
            desc: "Patient intake queues & role-scoped records",
            href: "/use-cases?filter=healthcare",
            iconName: "stethoscope",
          },
        ],
      },
      {
        heading: "Organizations & Teams",
        items: [
          {
            label: "NGOs & Field Operations",
            desc: "Offline-first field logs & donor reporting",
            href: "/use-cases?filter=ngos",
            iconName: "globe2",
          },
          {
            label: "Professional Services",
            desc: "Client portals, billing & automated triage",
            href: "/use-cases?filter=professional",
            iconName: "briefcase",
          },
          {
            label: "All Sector Use Cases",
            desc: "Filter solutions by workflow and delivery window",
            href: "/use-cases",
            iconName: "building",
          },
        ],
      },
    ],
  },
  demos: {
    key: "demos",
    label: "Live Demos",
    statement: "Interactive proofs & production systems",
    description:
      "Inspect real working architecture, toggle user roles, and test interactive workflows before committing to your project scope.",
    ctaLabel: "View Case Studies & Proof",
    ctaHref: "/resources/case-studies",
    columns: [
      {
        heading: "Interactive Previews",
        items: [
          {
            label: "Homepage Prototype Explorer",
            desc: "Test Academic Control Room, POS & Aura AI previews",
            href: "/#interactive-demos",
            badge: "Interactive",
            iconName: "play",
          },
          {
            label: "Smart Report Engine Proof",
            desc: "1 live school system · 19 staff · 20+ teachers",
            href: "/resources/case-studies",
            badge: "Production",
            iconName: "file",
          },
        ],
      },
      {
        heading: "Engineering Guides",
        items: [
          {
            label: "Implementation Guides",
            desc: "Checklists for data migration & milestone launches",
            href: "/resources/guides",
            iconName: "book",
          },
          {
            label: "Engineering Insights",
            desc: "Field notes from building software in Uganda",
            href: "/resources/insights",
            iconName: "book",
          },
        ],
      },
    ],
  },
  company: {
    key: "company",
    label: "Company",
    statement: "Founder-led engineering in Uganda",
    description:
      "3 years of hands-on software engineering in Mukono & Kampala. Transparent milestones, full IP ownership, zero agency fluff.",
    ctaLabel: "About Arch Computing",
    ctaHref: "/about",
    columns: [
      {
        heading: "Company & Trust",
        items: [
          {
            label: "About Arch Computing",
            desc: "Our engineering team, values & Uganda focus",
            href: "/about",
            iconName: "building",
          },
          {
            label: "Frequently Asked Questions",
            desc: "Timelines, MoMo milestones & IP handover",
            href: "/resources/faqs",
            iconName: "help",
          },
          {
            label: "Client Support Desk",
            desc: "Direct WhatsApp & SLA maintenance continuity",
            href: "/support",
            iconName: "lifebuoy",
          },
        ],
      },
      {
        heading: "Start a Project",
        items: [
          {
            label: "Book a Consultation",
            desc: "Share your workflow for a tailored milestone scope",
            href: "/contact",
            badge: "Same-day reply",
            iconName: "message",
          },
          {
            label: "Case Studies & Labs",
            desc: "Verified client deployments & internal R&D",
            href: "/resources/case-studies",
            iconName: "file",
          },
        ],
      },
    ],
  },
};

export interface FooterColumn {
  title: string;
  links: { label: string; href: string; highlight?: boolean }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Software Development", href: "/services/software-development" },
      { label: "Web & E-Commerce", href: "/services/web" },
      { label: "Database Architecture", href: "/services/database" },
      { label: "Aura AI (Beta)", href: "/services/aura-ai" },
      { label: "Brand & Product Design", href: "/services/design" },
      { label: "All Capabilities", href: "/capabilities" },
    ],
  },
  {
    title: "Specialties",
    links: [
      { label: "Operational Dashboards", href: "/services/software-development/internal-tools-erp" },
      { label: "MoMo & API Integrations", href: "/services/software-development/api-payment-integrations" },
      { label: "Spreadsheet Migrations", href: "/services/database/legacy-data-migration" },
      { label: "Agentic AI & WhatsApp", href: "/services/aura-ai/whatsapp-automation" },
      { label: "Design Systems & UI/UX", href: "/services/design/design-systems" },
    ],
  },
  {
    title: "Verticals",
    links: [
      { label: "Schools & Education", href: "/use-cases?filter=education" },
      { label: "SMEs & Retail POS", href: "/use-cases?filter=smes" },
      { label: "Clinics & Healthcare", href: "/use-cases?filter=healthcare" },
      { label: "NGOs & Field Ops", href: "/use-cases?filter=ngos" },
      { label: "Professional Services", href: "/use-cases?filter=professional" },
    ],
  },
  {
    title: "Proof & Company",
    links: [
      { label: "Interactive Previews", href: "/#interactive-demos" },
      { label: "Case Studies & Proof", href: "/resources/case-studies" },
      { label: "Guides & FAQs", href: "/resources/faqs" },
      { label: "About Arch Computing", href: "/about" },
      { label: "Client Support", href: "/support" },
      { label: "Book a Consultation", href: "/contact", highlight: true },
    ],
  },
];
