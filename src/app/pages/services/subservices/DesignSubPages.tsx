import {
  Component,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  Sliders,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../../components/shared/ServicePageTemplate";
import {
  ProductUiUxWidget,
  DesignSystemsWidget,
} from "../../../components/interactive/DesignSubWidgets";

const PRODUCT_UI_UX_CONFIG: ServicePageConfig = {
  themeKey: "design",
  deliveryPreset: "design",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "MOBILE FIELD CLARITY",
      title: "Designing 390px screens for bright daylight & one-handed staff input",
      body: "Dense desktop tables fail when operators work from phones or reception counters. We transform wide tabular reports into tactile 44px touch cards before frontend code begins.",
      role: "Field & Reception Staff",
      discipline: "Responsive UX Sprints",
      metricTag: "1–3 week design sprint",
      href: "/services/design/design-systems",
      linkLabel: "Explore Design Systems",
    },
    {
      eyebrow: "ZERO TRANSLATION DRIFT",
      title: "Shipping interactive UI specs instead of static mockups engineers guess at",
      body: "Every component includes empty, loading, validation error, and long-text edge states mapped directly to typed Tailwind/CSS variables — saving days of rework during engineering sprints.",
      role: "Founders & Dev Leads",
      discipline: "Clickable Prototypes",
      metricTag: "100% Figma + token handover",
      href: "/demos",
      linkLabel: "Inspect shipped UI",
    },
    {
      eyebrow: "INSTITUTIONAL TRUST",
      title: "Apple-grade typography and restrained accents that win executive buy-in",
      body: "Whether pitching school directors or enterprise buyers, calm visual hierarchy, structured badges, and honest live previews replace noisy brochure fluff with credible authority.",
      role: "Product Owners",
      discipline: "UI Architecture",
      metricTag: "Zero stock slop",
      href: "/contact?service=Brand%20%26%20Product%20Design",
      linkLabel: "Start UX sprint",
    },
  ],
  featureShowcase: {
    eyebrow: "SPRINT ARCHITECTURE",
    title: "From low-fi wireframes to click-tested production clarity.",
    subtitle:
      "Every UX sprint separates layout logic from styling upfront so staff workflows feel obvious on first click.",
    cards: [
      {
        eyebrow: "STAGE 01",
        title: "Task-First Wireframe Skeletons",
        description:
          "Lock navigation hierarchy, form field ordering, and role permissions before spending budget on visual styling.",
        icon: LayoutGrid,
        accentHex: "#F472B6",
        bgStart: "#140A14",
        bgEnd: "#241122",
        pattern: "viewport-grid",
        metaLabel: "STRUCTURE FIRST",
      },
      {
        eyebrow: "STAGE 02",
        title: "390px + 1440px Responsive Proof",
        description:
          "Explicit table-to-card adaptations and comfortable touch spacing tuned for everyday mobile operators and busy desks.",
        icon: MonitorSmartphone,
        accentHex: "#38BDF8",
        bgStart: "#08121E",
        bgEnd: "#0F2238",
        pattern: "motion-wave",
        metaLabel: "RESPONSIVE",
      },
      {
        eyebrow: "STAGE 03",
        title: "Developer-Ready Interactive Specs",
        description:
          "Clickable prototypes paired with empty, loading, and validation states — built with 3 years of engineering experience.",
        icon: MousePointerClick,
        accentHex: "#CD5E33",
        bgStart: "#140E0A",
        bgEnd: "#261812",
        pattern: "token-prism",
        metaLabel: "ZERO TRANSLATION GAP",
      },
    ],
  },
  midPageCta: {
    headline: "Want your team testing clickable screens before paying for full code?",
    subtext: "Run a 1–3 week UI/UX sprint from low-fi wireframes to 390px + 1440px production prototypes with complete developer handoff specs.",
    buttonLabel: "Book a UI/UX sprint",
    href: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "Explore Design Systems",
    secondaryHref: "/services/design/design-systems",
  },
  ctaConfig: {
    eyebrow: "PRODUCT UI/UX & PROTOTYPING",
    title: "Ready to validate every user flow before engineering begins?",
    subtitle: "Walk away with clickable prototypes, explicit empty/error states, and 100% editable Design Files & Token specs.",
    primaryLabel: "Start your UI/UX sprint",
    primaryHref: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "View Brand & Product Design",
    secondaryHref: "/services/design",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Brand & Product Design", href: "/services/design" },
    { label: "Product UI/UX & Interactive Prototyping" },
  ],
  eyebrow: "PRODUCT UI/UX & PROTOTYPING",
  badge: "UX SPRINTS",
  title: "Task-first product interfaces validated before a line of code is written.",
  subtitle:
    "Low-fi wireframes, 390px mobile flows, and clickable production prototypes engineered so staff and customers act with zero guesswork — delivered in 1–3 weeks.",
  primaryCtaLabel: "Book a UI/UX Sprint",
  deliveryWindow: "1–3 weeks",
  heroVisual: (
    <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 md:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33]">
          <LayoutGrid size={14} />
          <span>SPRINT BLUEPRINT</span>
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.25)] font-['JetBrains_Mono'] text-[10px] text-[#CD5E33]">
          1–3 WEEKS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-4">
          <div className="font-['JetBrains_Mono'] text-[10px] text-[#45474D] mb-1">
            STAGE 01 · WIREFRAMES
          </div>
          <div className="text-sm font-medium text-[#121317]">Task &amp; Flow Mapping</div>
          <p className="text-xs text-[#45474D] mt-1 leading-relaxed">
            Clear role actions mapped before visual polish.
          </p>
        </div>

        <div className="rounded-2xl bg-[#121317] text-[#FFFFFF] p-4">
          <div className="font-['JetBrains_Mono'] text-[10px] text-[#CD5E33] mb-1">
            STAGE 02 · PROTOTYPE
          </div>
          <div className="text-sm font-medium">390px + 1440px UI</div>
          <p className="text-xs text-[#E5E7EB] mt-1 leading-relaxed">
            Clickable screens tested across phone &amp; desktop.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] px-4 py-3 flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-2 font-medium text-[#121317]">
          <Smartphone size={14} className="text-[#CD5E33]" />
          <span>100% Editable Design Files</span>
        </span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]">
          ON FULL PAYMENT
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch Computing runs focused 1–3 week Product UI/UX & Interactive Prototyping sprints in Uganda. Backed by 3 years of engineering experience, we move systematically from low-fi task wireframes to clickable 390px mobile and 1440px desktop interfaces that developers can implement cleanly. Milestones are payable via Mobile Money (MTN MoMo & Airtel Money) or Card, with 100% editable Design Files & Token specs handed over upon full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE WIREFRAME-TO-UI COMPARISON",
    title: "Compare low-fi structure against production UI across 390px mobile and 1440px desktop.",
    subtitle:
      "Toggle between 01 Low-Fi Wireframe and 02 Production UI, switch viewport density, and click tasks in the operations queue to experience task-first clarity.",
    widget: <ProductUiUxWidget />,
  },
  whoItIsFor: [
    "Founders and operations leads in Uganda who want clickable prototypes approved before paying for full software engineering.",
    "Teams replacing error-prone spreadsheets or cluttered legacy screens with clear, role-based staff workflows.",
    "Businesses launching customer portals, booking flows, or e-commerce journeys where 390px mobile usability drives trust.",
    "Product owners needing stakeholders to sign off on exact screen states, empty states, and error handling upfront.",
  ],
  problemsSolved: [
    {
      before: "Jumping straight into coding and discovering halfway through that staff cannot find daily actions.",
      after: "Low-fi wireframes and clickable prototypes validate every workflow before engineering starts.",
    },
    {
      before: "Desktop-only mockups that break, crowd buttons, or force horizontal scrolling on 390px phones.",
      after: "Explicit 390px mobile and 1440px desktop layouts tuned for touch targets and fast scanning.",
    },
    {
      before: "Agency slide decks full of aesthetic concepts that leave edge cases, forms, and error states undefined.",
      after: "Complete task-first screen specs covering loading, empty, validation, and approval states.",
    },
    {
      before: "Designers holding onto source projects while clients only receive flattened image exports.",
      after: "100% editable Design Files & Token specs transferred cleanly upon full milestone payment.",
    },
  ],
  deliverables: [
    {
      title: "Role & Task Flow Architecture",
      desc: "Step-by-step user journeys mapping what each staff role or customer needs to complete on each screen.",
    },
    {
      title: "01 Low-Fi Structural Wireframes",
      desc: "Fast, distraction-free layout skeletons to lock down information hierarchy and navigation before styling.",
    },
    {
      title: "02 Production UI & Clickable Prototype",
      desc: "Interactive high-fidelity screens with realistic copy, clear CTAs, and testable navigation paths.",
    },
    {
      title: "390px Mobile & 1440px Desktop Specs",
      desc: "Explicit responsive breakpoints, touch-friendly spacing, and table-to-card adaptations.",
    },
    {
      title: "Developer Handoff Annotations",
      desc: "Empty states, validation messages, hover/focus cues, and layout constraints grounded in 3 years of engineering experience.",
    },
    {
      title: "100% Editable Design Files & Token Specs",
      desc: "Full editable project files, SVG icons, and token specifications handed over upon full payment.",
    },
  ],
  techStack: [
    {
      category: "UX Architecture",
      items: ["User Flow Mapping", "01 Low-Fi Wireframes", "Task-First IA", "Edge-State Specs"],
    },
    {
      category: "UI & Prototyping",
      items: ["Auto-Layout Frames", "Interactive Prototypes", "390px Mobile Views", "1440px Desktop Grids"],
    },
    {
      category: "Engineering Fit",
      items: ["CSS Grid / Flex Ready", "Accessible Contrast", "Lucide Iconography", "Token Specifications"],
    },
    {
      category: "Handover & Billing",
      items: ["Editable Design Files", "MTN MoMo & Airtel Money", "Card Milestones", "Zero Vendor Lock-in"],
    },
  ],
  pricingNote: {
    headline: "1–3 week UI/UX sprints with milestone billing and full file ownership.",
    detail:
      "You can run a Product UI/UX sprint as a standalone engagement before development or pair it directly with an Arch Computing build. Payments are structured by agreed milestones via Mobile Money (MTN MoMo & Airtel Money) and Card, and 100% editable Design Files & Token specs are handed over upon full payment.",
    factors: [
      "Number of user roles and core operational workflows",
      "Screen count across 390px mobile and 1440px desktop views",
      "Depth of clickable prototype branching and review walkthroughs",
      "100% editable Design Files & Token specs included on final payment",
    ],
  },
  faqs: [
    {
      q: "Why start with a 01 Low-Fi Wireframe before moving to 02 Production UI?",
      a: "Separating layout structure from visual styling lets your team verify task priority, button placement, and field order quickly. Once the workflow feels effortless, we apply production typography, palette, and component states without costly rework.",
    },
    {
      q: "Can we take the Design Files to an in-house or external engineering team?",
      a: "Yes. Upon full payment, we hand over 100% editable Design Files & Token specs with responsive notes so any competent frontend team — or Arch Computing — can build directly from them.",
    },
    {
      q: "How does your 3 years of engineering experience change the UI/UX deliverables?",
      a: "We design within real browser layout mechanics, responsive breakpoints (390px and 1440px), and practical state rules. Nothing is drawn as an unbuildable illustration — every table, form, and modal maps cleanly to production code.",
    },
    {
      q: "How long does a typical Product UI/UX & Prototyping sprint take?",
      a: "Most sprints complete within 1–3 weeks depending on workflow count, structured around live walkthroughs so your team reviews wireframes early and signs off on the clickable prototype.",
    },
    {
      q: "What payment methods do you accept for design sprint milestones?",
      a: "We accept Mobile Money (MTN MoMo & Airtel Money) as well as Card payments tied to clear sprint milestones.",
    },
  ],
};

const DESIGN_SYSTEMS_CONFIG: ServicePageConfig = {
  themeKey: "design",
  deliveryPreset: "design",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "insights",
  featureShowcase: {
    eyebrow: "SYSTEM ARCHITECTURE",
    title: "Reusable primitives that eliminate UI drift across sprints.",
    subtitle:
      "Consistent color polarity, typography scales, and explicit interactive states shipped with matching CSS custom properties.",
    cards: [
      {
        eyebrow: "SURFACE POLARITY",
        title: "Multi-Surface Palette & Contrast",
        description:
          "Crisp white, whisper grey, warm tint, and obsidian dark rules engineered for AA readability across web and print.",
        icon: Palette,
        accentHex: "#F472B6",
        bgStart: "#150914",
        bgEnd: "#261124",
        pattern: "token-prism",
        metaLabel: "WCAG AA",
      },
      {
        eyebrow: "INTERACTION STATES",
        title: "Complete Component Matrix",
        description:
          "Default, Hover, Focus Ring, Active Press, and Disabled rules specified for every button, input, pill, and modal.",
        icon: Sliders,
        accentHex: "#A78BFA",
        bgStart: "#0D0A1C",
        bgEnd: "#1A1336",
        pattern: "motion-wave",
        metaLabel: "A11Y READY",
      },
      {
        eyebrow: "CODE PARITY",
        title: "CSS Variable & Component Specs",
        description:
          "Direct Figma-to-React variable parity handed over cleanly with full editable source libraries upon completion.",
        icon: Component,
        accentHex: "#2DD4BF",
        bgStart: "#071418",
        bgEnd: "#0E262E",
        pattern: "viewport-grid",
        metaLabel: "TOKENIZED",
      },
    ],
  },
  midPageCta: {
    headline: "Tired of buttons, spacing, and alerts drifting across every new screen?",
    subtext: "Lock down color polarity, typography scales, and Default/Hover/Focus/Disabled states in a 1–3 week design system sprint.",
    buttonLabel: "Build your design system",
    href: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "Explore Product UI/UX Sprints",
    secondaryHref: "/services/design/product-ui-ux",
  },
  ctaConfig: {
    eyebrow: "TOKENIZED DESIGN SYSTEMS",
    title: "Ready for design-to-code parity across your entire product suite?",
    subtitle: "Receive reusable component libraries, copy-ready CSS tokens, and 100% editable Design Files upon full payment.",
    primaryLabel: "Scope your design system",
    primaryHref: "/contact?service=Brand%20%26%20Product%20Design",
    secondaryLabel: "View Brand & Product Design",
    secondaryHref: "/services/design",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Brand & Product Design", href: "/services/design" },
    { label: "Tokenized Design Systems & Libraries" },
  ],
  eyebrow: "DESIGN SYSTEMS & TOKENS",
  badge: "DESIGN TOKENS",
  title: "Reusable component libraries and token specs that eliminate UI drift.",
  subtitle:
    "Consistent color polarity, typography scales, spacing rules, and documented component states — engineered for 1–3 week handoff with zero ambiguity.",
  primaryCtaLabel: "Build Your Design System",
  deliveryWindow: "1–3 weeks",
  heroVisual: (
    <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 md:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33]">
          <Layers size={14} />
          <span>TOKEN ARCHITECTURE</span>
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#121317] font-['JetBrains_Mono'] text-[10px] text-[#FFFFFF]">
          DESIGN + CODE PARITY
        </span>
      </div>

      <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-4 space-y-3">
        <div className="font-['JetBrains_Mono'] text-[10px] text-[#45474D] uppercase tracking-[0.12em]">
          FOUNDATION PALETTE &amp; STATES
        </div>
        <div className="grid grid-cols-5 gap-2">
          {["#FFFFFF", "#F8F9FC", "#FAF6F3", "#121317", "#CD5E33"].map((hex) => (
            <div key={hex} className="space-y-1 text-center">
              <div
                className="h-8 rounded-lg border border-[rgba(18,19,23,0.12)]"
                style={{ backgroundColor: hex }}
              />
              <div className="font-['JetBrains_Mono'] text-[9px] text-[#45474D]">{hex}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] px-4 py-3 flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-2 font-medium text-[#121317]">
          <Sparkles size={14} className="text-[#CD5E33]" />
          <span>Editable Library &amp; Token Specs</span>
        </span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#CD5E33]">
          FULL OWNERSHIP
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch Computing builds tokenized design systems and reusable UI component libraries in 1–3 weeks from Uganda. Leveraging 3 years of engineering experience, we define spacing scales, typography hierarchies, and interactive component states (Default, Hover, Focus Ring, Disabled) that translate directly into CSS variables and frontend code. Pay by milestone via Mobile Money (MTN MoMo & Airtel Money) or Card, and receive 100% editable Design Files & Token specs on full payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE COMPONENT STATE PLAYGROUND",
    title: "Inspect Default, Hover, Focus Ring, and Disabled states alongside copyable tokens.",
    subtitle:
      "Switch component states across buttons, pills, badges, and status alerts, and copy ready-to-use spacing and typography tokens for engineering handoff.",
    widget: <DesignSystemsWidget />,
  },
  whoItIsFor: [
    "Growing product teams whose buttons, badges, spacing, and alerts look slightly different on every new screen.",
    "Businesses in Uganda unifying their website, customer portal, and internal dashboards under one visual identity.",
    "Engineering leads who want documented component states and CSS custom properties instead of guessing hex codes.",
    "Founders preparing to scale a product across multiple modules without paying for repetitive UI redesigns.",
  ],
  problemsSolved: [
    {
      before: "Developers inventing ad-hoc paddings, font sizes, and button colors on every sprint.",
      after: "Single source of truth with named spacing, typography, and surface tokens copied directly into code.",
    },
    {
      before: "Missing focus rings, disabled cues, and alert patterns that hurt accessibility and cause user errors.",
      after: "Every primitive ships with documented Default, Hover, Focus Ring, and Disabled states.",
    },
    {
      before: "Brand guidelines trapped in static PDFs that do not translate to web apps or mobile interfaces.",
      after: "Practical UI component kits paired with CSS-ready tokens that work immediately in production.",
    },
    {
      before: "Paying repeatedly for minor visual refreshes because components are not modular.",
      after: "100% editable Design Files & Token specs handed over on full payment so your team owns the system.",
    },
  ],
  deliverables: [
    {
      title: "Color & Surface Token Architecture",
      desc: "Disciplined light, subtle, warm, and dark surface tokens with verified text contrast.",
    },
    {
      title: "Typography & Spacing Scale",
      desc: "Responsive heading hierarchy, body proportions, monospace data labels, and 4px/8px spacing rules.",
    },
    {
      title: "Core UI Primitive Library",
      desc: "Reusable buttons, pills, badges, form controls, cards, and status alerts built with variants.",
    },
    {
      title: "Interactive State Matrix",
      desc: "Explicit Default, Hover, Focus Ring, and Disabled specifications for keyboard and pointer clarity.",
    },
    {
      title: "Copy-Ready CSS & JSON Token Specs",
      desc: "Clean custom property definitions aligned with 3 years of engineering experience for rapid build.",
    },
    {
      title: "100% Editable Design Files & Guidelines",
      desc: "Complete component library source files and usage rules handed over upon full payment.",
    },
  ],
  techStack: [
    {
      category: "Design Primitives",
      items: ["Component Variants", "Auto-Layout Rules", "Iconography Specs", "Alert Patterns"],
    },
    {
      category: "Token Specs",
      items: ["CSS Custom Props", "Spacing Scale", "Type Ramp", "Surface Polarity"],
    },
    {
      category: "State & A11y",
      items: ["Focus Ring Spec", "Contrast Checks", "Disabled Guards", "Hover Feedback"],
    },
    {
      category: "Commercial Terms",
      items: ["1–3 Week Sprints", "MTN MoMo & Airtel Money", "Card Milestones", "Full File Ownership"],
    },
  ],
  pricingNote: {
    headline: "1–3 week design system sprints built for immediate engineering adoption.",
    detail:
      "Scope scales cleanly from a starter UI kit for a single product to a multi-surface token system. Milestones are payable via Mobile Money (MTN MoMo & Airtel Money) and Card, with 100% editable Design Files & Token specs delivered upon full payment.",
    factors: [
      "Number of component families (buttons, forms, tables, modals, alerts)",
      "Single-surface vs multi-surface (light + dark) token coverage",
      "Documentation depth and CSS token export requirements",
      "100% editable Design Files & Token specs transferred on final payment",
    ],
  },
  faqs: [
    {
      q: "What is the difference between a UI kit and a tokenized design system?",
      a: "A UI kit gives you static component visuals; a tokenized design system pairs reusable component variants with named spacing, typography, color, and state variables so engineers update styles consistently across the entire app.",
    },
    {
      q: "Are interactive states like Hover, Focus Ring, and Disabled actually included?",
      a: "Yes. Every core control — buttons, pills, badges, inputs, and status alerts — is documented across Default, Hover, Focus Ring, and Disabled states so accessibility and user feedback are never left to guesswork.",
    },
    {
      q: "How quickly can Arch Computing deliver a design system?",
      a: "Focused design system sprints run 1–3 weeks depending on the breadth of components and whether brand identity tokens are being established alongside the UI library.",
    },
    {
      q: "Will we receive the editable source files and token specs?",
      a: "Yes. Upon full payment, Arch Computing hands over 100% editable Design Files & Token specs so your internal team or future partners can maintain and extend the system freely.",
    },
    {
      q: "Can we pay for the design system sprint using Mobile Money?",
      a: "Yes. All milestones can be settled via Mobile Money (MTN MoMo & Airtel Money) as well as Card payments.",
    },
  ],
};

export function ProductUiUxPage() {
  return <ServicePageTemplate config={PRODUCT_UI_UX_CONFIG} />;
}

export function DesignSystemsPage() {
  return <ServicePageTemplate config={DESIGN_SYSTEMS_CONFIG} />;
}
