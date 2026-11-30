import {
  Component,
  Layout,
  Palette,
  ShieldCheck,
  Smartphone,
  Type,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../../brand";
import { OwnershipSection } from "../../components/OwnershipSection";
import { ServiceTemplate } from "../../components/ServiceTemplate";

function DesignHeroVisual() {
  return (
    <aside
      aria-label="Brand and product design system preview"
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
              Brand &amp; Product Design
            </p>
            <p className="text-xs text-text-muted leading-tight mt-0.5">
              Design systems, UI/UX &amp; mobile prototypes
            </p>
          </div>
        </div>
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-tint-dark border border-accent-keystone text-accent-text-dark">
          Design Tokens
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="rounded-[var(--radius-md)] bg-sim-bubble-in border border-sim-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            01 // Interface &amp; Interaction Craft
          </p>
          <p className="text-sm font-bold text-text-white">
            Accessible mobile layouts with 48px touch targets
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Clickable prototypes and component states tested against narrow
            screens, ensuring effortless navigation without developer rework.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-sim-bubble-out border border-sim-bubble-out-border p-4">
          <p className="font-mono-tech text-xs text-accent-text-dark uppercase tracking-wider mb-1.5">
            02 // Cohesive Visual Identity
          </p>
          <p className="text-sm font-bold text-text-white">
            Standardized typography, color tokens &amp; vectors
          </p>
          <p className="mt-1 text-xs text-text-muted leading-relaxed">
            Scalable design tokens and brand rules that keep web interfaces,
            mobile apps, and company materials completely consistent.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center font-mono-tech text-xs">
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Layout className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>UI/UX Flows</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Palette className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Identity</span>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg-dark border border-border-dark p-3 text-text-white">
            <Component className="w-4 h-4 mx-auto mb-1 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
            <span>Tokens</span>
          </div>
        </div>
      </div>

      <div className="bg-sim-bar px-4 py-2.5 border-t border-sim-border flex items-center justify-between font-mono-tech text-xs text-text-muted">
        <span>{BRAND.location} • Production-ready design</span>
        <span className="inline-flex items-center gap-1 text-accent-text-dark font-bold">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Full Handover</span>
        </span>
      </div>
    </aside>
  );
}

/**
 * Brand & Product Design service page built on canonical ServiceTemplate,
 * covering UI/UX interface architecture, clickable prototypes, and design systems.
 */
export function Design() {
  return (
    <ServiceTemplate
      seo={{
        title: "Brand & Product Design — Arch Computing (Uganda)",
        description:
          "UI/UX interface design, mobile product prototyping, design systems, and brand identity tailored for digital products in Uganda and remote markets.",
        serviceName: "Brand and Product Design",
      }}
      hero={{
        eyebrow: `${BRAND.location} • Brand & Product Design`,
        headlinePrefix: "User interfaces and mobile product design built for",
        headlineEmphasis: "clarity from the first tap.",
        lead: "We design clean user interfaces, mobile application flows, and cohesive brand identities built on accessible design tokens and interactive prototypes—with full Design Files and component specifications handed over after full payment.",
        ctaLabel: "Request a design quote on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a quotation for a brand and product design project.",
        highlights: [
          "Mobile-first UI/UX & clickable wireframes",
          "Design systems & accessible component specs",
          "Design Files & Brand Assets after full payment",
        ],
        visual: <DesignHeroVisual />,
      }}
      whoItIsFor={{
        eyebrow: "Who It Is For",
        heading: "Design built for clarity, conversion, and fast development.",
        intro:
          "Whether starting from a rough idea or redesigning a confusing existing interface, we create visual systems that guide buyers effortlessly.",
        audiences: [
          {
            segment: "Founders & New Products",
            title: "Validating an idea before coding",
            description:
              "You have a digital product concept and need clickable mobile prototypes and visual specs to test with users and investors before spending on code.",
          },
          {
            segment: "Growing Businesses",
            title: "Modernising an outdated interface",
            description:
              "Your current app or website feels cluttered, confusing, or unpolished, causing prospective customers to abandon before completing an action.",
          },
          {
            segment: "Engineering Teams",
            title: "Standardising design systems & tokens",
            description:
              "You need a unified component library with clear spacing, typography, and color tokens so developers can build quickly without design guesswork.",
          },
        ],
      }}
      problems={{
        eyebrow: "Problems We Solve",
        heading: "Solving the confusion that drives visitors away.",
        items: [
          {
            tag: "01 // High Drop-off Rates",
            title: "Confusing navigation and cluttered layouts",
            before:
              "Users struggle to locate primary actions on mobile screens, getting lost in crowded menus and quitting before completing an inquiry.",
            after:
              "Thumb-friendly mobile layouts with 48px touch targets, clear typographic hierarchy, and prominent call-to-action paths.",
          },
          {
            tag: "02 // Developer Rework",
            title: "Vague mockups that break during coding",
            before:
              "Static image mockups lack responsive states, edge cases, or token definitions, forcing developers to guess and rewrite code repeatedly.",
            after:
              "Complete component specifications, responsive breakpoint guidelines, and design tokens mapped directly to production code.",
          },
          {
            tag: "03 // Inconsistent Brand Identity",
            title: "Fragmented logos, colors, and fonts",
            before:
              "Marketing materials, web pages, and invoices each use different fonts, mismatched colors, and distorted logos.",
            after:
              "A cohesive brand identity manual, export-ready vector logos, and standardized palette guidelines for all customer touchpoints.",
          },
        ],
      }}
      deliverables={{
        eyebrow: "What You Get",
        heading: "Everything required to bridge concept and production.",
        intro:
          "We provide practical, production-ready design deliverables that developers can implement immediately.",
        items: [
          {
            title: "Interactive Clickable Prototypes",
            description:
              "Figma or browser prototypes showing the full user journey, transitions, and responsive mobile behavior.",
          },
          {
            title: "UI/UX Component Systems",
            description:
              "Reusable UI components (buttons, input fields, navigation drawers, modals) designed with accessibility standards.",
          },
          {
            title: "Brand Identity & Style Guidelines",
            description:
              "Vector logo assets, primary and neutral color tokens, typographic scales, and rules for clean brand usage.",
          },
          {
            title: "Mobile-First Responsive Layouts",
            description:
              "Pixel-disciplined screen designs mapped across 320px, 390px, 768px, and 1440px viewport widths.",
          },
          {
            title: "Complete Design Files",
            description:
              "Organized Figma source files, vector SVGs, and icon libraries handed over directly after full payment.",
          },
          {
            title: "Frontend Token Specifications",
            description:
              "Documented CSS and Tailwind color tokens, spacing scales (8px grid), and font definitions ready for developer handover.",
          },
        ],
      }}
      ownershipSlot={<OwnershipSection variant="full" />}
      process={{
        eyebrow: "How We Work",
        heading: "Four collaborative stages from concept to delivery.",
        intro:
          "You participate in weekly visual milestones so the design evolves with your feedback at every step.",
        steps: [
          {
            step: "01.",
            phase: "Step One",
            title: "User Goals & Requirement Mapping",
            description:
              "We analyze your audience, core customer jobs, and competitors to define a tight design scope and provide a written quotation.",
          },
          {
            step: "02.",
            phase: "Step Two",
            title: "Information Architecture & Wireframes",
            description:
              "We map user journeys, screen flows, and wireframes to establish logical hierarchy before applying color and styling.",
          },
          {
            step: "03.",
            phase: "Step Three",
            title: "High-Fidelity UI & Interactive Prototype",
            description:
              "We craft polished visual screens, micro-interactions, and clickable prototypes tested against real mobile viewports.",
          },
          {
            step: "04.",
            phase: "Step Four",
            title: "Component Tokens & File Handover",
            description:
              "We package all design tokens, export vector assets, and hand over the complete Design Files to your team after full payment.",
          },
        ],
      }}
      proof={{
        eyebrow: "Engineering-First Design",
        heading: "Designed for real implementation, not just pretty pictures.",
        data: {
          badge: "Production Design Standards • Uganda",
          title: "3 Years of Practical Interface & System Design Experience",
          summary:
            "At Arch Computing, design is never separated from software realities. Every screen, component, and token is created by designers with 3 years of hands-on engineering experience, ensuring interfaces are feasible, accessible, and fast on real mobile networks.",
          metrics: [
            {
              value: "3 Years",
              label: "Practical engineering & design experience",
            },
            {
              value: "4 Viewports",
              label: "Tested at 320, 390, 768, and 1440px",
            },
            {
              value: "100%",
              label: "Handover of Design Files after full payment",
            },
            {
              value: "0 Guesses",
              label: "Written scope agreed before work begins",
            },
          ],
          note: "All design work is scoped individually under custom quotations. Zero unverified metrics or invented client references.",
        },
      }}
      pricingSignal={{
        eyebrow: "Pricing Signal",
        heading: "Transparent custom quotations based on screens and complexity.",
        summary:
          "Because a 3-screen mobile prototype and a full multi-platform design system require distinct levels of craft, we provide custom quotations tailored to your exact deliverables.",
        factors: [
          "Number of unique application screens and interactive user flows",
          "Brand identity scope (new identity creation vs. interface styling only)",
          "Clickable prototype depth and user-testing requirements",
          "Design system component library complexity",
        ],
        ctaLabel: "Request a design quotation",
        whatsappMessage:
          "Hello Arch Computing, I would like to request a custom quote for a product or brand design project.",
      }}
      faq={{
        eyebrow: "Common Questions",
        heading: "Practical answers before you request a quote.",
        items: [
          {
            question: "What design tools do you use for project deliverables?",
            answer:
              "We work primarily in Figma for UI/UX wireframes, clickable prototypes, and component libraries, paired with vector tools for brand assets and logos.",
          },
          {
            question: "How do you ensure designs work well on small phones?",
            answer:
              "We follow mobile-first design principles, establishing 48px minimum touch targets, high-contrast typography, and testing across 320px and 390px viewports.",
          },
          {
            question: "Can you collaborate directly with our engineering team?",
            answer:
              "Yes. Because our design practice is grounded in software engineering, we deliver design tokens, responsive rules, and asset specs that developers can implement directly.",
          },
          {
            question: "Who owns the Figma files and brand assets upon completion?",
            answer:
              "Your business owns all final deliverables. All Figma source files, vector SVGs, and brand guidelines are transferred to you directly after full payment is settled.",
          },
          {
            question: "Can you redesign an existing product without rebuilding from scratch?",
            answer:
              "Yes. We can perform a UX audit of your existing interface and create focused improvements to reduce user friction while preserving your current backend.",
          },
          {
            question: "What information do you need to provide a design quote?",
            answer:
              "A brief summary of your product, who uses it, and a preliminary list of essential screens or workflows. Reach out on WhatsApp or via our Contact page to get started.",
          },
        ],
      }}
      closingCta={{
        eyebrow: "Next Step",
        heading: "Ready to design your digital product?",
        body: "Tell us about your product concept or existing interface. We will review your goals and provide a structured design proposal.",
        ctaLabel: "Chat on WhatsApp",
        whatsappMessage:
          "Hello Arch Computing, I read your Brand & Product Design page and would like to discuss a project.",
      }}
    />
  );
}
