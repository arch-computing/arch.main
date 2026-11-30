import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  CreditCard,
  DollarSign,
  HelpCircle,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND } from "../brand";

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

interface FAQItem {
  id: string;
  category: "pricing" | "timelines" | "ownership" | "payments" | "technical";
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "pricing-structure",
    category: "pricing",
    categoryLabel: "Pricing & Quotes",
    question: "How are projects priced, and what currencies do you accept?",
    answer:
      "We prepare itemized custom quotations based on written scope. For businesses operating in Uganda, pricing is quoted transparently in Ugandan Shillings (UGX). For international and remote clients, we provide equivalent quotations in US Dollars (USD). We agree on the full price and milestone schedule in writing before any development starts.",
  },
  {
    id: "delivery-timelines",
    category: "timelines",
    categoryLabel: "Timelines & Delivery",
    question: "What are your typical project delivery timelines?",
    answer:
      "Delivery cycles depend on system complexity. For SME websites, custom storefronts, and internal operations dashboards, typical delivery is 2 to 4 weeks. For focused WhatsApp automations, payment webhook links, and Arch AI (Beta) workflows, typical setup is 1 to 2 weeks. Every project has firm milestone checkpoints agreed upfront.",
  },
  {
    id: "client-ownership",
    category: "ownership",
    categoryLabel: "Asset Ownership",
    question: "Who owns the source code and design files after completion?",
    answer:
      "Your business owns all deliverables. We believe in complete client independence with zero vendor lock-in. Both the full Source Code (clean React, TypeScript, and backend schemas) and complete Design Files (Figma source files and vector assets) are handed over directly to you after full payment is settled.",
  },
  {
    id: "payment-methods",
    category: "payments",
    categoryLabel: "Payment & MoMo",
    question: "What payment methods do you accept for invoices?",
    answer:
      "We accept MTN Mobile Money, Airtel Money, local Ugandan bank transfers (EFT/RTGS), and international card or bank wire payments. Payments are structured in clear milestones linked to verified deliverables.",
  },
  {
    id: "remote-clients",
    category: "technical",
    categoryLabel: "Technical & Remote",
    question: "Do you work with businesses and organisations outside Uganda?",
    answer:
      "Yes. While our primary market and engineering headquarters are in Uganda, we partner smoothly with remote clients across Africa, Europe, and North America using asynchronous video updates, live staging previews, and structured written checkpoints.",
  },
  {
    id: "ai-safety",
    category: "technical",
    categoryLabel: "Technical & Remote",
    question: "How does Arch AI (Beta) handle customer WhatsApp inquiries safely?",
    answer:
      "Arch AI is engineered with strict human-in-the-loop oversight. It is grounded in your verified business pricing, stock lists, and policies. If a customer inquiry is complex, asks for a human, or falls outside defined rules, your team is notified immediately to take over the conversation directly.",
  },
  {
    id: "post-launch-support",
    category: "timelines",
    categoryLabel: "Timelines & Delivery",
    question: "What support and training are provided after launch?",
    answer:
      "Every custom software and website build includes an operational walkthrough session for your team and dedicated post-launch monitoring. Because you own the full source code, your team or any developer can maintain the software, or you can partner with Arch Computing for ongoing feature sprints.",
  },
  {
    id: "getting-started",
    category: "pricing",
    categoryLabel: "Pricing & Quotes",
    question: "How do we get started on a project with Arch Computing?",
    answer:
      "Send us a quick message on WhatsApp (+256 762 336 559) or submit our short Contact form. Tell us what you want to build or what manual process is slowing your team down. We will review your requirements and provide an honest written proposal.",
  },
];

export function FAQs() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    new Set(["pricing-structure", "delivery-timelines"])
  );

  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I am reviewing your FAQ and would like to ask a question."
  )}`;

  useEffect(() => {
    document.title = "Frequently Asked Questions — Arch Computing (Uganda)";
    upsertMeta(
      "name",
      "description",
      "Clear answers regarding Arch Computing pricing in UGX and USD, 2-4 week delivery timelines, full source code ownership, and WhatsApp automations in Uganda."
    );
    upsertMeta(
      "property",
      "og:title",
      "Frequently Asked Questions — Arch Computing"
    );
    upsertMeta(
      "property",
      "og:description",
      "Clear answers regarding Arch Computing pricing in UGX and USD, 2-4 week delivery timelines, full source code ownership, and WhatsApp automations in Uganda."
    );
  }, []);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filteredItems = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesQuery =
      searchQuery.trim() === "" ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* 1. HERO HEADER */}
      <section
        aria-labelledby="faq-hero-heading"
        className="bg-bg-dark border-b border-border-dark py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-text-white mb-6">
              <HelpCircle className="w-3.5 h-3.5 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.location} • Common Questions &amp; Policies</span>
            </p>

            <h1
              id="faq-hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              Clear answers about working with{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                Arch Computing.
              </em>
            </h1>

            <p className="mt-6 text-[length:var(--text-lead)] text-text-muted leading-relaxed">
              Transparent answers regarding our custom quotation model in UGX
              and USD, 2–4 week delivery timelines, complete client ownership
              terms, and how we engineer systems for Ugandan SMEs and remote clients.
            </p>

            {/* Live Search Input */}
            <div className="mt-8 max-w-xl relative">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative">
                <Search
                  className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions (e.g. pricing, timelines, ownership, MoMo)..."
                  className="w-full min-h-12 pl-12 pr-4 py-3 rounded-full bg-bg-dark-surface border border-border-dark text-text-white placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-keystone transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACCORDION LIST (WARM PAPER SURFACE) */}
      <section
        aria-labelledby="faq-list-heading"
        className="bg-bg-paper text-text-ink py-16 md:py-20 border-b border-border-paper"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 id="faq-list-heading" className="text-xl md:text-2xl font-bold text-text-ink tracking-tight">
              Frequently Asked Questions
            </h2>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-xs">
              {[
                { id: "all", label: "All" },
                { id: "pricing", label: "Pricing" },
                { id: "timelines", label: "Timelines" },
                { id: "ownership", label: "Ownership" },
                { id: "payments", label: "Payments" },
                { id: "technical", label: "Technical" },
              ].map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-9 px-3 py-1.5 rounded-full font-bold uppercase transition-colors ${
                      isActive
                        ? "bg-bg-dark text-text-white"
                        : "bg-bg-paper-warm text-text-ink/80 hover:bg-border-paper border border-border-paper"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="p-8 rounded-[var(--radius-lg)] bg-bg-paper-warm border border-border-paper text-center">
              <p className="text-sm font-semibold text-text-ink">
                No matching questions found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-3 text-xs font-bold text-accent-text-light underline"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item) => {
                const isOpen = openIds.has(item.id);
                const answerId = `faq-answer-${item.id}`;
                const buttonId = `faq-btn-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="rounded-[var(--radius-md)] bg-bg-paper-warm border border-border-paper overflow-hidden transition-colors"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full min-h-14 p-5 text-left flex items-start justify-between gap-4 hover:bg-border-paper/40 transition-colors focus-visible:outline-2 focus-visible:outline-accent-keystone"
                    >
                      <div className="space-y-1">
                        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-accent-text-light block">
                          {item.categoryLabel}
                        </span>
                        <span className="text-base font-bold text-text-ink block leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-accent-text-light shrink-0 transition-transform duration-200 mt-1 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={answerId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 pb-5 pt-1 text-sm text-text-ink/80 leading-relaxed border-t border-border-paper/60"
                      >
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick Guidance Box */}
          <div className="mt-12 p-6 rounded-[var(--radius-lg)] bg-bg-paper-warm border border-border-paper flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-bold text-text-ink text-sm">
                Have a specific question about your project?
              </p>
              <p className="text-xs text-text-ink/70 mt-0.5">
                We respond directly with plain-language answers on WhatsApp.
              </p>
            </div>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 px-5 py-2.5 rounded-full bg-bg-dark hover:bg-bg-dark-surface text-text-white font-bold text-xs inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent-keystone" strokeWidth={2} aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. CLOSING CTA BAND */}
      <section
        aria-labelledby="faq-closing-heading"
        className="bg-bg-dark py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark mb-2">
              Next Step
            </p>
            <h2
              id="faq-closing-heading"
              className="text-2xl md:text-3xl font-extrabold text-text-white tracking-tight"
            >
              Ready to scope your project?
            </h2>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              We provide transparent custom quotations and agreed written
              milestones before any coding begins.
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
