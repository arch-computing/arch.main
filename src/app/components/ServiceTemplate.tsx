import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageSquare,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";

export interface AudienceCardSpec {
  segment: string;
  title: string;
  description: string;
}

export interface ProblemSolutionSpec {
  tag: string;
  title: string;
  before: string;
  after: string;
}

export interface DeliverableSpec {
  title: string;
  description: string;
}

export interface ProcessStepSpec {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export interface ProofMetricSpec {
  value: string;
  label: string;
}

export interface ServiceProofSpec {
  badge: string;
  title: string;
  summary: string;
  metrics: ProofMetricSpec[];
  note: string;
}

export interface FAQItemSpec {
  question: string;
  answer: string;
}

export interface ServiceTemplateProps {
  seo: {
    title: string;
    description: string;
    serviceName: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    lead: string;
    ctaLabel: string;
    whatsappMessage: string;
    highlights: string[];
    visual: ReactNode;
  };
  whoItIsFor: {
    eyebrow: string;
    heading: string;
    intro: string;
    audiences: AudienceCardSpec[];
  };
  problems: {
    eyebrow: string;
    heading: string;
    items: ProblemSolutionSpec[];
  };
  deliverables: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: DeliverableSpec[];
  };
  ownershipSlot?: ReactNode;
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: ProcessStepSpec[];
  };
  proof: {
    eyebrow: string;
    heading: string;
    data: ServiceProofSpec;
  };
  pricingSignal: {
    eyebrow: string;
    heading: string;
    summary: string;
    factors: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: FAQItemSpec[];
  };
  closingCta: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    whatsappMessage: string;
  };
}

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

/**
 * Canonical shared Service Page template following Charter Section 5.2:
 * Hero -> Who it is for -> Problems -> What you get -> (OwnershipSlot) -> How we work -> Proof -> Pricing signal -> FAQ -> CTA band.
 */
export function ServiceTemplate({
  seo,
  hero,
  whoItIsFor,
  problems,
  deliverables,
  ownershipSlot,
  process,
  proof,
  pricingSignal,
  faq,
  closingCta,
}: ServiceTemplateProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const heroWaUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    hero.whatsappMessage
  )}`;
  const pricingWaUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    pricingSignal.whatsappMessage
  )}`;
  const closingWaUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    closingCta.whatsappMessage
  )}`;

  useEffect(() => {
    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:type", "website");

    const ogImageUrl =
      typeof window !== "undefined"
        ? new URL(BRAND_LOGO, window.location.origin).toString()
        : BRAND_LOGO;
    upsertMeta("property", "og:image", ogImageUrl);

    const scriptId = "arch-service-jsonld";
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = scriptId;
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }

    ldScript.text = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: seo.serviceName,
        description: seo.description,
        areaServed: BRAND.location,
        provider: {
          "@type": "Organization",
          name: BRAND.name,
          email: BRAND.contactEmail,
          telephone: BRAND.phone,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ]);
  }, [seo.title, seo.description, seo.serviceName, faq.items]);

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* 1. HERO (Outcome, One Primary CTA) */}
      <section
        aria-labelledby="service-hero-heading"
        className="bg-bg-dark border-b border-border-dark py-12 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-text-white mb-5">
              <span
                className="w-2 h-2 rounded-full bg-accent-keystone shrink-0"
                aria-hidden="true"
              />
              <span>{hero.eyebrow}</span>
            </p>

            <h1
              id="service-hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              {hero.headlinePrefix}{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                {hero.headlineEmphasis}
              </em>
            </h1>

            <p className="mt-5 text-[length:var(--text-lead)] text-text-muted leading-relaxed max-w-[56ch]">
              {hero.lead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare
                  className="w-4 h-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{hero.ctaLabel}</span>
              </a>

              <a
                href="#service-proof"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>See live work proof</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>

            <ul className="mt-8 pt-6 border-t border-border-dark-subtle flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-white">
              {hero.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check
                    className="w-4 h-4 text-accent-text-dark shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">{hero.visual}</div>
        </div>
      </section>

      {/* 2. WHO IT IS FOR (Startup, SME, Professional / Organisation) */}
      <section
        id="service-who"
        aria-labelledby="service-who-heading"
        className="bg-bg-paper text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              {whoItIsFor.eyebrow}
            </p>
            <h2
              id="service-who-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              {whoItIsFor.heading}
            </h2>
            <p className="mt-2 text-base text-text-body leading-relaxed">
              {whoItIsFor.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whoItIsFor.audiences.map((aud, idx) => (
              <article
                key={aud.title}
                className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial italic text-3xl text-accent-text-light leading-none">
                    0{idx + 1}.
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-text-subtle-light">
                    {aud.segment}
                  </span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-extrabold text-text-ink">
                  {aud.title}
                </h3>
                <p className="text-sm text-text-body leading-relaxed">
                  {aud.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEMS WE SOLVE */}
      <section
        id="service-problems"
        aria-labelledby="service-problems-heading"
        className="bg-bg-dark text-text-white border-b border-border-dark py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
              {problems.eyebrow}
            </p>
            <h2
              id="service-problems-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-white"
            >
              {problems.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {problems.items.map((item) => (
              <article
                key={item.title}
                className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-md)] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-mono-tech text-xs font-bold text-accent-text-dark mb-2">
                    {item.tag}
                  </p>
                  <h3 className="text-[length:var(--text-h3)] font-bold text-text-white">
                    {item.title}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="p-3 rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark text-text-muted leading-relaxed">
                    <strong className="text-text-white">Common friction:</strong>{" "}
                    {item.before}
                  </div>
                  <div className="p-3 rounded-[var(--radius-sm)] bg-accent-tint-dark border border-accent-keystone text-text-white leading-relaxed">
                    <strong className="text-accent-text-dark">Our build:</strong>{" "}
                    {item.after}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT YOU GET */}
      <section
        id="service-deliverables"
        aria-labelledby="service-deliverables-heading"
        className="bg-bg-paper-warm text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              {deliverables.eyebrow}
            </p>
            <h2
              id="service-deliverables-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              {deliverables.heading}
            </h2>
            <p className="mt-2 text-base text-text-body leading-relaxed">
              {deliverables.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverables.items.map((item, idx) => (
              <article
                key={item.title}
                className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] p-6 flex flex-col gap-2"
              >
                <span className="font-mono-tech text-xs font-bold text-accent-text-light">
                  0{idx + 1} // INCLUDED
                </span>
                <h3 className="text-[length:var(--text-h3)] font-bold text-text-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-text-body leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Ownership Section Slot */}
      {ownershipSlot}

      {/* 5. HOW WE WORK (Steps and Timeline) */}
      <section
        id="service-process"
        aria-labelledby="service-process-heading"
        className="bg-bg-dark text-text-white border-b border-border-dark py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
              {process.eyebrow}
            </p>
            <h2
              id="service-process-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-white"
            >
              {process.heading}
            </h2>
            <p className="mt-2 text-base text-text-muted leading-relaxed">
              {process.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.steps.map((s) => (
              <article
                key={s.step}
                className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-md)] p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial italic text-3xl text-accent-text-dark leading-none">
                    {s.step}
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-text-muted">
                    {s.phase}
                  </span>
                </div>
                <h3 className="text-base font-bold text-text-white">
                  {s.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {s.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROOF (Verified Production Evidence) */}
      <section
        id="service-proof"
        aria-labelledby="service-proof-heading"
        className="bg-bg-paper text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              {proof.eyebrow}
            </p>
            <h2
              id="service-proof-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              {proof.heading}
            </h2>
          </div>

          <div className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-lg)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border-paper">
              <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-accent-tint-light text-accent-text-light border border-accent-border-light">
                {proof.data.badge}
              </span>
              <span className="font-mono-tech text-xs font-semibold text-text-subtle-light">
                VERIFIED PRODUCTION PROOF
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <h3 className="text-xl md:text-2xl font-extrabold text-text-ink">
                  {proof.data.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-text-body leading-relaxed">
                  {proof.data.summary}
                </p>
                <p className="mt-4 text-xs font-mono-tech text-text-subtle-light">
                  {proof.data.note}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {proof.data.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-bg-paper border border-border-paper rounded-[var(--radius-md)] p-5"
                  >
                    <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-accent-text-light tabular-nums">
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-text-ink leading-snug">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING SIGNAL */}
      <section
        id="service-pricing"
        aria-labelledby="service-pricing-heading"
        className="bg-bg-dark text-text-white border-b border-border-dark py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-lg)] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
                {pricingSignal.eyebrow}
              </p>
              <h2
                id="service-pricing-heading"
                className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-white"
              >
                {pricingSignal.heading}
              </h2>
              <p className="mt-3 text-base text-text-muted leading-relaxed max-w-[56ch]">
                {pricingSignal.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={pricingWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{pricingSignal.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
                <Link
                  to="/contact"
                  className="min-h-12 px-6 py-3 rounded-full bg-bg-dark hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center transition-colors"
                >
                  Request quote via email form
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-bg-dark border border-border-dark rounded-[var(--radius-md)] p-6">
              <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-dark mb-4">
                What determines your quotation
              </h3>
              <ul className="space-y-3 text-sm text-text-white">
                {pricingSignal.factors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-accent-text-dark shrink-0 mt-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ (5 to 7 Practical Questions) */}
      <section
        id="service-faq"
        aria-labelledby="service-faq-heading"
        className="bg-bg-paper-warm text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              {faq.eyebrow}
            </p>
            <h2
              id="service-faq-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              {faq.heading}
            </h2>
          </div>

          <div className="space-y-3">
            {faq.items.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              const panelId = `service-faq-panel-${idx}`;
              const btnId = `service-faq-btn-${idx}`;
              return (
                <div
                  key={item.question}
                  className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] overflow-hidden"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-12 px-5 py-4 flex items-center justify-between gap-4 text-left text-base font-bold text-text-ink hover:bg-bg-paper transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent-text-light shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 pb-5 pt-1 text-sm md:text-base text-text-body leading-relaxed border-t border-border-paper"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLOSING CTA BAND */}
      <section
        aria-labelledby="service-closing-heading"
        className="bg-bg-dark text-text-white py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-lg)] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
                {closingCta.eyebrow}
              </p>
              <h2
                id="service-closing-heading"
                className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-white"
              >
                {closingCta.heading}
              </h2>
              <p className="mt-3 text-base text-text-muted leading-relaxed">
                {closingCta.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={closingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare
                  className="w-4 h-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{closingCta.ctaLabel}</span>
              </a>

              <Link
                to="/contact"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open contact page</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
