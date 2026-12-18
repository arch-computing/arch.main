import { Database as DbIcon, Lock, RefreshCw } from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";
import { DatabaseSchemaExplorer } from "../../components/interactive/DatabaseSchemaExplorer";

const DATABASE_CONFIG: ServicePageConfig = {
  themeKey: "data",
  showSectionNav: true,
  deliveryPreset: "database",
  closingModule: "highlights",
  featureShowcase: {
    eyebrow: "RELATIONAL ENGINEERING STANDARDS",
    title: "One normalized PostgreSQL source of truth with zero spreadsheet chaos.",
    subtitle:
      "Built for fast querying, strict foreign-key integrity, and clean role separation across every school, clinic, or branch desk.",
    cards: [
      {
        eyebrow: "01 · SCHEMA INTEGRITY",
        title: "Normalized Relational Design",
        description:
          "Foreign keys, unique constraints, and BTREE indexes eliminate duplicate learner IDs, orphaned payments, and slow manual lookups.",
        icon: DbIcon,
        accentHex: "#2563EB",
        spotlightRgba: "rgba(37, 99, 235, 0.28)",
        bgStart: "#0B111E",
        bgEnd: "#142038",
        pattern: "viewport-grid",
        metaLabel: "POSTGRESQL 16 + BTREE",
      },
      {
        eyebrow: "02 · ENGINE SECURITY",
        title: "Row-Level Security Policies",
        description:
          "Financial tables remain invisible to academic or clinical views directly inside the database engine — backed by immutable timestamped audit logs.",
        icon: Lock,
        accentHex: "#10B981",
        spotlightRgba: "rgba(16, 185, 129, 0.25)",
        bgStart: "#091512",
        bgEnd: "#112822",
        pattern: "token-prism",
        metaLabel: "RLS ROLE MATRIX",
      },
      {
        eyebrow: "03 · LEGACY RESCUE",
        title: "Zero-Loss Excel Migration",
        description:
          "We clean phone formats, deduplicate legacy workbooks, verify row-by-row totals on staging, and hand over full SQL migration scripts.",
        icon: RefreshCw,
        accentHex: "#B54D25",
        spotlightRgba: "rgba(205, 94, 51, 0.28)",
        bgStart: "#150D0A",
        bgEnd: "#261712",
        pattern: "node-mesh",
        metaLabel: "DRY-RUN VERIFIED",
      },
    ],
  },
  midPageCta: {
    headline: "Worried about messy duplicates inside your existing Excel sheets?",
    subtext: "Share sample CSV or workbook structures with us — we design the canonical schema, deduplicate IDs, and validate every total on staging first.",
    buttonLabel: "Plan your data migration",
    href: "/contact?service=Database%20Architecture",
    secondaryLabel: "Explore Legacy Data Migration",
    secondaryHref: "/services/database/legacy-data-migration",
  },
  ctaConfig: {
    eyebrow: "DATABASE & CLOUD ARCHITECTURE",
    title: "Ready for one source of truth across your organization?",
    subtitle: "Move from fragile workbooks to indexed PostgreSQL schemas with Row-Level Security and full SQL migration ownership.",
    primaryLabel: "Plan your database build",
    primaryHref: "/contact?service=Database%20Architecture",
    secondaryLabel: "Inspect Academic Proof",
    secondaryHref: "/resources/case-studies",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Database Architecture" },
  ],
  eyebrow: "DATABASE & CLOUD ARCHITECTURE",
  title: "Turn scattered spreadsheets into one reliable, queryable database.",
  subtitle:
    "Relational PostgreSQL and Supabase data architectures with clean migrations, Row-Level Security, automated backups, and audit trails for schools, clinics, and growing Ugandan businesses.",
  primaryCtaLabel: "Plan your data migration",
  deliveryWindow: "2–4 weeks",
  heroVisual: (
    <div className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-2.5 sm:p-3 md:p-4">
      <div className="aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.08)] bg-[#121317]">
        <img
          src="/images/showcase/marks-entry.jpg"
          alt="Live marks pipeline and relational academic database interface"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">Live Marks &amp; Cohort Data Pipeline</span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#B54D25]">
          1,600+ RECORDS · 19 ACTIVE COHORTS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch Computing designs relational databases and executes clean spreadsheet migrations in 2–4 weeks. With 3 years of engineering experience, we turn disconnected Excel workbooks and paper registers into structured PostgreSQL / Supabase databases with role permissions, audit trails, and automated backups — billed by milestone via Mobile Money or Card with full schema and Source Code handed over on completion.",
  interactiveProof: {
    eyebrow: "INTERACTIVE SCHEMA & RLS EXPLORER",
    title: "Inspect normalized tables and live Row-Level Security policies.",
    subtitle:
      "Click between core tables and switch database user roles (Teacher, Bursar, Admin) to see how PostgreSQL enforces data integrity and privacy at the engine level.",
    widget: <DatabaseSchemaExplorer />,
  },
  whoItIsFor: [
    "Schools consolidating learner profiles, class cohorts, attendance, and term assessment records.",
    "Retailers and distributors unifying stock levels, supplier invoices, and sales across branches.",
    "Clinics, NGOs, and service organizations replacing fragile shared spreadsheets with secure records.",
    "Finance teams who need clean audit trails and reliable exports without manual formula fixes.",
    "Product teams needing a solid relational foundation before scaling web apps or Arch Agent automations.",
  ],
  problemsSolved: [
    {
      before: "Multiple versions of Excel spreadsheets emailed around with broken formulas and mismatched totals.",
      after: "A single normalized relational database where learners, clients, stock, and transactions stay consistent.",
    },
    {
      before: "Any staff member able to accidentally overwrite or delete historical records without leaving a trace.",
      after: "Strict role-based permissions, row-level security policies, and timestamped audit trails.",
    },
    {
      before: "Days wasted at the end of every month or school term copying numbers into summary tables.",
      after: "Structured database views and clean exports that compute totals and summaries reliably in seconds.",
    },
    {
      before: "Risk of losing years of records when an office laptop fails or a spreadsheet gets corrupted.",
      after: "Automated cloud backups, clean schema documentation, and full export control in your own account.",
    },
  ],
  deliverables: [
    {
      title: "Relational Schema & Data Modeling",
      desc: "Clean entity relationships, constraints, and indexes built in PostgreSQL / Supabase for accuracy and speed.",
    },
    {
      title: "Spreadsheet & Legacy Migration",
      desc: "Deduplication, formatting cleanup, and verified import of your existing Excel, CSV, or paper records.",
    },
    {
      title: "Row-Level Security & Permissions",
      desc: "Granular access rules ensuring teachers, cashiers, managers, and admins only see and edit what they should.",
    },
    {
      title: "Reporting Views & Export Pipelines",
      desc: "Fast query views feeding live dashboards, PDF reports, and clean CSV/Excel exports when needed.",
    },
    {
      title: "Automated Backups & Recovery Plan",
      desc: "Scheduled backups and tested restore procedures so operational data stays protected.",
    },
    {
      title: "Full Schema & Code Handover",
      desc: "Complete SQL migrations, documentation, and Source Code handed over upon full payment.",
    },
  ],
  subServices: [
    {
      title: "PostgreSQL & Supabase Relational Architecture",
      desc: "Normalized schemas, foreign-key constraints, indexes, and role-safe Row-Level Security.",
      href: "/services/database/postgresql-supabase-architecture",
      delivery: "2–3 weeks",
      badge: "SPECIALTY 01",
    },
    {
      title: "Spreadsheet & Legacy Data Migration",
      desc: "Cleanup, deduplication, ID mapping, and verified transfer out of messy Excel/paper logs.",
      href: "/services/database/legacy-data-migration",
      delivery: "1–3 weeks",
      badge: "SPECIALTY 02",
    },
    {
      title: "Cloud Modernization, Backups & Security",
      desc: "Automated snapshots, SSL/TLS enforcement, health monitoring, and clean deployment CI.",
      href: "/services/database/cloud-devops-security",
      delivery: "1–2 weeks",
      badge: "SPECIALTY 03",
    },
  ],
  techStack: [
    { category: "Database Engine", items: ["PostgreSQL 15+", "Supabase RLS", "Indexed Views", "SQL Migrations"] },
    { category: "Migration Tooling", items: ["CSV/Excel Auditors", "Deduplication Scripts", "Checksum Verify"] },
    { category: "Security & Ops", items: ["Point-in-Time Backups", "Role Policies", "SSL Encryption", "Audit Logs"] },
    { category: "AI & Web Ready", items: ["Read-Only Views", "pgvector Support", "REST / Edge APIs"] },
  ],
  proofHighlight: {
    eyebrow: "LIVE DATA PIPELINE PROOF",
    title: "Smart Report Engine & Academic Control Room",
    desc: "In production at a Ugandan school, our relational database architecture links learners, cohorts, staff roles, and live marks entries — eliminating duplicate spreadsheets across departments.",
    metrics: [
      { value: "1,600+", label: "Records logged in live marks pipeline" },
      { value: "207", label: "Enrolled learners" },
      { value: "19", label: "Active cohorts & 19 active staff" },
      { value: "20+", label: "Teachers submitting structured records" },
    ],
    image: "/images/showcase/marks-entry.jpg",
    note: "1 system in production · Verified relational integrity across active cohorts and staff permissions.",
  },
  pricingNote: {
    headline: "Engineered for data integrity, scoped transparently.",
    detail:
      "Database architecture and migration engagements typically run 2–4 weeks depending on legacy spreadsheet complexity and reporting views. Milestone payments are accepted via Mobile Money (MTN MoMo & Airtel Money) and Card.",
    factors: [
      "Number of core tables, relationships, and security roles",
      "Volume and cleanliness of existing Excel/CSV records to migrate",
      "Custom reporting queries, exports, or dashboard views",
      "Full database schema, docs & Source Code handed over on completion",
    ],
  },
  faqs: [
    {
      q: "Can you clean and migrate our messy existing Excel spreadsheets?",
      a: "Yes. We audit your current workbooks, standardize column formats, resolve duplicate entries, and verify totals before importing records into the new relational database.",
    },
    {
      q: "What database technologies do you build on?",
      a: "We primarily architect on PostgreSQL and Supabase for strong relational integrity, row-level security, real-time capabilities, and straightforward long-term ownership.",
    },
    {
      q: "How do you prevent unauthorized staff from editing sensitive records?",
      a: "We implement role-based authentication and database-level security policies so each user role only accesses and modifies the records tied to their responsibility.",
    },
    {
      q: "Will we be locked into Arch Computing to access our own data?",
      a: "Never. Your database can live in an organization account you control, and upon full payment we hand over all SQL schemas, migration scripts, and Source Code.",
    },
    {
      q: "Can this database power our website or Arch Agent reporting later?",
      a: "Yes. A clean relational database is the exact foundation required for web portals, Mobile Money reconciliation, and Arch Agent live query assistants.",
    },
    {
      q: "How long does a typical database build and migration take?",
      a: "Most database architecture and migration projects complete within 2–4 weeks, with milestone check-ins using your real sample data.",
    },
  ],
};

export function Database() {
  return <ServicePageTemplate config={DATABASE_CONFIG} />;
}
