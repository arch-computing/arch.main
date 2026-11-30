import { Globe, ShieldCheck, ShoppingCart, Smartphone } from "lucide-react";
import { BRAND, BRAND_LOGO } from "../../brand";
import { OwnershipSection } from "../../components/OwnershipSection";
import { ServiceTemplate } from "../../components/ServiceTemplate";

function WebHeroVisual() {
  return (
    <aside
      aria-label="Web and e-commerce storefront blueprint preview"
      className="bg-sim-bg border border-sim-border rounded-[var(--radius-lg)] overflow-hidden shadow-2xl"
    >
      <div className="bg-sim-bar px-4 py-3 border-b border-sim-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-[var(--radius-sm)] bg-bg-dark border border-accent-keystone inline-flex items-center justify-center p-1.5 shrink-0"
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
              Web &amp; E-Commerce Systems
            </p>
            <p className="text-xs text-text-muted leading-tight mt-0.5">
              Mobile-first storefront &amp; web architecture
            </p>
          </div>
        </div>
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
          Custom Build
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="rounded-[var(--radius-md)] bg-sim-bubble-in border border-sim-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            01 // Visitor Experience
          </p>
          <p className="text-sm font-bold text-text-white">
            Fast mobile pages built for cellular connections
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Clear product presentation, direct search, and thumb-friendly call
            to action buttons without heavy downloads.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-sim-bubble-out border border-sim-bubble-out-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            02 // Payment &amp; Order Flow
          </p>
          <p className="text-sm font-bold text-text-white">
            MTN MoMo, Airtel Money &amp; WhatsApp order routing
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Buyers confirm items on your website and complete checkout using the
            local payment option they already trust.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center font-mono-tech text-xs">
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Globe className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Custom Web</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <ShoppingCart className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>E-Commerce</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Smartphone className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Mobile UX</span>
          </div>
        </div>
      </div>

      <div className="bg-sim-bar px-4 py-2.5 border-t border-sim-border flex items-center justify-between font-mono-tech text-xs text-text-muted">
        <span>{BRAND.location} • Built for real operations</span>
        <span className="inline-flex items-center gap-1 text-accent-text-dark font-bold">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Full Handover</span>
        </span>
      </div>
    </aside>
  );
}

/**
 * Web & E-Commerce service page built on canonical ServiceTemplate,
 * embedding the full OwnershipSection and verified school production proof.
 */
export function Web() {
  return (
    <ServiceTemplate
      seo={{
        title: "Web & E-Commerce Engineering — Arch Computing (Uganda)",
        description:
          "Custom websites, e-commerce storefronts with MTN MoMo and Airtel Money checkout readiness, and web applications built in Uganda.",
        serviceName: "Web and E-Commerce Engineering",
      }}
      hero={{
        eyebrow: `${BRAND.location} • Web & E-Commerce Engineering`,
        headlinePrefix: "Websites and online shops built for",
        headlineEmphasis: "real buyers on mobile phones.",
        lead: "We build fast, dependable websites, multi-page company portals, and online stores tailored for Ugandan shoppers and global clients—with clean source code handed over after full payment.",
        ctaLabel: "Get a web quote on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a quote for a website or e-commerce project.",
        highlights: [
          "Mobile-first layouts built for cellular data",
          "MTN MoMo, Airtel Money & WhatsApp order support",
          "Source Code & Design Files after full payment",
        ],
        visual: <WebHeroVisual />,
      }}
      whoItIsFor={{
        eyebrow: "Who It Is For",
        heading: "Built for three stages of business growth.",
        intro:
          "Every web build starts with how your customers find you, trust you, and pay you—not an inflated checklist of features you do not need.",
        audiences: [
          {
            segment: "Startup & Launch",
            title: "Launching a new venture",
            description:
              "You need a focused website that explains your offer clearly, loads cleanly on everyday phones, and sends leads straight to WhatsApp or email.",
          },
          {
            segment: "Growing Business",
            title: "Selling online in Uganda",
            description:
              "You need a structured catalogue, shopping bag, delivery rules, and checkout connected smoothly to MTN MoMo, Airtel Money, or card payments.",
          },
          {
            segment: "Organisations & Portals",
            title: "Running structured operations",
            description:
              "You need an interactive web application, staff dashboard, or customer portal tailored to how your school, clinic, or company works.",
          },
        ],
      }}
      problems={{
        eyebrow: "Problems We Solve",
        heading: "Removing common barriers between visitors and orders.",
        items: [
          {
            tag: "01 // Mobile Speed",
            title: "Heavy pages losing phone visitors",
            before:
              "Large uncompressed images and bulky page scripts stall on mobile data bundles, making visitors leave before reading.",
            after:
              "Lean HTML, self-hosted fonts, and streamlined code keep pages light and responsive from the first tap.",
          },
          {
            tag: "02 // Unclear Buyer Paths",
            title: "Pages without a simple next step",
            before:
              "Visitors read about services without seeing pricing guidance or an obvious button to talk on WhatsApp.",
            after:
              "Every section pairs clear plain-language copy with prefilled WhatsApp links and a short quote request path.",
          },
          {
            tag: "03 // Disconnected Checkout",
            title: "Manual order guesswork in chat threads",
            before:
              "Orders come in as scattered voice notes or incomplete texts without item names or delivery locations.",
            after:
              "Structured storefronts capture items, contact numbers, and payment choices cleanly before sending confirmation.",
          },
        ],
      }}
      deliverables={{
        eyebrow: "What You Get",
        heading: "Every part of a practical, launch-ready web build.",
        intro:
          "We agree on your exact scope in writing before coding begins, covering everything required to run reliably.",
        items: [
          {
            title: "Custom Storefront or Company Website",
            description:
              "Clean multi-page navigation, mobile drawer, sticky quick-contact controls, and structured layout matching your brand.",
          },
          {
            title: "Interactive Cart & Checkout Flows",
            description:
              "Product listings, categories, delivery pricing rules, and integrations for Mobile Money or direct WhatsApp ordering.",
          },
          {
            title: "Custom Web Applications & Portals",
            description:
              "Role-based staff views, records pipelines, reporting workflows, and browser tools tailored to your daily work.",
          },
          {
            title: "Accessible Forms & SEO Basics",
            description:
              "Clear semantic headings, unique page titles and descriptions, structured schema metadata, and keyboard-friendly forms.",
          },
          {
            title: "Clean Source Code",
            description:
              "Structured React and TypeScript application code ready for your team to maintain or extend after full payment.",
          },
          {
            title: "Complete Design Files",
            description:
              "Layout specifications and brand graphic assets handed over directly upon completion and full settlement.",
          },
        ],
      }}
      ownershipSlot={<OwnershipSection variant="full" />}
      process={{
        eyebrow: "How We Work",
        heading: "Four clear steps from inquiry to launch.",
        intro:
          "You see real progress in the browser as we build, with written scope agreed upfront instead of open-ended guesswork.",
        steps: [
          {
            step: "01.",
            phase: "Step One",
            title: "Discovery & Written Quote",
            description:
              "We review your goals, page list, and payment needs, then send a clear custom quotation in writing.",
          },
          {
            step: "02.",
            phase: "Step Two",
            title: "Layout & Content Structure",
            description:
              "We organize your real text, services, and buyer flow so every page answers visitor questions directly.",
          },
          {
            step: "03.",
            phase: "Step Three",
            title: "Web Engineering & Testing",
            description:
              "We build and test layouts on narrow mobile viewports, tablets, and desktops with clean accessibility checks.",
          },
          {
            step: "04.",
            phase: "Step Four",
            title: "Launch & Asset Handover",
            description:
              "Your site goes live cleanly, and Source Code plus Design Files are handed over after full payment.",
          },
        ],
      }}
      proof={{
        eyebrow: "Honest Proof",
        heading: "Real system built and running in production.",
        data: {
          badge: "Live Production System • Uganda",
          title: "School Academic Reporting & Marks Web Application",
          summary:
            "A custom production web system built by Arch Computing for an active Ugandan school (name withheld for privacy) to manage staff coordination, learner enrollments, and term marks entry without manual paper bottlenecks.",
          metrics: [
            {
              value: "1",
              label: "1 system in production",
            },
            {
              value: "20+",
              label: "Used by over 20 teachers",
            },
            {
              value: "207 / 19",
              label: "Managing 207 enrolled learners and 19 active staff",
            },
            {
              value: "1,600+",
              label: "Live marks pipeline with 1,600+ records.",
            },
          ],
          note: "Verified production figures from an active Ugandan client deployment. School name withheld by request.",
        },
      }}
      pricingSignal={{
        eyebrow: "Pricing Signal",
        heading: "Custom quotation based on what your business actually needs.",
        summary:
          "Because a focused launch site and an e-commerce store with live inventory require different work, we prepare every quotation individually based on written scope.",
        factors: [
          "Number of unique page layouts and interactive workflows",
          "E-commerce catalogue size and Mobile Money / payment hooks",
          "Custom staff portals, database schemas, or external API links",
          "Copy readiness and existing brand graphic assets",
        ],
        ctaLabel: "Ask for a custom web quote",
        whatsappMessage:
          "Hello Arch Computing, I would like a custom quotation for a web or e-commerce project.",
      }}
      faq={{
        eyebrow: "Common Questions",
        heading: "Practical answers before you request a quote.",
        items: [
          {
            question: "How much does a website or e-commerce store cost?",
            answer:
              "Pricing is provided as a custom quotation once we understand your required pages, interactive flows, and integrations. Message us on WhatsApp or via our contact page for a clear written estimate.",
          },
          {
            question: "Can buyers pay with MTN MoMo or Airtel Money?",
            answer:
              "Yes. Depending on your business registration and preferred payment gateway, we integrate supported Mobile Money, card, or guided WhatsApp payment confirmation flows cleanly into checkout.",
          },
          {
            question: "Who owns the website and design assets after launch?",
            answer:
              "You do. Both the Source Code and Design Files are handed over to your business directly after full payment is settled.",
          },
          {
            question: "Will the site work smoothly on everyday Android phones?",
            answer:
              "Yes. Every page is engineered mobile-first and checked at 320px, 390px, 768px, and 1440px widths with lean self-hosted fonts and clean responsive spacing.",
          },
          {
            question: "Do you only work with businesses in Uganda?",
            answer:
              "Our primary focus is businesses operating in Uganda, while also partnering seamlessly with remote clients and organisations outside Uganda through structured video and written checkpoints.",
          },
          {
            question: "What if we are not sure which pages we need yet?",
            answer:
              "Start a quick chat on WhatsApp or send a short note on the Contact page explaining your business goal. We will help map the smallest useful launch scope before quoting.",
          },
        ],
      }}
      closingCta={{
        eyebrow: "Next Step",
        heading: "Ready to scope your website or online shop?",
        body: "Send us a short description of what you sell or manage. We will review it and send back a clear custom quotation.",
        ctaLabel: "Chat on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I read your Web & E-Commerce page and want to discuss a quote.",
      }}
    />
  );
}
