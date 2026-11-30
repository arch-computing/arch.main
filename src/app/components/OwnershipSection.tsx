import { ArrowRight, Check, HelpCircle, ShieldCheck } from "lucide-react";
import { BRAND } from "../brand";

interface OwnershipItem {
  id: string;
  title: string;
  description: string;
  confirmed: boolean;
}

const OWNERSHIP_DELIVERABLES: OwnershipItem[] = [
  {
    id: "source-code",
    title: "Source Code",
    description:
      "Complete, readable application source code handed directly over to your team at launch.",
    confirmed: true,
  },
  {
    id: "design-files",
    title: "Design Files",
    description:
      "Full interface layouts, typography settings, and brand graphic assets ready for future updates.",
    confirmed: true,
  },
  {
    id: "git-history",
    title: "Full Git History",
    description:
      "Complete commit history and repository transfer so any future engineer can work without guesswork.",
    confirmed: false,
  },
  {
    id: "deployment-guide",
    title: "Deployment Guide",
    description:
      "Plain-language instructions covering how to run, update, and back up your website or system.",
    confirmed: false,
  },
  {
    id: "client-hosting",
    title: "Hosting in Client's Name",
    description:
      "Domains, hosting providers, and billing accounts registered directly under your own business name.",
    confirmed: false,
  },
  {
    id: "documented-workflows",
    title: "Documented Workflows",
    description:
      "Written operational notes explaining every automation rule, payment hook, and fallback path.",
    confirmed: false,
  },
];

const HANDOVER_PROMISES = [
  {
    title: "No vendor lock-in",
    detail:
      "Your website and codebase remain completely yours even if you build an in-house team later.",
  },
  {
    title: "Written scope first",
    detail:
      "Exact deliverables, timelines, and custom quotation are agreed in writing before work starts.",
  },
  {
    title: "Guided handover",
    detail:
      "We walk your team through all confirmed assets step by step prior to final sign-off.",
  },
];

export interface OwnershipSectionProps {
  variant?: "full" | "strip";
}

/**
 * OwnershipSection establishes transparent client asset ownership and handover guarantees.
 * Renders all 6 deliverable cards and the 3-promise callout in both strip and full variants.
 */
export function OwnershipSection({ variant = "full" }: OwnershipSectionProps) {
  const isStrip = variant === "strip";
  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I would like to discuss project ownership and request a quote."
  )}`;

  return (
    <section
      id="ownership"
      aria-labelledby="ownership-heading"
      className={`bg-bg-paper text-text-ink border-b border-border-paper font-sans-app ${
        isStrip ? "py-12 md:py-16" : "py-16 md:py-24"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
            Client Ownership
          </p>
          <h2
            id="ownership-heading"
            className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
          >
            Everything we build for you{" "}
            <em className="font-editorial italic font-normal text-accent-text-light">
              belongs to you.
            </em>
          </h2>
          <p className="mt-3 text-base md:text-[length:var(--text-lead)] text-text-body leading-relaxed max-w-[62ch]">
            When your system launches, your business retains clear ownership of
            its digital assets so you are never locked into an agency account.
          </p>
        </div>

        {/* 6 Deliverable Check-Cards Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${
            isStrip ? "mt-6" : "mt-8"
          }`}
        >
          {OWNERSHIP_DELIVERABLES.map((item) => (
            <article
              key={item.id}
              className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] p-5 md:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 ${
                      item.confirmed
                        ? "bg-accent-tint-light text-accent-text-light border border-accent-border-light"
                        : "bg-bg-paper-inset text-text-body border border-border-paper"
                    }`}
                    aria-hidden="true"
                  >
                    {item.confirmed ? (
                      <Check className="w-4 h-4" strokeWidth={2} />
                    ) : (
                      <HelpCircle className="w-4 h-4" strokeWidth={2} />
                    )}
                  </span>

                  <span
                    className={`font-mono-tech text-xs font-bold px-2.5 py-1 rounded-full border ${
                      item.confirmed
                        ? "bg-accent-tint-light text-accent-text-light border-accent-border-light"
                        : "bg-bg-paper-inset text-text-ink border-border-paper"
                    }`}
                  >
                    {item.confirmed ? "Confirmed" : "[NEEDS-FOUNDER: confirm]"}
                  </span>
                </div>

                <h3 className="mt-4 text-[length:var(--text-h3)] font-bold text-text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-body leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Dark Callout Card with 3 Short Promises */}
        <div className="mt-6 bg-bg-dark text-text-white border border-border-dark rounded-[var(--radius-lg)] p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border-dark-subtle">
            <div className="flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-[var(--radius-sm)] bg-accent-tint-dark border border-accent-keystone text-accent-text-dark inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <ShieldCheck className="w-5 h-5" strokeWidth={2} />
              </span>
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark font-bold">
                  Handover Commitment
                </p>
                <h3 className="text-lg md:text-xl font-bold text-text-white">
                  Three practical handover guarantees
                </h3>
              </div>
            </div>

            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm transition-colors shrink-0"
            >
              <span>Ask about ownership</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {HANDOVER_PROMISES.map((promise, idx) => (
              <div key={promise.title} className="flex flex-col gap-1.5">
                <p className="font-mono-tech text-xs font-bold text-accent-text-dark">
                  0{idx + 1} //
                </p>
                <h4 className="text-base font-bold text-text-white">
                  {promise.title}
                </h4>
                <p className="text-sm text-text-muted leading-relaxed">
                  {promise.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
