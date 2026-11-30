import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Globe,
  Layers,
  MessageSquare,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";
import { OwnershipSection } from "../components/OwnershipSection";

type SimTab = "inquiry" | "payment";

const WHO_WE_HELP_PATHS = [
  {
    num: "01.",
    title: "Starting Out",
    description:
      "You are launching a new venture or storefront and need a fast website, clear messaging, and a simple way for first customers to contact or pay you.",
    ctaLabel: "Get a quote for a starter build",
    waText:
      "Hello Arch Computing, I am starting a new business and would like a quote for a website.",
  },
  {
    num: "02.",
    title: "Running a Business",
    description:
      "Your team is actively trading in Uganda and wants customer inquiries, Mobile Money checkout prompts, and daily order summaries handled smoothly.",
    ctaLabel: "Get a quote for business systems",
    waText:
      "Hello Arch Computing, I run a business in Uganda and would like a quote for automation and web systems.",
  },
  {
    num: "03.",
    title: "Larger Organisation or Outside Uganda",
    description:
      "You need a reliable engineering partner for custom software and data systems, internal portals, or remote product development with clear documentation.",
    ctaLabel: "Get a quote for technical work",
    waText:
      "Hello Arch Computing, I would like to request a quote for custom software and data systems.",
  },
];

const AUTOMATION_STORIES = [
  {
    tag: "01 // Customer Inquiries",
    channel: "WhatsApp & Web",
    title: "After-Hours Lead & Price Quoter",
    before:
      "Evening customer questions wait until the next morning while buyers message someone else.",
    after:
      "Customers receive accurate stock, pricing, and delivery details from your catalogue right away.",
  },
  {
    tag: "02 // Payments & Records",
    channel: "Mobile Money Flow",
    title: "Structured Payment & Order Logging",
    before:
      "Staff spend time matching forwarded transaction messages against scattered notebooks.",
    after:
      "Orders, customer details, and payment references stay organized in one clean dashboard.",
  },
  {
    tag: "03 // Operations Summary",
    channel: "Daily Overview",
    title: "Clear Daily Operations Brief",
    before:
      "Managers spend hours calling around just to see what moved yesterday and what needs follow-up.",
    after:
      "Start the workday with a straightforward summary of new orders, pending replies, and low stock.",
  },
];

const CORE_PRACTICES = [
  {
    title: "Web & E-Commerce",
    description:
      "Mobile-first websites and online stores engineered for fast loading on cellular data and simple checkout flows.",
    to: "/services/web",
    icon: Globe,
  },
  {
    title: "Automation & AI",
    badge: "Arch AI (Beta)",
    description:
      "Practical WhatsApp assistants and operational workflows connected to your real catalogue and business rules.",
    to: "/services/aura-ai",
    icon: Bot,
  },
  {
    title: "Software and Data Systems",
    description:
      "Custom web applications, portals, APIs, and structured relational databases organized for daily operations.",
    to: "/services/software-development",
    icon: Code2,
  },
  {
    title: "Product & UX Design",
    description:
      "Interactive interface prototypes, accessible mobile layouts, and coherent visual systems built from your brand.",
    to: "/services/design",
    icon: Layers,
  },
];

function upsertMetaTag(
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
 * Canonical Homepage implementing Prototype D (Merged Direction C+B).
 * Uses self-hosted Plus Jakarta Sans + Instrument Serif typography, alternating dark/paper
 * surfaces, labeled Example conversation simulator (zero telecom logos), and OwnershipSection strip.
 */
export function Home() {
  const [simTab, setSimTab] = useState<SimTab>("inquiry");

  const primaryQuoteUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I would like to discuss a project and request a quote."
  )}`;

  const archAiQuoteUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I would like to request a quote for Arch AI (Beta)."
  )}`;

  useEffect(() => {
    const pageTitle =
      "Arch Computing — Web Engineering, Software & AI Automation in Uganda";
    const pageDescription =
      "Arch Computing builds reliable websites, e-commerce checkout flows, custom software and data systems, and Arch AI (Beta) WhatsApp workflows for businesses in Uganda and remotely worldwide.";

    document.title = pageTitle;
    upsertMetaTag("name", "description", pageDescription);
    upsertMetaTag("property", "og:title", pageTitle);
    upsertMetaTag("property", "og:description", pageDescription);
    upsertMetaTag("property", "og:type", "website");

    const ogImageUrl =
      typeof window !== "undefined"
        ? new URL(BRAND_LOGO, window.location.origin).toString()
        : BRAND_LOGO;
    upsertMetaTag("property", "og:image", ogImageUrl);

    const scriptId = "arch-org-jsonld";
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = scriptId;
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }
    ldScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: BRAND.name,
      description: pageDescription,
      areaServed: BRAND.location,
      email: BRAND.contactEmail,
      telephone: BRAND.phone,
    });
  }, []);

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* SECTION 1: ASYMMETRIC DARK HERO + EXAMPLE CONVERSATION SIMULATOR */}
      <section
        aria-labelledby="hero-heading"
        className="bg-bg-dark border-b border-border-dark py-12 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold text-text-white mb-5">
              <span
                className="w-2 h-2 rounded-full bg-accent-keystone shrink-0"
                aria-hidden="true"
              />
              <span>
                {BRAND.location} • Startups, Growing Businesses &amp; Remote Teams
              </span>
            </p>

            <h1
              id="hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              Turn your website and WhatsApp line into a{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                system that never drops a customer.
              </em>
            </h1>

            <p className="mt-5 text-[length:var(--text-lead)] text-text-muted leading-relaxed max-w-[56ch]">
              We build fast websites, Mobile Money-ready checkout flows, custom
              software and data systems, and practical AI workflows that reply
              to buyers and keep your records clear around the clock.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={primaryQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Get a quote on WhatsApp</span>
              </a>

              <a
                href="#who"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>See who we help</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 pt-6 border-t border-border-dark-subtle flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-white">
              <li className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>MTN MoMo &amp; Airtel Money workflows</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Written custom quote before you start</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>You keep your code &amp; design files</span>
              </li>
            </ul>
          </div>

          {/* Interactive Example Conversation Preview (Zero telecom logos, explicit label) */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Example conversation preview of Arch AI Beta"
              className="bg-sim-bg border border-sim-border rounded-[var(--radius-lg)] overflow-hidden shadow-2xl"
            >
              <div className="bg-sim-bar px-4 py-3 border-b border-sim-border flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-full bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 shrink-0"
                    aria-hidden="true"
                  >
                    <img
                      src={BRAND_LOGO}
                      alt=""
                      width={20}
                      height={20}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-text-white leading-tight">
                      Business WhatsApp Line
                    </p>
                    <p className="text-xs text-text-muted leading-tight mt-0.5">
                      Powered by Arch AI (Beta)
                    </p>
                  </div>
                </div>

                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
                  Example conversation
                </span>
              </div>

              {/* Tab Switcher (48px tap targets) */}
              <div
                role="tablist"
                aria-label="Example workflow steps"
                className="grid grid-cols-2 border-b border-sim-border bg-bg-dark-surface"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={simTab === "inquiry"}
                  onClick={() => setSimTab("inquiry")}
                  className={`min-h-12 px-3 text-xs font-bold uppercase tracking-wider font-mono-tech transition-colors ${
                    simTab === "inquiry"
                      ? "bg-sim-bg text-accent-text-dark border-b-2 border-accent-keystone"
                      : "text-text-muted hover:text-text-white"
                  }`}
                >
                  1. Stock Inquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={simTab === "payment"}
                  onClick={() => setSimTab("payment")}
                  className={`min-h-12 px-3 text-xs font-bold uppercase tracking-wider font-mono-tech transition-colors ${
                    simTab === "payment"
                      ? "bg-sim-bg text-accent-text-dark border-b-2 border-accent-keystone"
                      : "text-text-muted hover:text-text-white"
                  }`}
                >
                  2. Order &amp; Receipt
                </button>
              </div>

              <div className="p-4 sm:p-5 space-y-3">
                {simTab === "inquiry" ? (
                  <>
                    <div className="max-w-[90%] rounded-[var(--radius-md)] rounded-tl-none bg-sim-bubble-in border border-sim-border p-3.5 text-sm text-text-white">
                      <p className="font-mono-tech text-xs text-text-muted flex justify-between gap-2 mb-1">
                        <span>Customer (Sample)</span>
                        <span>21:42 EAT</span>
                      </p>
                      <p className="leading-relaxed">
                        Evening! Do you still have the solar water heater unit in
                        stock, and what does delivery inside Uganda cost?
                      </p>
                    </div>

                    <div className="ml-auto max-w-[92%] rounded-[var(--radius-md)] rounded-tr-none bg-sim-bubble-out border border-sim-bubble-out-border p-3.5 text-sm text-text-white">
                      <p className="font-mono-tech text-xs text-accent-text-dark flex justify-between gap-2 mb-1">
                        <span>Arch AI (Beta) • Sample Reply</span>
                        <span>21:42</span>
                      </p>
                      <p className="leading-relaxed">
                        Good evening! Example item stock: <strong>3 units</strong>{" "}
                        available from our catalogue.
                      </p>
                      <p className="mt-2 leading-relaxed">
                        Reply <strong>ORDER</strong> for a Mobile Money prompt
                        (MTN MoMo or Airtel Money), or type <strong>TEAM</strong>{" "}
                        to hold a request for morning staff review.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="max-w-[85%] rounded-[var(--radius-md)] rounded-tl-none bg-sim-bubble-in border border-sim-border p-3.5 text-sm text-text-white">
                      <p className="font-mono-tech text-xs text-text-muted flex justify-between gap-2 mb-1">
                        <span>Customer (Sample)</span>
                        <span>21:43 EAT</span>
                      </p>
                      <p className="leading-relaxed">
                        ORDER — I will complete payment via Mobile Money now.
                      </p>
                    </div>

                    <div className="ml-auto max-w-[92%] rounded-[var(--radius-md)] rounded-tr-none bg-sim-bubble-out border border-sim-bubble-out-border p-3.5 text-sm text-text-white">
                      <p className="font-mono-tech text-xs text-accent-text-dark flex justify-between gap-2 mb-1">
                        <span>Arch AI (Beta) • Sample Receipt</span>
                        <span>21:44</span>
                      </p>
                      <p className="leading-relaxed">
                        Order logged for morning dispatch confirmation.
                      </p>
                      <div className="mt-2.5 p-3 rounded-[var(--radius-sm)] bg-sim-receipt-bg border-l-4 border-accent-keystone font-mono-tech text-xs text-text-white">
                        Example status: Mobile Money reference verified • Item
                        reserved for customer confirmation
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="bg-sim-bar px-4 py-2.5 border-t border-sim-border flex items-center justify-between font-mono-tech text-xs text-text-muted">
                <span>Example conversation • No real customer data</span>
                <span className="text-accent-text-dark font-bold">Beta</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO WE HELP (Warm Paper Alternating Section) */}
      <section
        id="who"
        aria-labelledby="who-heading"
        className="bg-bg-paper text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              Who We Help
            </p>
            <h2
              id="who-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              Three paths, one clear quote process.
            </h2>
            <p className="mt-2 text-base text-text-body leading-relaxed">
              Whether you are validating a new venture in {BRAND.location} or
              connecting larger operational systems remotely, every project
              starts with a clear written scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WHO_WE_HELP_PATHS.map((path) => (
              <article
                key={path.num}
                className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="font-editorial italic text-3xl text-accent-text-light leading-none">
                    {path.num}
                  </p>
                  <h3 className="mt-3 text-[length:var(--text-h3)] font-extrabold text-text-ink">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-body leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <a
                  href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(path.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 inline-flex items-center gap-1.5 text-sm font-bold text-accent-text-light hover:underline"
                >
                  <span>{path.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FLAGSHIP AUTOMATION & ARCH AI (BETA) */}
      <section
        id="automation"
        aria-labelledby="automation-heading"
        className="bg-bg-dark text-text-white border-b border-border-dark py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
                Flagship Service // Automation &amp; AI
              </p>
              <h2
                id="automation-heading"
                className="text-[length:var(--text-h2)] leading-[1.12] font-extrabold tracking-tight text-text-white"
              >
                Reduce manual follow-up across sales and operations.
              </h2>
            </div>

            <a
              href={primaryQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors self-start md:self-auto shrink-0"
            >
              <span>Get a quote</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {AUTOMATION_STORIES.map((story) => (
              <article
                key={story.title}
                className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-md)] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-xs font-bold text-accent-text-dark mb-2">
                    <span>{story.tag}</span>
                    <span>{story.channel}</span>
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-bold text-text-white">
                    {story.title}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="p-3 rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark text-text-muted leading-relaxed">
                    <strong className="text-text-white">Before:</strong>{" "}
                    {story.before}
                  </div>
                  <div className="p-3 rounded-[var(--radius-sm)] bg-accent-tint-dark border border-accent-keystone text-text-white leading-relaxed">
                    <strong className="text-accent-text-dark">After:</strong>{" "}
                    {story.after}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Inset Product Card: Arch AI (Beta) */}
          <div className="bg-bg-paper text-text-ink border border-border-paper rounded-[var(--radius-lg)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-paper mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-accent-tint-light text-accent-text-light border border-accent-border-light">
                  Beta Product
                </span>
                <span className="font-mono-tech text-xs font-bold text-text-subtle-light">
                  ARCH AI // IN-HOUSE TOOL
                </span>
              </div>
              <span className="text-sm text-text-body">
                Connected to your approved price list, stock, and policies
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <h3 className="text-xl md:text-2xl font-extrabold text-text-ink">
                  Arch AI (Beta) — Guided WhatsApp &amp; Workflow Assistant
                </h3>
                <p className="mt-3 text-base text-text-body leading-relaxed">
                  Arch AI is our in-house Beta product built alongside custom
                  client engagements. It links your approved product catalogue
                  and company rules directly to WhatsApp and internal sheets—so
                  routine buyer questions get accurate answers quickly and complex
                  cases pass to your team.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={archAiQuoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 px-6 py-3 rounded-full bg-text-ink hover:bg-text-body text-bg-paper font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Request Arch AI (Beta) quote</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                  <Link
                    to="/services/aura-ai"
                    className="min-h-12 px-5 py-3 rounded-full border border-border-paper bg-bg-paper-card hover:bg-bg-paper-warm text-text-ink font-semibold text-sm inline-flex items-center justify-center transition-colors"
                  >
                    Explore Automation &amp; AI
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-bg-paper-inset border border-border-paper rounded-[var(--radius-md)] p-5">
                <h4 className="text-base font-bold text-text-ink">
                  Custom Quotation Based on Scope
                </h4>
                <p className="mt-2 text-sm text-text-body leading-relaxed">
                  Every business workflow is different. We start with a short
                  discovery conversation, map out what needs connecting, and share
                  a written custom quotation before work begins.
                </p>
                <a
                  href={`mailto:${BRAND.contactEmail}?subject=Arch%20Computing%20Quote%20Inquiry`}
                  className="mt-3 min-h-12 inline-flex items-center text-sm font-bold text-accent-text-light hover:underline break-all"
                >
                  Or email {BRAND.contactEmail} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FOUR CORE PRACTICES (Software + Data Systems Merged) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="bg-bg-paper-warm text-text-ink border-b border-border-paper py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-2">
              What We Build
            </p>
            <h2
              id="services-heading"
              className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-ink"
            >
              Four core practices, structured cleanly.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PRACTICES.map((practice) => {
              const Icon = practice.icon;
              return (
                <article
                  key={practice.to}
                  className="bg-bg-paper-card border border-border-paper rounded-[var(--radius-md)] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="w-10 h-10 rounded-[var(--radius-sm)] bg-bg-paper-inset border border-border-paper text-accent-text-light inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </span>
                      {practice.badge && (
                        <span className="font-mono-tech text-xs font-bold px-2.5 py-1 rounded-full bg-accent-tint-light text-accent-text-light border border-accent-border-light">
                          {practice.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-[length:var(--text-h3)] font-bold text-text-ink">
                      {practice.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-body leading-relaxed">
                      {practice.description}
                    </p>
                  </div>

                  <Link
                    to={practice.to}
                    className="min-h-12 inline-flex items-center gap-1.5 text-sm font-bold text-accent-text-light hover:underline"
                  >
                    <span>View service details</span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: OWNERSHIP TRUST SECTION (Short-Strip Variant) */}
      <OwnershipSection variant="strip" />

      {/* SECTION 6: CLOSING QUOTE CTA BAND */}
      <section
        aria-labelledby="closing-cta-heading"
        className="bg-bg-dark text-text-white py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-bg-dark-surface border border-border-dark rounded-[var(--radius-lg)] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-2">
                Start With Clear Scope
              </p>
              <h2
                id="closing-cta-heading"
                className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold tracking-tight text-text-white"
              >
                Ready to map out your project?
              </h2>
              <p className="mt-3 text-base text-text-muted leading-relaxed">
                Send us a short note on WhatsApp or via our contact page. We will
                clarify what you need and give you a custom quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={primaryQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Get a quote on WhatsApp</span>
              </a>

              <Link
                to="/contact"
                className="min-h-12 px-6 py-3 rounded-full bg-bg-dark hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open contact page</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
