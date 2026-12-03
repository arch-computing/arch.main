import { DomainThemeKey } from "./domainThemes";

export type TaxonomyIconName =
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

export interface MegaMenuLinkItem {
  label: string;
  desc?: string;
  href: string;
  badge?: string;
  iconName?: TaxonomyIconName;
  themeKey?: DomainThemeKey;
}

export interface MegaMenuCategory {
  id: string;
  label: string;
  themeKey: DomainThemeKey;
  overviewHref: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuConfig {
  key: "platform" | "capabilities" | "solutions" | "work" | "company";
  label: string;
  statement: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  layout: "master-detail" | "columns";
  categories?: MegaMenuCategory[];
  columns?: MegaMenuColumn[];
}

/**
 * Single-source Navigation & Footer Taxonomy.
 * Clean Aristek-inspired 3-column Master-Detail architecture for `Platform` & `Capabilities`,
 * with ZERO timeline pill spam (`2-4 wks` / `1-2 wks` removed cleanly).
 */
export const MEGA_MENUS: Record<MegaMenuConfig["key"], MegaMenuConfig> = {
  platform: {
    key: "platform",
    label: "Platform",
    statement: "Proprietary engineering platforms built by Arch Computing",
    description:
      "Explore our two flagship product foundations — Aura AI (Beta) for controlled enterprise automation and our Smart Report Engine serving live operations in Uganda.",
    ctaLabel: "Open Live Demos Hub",
    ctaHref: "/demos",
    layout: "master-detail",
    categories: [
      {
        id: "aura-ai",
        label: "Aura AI",
        themeKey: "ai",
        overviewHref: "/services/aura-ai",
        items: [
          {
            label: "Aura AI Platform Overview",
            href: "/services/aura-ai",
            badge: "Beta",
            themeKey: "ai",
          },
          {
            label: "Agentic Multi-Step Workflows",
            href: "/services/aura-ai/agentic-workflows",
            themeKey: "ai",
          },
          {
            label: "Private RAG & DB Assistants",
            href: "/services/aura-ai/rag-knowledge-systems",
            themeKey: "ai",
          },
          {
            label: "WhatsApp Lead & Intake Routing",
            href: "/services/aura-ai/whatsapp-automation",
            themeKey: "ai",
          },
          {
            label: "AI Governance & Control Towers",
            href: "/services/aura-ai/ai-governance-security",
            themeKey: "ai",
          },
          {
            label: "Launch Aura AI Control Tower Sandbox",
            href: "/demos/aura-ai-control-tower",
            themeKey: "ai",
          },
        ],
      },
      {
        id: "smart-report-engine",
        label: "Smart Report Engine",
        themeKey: "education",
        overviewHref: "/products/smart-report-engine",
        items: [
          {
            label: "Smart Report Engine Product Overview",
            href: "/products/smart-report-engine",
            badge: "Live",
            themeKey: "education",
          },
          {
            label: "Academic Control Room Sandbox",
            href: "/demos/academic-control-room",
            themeKey: "education",
          },
          {
            label: "Production Case Study & Proof",
            href: "/resources/case-studies",
            themeKey: "education",
          },
          {
            label: "Schools & Education Solution",
            href: "/solutions/education",
            themeKey: "education",
          },
          {
            label: "Offline Sync & Relational Architecture",
            href: "/services/database",
            themeKey: "data",
          },
        ],
      },
      {
        id: "sandboxes",
        label: "Interactive Sandboxes",
        themeKey: "brand",
        overviewHref: "/demos",
        items: [
          {
            label: "All Interactive Sandboxes (7)",
            href: "/demos",
            themeKey: "brand",
          },
          {
            label: "Kasra Luxury Couture Storefront",
            href: "/demos/kasra-luxury-atelier",
            themeKey: "design",
          },
          {
            label: "Eddy Motors Wantoni & AI OBD2",
            href: "/demos/eddy-motors",
            themeKey: "brand",
          },
          {
            label: "Savannah Table Food & KDS Ops",
            href: "/demos/restaurant-food-ops",
            themeKey: "web",
          },
          {
            label: "Retail POS & MoMo Sandbox",
            href: "/demos/commerce-pos-momo",
            themeKey: "retail",
          },
        ],
      },
    ],
  },
  capabilities: {
    key: "capabilities",
    label: "Capabilities",
    statement: "These are the engineering capabilities behind the systems we design and build",
    description:
      "Each discipline stands alone with structured requirements, milestone transparency, and 100% Source Code & Design ownership.",
    ctaLabel: "All Capabilities",
    ctaHref: "/capabilities",
    layout: "master-detail",
    categories: [
      {
        id: "software",
        label: "Software Engineering",
        themeKey: "brand",
        overviewHref: "/services/software-development",
        items: [
          {
            label: "Software Engineering Overview",
            href: "/services/software-development",
            themeKey: "brand",
          },
          {
            label: "Custom SaaS & Multi-Tenant Platforms",
            href: "/services/software-development/custom-saas",
            themeKey: "brand",
          },
          {
            label: "Internal Dashboards, ERPs & Portals",
            href: "/services/software-development/internal-tools-erp",
            themeKey: "brand",
          },
          {
            label: "POS, Inventory & Branch Operations",
            href: "/services/software-development/pos-inventory",
            themeKey: "retail",
          },
          {
            label: "API Engineering & Payment Integrations",
            href: "/services/software-development/api-payment-integrations",
            themeKey: "brand",
          },
        ],
      },
      {
        id: "ai-automation",
        label: "Aura AI & Automation",
        themeKey: "ai",
        overviewHref: "/services/aura-ai",
        items: [
          {
            label: "Aura AI Overview",
            href: "/services/aura-ai",
            badge: "Beta",
            themeKey: "ai",
          },
          {
            label: "Custom AI Agents & Orchestration",
            href: "/services/aura-ai/agentic-workflows",
            themeKey: "ai",
          },
          {
            label: "Private RAG & Live DB Assistants",
            href: "/services/aura-ai/rag-knowledge-systems",
            themeKey: "ai",
          },
          {
            label: "WhatsApp Business Triage",
            href: "/services/aura-ai/whatsapp-automation",
            themeKey: "ai",
          },
          {
            label: "AI Governance & Guardrails",
            href: "/services/aura-ai/ai-governance-security",
            themeKey: "ai",
          },
        ],
      },
      {
        id: "database",
        label: "Database & Cloud",
        themeKey: "data",
        overviewHref: "/services/database",
        items: [
          {
            label: "Database Architecture Overview",
            href: "/services/database",
            themeKey: "data",
          },
          {
            label: "PostgreSQL & Supabase Architecture",
            href: "/services/database/postgresql-supabase-architecture",
            themeKey: "data",
          },
          {
            label: "Spreadsheet & Legacy Data Migration",
            href: "/services/database/legacy-data-migration",
            themeKey: "data",
          },
          {
            label: "Cloud Modernization, Backups & Security",
            href: "/services/database/cloud-devops-security",
            themeKey: "data",
          },
        ],
      },
      {
        id: "web",
        label: "Web & E-Commerce",
        themeKey: "web",
        overviewHref: "/services/web",
        items: [
          {
            label: "Web & E-Commerce Overview",
            href: "/services/web",
            themeKey: "web",
          },
          {
            label: "E-Commerce Stores with MoMo & Card",
            href: "/services/web/ecommerce-storefronts",
            themeKey: "web",
          },
          {
            label: "Authenticated Client & Parent Portals",
            href: "/services/web/client-portals",
            themeKey: "web",
          },
          {
            label: "High-Performance Websites & SEO",
            href: "/services/web/high-conversion-sites",
            themeKey: "web",
          },
        ],
      },
      {
        id: "design",
        label: "Brand & Product Design",
        themeKey: "design",
        overviewHref: "/services/design",
        items: [
          {
            label: "Product Design Overview",
            href: "/services/design",
            themeKey: "design",
          },
          {
            label: "Product UI/UX & Prototyping",
            href: "/services/design/product-ui-ux",
            themeKey: "design",
          },
          {
            label: "Tokenized Design Systems & Libraries",
            href: "/services/design/design-systems",
            themeKey: "design",
          },
          {
            label: "Digital Ads, Motion & Content Studio",
            href: "/services/design/ads-motion-content",
            badge: "New",
            themeKey: "design",
          },
        ],
      },
    ],
  },
  solutions: {
    key: "solutions",
    label: "Solutions",
    statement: "Built for real operational sectors",
    description:
      "Vertical software systems engineered around local connectivity, Mobile Money reconciliation, and clean staff accountability.",
    ctaLabel: "Browse use cases",
    ctaHref: "/use-cases",
    layout: "columns",
    columns: [
      {
        heading: "Primary Verticals",
        items: [
          {
            label: "Schools & Education Institutions",
            desc: "Bilingual reports, cohort marks & fee ledgers",
            href: "/solutions/education",
            badge: "Verified",
            iconName: "graduation",
            themeKey: "education",
          },
          {
            label: "Retail, Distribution & SMEs",
            desc: "Multi-branch POS, inventory & MoMo settlement",
            href: "/solutions/retail-smes",
            iconName: "cart",
            themeKey: "retail",
          },
          {
            label: "Clinics & Health Practices",
            desc: "Patient intake queues, clinical privacy & reminders",
            href: "/solutions/healthcare",
            iconName: "stethoscope",
            themeKey: "healthcare",
          },
        ],
      },
      {
        heading: "Organizations & Teams",
        items: [
          {
            label: "NGOs & Field Operations",
            desc: "Offline-first field capture & donor audit trails",
            href: "/solutions/ngos-field-ops",
            iconName: "globe2",
            themeKey: "ngo",
          },
          {
            label: "Professional Services",
            desc: "Client intake portals, milestones & Aura AI triage",
            href: "/solutions/professional-services",
            iconName: "briefcase",
            themeKey: "professional",
          },
          {
            label: "Filter All Use Cases",
            desc: "Compare concrete operational modules by sector",
            href: "/use-cases",
            iconName: "building",
            themeKey: "brand",
          },
        ],
      },
    ],
  },
  work: {
    key: "work",
    label: "Work",
    statement: "Verified systems & interactive sandboxes",
    description:
      "Inspect working role-based software previews, read our production school engineering proof, and review technical field notes.",
    ctaLabel: "Case Studies & Proof",
    ctaHref: "/resources/case-studies",
    layout: "columns",
    columns: [
      {
        heading: "Proof & Live Demos",
        items: [
          {
            label: "Case Studies & Architecture",
            desc: "Smart Report Engine production proof & Labs roadmap",
            href: "/resources/case-studies",
            badge: "Production",
            iconName: "file",
            themeKey: "education",
          },
          {
            label: "Interactive Sandboxes Hub",
            desc: "Test School, POS MoMo, Aura AI & Clinic demos live",
            href: "/demos",
            iconName: "play",
            themeKey: "brand",
          },
        ],
      },
      {
        heading: "Knowledge & Guides",
        items: [
          {
            label: "Implementation Guides",
            desc: "Checklists for data migration & milestone launches",
            href: "/resources/guides",
            iconName: "book",
            themeKey: "data",
          },
          {
            label: "Engineering Insights",
            desc: "Architecture notes from Kampala & Mukono builds",
            href: "/resources/insights",
            iconName: "book",
            themeKey: "ai",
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
      "3 years of hands-on software engineering in Mukono & Kampala. Transparent milestones, full IP ownership, zero agency bloat.",
    ctaLabel: "About Arch Computing",
    ctaHref: "/about",
    layout: "columns",
    columns: [
      {
        heading: "Company & Trust",
        items: [
          {
            label: "About Arch Computing",
            desc: "Our engineering team, standards & Uganda focus",
            href: "/about",
            iconName: "building",
            themeKey: "brand",
          },
          {
            label: "Frequently Asked Questions",
            desc: "Timelines, MoMo milestones & IP ownership",
            href: "/resources/faqs",
            iconName: "help",
            themeKey: "data",
          },
          {
            label: "Client Support Desk",
            desc: "Direct WhatsApp & post-launch continuity",
            href: "/support",
            iconName: "lifebuoy",
            themeKey: "web",
          },
        ],
      },
      {
        heading: "Start a Project",
        items: [
          {
            label: "Interactive Project Scoping",
            desc: "3-step scope builder with live milestone plan",
            href: "/contact",
            iconName: "message",
            themeKey: "brand",
          },
          {
            label: "Capability Overview",
            desc: "Explore all engineering practices side by side",
            href: "/capabilities",
            iconName: "layers",
            themeKey: "brand",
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
    title: "Platform & Core",
    links: [
      { label: "Aura AI Platform (Beta)", href: "/services/aura-ai" },
      { label: "Smart Report Engine", href: "/products/smart-report-engine" },
      { label: "Software Development", href: "/services/software-development" },
      { label: "Web & E-Commerce", href: "/services/web" },
      { label: "Database Architecture", href: "/services/database" },
      { label: "Brand & Product Design", href: "/services/design" },
    ],
  },
  {
    title: "Specialties",
    links: [
      { label: "Custom SaaS & Portals", href: "/services/software-development/custom-saas" },
      { label: "Operational Dashboards", href: "/services/software-development/internal-tools-erp" },
      { label: "MoMo & API Integrations", href: "/services/software-development/api-payment-integrations" },
      { label: "Spreadsheet Migrations", href: "/services/database/legacy-data-migration" },
      { label: "WhatsApp & AI Governance", href: "/services/aura-ai/ai-governance-security" },
      { label: "Digital Ads & Motion Studio", href: "/services/design/ads-motion-content" },
    ],
  },
  {
    title: "Verticals",
    links: [
      { label: "Schools & Education", href: "/solutions/education" },
      { label: "SMEs & Retail POS", href: "/solutions/retail-smes" },
      { label: "Clinics & Healthcare", href: "/solutions/healthcare" },
      { label: "NGOs & Field Ops", href: "/solutions/ngos-field-ops" },
      { label: "Professional Services", href: "/solutions/professional-services" },
    ],
  },
  {
    title: "Demos & Company",
    links: [
      { label: "All 7 Live Prototypes", href: "/demos" },
      { label: "Complete Site Map", href: "/site-map" },
      { label: "Use Cases Explorer", href: "/use-cases" },
      { label: "Guides & FAQs", href: "/resources/faqs" },
      { label: "About Arch Computing", href: "/about" },
      { label: "Client Support", href: "/support" },
      { label: "Book a Consultation", href: "/contact", highlight: true },
    ],
  },
];
