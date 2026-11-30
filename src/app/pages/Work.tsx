import { useEffect } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  MessageSquare,
  Receipt,
  Server,
  ShieldCheck,
  Smartphone,
  Users,
  WifiOff,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";
import { OwnershipSection } from "../components/OwnershipSection";

function upsertMeta(
  attrName: "name" | "property",
  attrValue: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function Work() {
  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I am reviewing your Engineering Showcase and would like to request a quote."
  )}`;

  useEffect(() => {
    document.title = "Engineering Showcase & Work — Arch Computing (Uganda)";
    upsertMeta(
      "name",
      "description",
      "Production systems, architectural case studies, and active R&D tools built by Arch Computing for businesses in Uganda and remote partners."
    );
    upsertMeta(
      "property",
      "og:title",
      "Engineering Showcase & Work — Arch Computing"
    );
    upsertMeta(
      "property",
      "og:description",
      "Production systems, architectural case studies, and active R&D tools built by Arch Computing for businesses in Uganda and remote partners."
    );
  }, []);

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* 1. HERO / HEADER */}
      <section
        aria-labelledby="work-hero-heading"
        className="bg-bg-dark border-b border-border-dark py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-text-white mb-6">
              <span
                className="w-2 h-2 rounded-full bg-accent-keystone shrink-0"
                aria-hidden="true"
              />
              <span>{BRAND.location} • Engineering Showcase</span>
            </p>

            <h1
              id="work-hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              Real software engineered for{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                actual operations.
              </em>
            </h1>

            <p className="mt-6 text-[length:var(--text-lead)] text-text-muted leading-relaxed">
              We build dependable web applications, data systems, and automation
              workflows for businesses in Uganda and remote partners. Every
              project is documented with honest technical architecture,
              verified metrics, and transparent ownership terms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#production-case-study"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Production System</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="#arch-labs"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FlaskConical className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Arch Labs (In Development)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION 1: PRODUCTION SYSTEM (SMART REPORT ENGINE) */}
      <section
        id="production-case-study"
        aria-labelledby="production-heading"
        className="bg-bg-paper text-text-ink py-20 border-b border-border-paper"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-paper-warm border border-border-paper font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-light mb-3">
                <span className="w-2 h-2 rounded-full bg-accent-keystone shrink-0" aria-hidden="true" />
                <span>01 // Production Deployment • Uganda</span>
              </p>
              <h2
                id="production-heading"
                className="text-[length:var(--text-display)] leading-tight font-extrabold tracking-tight text-text-ink"
              >
                Smart Report Engine: School Academic Grading &amp; PDF System
              </h2>
            </div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-bg-dark text-text-white shrink-0 self-start md:self-auto">
              Live in Production
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Context & Architecture */}
            <div className="lg:col-span-7 space-y-8">
              <div className="prose text-text-ink/80 text-base leading-relaxed space-y-4">
                <p className="font-semibold text-text-ink text-lg">
                  A custom production marks entry, grading pipeline, and PDF
                  report card generation engine engineered by Arch Computing for
                  an active Ugandan school (client name withheld by request).
                </p>
                <p>
                  Before implementation, teachers manually hand-wrote marks on
                  paper rosters, and office administrators spent over two weeks
                  calculating grade aggregates and typing individual student
                  reports at the end of each term. Transcription errors, lost
                  mark sheets, and formatting inconsistencies caused severe
                  delays before parent report distribution.
                </p>
                <p>
                  Arch Computing engineered an integrated system providing
                  role-based access, instant grade calculations, local caching
                  for unstable campus internet, and automated bulk PDF report
                  card generation.
                </p>
              </div>

              {/* Technical Architecture Pillars */}
              <div>
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-light mb-4">
                  Technical Architecture Breakdown
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-[var(--radius-md)] bg-bg-paper-warm border border-border-paper">
                    <div className="flex items-center gap-2.5 mb-2 text-text-ink font-bold text-sm">
                      <Layers className="w-4 h-4 text-accent-keystone shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>React &amp; TypeScript Frontend</span>
                    </div>
                    <p className="text-xs text-text-ink/70 leading-relaxed">
                      High-density mobile and desktop teacher portals designed
                      for rapid keyboard numeric entry, column navigation, and
                      immediate client-side validation.
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-md)] bg-bg-paper-warm border border-border-paper">
                    <div className="flex items-center gap-2.5 mb-2 text-text-ink font-bold text-sm">
                      <Database className="w-4 h-4 text-accent-keystone shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Supabase &amp; PostgreSQL</span>
                    </div>
                    <p className="text-xs text-text-ink/70 leading-relaxed">
                      Relational schema with row-level security (RLS) guaranteeing
                      teachers edit only their assigned subject streams, while
                      administrators view school-wide analytics.
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-md)] bg-bg-paper-warm border border-border-paper">
                    <div className="flex items-center gap-2.5 mb-2 text-text-ink font-bold text-sm">
                      <WifiOff className="w-4 h-4 text-accent-keystone shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Offline Sync &amp; Caching</span>
                    </div>
                    <p className="text-xs text-text-ink/70 leading-relaxed">
                      Local storage transaction queue that preserves teacher
                      marks inputs during intermittent campus power or cellular cuts,
                      automatically syncing when connectivity returns.
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-md)] bg-bg-paper-warm border border-border-paper">
                    <div className="flex items-center gap-2.5 mb-2 text-text-ink font-bold text-sm">
                      <FileText className="w-4 h-4 text-accent-keystone shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Automated PDF Engine</span>
                    </div>
                    <p className="text-xs text-text-ink/70 leading-relaxed">
                      Deterministic report compiler turning thousands of marks
                      into standardized, printable terminal report cards with
                      automated position calculation and grade remarks.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Verified Metrics Box */}
            <div className="lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] bg-bg-dark text-text-white p-7 border border-border-dark shadow-2xl space-y-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech text-accent-text-dark uppercase tracking-wider mb-2">
                    <span>Verified Production Metrics</span>
                    <span>Active Deployment</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-white">
                    Live Operational Scale
                  </h3>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Measured directly from live production usage. School name
                    and learner names withheld for client confidentiality.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-[var(--radius-sm)] bg-bg-dark-surface border border-border-dark">
                    <div className="flex items-center gap-1.5 text-accent-text-dark font-mono-tech text-xs mb-1">
                      <GraduationCap className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Learners</span>
                    </div>
                    <p className="text-3xl font-extrabold text-text-white tracking-tight">
                      207
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      Enrolled learners managed
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-sm)] bg-bg-dark-surface border border-border-dark">
                    <div className="flex items-center gap-1.5 text-accent-text-dark font-mono-tech text-xs mb-1">
                      <Users className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Staff</span>
                    </div>
                    <p className="text-3xl font-extrabold text-text-white tracking-tight">
                      19
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      Active operational staff
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-sm)] bg-bg-dark-surface border border-border-dark">
                    <div className="flex items-center gap-1.5 text-accent-text-dark font-mono-tech text-xs mb-1">
                      <Users className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Teachers</span>
                    </div>
                    <p className="text-3xl font-extrabold text-text-white tracking-tight">
                      20+
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      Active teachers using portal
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-sm)] bg-bg-dark-surface border border-border-dark">
                    <div className="flex items-center gap-1.5 text-accent-text-dark font-mono-tech text-xs mb-1">
                      <Database className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Pipeline</span>
                    </div>
                    <p className="text-3xl font-extrabold text-text-white tracking-tight">
                      1,600+
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      Live term marks records
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border-dark flex items-start gap-3 text-xs text-text-muted">
                  <ShieldCheck className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                  <p className="leading-relaxed">
                    Source Code and database architecture handed over in full.
                    Built on 3 years of software engineering experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION 2: ARCH LABS (IN DEVELOPMENT / ACTIVE R&D) */}
      <section
        id="arch-labs"
        aria-labelledby="labs-heading"
        className="bg-bg-dark py-20 border-b border-border-dark"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-dark mb-3">
              <FlaskConical className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>02 // Arch Labs • Systems in Development</span>
            </p>
            <h2
              id="labs-heading"
              className="text-[length:var(--text-display)] leading-tight font-extrabold tracking-tight text-text-white"
            >
              Foundational modules for East African infrastructure.
            </h2>
            <p className="mt-4 text-[length:var(--text-lead)] text-text-muted leading-relaxed">
              Alongside custom client builds, we build internal tools and
              automation modules engineered specifically for low-bandwidth,
              mobile-first, and Mobile Money operational environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Lab Tool 1: Arch AI WhatsApp Engine */}
            <div className="rounded-[var(--radius-lg)] bg-bg-dark-surface border border-border-dark p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-9 h-9 rounded-[var(--radius-sm)] bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 text-accent-text-dark">
                    <Bot className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
                    Active Beta
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text-white leading-snug">
                  Arch AI: WhatsApp Business Workflow Engine
                </h3>
                <p className="text-xs font-mono-tech text-text-muted mt-1">
                  Meta Cloud API • Vector Retrieval • Human Fallback
                </p>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  An automated assistant responding instantly to customer
                  questions, verifying stock quantities, and capturing qualified
                  sales leads 24/7 with seamless human handoff.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-dark flex items-center justify-between text-xs font-mono-tech text-text-muted">
                <span>In-House Testing</span>
                <span className="text-accent-text-dark font-bold">Uganda</span>
              </div>
            </div>

            {/* Lab Tool 2: MoMo Webhook Reconciler */}
            <div className="rounded-[var(--radius-lg)] bg-bg-dark-surface border border-border-dark p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-9 h-9 rounded-[var(--radius-sm)] bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 text-accent-text-dark">
                    <Receipt className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
                    API Sandbox
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text-white leading-snug">
                  Mobile Money Webhook Reconciler
                </h3>
                <p className="text-xs font-mono-tech text-text-muted mt-1">
                  MTN MoMo API • Airtel Money • Idempotent Queue
                </p>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  Universal webhook router matching incoming Mobile Money SMS
                  and API transaction callbacks directly against pending invoices
                  without manual end-of-day bank reconciliations.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-dark flex items-center justify-between text-xs font-mono-tech text-text-muted">
                <span>Sandbox Verification</span>
                <span className="text-accent-text-dark font-bold">API Link</span>
              </div>
            </div>

            {/* Lab Tool 3: Lightweight Offline POS */}
            <div className="rounded-[var(--radius-lg)] bg-bg-dark-surface border border-border-dark p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-9 h-9 rounded-[var(--radius-sm)] bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 text-accent-text-dark">
                    <Smartphone className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
                    Prototype Staged
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text-white leading-snug">
                  Lightweight Multi-Branch POS &amp; Inventory
                </h3>
                <p className="text-xs font-mono-tech text-text-muted mt-1">
                  IndexedDB • Delta Sync • Touch Optimized
                </p>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  Single-page retail point-of-sale interface designed for
                  low-spec Android tablets and 3G cellular data, recording stock
                  movements with zero lag during power brownouts.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-dark flex items-center justify-between text-xs font-mono-tech text-text-muted">
                <span>Architecture Staged</span>
                <span className="text-accent-text-dark font-bold">Retail Flow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLIENT OWNERSHIP EMBED */}
      <OwnershipSection variant="compact" />

      {/* 5. CLOSING CTA */}
      <section
        aria-labelledby="work-closing-heading"
        className="bg-bg-dark border-t border-border-dark py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-2">
              Next Step
            </p>
            <h2
              id="work-closing-heading"
              className="text-2xl md:text-3xl font-extrabold text-text-white tracking-tight"
            >
              Have a system to build or an operation to automate?
            </h2>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              Tell us about your operational bottlenecks or software goals. We
              provide clear written scopes and custom quotations without
              sales pressure.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Submit Quote Form</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
