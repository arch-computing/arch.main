import { useEffect } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Database,
  HeartHandshake,
  Layers,
  MapPin,
  MessageSquare,
  Receipt,
  ShieldCheck,
  Smartphone,
  Users,
  Zap,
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

export function About() {
  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I read your About page and would like to discuss a project."
  )}`;

  useEffect(() => {
    document.title = "About Us — Arch Computing (Uganda)";
    upsertMeta(
      "name",
      "description",
      "Arch Computing is an independent digital engineering agency in Uganda, building dependable websites, internal software, and workflow automations."
    );
    upsertMeta("property", "og:title", "About Us — Arch Computing");
    upsertMeta(
      "property",
      "og:description",
      "Arch Computing is an independent digital engineering agency in Uganda, building dependable websites, internal software, and workflow automations."
    );
  }, []);

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="about-hero-heading"
        className="bg-bg-dark border-b border-border-dark py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-text-white mb-6">
              <span
                className="w-2 h-2 rounded-full bg-accent-keystone shrink-0"
                aria-hidden="true"
              />
              <span>{BRAND.location} • About Arch Computing</span>
            </p>

            <h1
              id="about-hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              Independent digital engineering,{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                built for dependability.
              </em>
            </h1>

            <p className="mt-6 text-[length:var(--text-lead)] text-text-muted leading-relaxed">
              Arch Computing is an independent software and digital engineering
              practice founded in Uganda. We build fast websites, internal
              business systems, and automated customer workflows that operate
              reliably on everyday mobile phones, cellular connections, and
              local payment channels.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Talk with an engineer</span>
              </a>

              <Link
                to="/work"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Engineering Showcase</span>
                <ArrowRight className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED EXPERIENCE LEDGER */}
      <section
        aria-labelledby="verified-stats-heading"
        className="bg-bg-dark-surface border-b border-border-dark py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="verified-stats-heading" className="sr-only">
            Verified Engineering Experience
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-[var(--radius-md)] bg-bg-dark border border-border-dark">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-1">
                Experience
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-text-white tracking-tight">
                3 Years
              </p>
              <p className="text-xs text-text-muted mt-1 leading-snug">
                Practical software &amp; web engineering foundation
              </p>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-bg-dark border border-border-dark">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-1">
                Handover
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-text-white tracking-tight">
                100%
              </p>
              <p className="text-xs text-text-muted mt-1 leading-snug">
                Source Code &amp; Design Files after full payment
              </p>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-bg-dark border border-border-dark">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-1">
                Focus
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-text-white tracking-tight">
                Uganda
              </p>
              <p className="text-xs text-text-muted mt-1 leading-snug">
                Headquartered locally, serving domestic &amp; remote clients
              </p>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-bg-dark border border-border-dark">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-1">
                Pricing
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-text-white tracking-tight">
                Custom
              </p>
              <p className="text-xs text-text-muted mt-1 leading-snug">
                Itemized written quotes based on approved scope
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UGANDA-FIRST ENGINEERING PHILOSOPHY (WARM PAPER) */}
      <section
        aria-labelledby="philosophy-heading"
        className="bg-bg-paper text-text-ink py-20 border-b border-border-paper"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-paper-warm border border-border-paper font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-light mb-3">
              <MapPin className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Uganda-First Engineering</span>
            </p>
            <h2
              id="philosophy-heading"
              className="text-[length:var(--text-display)] leading-tight font-extrabold tracking-tight text-text-ink"
            >
              Why engineering for local conditions creates better software.
            </h2>
            <p className="mt-4 text-[length:var(--text-lead)] text-text-ink/80 leading-relaxed">
              Building technology in East Africa requires engineering discipline.
              When software works smoothly on low-bandwidth cellular bundles and
              withstands connectivity interruptions, it delivers a superior
              experience for every user, anywhere in the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-[var(--radius-lg)] bg-bg-paper-warm border border-border-paper flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper inline-flex items-center justify-center text-accent-keystone mb-4">
                  <Smartphone className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-text-ink mb-2">
                  Mobile-First &amp; Data Lean
                </h3>
                <p className="text-sm text-text-ink/75 leading-relaxed">
                  Over 89% of digital connections in Uganda occur over cellular
                  data. We self-host lean fonts, compress assets, and eliminate
                  bloated third-party scripts so pages load instantly on standard
                  Android phones without consuming expensive data bundles.
                </p>
              </div>
              <p className="mt-6 font-mono-tech text-xs text-accent-text-light font-bold">
                01 // CELLULAR DISCIPLINE
              </p>
            </div>

            <div className="p-6 rounded-[var(--radius-lg)] bg-bg-paper-warm border border-border-paper flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper inline-flex items-center justify-center text-accent-keystone mb-4">
                  <Receipt className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-text-ink mb-2">
                  Mobile Money Built In
                </h3>
                <p className="text-sm text-text-ink/75 leading-relaxed">
                  With over 60 million registered Mobile Money accounts in Uganda,
                  checkout flows that ignore MTN MoMo and Airtel Money miss the
                  majority of paying buyers. We treat Mobile Money and automated
                  webhook reconciliations as primary payment channels.
                </p>
              </div>
              <p className="mt-6 font-mono-tech text-xs text-accent-text-light font-bold">
                02 // LOCAL PAYMENTS
              </p>
            </div>

            <div className="p-6 rounded-[var(--radius-lg)] bg-bg-paper-warm border border-border-paper flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper inline-flex items-center justify-center text-accent-keystone mb-4">
                  <Database className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-text-ink mb-2">
                  Resilient Under Interruptions
                </h3>
                <p className="text-sm text-text-ink/75 leading-relaxed">
                  Intermittent power and fluctuating mobile networks are a daily
                  reality. We architect operational systems with local storage
                  caching, offline sync queues, and idempotent transactions so
                  data is never lost when a signal drops.
                </p>
              </div>
              <p className="mt-6 font-mono-tech text-xs text-accent-text-light font-bold">
                03 // FAULT TOLERANCE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TEAM & PRACTICE STRUCTURE */}
      {/* [NEEDS-FOUNDER]: Founder profile, portrait, and biographical background are reserved pending founder provision. No placeholder or unverified names are rendered to public visitors. */}
      <section
        aria-labelledby="team-heading"
        className="bg-bg-dark py-20 border-b border-border-dark"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-dark mb-3">
              <Users className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Engineering Team &amp; Practices</span>
            </p>
            <h2
              id="team-heading"
              className="text-[length:var(--text-display)] leading-tight font-extrabold tracking-tight text-text-white"
            >
              How we organize and deliver projects.
            </h2>
            <p className="mt-4 text-[length:var(--text-lead)] text-text-muted leading-relaxed">
              We work in small, focused engineering squads where clients
              collaborate directly with the engineers designing and coding their
              systems—with zero junior contractor handoffs or unaccountable layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-[var(--radius-lg)] bg-bg-dark-surface border border-border-dark">
              <h3 className="text-lg font-bold text-text-white mb-2">
                Specialized Engineering Practices
              </h3>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                Our capabilities are grouped into four focused engineering
                divisions sharing unified design tokens and production standards:
              </p>
              <ul className="space-y-2.5 text-xs font-mono-tech text-text-white">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-keystone" />
                  <span>Web &amp; E-Commerce Storefronts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-keystone" />
                  <span>Automation &amp; Arch AI (Beta) WhatsApp Workflows</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-keystone" />
                  <span>Software &amp; Data Systems (Dashboards &amp; Databases)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-keystone" />
                  <span>Brand &amp; Product Design (Tokens &amp; Prototypes)</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-[var(--radius-lg)] bg-bg-dark-surface border border-border-dark">
              <h3 className="text-lg font-bold text-text-white mb-2">
                Direct Engineering Accountability
              </h3>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                Backed by 3 years of software engineering experience, every
                milestone is agreed in writing before implementation:
              </p>
              <div className="space-y-3 text-xs text-text-muted">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5" strokeWidth={2} />
                  <span>
                    <strong className="text-text-white">Written Scope:</strong> Clear
                    deliverables, fixed milestones, and transparent quotations.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5" strokeWidth={2} />
                  <span>
                    <strong className="text-text-white">Clean Handover:</strong> Full
                    Source Code and Design Files transferred after final settlement.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5" strokeWidth={2} />
                  <span>
                    <strong className="text-text-white">Human Oversight:</strong> Every
                    AI and automated flow includes operator fallback controls.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENT OWNERSHIP EMBED */}
      <OwnershipSection variant="full" />

      {/* 6. CLOSING CTA */}
      <section
        aria-labelledby="about-closing-heading"
        className="bg-bg-dark border-t border-border-dark py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-2">
              Next Step
            </p>
            <h2
              id="about-closing-heading"
              className="text-2xl md:text-3xl font-extrabold text-text-white tracking-tight"
            >
              Ready to work with an engineering team that builds for outcomes?
            </h2>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              Message us on WhatsApp or submit a short summary of your project.
              We will review your requirements and provide an honest written quote.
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
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
