import {
  ServicePageTemplate,
  ServicePageConfig,
} from "../../../components/shared/ServicePageTemplate";
import {
  PostgresArchitectureWidget,
  LegacyMigrationWidget,
  CloudDevopsWidget,
} from "../../../components/interactive/DatabaseSubWidgets";

/* ============================================================================
 * 1. PostgreSQL & Supabase Relational Architecture
 * ==========================================================================*/

const POSTGRES_SUPABASE_CONFIG: ServicePageConfig = {
  themeKey: "data",
  deliveryPreset: "database",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "highlights",
  midPageCta: {
    headline: "Slow reports or duplicated records holding back your operations?",
    subtext: "We normalize core entities, tune composite BTREE indexes, and enforce PostgreSQL Row-Level Security in 2–3 weeks.",
    buttonLabel: "Scope your database schema",
    href: "/contact?service=Database%20Architecture",
    secondaryLabel: "Explore Legacy Data Migration",
    secondaryHref: "/services/database/legacy-data-migration",
  },
  ctaConfig: {
    eyebrow: "POSTGRESQL & SUPABASE ARCHITECTURE",
    title: "Ready for an indexed relational database with strict Row-Level Security?",
    subtitle: "Get versioned SQL migrations, clean ERD documentation, and 100% Schema + SQL + Source Code ownership.",
    primaryLabel: "Design your PostgreSQL schema",
    primaryHref: "/contact?service=Database%20Architecture",
    secondaryLabel: "Inspect Database Capabilities",
    secondaryHref: "/services/database",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Database Architecture", href: "/services/database" },
    { label: "PostgreSQL & Supabase Architecture" },
  ],
  eyebrow: "DATABASE SPECIALTY 01",
  badge: "RELATIONAL CORE",
  title: "PostgreSQL & Supabase schemas built for speed and strict access control.",
  subtitle:
    "Normalized entity modeling, composite BTREE indexes, foreign-key constraints, and Row-Level Security policies engineered for schools, clinics, and operational businesses in Uganda.",
  primaryCtaLabel: "Scope your database schema",
  deliveryWindow: "2–3 weeks",
  quickAnswer:
    "Arch Computing designs normalized PostgreSQL and Supabase databases in 2–3 weeks (within our 2–4 week architecture delivery window). Backed by 3 years of engineering experience in Uganda — including our production Smart Report Engine handling 207 learners, 19 cohorts, and 1,600+ live marks records — we deliver indexed schemas, Row-Level Security, and SQL migrations with 100% Schema, SQL, and Source Code ownership billed by Mobile Money (MTN MoMo & Airtel Money) or Card milestones.",
  interactiveProof: {
    eyebrow: "INTERACTIVE QUERY & ER SIMULATOR",
    title: "Inspect normalized joins and BTREE index latency.",
    subtitle:
      "Switch between Cohort Marks Join, Fee Balance Ledger, and Attendance Rollup, toggle the BTREE index plan, and run a query simulation.",
    widget: <PostgresArchitectureWidget />,
  },
  whoItIsFor: [
    "Schools linking learners, cohorts, staff assignments, marks entries, and fee ledgers without duplicate records.",
    "Multi-branch retailers needing real-time stock, supplier, and Mobile Money reconciliation tables.",
    "Clinics and service organizations enforcing strict staff privacy via PostgreSQL Row-Level Security.",
    "Product teams moving off flat spreadsheets or prototype NoSQL stores onto disciplined relational SQL.",
    "Operations leaders preparing clean read-only database views for dashboards and Aura AI (Beta) queries.",
  ],
  problemsSolved: [
    {
      before: "Flat, duplicated tables where changing one learner or client detail leaves stale copies everywhere.",
      after: "Third-normal-form relational tables linked by strict primary and foreign keys.",
    },
    {
      before: "Slow reports and timeouts when querying thousands of marks, sales, or attendance rows.",
      after: "Targeted composite BTREE indexes and indexed views that return joined results in milliseconds.",
    },
    {
      before: "Application-only permission checks that leak sensitive finance or grading data if an API route is missed.",
      after: "Database-enforced PostgreSQL Row-Level Security (RLS) policies scoped by verified staff role.",
    },
    {
      before: "Ad-hoc manual table edits in a dashboard with no repeatable version history.",
      after: "Deterministic SQL migration files checked into Git for 100% Schema + SQL + Source Code ownership.",
    },
  ],
  deliverables: [
    {
      title: "Entity-Relationship Blueprint",
      desc: "Documented schema diagram mapping core entities, foreign keys, unique constraints, and cascade rules.",
    },
    {
      title: "Versioned SQL Migrations",
      desc: "Reproducible up/down PostgreSQL migration scripts ready for staging, local dev, and production.",
    },
    {
      title: "BTREE & Composite Indexing",
      desc: "Query-plan tuned indexes across high-frequency joins, date ranges, and Mobile Money reference lookups.",
    },
    {
      title: "Row-Level Security Policies",
      desc: "Role-isolated RLS policies separating teachers, bursars, branch clerks, and system administrators.",
    },
    {
      title: "Reporting & Rollup Views",
      desc: "Pre-structured SQL views powering PDF report batches, fee balance summaries, and CSV exports.",
    },
    {
      title: "100% Schema & Code Handover",
      desc: "Full SQL DDL, seed scripts, ERD documentation, and Source Code transferred to your organization account.",
    },
  ],
  techStack: [
    {
      category: "Relational Engine",
      items: ["PostgreSQL 15+", "Supabase Auth & RLS", "Foreign Keys", "CHECK Constraints"],
    },
    {
      category: "Indexing & Speed",
      items: ["BTREE Indexes", "EXPLAIN ANALYZE", "Materialized Views", "pgBouncer Pooling"],
    },
    {
      category: "Data Governance",
      items: ["SQL Migrations", "Audit Triggers", "Append-Only Ledgers", "Soft-Delete Rules"],
    },
    {
      category: "Integration Ready",
      items: ["REST & RPC Functions", "TypeScript Types", "pgvector Support", "Read-Only Views"],
    },
  ],
  proofHighlight: {
    eyebrow: "PRODUCTION RELATIONAL PROOF",
    title: "Smart Report Engine Relational Database",
    desc: "Built and maintained by Arch Computing in Uganda, our production PostgreSQL schema coordinates academic cohorts, enrolled learners, staff roles, and live term marks with zero spreadsheet drift.",
    metrics: [
      { value: "207", label: "Enrolled learners in normalized tables" },
      { value: "19", label: "Active cohorts linked via foreign keys" },
      { value: "1,600+", label: "Live marks records indexed & audited" },
      { value: "100%", label: "Schema, SQL & Source Code ownership" },
    ],
    note: "Verified production deployment · Zero invented benchmarks.",
  },
  pricingNote: {
    headline: "Fixed-milestone schema engineering with full IP handover.",
    detail:
      "Most PostgreSQL and Supabase architecture scopes complete in 2–3 weeks. Milestones are payable via Mobile Money (MTN MoMo & Airtel Money) or Card, with 100% Schema, SQL, and Source Code ownership handed over upon final payment.",
    factors: [
      "Number of core relational tables and cross-entity joins",
      "Granularity of staff roles and Row-Level Security policies",
      "Custom SQL views, triggers, and ledger reconciliation rules",
      "Full SQL migration scripts and schema documentation included",
    ],
  },
  faqs: [
    {
      q: "Why does Arch Computing standardize on PostgreSQL and Supabase?",
      a: "PostgreSQL gives strict relational integrity, transactions, composite BTREE indexing, and Row-Level Security in one proven engine, while Supabase adds managed Auth and APIs without locking you out of standard SQL.",
    },
    {
      q: "Do we own the database schema and SQL files after launch?",
      a: "Yes. Upon completion and final payment, you receive 100% Schema, SQL migration scripts, and Source Code ownership inside an account your organization controls.",
    },
    {
      q: "How do you make sure teachers or clerks cannot view restricted financial tables?",
      a: "We enforce Row-Level Security directly inside PostgreSQL so the database itself rejects unauthorized reads or writes regardless of which frontend screen or API client makes the request.",
    },
    {
      q: "Can our existing application or website connect to this database?",
      a: "Yes. We generate typed interfaces, clean SQL views, and RPC endpoints so your React, Next.js, mobile, or reporting tools connect cleanly without duplicating logic.",
    },
    {
      q: "How are payments structured for a 2–3 week architecture sprint?",
      a: "We break the build into clear milestones — schema blueprint, indexed migration & RLS build, and verification handover — payable via MTN MoMo, Airtel Money, or Card.",
    },
  ],
};

export function PostgresSupabasePage() {
  return <ServicePageTemplate config={POSTGRES_SUPABASE_CONFIG} />;
}

/* ============================================================================
 * 2. Spreadsheet & Legacy Data Migration
 * ==========================================================================*/

const LEGACY_DATA_MIGRATION_CONFIG: ServicePageConfig = {
  themeKey: "data",
  deliveryPreset: "database",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "insights",
  midPageCta: {
    headline: "Worried duplicate phones or mixed Excel dates will break your migration?",
    subtext: "Send sample workbook headers — we run dry-run deduplication and checksum verification on staging before any cutover.",
    buttonLabel: "Audit your spreadsheets",
    href: "/contact?service=Database%20Architecture",
    secondaryLabel: "See Cloud Hardening & PITR",
    secondaryHref: "/services/database/cloud-devops-security",
  },
  ctaConfig: {
    eyebrow: "ZERO-DATA-LOSS MIGRATION",
    title: "Ready to consolidate scattered Excel workbooks into PostgreSQL?",
    subtitle: "Clean +256 phone numbers, normalize dates, quarantine orphan rows, and verify every ledger balance by checksum.",
    primaryLabel: "Plan your spreadsheet migration",
    primaryHref: "/contact?service=Database%20Architecture",
    secondaryLabel: "View Case Studies",
    secondaryHref: "/resources/case-studies",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Database Architecture", href: "/services/database" },
    { label: "Legacy Data Migration" },
  ],
  eyebrow: "DATABASE SPECIALTY 02",
  badge: "ZERO DATA LOSS",
  title: "Cleanly migrate messy Excel workbooks and paper logs into PostgreSQL.",
  subtitle:
    "Automated deduplication, phone and date normalization, missing ID resolution, and checksum-verified imports so years of operational history land cleanly in your new database.",
  primaryCtaLabel: "Audit your spreadsheets",
  deliveryWindow: "1–3 weeks",
  quickAnswer:
    "Arch Computing executes messy Excel, CSV, and legacy register migrations in 1–3 weeks. Drawing on 3 years of engineering experience in Uganda — proven on production datasets like the Smart Report Engine (207 learners, 19 cohorts, 1,600+ live marks records) — we clean duplicate phones, mixed date formats, and blank IDs with repeatable validation scripts, delivering 100% Schema, SQL, and Source Code ownership on Mobile Money (MTN MoMo & Airtel Money) or Card milestones.",
  interactiveProof: {
    eyebrow: "INTERACTIVE MIGRATION DIFF CLEANER",
    title: "Test how raw spreadsheet anomalies become canonical PostgreSQL rows.",
    subtitle:
      "Toggle Duplicate Phone, Mixed Date Formats, or Empty ID anomalies, then run a validation pass to inspect the normalized database records.",
    widget: <LegacyMigrationWidget />,
  },
  whoItIsFor: [
    "Schools merging years of termly Excel mark sheets and admission books into one central roster.",
    "Finance and bursar offices reconciling inconsistent Mobile Money, bank, and cashbook spreadsheets.",
    "Distributors and clinics consolidating regional branch CSV exports with conflicting ID formats.",
    "Teams worried that migrating off Excel will drop historical rows or break balance totals.",
    "Organizations preparing legacy records before launching a new web portal or reporting dashboard.",
  ],
  problemsSolved: [
    {
      before: "The same learner, patient, or customer entered multiple times under slightly different phone formats.",
      after: "Canonical E.164 (+256...) phone normalization and deterministic duplicate-merge rules.",
    },
    {
      before: "Broken date columns mixing DD/MM/YY text strings, month names, and raw Excel serial numbers.",
      after: "Validated ISO-8601 TIMESTAMPTZ values verified prior to database insertion.",
    },
    {
      before: "Blank ID cells and orphaned rows that fail foreign-key imports halfway through a transfer.",
      after: "Pre-flight ID backfilling, orphan quarantine reports, and atomic transaction rollbacks.",
    },
    {
      before: "Uncertainty over whether migrated fee balances or marks totals still match original books.",
      after: "Row-count and numeric sum checksum reports signed off before cutting over.",
    },
  ],
  deliverables: [
    {
      title: "Spreadsheet & Workbook Audit",
      desc: "Full scan of existing Excel tabs, CSVs, and columns to surface duplicates, blank keys, and type mismatches.",
    },
    {
      title: "Normalization & Deduplication Scripts",
      desc: "Repeatable transformation pipelines standardizing Ugandan phone numbers, dates, names, and currency values.",
    },
    {
      title: "Exception & Quarantine Log",
      desc: "Clear human-review report for ambiguous legacy rows so nothing is silently guessed or discarded.",
    },
    {
      title: "Idempotent PostgreSQL Loader",
      desc: "Repeatable import scripts that can be re-run cleanly against staging until 100% of checks pass.",
    },
    {
      title: "Checksum & Balance Verification",
      desc: "Before-and-after totals comparing record counts, cohort counts, and fee balances line by line.",
    },
    {
      title: "100% Scripts & SQL Ownership",
      desc: "All migration scripts, mapping tables, SQL schemas, and Source Code delivered to your team.",
    },
  ],
  techStack: [
    {
      category: "Ingestion & Parsing",
      items: ["CSV / XLSX Parsers", "Encoding Normalizers", "Header Mappers", "Date Serial Converters"],
    },
    {
      category: "Validation Rules",
      items: ["E.164 Phone (+256)", "UUID / Key Backfill", "Duplicate Clustering", "Quarantine Logs"],
    },
    {
      category: "Database Loading",
      items: ["PostgreSQL COPY", "Transactional Batches", "Upsert Conflict Keys", "FK Integrity Checks"],
    },
    {
      category: "Reconciliation",
      items: ["Row Count Parity", "Sum Checksums", "Dry-Run Staging", "Rollback Snapshots"],
    },
  ],
  proofHighlight: {
    eyebrow: "STRUCTURED RECORD PROOF",
    title: "From Scattered Sheets to Smart Report Engine",
    desc: "Our relational pipeline for the Smart Report Engine consolidates 207 learners across 19 cohorts and 1,600+ live marks records — ensuring every mark maps cleanly to a verified learner and cohort ID.",
    metrics: [
      { value: "1–3 wks", label: "Typical migration & cleanup window" },
      { value: "207", label: "Learners unified in structured records" },
      { value: "19", label: "Cohorts mapped without orphan rows" },
      { value: "1,600+", label: "Live marks records verified" },
    ],
    note: "Verified Arch Computing production data · Zero fabricated client figures.",
  },
  pricingNote: {
    headline: "Scoped by workbook complexity, verified before cutover.",
    detail:
      "Spreadsheet and legacy data migrations run 1–3 weeks depending on file count and anomaly cleanup depth. Billed by milestone via Mobile Money (MTN MoMo & Airtel Money) or Card, with full migration scripts and SQL handed over.",
    factors: [
      "Number of distinct Excel workbooks, sheets, or paper registers",
      "Density of duplicate entries, missing IDs, and mixed formats",
      "Whether a new PostgreSQL schema is included or already exists",
      "100% Schema + SQL + Source Code ownership upon final payment",
    ],
  },
  faqs: [
    {
      q: "What happens if our Excel sheets have inconsistent spellings or duplicate phone numbers?",
      a: "Our audit script flags near-duplicates and normalizes Ugandan phone formats (+256...) first, then gives your team a clean review list for any ambiguous rows before merging.",
    },
    {
      q: "Will our staff lose access to spreadsheets while you migrate?",
      a: "No. We run dry-run imports in an isolated staging database while your team continues normal work, then schedule a clean final sync once totals match.",
    },
    {
      q: "How do you prove that no records or fee balances were lost?",
      a: "Every migration pass generates a checksum report comparing source row counts, learner totals, and financial sums against the loaded PostgreSQL tables.",
    },
    {
      q: "Can you import data from multiple separate branch workbooks into one database?",
      a: "Yes. We map each branch workbook to a canonical schema, resolve colliding IDs, and tag records with branch or cohort identifiers cleanly.",
    },
    {
      q: "How long does a typical legacy migration take, and how do we pay?",
      a: "Most migrations take 1–3 weeks and are billed across clear milestones via MTN MoMo, Airtel Money, or Card, with full scripts and SQL handed over at completion.",
    },
  ],
};

export function LegacyDataMigrationPage() {
  return <ServicePageTemplate config={LEGACY_DATA_MIGRATION_CONFIG} />;
}

/* ============================================================================
 * 3. Cloud Modernization, Backups & Security
 * ==========================================================================*/

const CLOUD_DEVOPS_SECURITY_CONFIG: ServicePageConfig = {
  themeKey: "data",
  deliveryPreset: "database",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "PRODUCTION RESILIENCE",
      title: "Automated Point-in-Time Recovery tested on real restoration drills",
      body: "Backups that have never been restored are guesswork. Every Arch hardening sprint pairs continuous PostgreSQL WAL archiving with a documented restore verification runbook inside infrastructure you own.",
      role: "School & Clinic Directors",
      discipline: "PITR & Snapshots",
      metricTag: "1–2 week hardening",
      href: "/resources/guides",
      linkLabel: "Read recovery guide",
    },
    {
      eyebrow: "CONNECTION POOLING",
      title: "Stopping end-of-term and rush-hour connection spikes from locking tables",
      body: "During termly marks entry across 20+ teachers and 19 cohorts, pgBouncer transaction pooling keeps active connections flat so reports generate fast under concurrent load.",
      role: "Technical Operations Teams",
      discipline: "pgBouncer · Indexing",
      metricTag: "1,600+ marks verified",
      href: "/demos/academic-control-room",
      linkLabel: "Launch production demo",
    },
    {
      eyebrow: "ZERO-DOWNTIME CUTOVER",
      title: "Enforcing strict TLS encryption and Row-Level Security without downtime",
      body: "Shadow-table verification and pre-flight health checks ensure existing portals transition smoothly onto encrypted cloud PostgreSQL without losing live staff hours.",
      role: "IT & Compliance Leads",
      discipline: "TLS + RLS Enforcement",
      metricTag: "100% schema ownership",
      href: "/contact?service=Database%20Architecture",
      linkLabel: "Schedule hardening audit",
    },
  ],
  midPageCta: {
    headline: "Running live records without Point-in-Time Recovery or verified SSL?",
    subtext: "Harden production databases with continuous WAL archiving, staged cutover checks, and pgBouncer pooling in 1–2 weeks.",
    buttonLabel: "Harden your database",
    href: "/contact?service=Database%20Architecture",
    secondaryLabel: "Explore Postgres Architecture",
    secondaryHref: "/services/database/postgresql-supabase-architecture",
  },
  ctaConfig: {
    eyebrow: "CLOUD BACKUPS & HARDENING",
    title: "Ready for automated PITR snapshots and zero-downtime cutovers?",
    subtitle: "Protect live institutional and business data inside accounts you own, complete with tested recovery runbooks.",
    primaryLabel: "Schedule a hardening sprint",
    primaryHref: "/contact?service=Database%20Architecture",
    secondaryLabel: "Explore Database Capabilities",
    secondaryHref: "/services/database",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Database Architecture", href: "/services/database" },
    { label: "Cloud Backups & Security" },
  ],
  eyebrow: "DATABASE SPECIALTY 03",
  badge: "HARDENING & PITR",
  title: "Automated backups, SSL enforcement, and zero-downtime cloud hardening.",
  subtitle:
    "Protect live operational databases with scheduled snapshots, Point-in-Time Recovery (PITR), verified TLS encryption, and staged cutovers that keep teams online.",
  primaryCtaLabel: "Harden your production database",
  deliveryWindow: "1–2 weeks",
  quickAnswer:
    "Arch Computing delivers cloud database hardening, automated backups, and zero-downtime cutovers in 1–2 weeks. Built on 3 years of engineering experience in Uganda — powering live systems like the Smart Report Engine (207 learners, 19 cohorts, 1,600+ marks records) — we configure PITR snapshots, SSL/TLS enforcement, and staged health checks with 100% Schema, SQL, and Source Code ownership on Mobile Money (MTN MoMo & Airtel Money) or Card milestones.",
  interactiveProof: {
    eyebrow: "INTERACTIVE BACKUP & CUTOVER CONSOLE",
    title: "Inspect backup snapshots, verify SSL, and step through zero-downtime cutover.",
    subtitle:
      "Click between automated WAL backup snapshots, run a live SSL check simulation, and toggle Staging -> Health Check -> Live Cutover.",
    widget: <CloudDevopsWidget />,
  },
  whoItIsFor: [
    "Organizations running live databases without tested automated backup and restore procedures.",
    "Teams upgrading or relocating databases who cannot afford daytime downtime during school or business hours.",
    "Operators needing verified SSL/TLS encryption, least-privilege credentials, and audit logging.",
    "Businesses moving critical records off fragile local office servers onto managed cloud infrastructure.",
    "Engineering teams wanting repeatable staging-to-production deployment checks before schema updates.",
  ],
  problemsSolved: [
    {
      before: "A single corrupted update, laptop failure, or accidental delete wiping out months of records.",
      after: "Automated daily snapshots plus continuous WAL Point-in-Time Recovery with tested restore steps.",
    },
    {
      before: "Database connections running unencrypted or sharing one master admin password across every app.",
      after: "Enforced TLS 1.3 / sslmode=verify-full transport encryption and scoped service-role credentials.",
    },
    {
      before: "Risky weekend schema edits applied directly to live production without a dry run.",
      after: "Staged migration flow: Staging dry-run -> Health Check verification -> Zero-downtime Live Cutover.",
    },
    {
      before: "No visibility into backup health, storage growth, or failing connections until staff complain.",
      after: "Automated health checks, pool monitoring, and clear operational runbooks owned by your team.",
    },
  ],
  deliverables: [
    {
      title: "Automated Backup & PITR Policy",
      desc: "Scheduled base snapshots and continuous WAL archiving configured with verified restore testing.",
    },
    {
      title: "SSL/TLS & Credential Hardening",
      desc: "Strict encrypted connection enforcement, rotated service keys, and least-privilege database roles.",
    },
    {
      title: "Staging & Zero-Downtime Cutover",
      desc: "Isolated staging environment with pre-cutover health probes and instant snapshot rollback paths.",
    },
    {
      title: "Connection Pooling & Stability",
      desc: "pgBouncer pooling tuned so bursts of staff or portal traffic never exhaust database connections.",
    },
    {
      title: "Audit Logging & Health Checks",
      desc: "Timestamped mutation logs on critical tables plus automated endpoint and latency health monitoring.",
    },
    {
      title: "Runbooks & Full Ownership",
      desc: "Complete infrastructure config, SQL scripts, recovery runbooks, and Source Code in your own account.",
    },
  ],
  techStack: [
    {
      category: "Backup & Recovery",
      items: ["Point-in-Time Recovery", "WAL Archiving", "SHA-256 Checksums", "Restore Drills"],
    },
    {
      category: "Transport & Auth",
      items: ["TLS 1.3 / SSL Verify", "Least-Privilege Roles", "Key Rotation", "RLS Guardrails"],
    },
    {
      category: "Cutover & Pooling",
      items: ["Staging Branches", "Health Check Probes", "pgBouncer", "Atomic DNS/URI Swap"],
    },
    {
      category: "Observability",
      items: ["Audit Log Triggers", "Query Latency Checks", "Storage Alerts", "Recovery Runbooks"],
    },
  ],
  proofHighlight: {
    eyebrow: "RELIABLE PRODUCTION OPERATIONS",
    title: "Built for Live Ugandan Institutional Workloads",
    desc: "Our database hardening practices keep production platforms like the Smart Report Engine dependable across 207 learners, 19 active cohorts, and 1,600+ live marks records — even under intermittent local connectivity.",
    metrics: [
      { value: "1–2 wks", label: "Typical cloud hardening sprint" },
      { value: "207", label: "Learners protected in live production" },
      { value: "19", label: "Active cohorts with intact audit history" },
      { value: "1,600+", label: "Marks records backed by recovery plan" },
    ],
    note: "Verified Arch Computing engineering standard · Zero invented uptime claims.",
  },
  pricingNote: {
    headline: "Focused 1–2 week hardening sprint with clear verification.",
    detail:
      "Cloud backup, SSL hardening, and zero-downtime migration setup typically completes in 1–2 weeks. Billed by milestone via Mobile Money (MTN MoMo & Airtel Money) or Card, with 100% Schema, SQL, and configuration ownership.",
    factors: [
      "Current hosting setup (local server, VPS, or managed Supabase/Postgres)",
      "Backup retention window and Point-in-Time Recovery requirements",
      "Number of application services requiring zero-downtime cutover",
      "Full recovery runbooks, SQL, and Source Code handed over on completion",
    ],
  },
  faqs: [
    {
      q: "What is Point-in-Time Recovery (PITR) and why does it matter?",
      a: "Daily snapshots only protect you up to the last night's backup. PITR continuously archives transaction logs so we can restore your database to the exact minute before an accidental deletion or bad script.",
    },
    {
      q: "Can you harden our database without taking our staff offline?",
      a: "Yes. We prepare and verify everything in Staging first, run automated health checks, and execute an atomic cutover with an armed rollback snapshot.",
    },
    {
      q: "Do we control our own cloud and database accounts?",
      a: "Yes. We configure everything inside organization accounts you own and hand over 100% of the SQL schemas, infrastructure scripts, and recovery documentation.",
    },
    {
      q: "Can you migrate a database currently sitting on an office server to the cloud?",
      a: "Yes. We audit the local database, set up encrypted SSL transport and backups in the cloud target, verify row checksums, and cut over cleanly.",
    },
    {
      q: "How do milestones and payments work for a 1–2 week hardening sprint?",
      a: "You pay per milestone — initial audit & staging setup, followed by verified backup/SSL cutover and runbook handover — via MTN MoMo, Airtel Money, or Card.",
    },
  ],
};

export function CloudDevopsSecurityPage() {
  return <ServicePageTemplate config={CLOUD_DEVOPS_SECURITY_CONFIG} />;
}
