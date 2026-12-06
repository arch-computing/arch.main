import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Layers, MonitorSmartphone, MousePointerClick, Sparkles } from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";
import { DesignTokenInspector } from "../../components/interactive/DesignTokenInspector";
import { ScrollReveal } from "../../components/shared/ScrollMotion";

const DESIGN_CONFIG: ServicePageConfig = {
  themeKey: "design",
  showSectionNav: true,
  deliveryPreset: "design",
  closingModule: "stories",
  featureShowcase: {
    eyebrow: "RELEVANT CAPABILITIES FOR DESIGN & PRODUCT TEAMS",
    title: "Tactile interfaces engineered from Figma tokens straight to production code.",
    subtitle:
      "Every design sprint pairs visual craft with browser reality — verified across 390px mobile viewports, accessible focus states, and interactive clickable flows.",
    cards: [
      {
        eyebrow: "01 · RESPONSIVE ERGONOMICS",
        title: "Viewport & Token Precision",
        description:
          "390px mobile flows, tablet grids, and 1440px desktops designed around real Uganda touch targets, clear hierarchy, and WCAG AA contrast.",
        icon: MonitorSmartphone,
        accentHex: "#F472B6",
        spotlightRgba: "rgba(244, 114, 182, 0.28)",
        bgStart: "#160A14",
        bgEnd: "#291225",
        pattern: "viewport-grid",
        metaLabel: "390PX + 1440PX",
      },
      {
        eyebrow: "02 · PROTOTYPE VALIDATION",
        title: "Interactive Clickable Studios",
        description:
          "Walk stakeholders through realistic branched flows, empty states, and MoMo/Card checkout screens before investing a single sprint in application code.",
        icon: MousePointerClick,
        accentHex: "#A78BFA",
        spotlightRgba: "rgba(167, 139, 250, 0.28)",
        bgStart: "#0D0A1A",
        bgEnd: "#1B1436",
        pattern: "motion-wave",
        metaLabel: "CLICK-TESTED",
      },
      {
        eyebrow: "03 · DEVELOPER PARITY",
        title: "Token-Locked Source Handover",
        description:
          "Named spacing scales, light/whisper/obsidian surface polarity, and complete editable Design Files handed over directly upon final payment.",
        icon: Layers,
        accentHex: "#CD5E33",
        spotlightRgba: "rgba(205, 94, 51, 0.28)",
        bgStart: "#140D0A",
        bgEnd: "#261712",
        pattern: "token-prism",
        metaLabel: "100% FILES YOURS",
      },
    ],
  },
  midPageCta: {
    headline: "Want stakeholders clicking realistic screens before writing application code?",
    subtext: "Run a focused 1–3 week UI/UX prototype sprint first and walk away with complete editable Design Files.",
    buttonLabel: "Book a design sprint",
    href: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "Explore Design Systems",
    secondaryHref: "/services/design/design-systems",
  },
  ctaConfig: {
    eyebrow: "BRAND & PRODUCT DESIGN",
    title: "Ready to elevate how your product feels to staff and buyers?",
    subtitle: "Receive clean component tokens, 390px mobile-first screens, and 100% editable design assets on completion.",
    primaryLabel: "Start a design sprint",
    primaryHref: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "See Product UI/UX Sprints",
    secondaryHref: "/services/design/product-ui-ux",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Brand & Product Design" },
  ],
  eyebrow: "BRAND & PRODUCT DESIGN",
  title: "Clarity-first interfaces and brand systems built for daily trust.",
  subtitle:
    "Product UI/UX, design systems, and brand identities crafted for real staff and customers — not bloated agency decks. Delivered with complete Design Files upon full payment.",
  primaryCtaLabel: "Start a design sprint",
  deliveryWindow: "1–3 weeks",
  heroVisual: (
    <div className="rounded-2xl sm:rounded-3xl bg-[#FAF6F3] border border-[rgba(190,59,110,0.18)] p-2.5 sm:p-3 md:p-4 shadow-[0_20px_52px_rgba(18,19,23,0.08)]">
      <div className="aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#F3EDE8]">
        <img
          src="/assets/arch/media/design-ui-craft-hero.png"
          alt="Sculptural Arch Computing Product UI/UX & Design System showcase"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317] inline-flex items-center gap-1.5">
          <Sparkles size={13} className="text-[#BE3B6E]" />
          <span>Product UI/UX &amp; Design Systems</span>
        </span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#992B56]">
          390PX + 1440PX · COMPLETE FILES YOURS
        </span>
      </div>
    </div>
  ),
  editorialShowcase: (
    <section className="py-12 md:py-24 overflow-x-clip bg-[#FAF6F3] border-t border-[rgba(190,59,110,0.14)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(18,19,23,0.1)] bg-white shadow-[0_24px_60px_rgba(18,19,23,0.09)]">
              <div className="aspect-[16/10] overflow-hidden bg-[#F5F1EC]">
                <img
                  src="/assets/arch/media/brand-identity-editorial.png"
                  alt="Editorial Brand Identity Monograph & Swatch Architecture"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-white border-t border-[rgba(18,19,23,0.07)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#121317]">Brand Identity Monograph &amp; Material Specs</span>
                <span className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] text-[#BE3B6E]">ARCH DESIGN SYSTEM</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-5 h-px bg-[#BE3B6E]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                CRAFT, TYPOGRAPHY &amp; BRAND COHESION
              </span>
            </div>

            <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.625rem)] md:text-[42px] text-[#121317] break-words">
              Design that speaks with confidence before a single word is read.
            </h2>

            <p className="text-[14.5px] sm:text-[15.5px] md:text-[17px] text-[#45474D] leading-[1.6] md:leading-[1.65]">
              Disjointed templates ruin brand trust. We architect typography scales, warm stone and obsidian surface contrast, and custom visual systems so your website, product UI, PDFs, and social campaigns feel unmistakably carved from the same hand.
            </p>

            {/* Live Typography & Brand Token Specimen Card */}
            <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] p-4 sm:p-5 shadow-xs space-y-3.5 sm:space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[rgba(18,19,23,0.07)] pb-3.5">
                <div>
                  <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#BE3B6E]">
                    DISPLAY SCALE · OPTICAL SIZING
                  </span>
                  <div className="text-3xl sm:text-4xl font-[450] tracking-[-0.035em] text-[#121317] mt-1">
                    Aa Bb Cc
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {["#FFFFFF", "#FAF6F3", "#121317", "#CD5E33", "#BE3B6E"].map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="w-6 h-6 rounded-full border border-[rgba(18,19,23,0.14)] shadow-2xs"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#45474D]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#BE3B6E] shrink-0" />
                  <span>Tokenized color, spacing &amp; focus specs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#BE3B6E] shrink-0" />
                  <span>100% editable Figma &amp; source handover</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/services/design/ads-motion-content"
                className="group arch-cta-accent min-h-[46px] px-6 py-3 rounded-full text-white text-sm font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97]"
                style={{ backgroundColor: "#BE3B6E" }}
              >
                <span>Pair with Ads &amp; Motion Studio</span>
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services/design/design-systems"
                className="arch-cta-secondary min-h-[46px] px-5 py-3 rounded-full text-[#121317] text-sm font-medium inline-flex items-center justify-center active:scale-[0.97]"
              >
                Inspect Component Libraries
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  ),
  quickAnswer:
    "Arch Computing designs clean product interfaces, reusable component systems, and visual brand identities in 1–3 weeks. Backed by 3 years of engineering experience, our designs are built specifically to be coded cleanly without translation gaps. You pay by milestone via Mobile Money (MTN MoMo & Airtel Money) or Card, and receive 100% of your editable Design Files on completion.",
  interactiveProof: {
    eyebrow: "INTERACTIVE DESIGN SYSTEM INSPECTOR",
    title: "Switch surface polarity, corner geometry, and inspect live CSS tokens.",
    subtitle:
      "Preview how Arch Computing's token architecture shifts across Pure White, Whisper Gray, and Obsidian surfaces — ready for immediate frontend implementation.",
    widget: <DesignTokenInspector />,
  },
  whoItIsFor: [
    "Founders and managers who want clickable UI prototypes approved before investing in full development.",
    "Ugandan businesses refreshing an outdated visual identity so their website and materials build instant trust.",
    "Operations teams whose current internal software feels cluttered and causes staff entry errors.",
    "Schools, clinics, and retailers needing clean, mobile-friendly customer portals and ordering flows.",
    "Engineering teams that need developer-ready design tokens, spacing rules, and responsive components.",
  ],
  problemsSolved: [
    {
      before: "Cluttered software screens with tiny buttons and confusing flows that slow staff down every day.",
      after: "Calm, task-focused layouts with clear hierarchy so staff complete tasks accurately on first use.",
    },
    {
      before: "Website, social graphics, and PDF reports each using different fonts, colors, and logo treatments.",
      after: "One cohesive brand and UI design system with consistent typography, color tokens, and layout rules.",
    },
    {
      before: "Paying for weeks of coding only to discover the user journey does not match how customers actually buy.",
      after: "Clickable prototypes reviewed and refined upfront before engineering sprints begin.",
    },
    {
      before: "Receiving flat screenshots or locked PDFs while the designer keeps the editable source files.",
      after: "Full editable Design Files handed over directly to your team upon completion of full payment.",
    },
  ],
  deliverables: [
    {
      title: "User Flows & Wireframes",
      desc: "Task-first structural mapping across key customer journeys and internal staff operations.",
    },
    {
      title: "Interactive Clickable Prototypes",
      desc: "Walk through realistic mobile and desktop screens to validate layout and usability before build.",
    },
    {
      title: "UI Design System & Tokens",
      desc: "Consistent colors, type scales, spacing rules, buttons, forms, and table patterns ready for code.",
    },
    {
      title: "Responsive Mobile & Desktop Screens",
      desc: "Interfaces explicitly crafted for 390px mobile phones, tablets, and wide desktop displays.",
    },
    {
      title: "Brand Identity & Visual Guidelines",
      desc: "Clean logo usage, palette discipline, typography pairings, and practical brand rules.",
    },
    {
      title: "Complete Design Files Handover",
      desc: "All editable source files, exported assets, and guidelines transferred after full payment.",
    },
  ],
  subServices: [
    {
      title: "Product UI/UX & Interactive Prototyping",
      desc: "Wireframes, mobile-first flows, and clickable prototypes reviewed before code begins.",
      href: "/services/design/product-ui-ux",
      delivery: "1–3 weeks",
      badge: "UX SPRINTS",
    },
    {
      title: "Tokenized Design Systems & Libraries",
      desc: "Multi-surface tokens, accessible UI primitives, and Figma-to-CSS variable specs.",
      href: "/services/design/design-systems",
      delivery: "1–2 weeks",
      badge: "DESIGN TOKENS",
    },
    {
      title: "Digital Ads, Motion & Content Studio",
      desc: "Commercial launch films, 9:16 paid social Reels, and ongoing campaign creative direction.",
      href: "/services/design/ads-motion-content",
      delivery: "1–2 weeks",
      badge: "ADS & MOTION",
    },
  ],
  techStack: [
    { category: "UI Prototyping", items: ["Figma Components", "Auto-Layout", "Clickable Flows", "390px Mobile Spec"] },
    { category: "Design Tokens", items: ["CSS Custom Props", "Surface Scales", "Type Hierarchy", "WCAG Contrast"] },
    { category: "Brand Assets", items: ["Vector SVG Marks", "Favicon Suite", "Light/Dark Lockups", "Style Guide"] },
    { category: "Ownership", items: ["Editable Source Files", "Asset Exports", "Zero Lock-in"] },
  ],
  pricingNote: {
    headline: "Focused 1–3 week design sprints with full file ownership.",
    detail:
      "Design sprints can run standalone before development or as stage 02 of a full build. Payments are structured by milestone via Mobile Money (MTN MoMo & Airtel Money) and Card, with complete Design Files handed over on final payment.",
    factors: [
      "Scope: UI/UX product screens, brand identity, or full design system",
      "Number of core workflows and responsive screen states",
      "Interactive prototyping and stakeholder review rounds",
      "100% editable Design Files included upon full payment",
    ],
  },
  faqs: [
    {
      q: "What exact Design Files do we receive at the end?",
      a: "Upon full payment, we hand over the complete editable design project files, component libraries, exported SVG/PNG assets, and typography/color guidelines.",
    },
    {
      q: "Can we hire Arch Computing for UI/UX design before committing to software development?",
      a: "Yes. Many clients start with a 1–3 week design and prototype sprint to align stakeholders and lock down scope before engineering begins.",
    },
    {
      q: "How do you ensure designs actually translate cleanly into working software?",
      a: "Because our designers and engineers work as one unit with 3 years of engineering experience, every component is built around real CSS tokens, responsive grids, and accessible states.",
    },
    {
      q: "Do you design for mobile users first?",
      a: "Yes. In Uganda, most customers and many staff interact via smartphones first, so we design and verify mobile layouts alongside desktop views.",
    },
    {
      q: "How many revision rounds are included?",
      a: "We structure each milestone around live walkthroughs and focused feedback iterations so adjustments happen smoothly before final sign-off.",
    },
    {
      q: "Can we pay for a design sprint with MTN MoMo or Airtel Money?",
      a: "Yes. We accept Mobile Money (MTN MoMo & Airtel Money) as well as Card payments tied to agreed milestones.",
    },
  ],
};

export function Design() {
  return <ServicePageTemplate config={DESIGN_CONFIG} />;
}
