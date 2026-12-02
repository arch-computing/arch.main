import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  Component,
  Film,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  Sliders,
  Smartphone,
  Sparkles,
  Video,
} from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../../components/shared/ServicePageTemplate";
import { ScrollReveal } from "../../../components/shared/ScrollMotion";
import { WhatsAppIcon } from "../../../components/shared/ChannelBrandIcons";
import { getWhatsAppHref } from "../../../utils/contactLinks";
import {
  ProductUiUxWidget,
  DesignSystemsWidget,
  AdsMotionContentWidget,
} from "../../../components/interactive/DesignSubWidgets";

const PRODUCT_UI_UX_CONFIG: ServicePageConfig = {
  themeKey: "design",
  deliveryPreset: "design",
  visualBanner: {
    image: "/assets/arch/media/design-ui-craft-hero.png",
    badge: "390PX + 1440PX PROTOTYPE STUDIO",
    caption: "Multi-device UI flows, dark/light surface validation & editable Figma source handoff.",
  },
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

const ADS_MOTION_CONTENT_CONFIG: ServicePageConfig = {
  themeKey: "ads",
  deliveryPreset: "design",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "stories",
  relevantStories: [
    {
      eyebrow: "KINETIC PRODUCT LAUNCHES",
      title: "Replacing dry feature lists with 60fps product reveal reels that sell on sight",
      body: "Instead of talking abstractly about what your software or product does, we animate your real interface flows, MoMo checkout moments, and proof points into crisp 16:9 launch films and 9:16 social cutdowns.",
      role: "Founders & Growth Leads",
      discipline: "Launch Film Production",
      metricTag: "1–2 week creative turnaround",
      href: "/services/design",
      linkLabel: "Explore Product Design",
    },
    {
      eyebrow: "PAID SOCIAL CONVERSION",
      title: "Multi-hook vertical ad creatives driving direct WhatsApp inquiries",
      body: "Every ad campaign ships with 3 attention-grabbing opening hooks, punchy captions, and clear CTA end-cards sending high-intent prospects straight to your WhatsApp or storefront checkout.",
      role: "Marketing & Sales Teams",
      discipline: "Paid Social Ads (9:16)",
      metricTag: "3 hook variants included",
      href: "/services/web/ecommerce-storefronts",
      linkLabel: "Pair with MoMo Storefronts",
    },
    {
      eyebrow: "OWNED MEDIA EQUITY",
      title: "Recurring campaign management with 100% raw editable project files handed over",
      body: "No agency captivity: every source project, motion template, cutdown reel, and poster master belongs cleanly to your organization so campaigns scale smoothly term after term.",
      role: "Brand Directors",
      discipline: "Content Systems",
      metricTag: "100% source media yours",
      href: "/contact?service=Digital%20Ads%2C%20Motion%20%26%20Content",
      linkLabel: "Scope a creative sprint",
    },
  ],
  featureShowcase: {
    eyebrow: "COMMERCIAL CREATIVE ARCHITECTURE",
    title: "Built like software: high-retention visuals with direct conversion attribution.",
    subtitle:
      "Every ad reel and campaign calendar combines film-grade motion pacing with clear buyer CTAs.",
    cards: [
      {
        eyebrow: "01 · LAUNCH FILMS",
        title: "60fps Kinetic Product Showreels",
        description:
          "Animated app previews, typography choreography, and razor-sharp product walkthrough films ready for websites, pitch decks, and hero stages.",
        icon: Film,
        accentHex: "#F472B6",
        bgStart: "#140A14",
        bgEnd: "#251123",
        pattern: "motion-wave",
        metaLabel: "16:9 + 60FPS",
      },
      {
        eyebrow: "02 · PAID SOCIAL",
        title: "9:16 Vertical Ad Creatives",
        description:
          "Scroll-stopping Instagram Reels, TikTok, and Meta Ads crafted around 3-second visual hooks and WhatsApp/checkout conversion prompts.",
        icon: Video,
        accentHex: "#CD5E33",
        bgStart: "#150D09",
        bgEnd: "#261710",
        pattern: "viewport-grid",
        metaLabel: "9:16 + 4:5",
      },
      {
        eyebrow: "03 · MANAGED CONTENT",
        title: "Campaign Calendar & Templates",
        description:
          "Consistent monthly creative batches, reusable motion templates, and 100% raw source media files handed directly to your team.",
        icon: Layers,
        accentHex: "#A78BFA",
        bgStart: "#0D0A1A",
        bgEnd: "#1B1436",
        pattern: "token-prism",
        metaLabel: "SOURCE OWNED",
      },
    ],
  },
  midPageCta: {
    headline: "Launching a new product, term intake, or e-commerce campaign this month?",
    subtext: "Ship a high-converting 16:9 launch film plus 3 vertical social ad variants in 1–2 weeks.",
    buttonLabel: "Book a Creative Sprint",
    href: "/contact?service=Digital%20Ads%2C%20Motion%20%26%20Content",
    secondaryLabel: "View Product UI/UX",
    secondaryHref: "/services/design/product-ui-ux",
  },
  ctaConfig: {
    eyebrow: "DIGITAL ADS, MOTION & CONTENT STUDIO",
    title: "Ready to ship campaign visuals that convert attention into revenue?",
    subtitle: "Launch films, 9:16 social ad suites, and managed creative calendars with milestone billing and full raw file ownership.",
    primaryLabel: "Start a creative sprint",
    primaryHref: "/contact?service=Digital%20Ads%2C%20Motion%20%26%20Content",
    secondaryLabel: "Back to Brand & Product Design",
    secondaryHref: "/services/design",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Brand & Product Design", href: "/services/design" },
    { label: "Digital Ads, Motion & Content Studio" },
  ],
  eyebrow: "DIGITAL ADS, MOTION & CONTENT STUDIO",
  badge: "CREATIVE & GROWTH",
  title: "Commercial motion ads and campaign content engineered to convert buyers.",
  subtitle:
    "Launch films, 60fps product demos, vertical paid social ad creatives, and managed brand content systems — produced in Kampala & Mukono for ambitious brands worldwide.",
  primaryCtaLabel: "Book a Creative Sprint",
  deliveryWindow: "1–2 weeks",
  heroVisual: (
    <div className="rounded-3xl bg-[#121317] border border-white/12 p-3 md:p-4 overflow-hidden shadow-[0_28px_72px_rgba(18,19,23,0.28)]">
      <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black">
        <img
          src="/assets/arch/media/ads-campaign-studio.png"
          alt="Arch Computing 16:9 Commercial Master and 9:16 Paid Social Cutdown Studio"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="pt-3.5 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A6B3]">
        <span className="font-medium text-white inline-flex items-center gap-1.5">
          <Film size={13} className="text-[#F97316]" />
          <span>16:9 Launch Films · 9:16 Paid Social Reels</span>
        </span>
        <span className="font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
          100% RAW SOURCE MEDIA YOURS
        </span>
      </div>
    </div>
  ),
  editorialShowcase: (
    <section className="py-16 md:py-24 bg-[#0D0F14] text-white border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-5 h-px bg-[#F97316]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4A282]">
                PAID SOCIAL &amp; LAUNCH FILM ARCHITECTURE
              </span>
            </div>

            <h2 className="arch-display-lg text-3xl md:text-[42px] text-white">
              Creatives engineered to sell before the viewer even scrolls past.
            </h2>

            <p className="text-[15.5px] md:text-[17px] text-[#A1A6B3] leading-[1.65]">
              Great campaigns pair kinetic visual storytelling with real buyer plumbing. Every creative pack comes framed across vertical 9:16 Reels, square feeds, and hero 16:9 masters pointing directly to your storefront or prefilled WhatsApp inquiry flow.
            </p>

            <div className="space-y-3 pt-1">
              {[
                {
                  code: "01",
                  title: "3-Second Visual Hook Testing",
                  detail: "Multiple opening motion hooks so your ad budget doubles down on the winner.",
                },
                {
                  code: "02",
                  title: "Live Software & Checkout Captures",
                  detail: "Real product flows and MTN MoMo / Airtel Money receipts — zero generic templates.",
                },
                {
                  code: "03",
                  title: "Multi-Ratio Export + Raw Source Files",
                  detail: "Delivered in 16:9, 9:16, 4:5 & 1:1 alongside every editable source asset.",
                },
              ].map((step) => (
                <div
                  key={step.code}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3.5"
                >
                  <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#F97316] mt-0.5 shrink-0">
                    {step.code}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-white">{step.title}</div>
                    <div className="text-xs text-[#A1A6B3] mt-0.5 leading-relaxed">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact?service=Digital%20Ads%2C%20Motion%20%26%20Content"
                className="group arch-cta-accent px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2"
                style={{ backgroundColor: "#D95B26" }}
              >
                <span>Start a 1–2 Week Creative Sprint</span>
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={getWhatsAppHref("Digital Ads, Motion & Content Studio")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <WhatsAppIcon size={15} />
                <span>Send Campaign Brief</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-white/12 bg-[#12141B] shadow-[0_32px_84px_rgba(0,0,0,0.6)]">
              <div className="aspect-[16/10] overflow-hidden bg-black">
                <img
                  src="/assets/arch/media/ads-social-reels-mockup.png"
                  alt="Three-format 9:16 vertical paid social ad triptych by Arch Computing Studio"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-6 py-4 bg-[#141720] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  <span>Hook A · Hook B · Hook C Paid Social System</span>
                </span>
                <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
                  9:16 REELS · 4:5 FEED · 16:9 LAUNCH
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  ),
  quickAnswer:
    "Arch Computing’s Digital Ads, Motion & Content Studio produces high-converting product launch films, 60fps motion graphics, 9:16 paid social ad creatives, and ongoing campaign management in 1–2 week sprints. Backed by 3 years of product & design engineering experience, every creative asset aligns seamlessly with your website and WhatsApp sales funnel. Pay by milestone via MTN MoMo, Airtel Money, or Card and receive 100% of your raw project & media files.",
  interactiveProof: {
    eyebrow: "INTERACTIVE STUDIO SEQUENCER",
    title: "Switch between 16:9 Launch Films, 9:16 Paid Social Ads, and Managed Content.",
    subtitle:
      "Inspect deliverable scope, timeline formats, and conversion structure across each production track.",
    widget: <AdsMotionContentWidget />,
  },
  whoItIsFor: [
    "Founders launching software, mobile apps, or online stores who need crisp motion explainers instead of static flyers.",
    "Retail brands, schools, and service businesses running Meta, Instagram, TikTok, or YouTube campaigns seeking direct WhatsApp leads.",
    "Organisations tired of disjointed freelancers producing visuals that clash with their website and product UI.",
    "Teams wanting monthly campaign creative batches with full ownership of raw templates and video exports.",
  ],
  problemsSolved: [
    {
      before: "Static flyers and slow talking-head clips scrolled past in under a second on Meta and TikTok.",
      after: "Kinetic hook-first reels paced at 60fps with crisp captions and high-contrast product frames.",
    },
    {
      before: "Video agencies delivering only compressed MP4s while hoarding project files for endless retainers.",
      after: "100% editable project files, motion templates, and multi-aspect exports handed over cleanly.",
    },
    {
      before: "Ad traffic clicking through to broken landing pages or unanswered inbox threads.",
      after: "Unified creative campaigns tied directly to prefilled WhatsApp CTAs and fast MoMo checkout pages.",
    },
  ],
  deliverables: [
    {
      title: "Concept Script & Creative Direction",
      desc: "Conversion-focused messaging structure, hook variants, and frame-by-frame motion storyboard.",
    },
    {
      title: "60fps Product & Brand Launch Films",
      desc: "High-clarity 16:9 hero videos blending UI recordings, kinetic typography, and sound-sync cuts.",
    },
    {
      title: "9:16 Paid Social & Reels Suites",
      desc: "Vertical Meta, Instagram, TikTok, and YouTube Shorts creatives with tested opening hooks.",
    },
    {
      title: "Ad Poster & Carousel Design Sets",
      desc: "Print-sharp 1:1 and 4:5 static & animated ad graphics harmonized with your design system.",
    },
    {
      title: "Ongoing Content Calendar & Management",
      desc: "Structured monthly campaign cadence covering scheduling, creative refreshes, and funnel tweaks.",
    },
    {
      title: "100% Editable Source & Media Handover",
      desc: "Full raw project files, multi-aspect renders, and reusable brand templates delivered on completion.",
    },
  ],
  techStack: [
    {
      category: "Motion & Film",
      items: ["60fps UI Choreography", "Kinetic Typography", "16:9 Launch Masters", "Sound-Sync Pacing"],
    },
    {
      category: "Paid Social Ads",
      items: ["9:16 Reels / Shorts", "4:5 Feed Carousels", "3-Hook A/B Sets", "Direct WhatsApp CTAs"],
    },
    {
      category: "Content Systems",
      items: ["Monthly Calendars", "Figma Ad Templates", "Campaign Consistency", "Funnel Pairing"],
    },
    {
      category: "Commercial Terms",
      items: ["1–2 Week Sprints", "MTN MoMo & Airtel Money", "Card Milestones", "Raw Source Ownership"],
    },
  ],
  pricingNote: {
    headline: "1–2 week creative sprints or recurring monthly campaign retainers.",
    detail:
      "Run a standalone launch film and ad pack in 1–2 weeks or book ongoing monthly creative production alongside your web/software platform. Milestones settle via Mobile Money (MTN MoMo & Airtel Money) and Card, with full raw source ownership.",
    factors: [
      "Format mix: 16:9 launch film, vertical 9:16 Reels packs, or static ad sets",
      "Number of opening hook variants and aspect ratio adaptations",
      "Monthly content calendar & ongoing ad creative management cadence",
      "100% raw editable source files and media exports included",
    ],
  },
  faqs: [
    {
      q: "Can we bundle ad creatives directly with a new website or storefront?",
      a: "Yes — many clients pair a 2–4 week Web & MoMo Commerce build with a 1–2 week launch film and 9:16 ad creative pack so traffic lands immediately on a fast storefront with prefilled WhatsApp and Mobile Money checkout.",
    },
    {
      q: "How do you shoot/produce product videos if we don't have studio footage?",
      a: "For software, platforms, and digital businesses, we craft crisp UI motion capture, interactive screen choreography, kinetic typography, and bespoke studio artwork — zero awkward smartphone clips required.",
    },
    {
      q: "Do we keep the editable project files and templates?",
      a: "Yes. Upon full payment, all source motion files, Figma templates, and final high-bitrate exports in 16:9, 9:16, 4:5, and 1:1 are handed over directly.",
    },
    {
      q: "How fast can we launch an ad creative sprint?",
      a: "Focused launch film and social ad creative packs typically turn around in 1–2 weeks once product screens, offers, and messaging goals are confirmed.",
    },
  ],
};

export function AdsMotionContentPage() {
  return <ServicePageTemplate config={ADS_MOTION_CONTENT_CONFIG} />;
}
