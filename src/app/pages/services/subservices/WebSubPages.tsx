import {
  ServicePageTemplate,
  ServicePageConfig,
} from "../../../components/shared/ServicePageTemplate";
import {
  EcommerceStorefrontWidget,
  ClientPortalWidget,
  PerformanceSeoWidget,
} from "../../../components/interactive/WebSubWidgets";

const ECOMMERCE_STOREFRONTS_CONFIG: ServicePageConfig = {
  themeKey: "web",
  deliveryPreset: "web",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "sandbox",
  sandboxSpotlight: {
    badge: "STOREFRONT & MOMO SANDBOX",
    title: "Test UGX cart checkout & Mobile Money push live.",
    subtitle: "Open our interactive commerce & POS sandbox to inspect live cart totals, MTN MoMo / Airtel Money prompts, and stock ledger updates.",
    href: "/demos/commerce-pos-momo",
    highlights: [
      "Mobile-friendly UGX item cart",
      "MTN MoMo, Airtel Money & Card rail simulation",
      "Real-time inventory & receipt verification",
    ],
  },
  midPageCta: {
    headline: "Losing buyers to manual WhatsApp DM quotes and card-only templates?",
    subtext: "Ship a mobile-first store with UGX catalog pricing, MTN MoMo & Airtel Money checkout, and full code ownership in 2–4 weeks.",
    buttonLabel: "Launch your online store",
    href: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Try MoMo Checkout Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  ctaConfig: {
    eyebrow: "E-COMMERCE STOREFRONTS",
    title: "Ready to sell online with native MTN MoMo, Airtel Money & Card?",
    subtitle: "Own your storefront code, product data, and merchant dashboard outright — billed by milestone with zero monthly platform lock-in.",
    primaryLabel: "Scope your online store",
    primaryHref: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Open Commerce Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Web & E-Commerce", href: "/services/web" },
    { label: "E-Commerce Storefronts" },
  ],
  eyebrow: "WEB & E-COMMERCE · STOREFRONTS",
  badge: "MOMO & CARD",
  title: "Mobile-first e-commerce storefronts built for MTN MoMo, Airtel Money, and Card.",
  subtitle:
    "Sell products online across Uganda and internationally with clean mobile catalogs, UGX pricing, instant bag totals, and verified Mobile Money and Card checkout.",
  primaryCtaLabel: "Launch your online store",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Backed by 3 years of engineering experience in Uganda, Arch Computing builds custom e-commerce storefronts in 2–4 weeks. Every store is designed mobile-first, integrates MTN MoMo, Airtel Money, and Card checkout, accepts milestone payments via Mobile Money or Card, and transfers 100% of your Source Code and Design Files on final payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE STOREFRONT CATALOG",
    title: "Test mobile bag interactions, UGX totals, and payment rail selection.",
    subtitle:
      "Add items to the bag, adjust quantities, and switch between MTN MoMo, Airtel Money, and Card checkout to preview the buyer flow on mobile and desktop.",
    widget: <EcommerceStorefrontWidget />,
  },
  whoItIsFor: [
    "Ugandan retail brands and producers moving beyond manual WhatsApp DM order-taking.",
    "Specialty food, beauty, fashion, and electronics sellers needing reliable UGX catalog pricing.",
    "Businesses losing online buyers because existing checkouts only support foreign credit cards.",
    "Merchants who want direct order confirmation, stock visibility, and WhatsApp dispatch alerts.",
    "Founders replacing slow, plugin-heavy templates with clean code they own outright.",
  ],
  problemsSolved: [
    {
      before: "Shoppers abandoning orders mid-chat because prices, stock, and totals have to be confirmed manually.",
      after: "Clear product cards, live bag quantities, and instant UGX subtotal calculation from any phone.",
    },
    {
      before: "Checkout flows that fail local buyers who prefer paying with MTN MoMo or Airtel Money.",
      after: "Native checkout selectors supporting MTN MoMo, Airtel Money, and Card on a single clean screen.",
    },
    {
      before: "Heavy storefront themes that stall over mobile data and distort on 390px smartphone screens.",
      after: "Lean React and TypeScript storefronts tuned for fast mobile browsing and thumb-friendly controls.",
    },
    {
      before: "Monthly SaaS store builders or agencies locking your product data and custom code behind retainers.",
      after: "100% Source Code and Design Files ownership handed over upon completion of full payment.",
    },
  ],
  deliverables: [
    {
      title: "Mobile-First Product Catalog",
      desc: "Clean category browsing, variant selection, SKU tracking, and UGX/USD price formatting.",
    },
    {
      title: "Interactive Bag & Order Summary",
      desc: "Real-time quantity adjustments, delivery fee rules, and clear pre-checkout summaries.",
    },
    {
      title: "MTN MoMo, Airtel & Card Checkout",
      desc: "Integrated Ugandan Mobile Money and Card payment flows with verified webhook status handling.",
    },
    {
      title: "Order Management & Stock Control",
      desc: "Merchant dashboard to confirm payments, deduct inventory, and update fulfillment statuses.",
    },
    {
      title: "Receipt PDFs & WhatsApp Notifications",
      desc: "Automated order confirmation references and direct WhatsApp triggers for rapid dispatch.",
    },
    {
      title: "Full Storefront Handover",
      desc: "Custom domain, HTTPS/SSL setup, and 100% of your Source Code and Design Files on completion.",
    },
  ],
  techStack: [
    { category: "Storefront UI", items: ["React", "TypeScript", "Tailwind CSS", "390px Mobile Grid"] },
    { category: "Payment Rails", items: ["MTN MoMo API", "Airtel Money", "Card Gateways", "HMAC Webhooks"] },
    { category: "Catalog & Orders", items: ["PostgreSQL", "Inventory Ledger", "Order Receipts", "Admin Views"] },
    { category: "Deployment & IP", items: ["Custom Domain", "HTTPS / SSL", "Full Source Code", "Design Files"] },
  ],
  pricingNote: {
    headline: "Fixed-milestone storefront delivery in 2–4 weeks.",
    detail:
      "Your e-commerce build is scoped around catalog complexity, delivery rules, and payment integrations — paid in clear milestones via Mobile Money (MTN MoMo & Airtel Money) or Card, with full Source Code and Design Files ownership.",
    factors: [
      "Catalog size, product variants, and delivery zone pricing rules",
      "MTN MoMo, Airtel Money, and Card payment gateway configuration",
      "Merchant inventory and order fulfillment dashboard depth",
      "100% Source Code & Design Files handed over on final payment",
    ],
  },
  faqs: [
    {
      q: "Can customers pay with both MTN MoMo and Airtel Money on my store?",
      a: "Yes. We integrate both MTN MoMo and Airtel Money alongside Card checkout so Ugandan and international shoppers can complete purchases using their preferred payment rail.",
    },
    {
      q: "How long does it take to launch a custom e-commerce storefront?",
      a: "Standard e-commerce storefronts take 2–4 weeks from written scope sign-off to live deployment, with weekly staging previews so your team can test the catalog and checkout early.",
    },
    {
      q: "Can my team update product prices, photos, and stock counts ourselves?",
      a: "Yes. Every storefront includes a clean merchant admin interface where your staff can add products, adjust UGX pricing, and track order fulfillment without touching code.",
    },
    {
      q: "Do we own the storefront code and design assets after launch?",
      a: "Yes. Once full payment is settled, Arch Computing transfers 100% of the Source Code, Design Files, and deployment configurations directly to you.",
    },
    {
      q: "How do we pay Arch Computing for building the online store?",
      a: "Payments are structured around agreed delivery milestones and can be settled conveniently via Mobile Money (MTN MoMo or Airtel Money) or Card.",
    },
  ],
};

const CLIENT_PORTALS_CONFIG: ServicePageConfig = {
  themeKey: "web",
  deliveryPreset: "web",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "highlights",
  midPageCta: {
    headline: "Resending lost fee receipts and signed PDFs on WhatsApp every week?",
    subtext: "Give parents, wholesale clients, or partners a role-gated portal backed by PostgreSQL RLS and print-ready PDF exports.",
    buttonLabel: "Scope your portal",
    href: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Try Academic Control Room",
    secondaryHref: "/demos/academic-control-room",
  },
  ctaConfig: {
    eyebrow: "AUTHENTICATED CLIENT PORTALS",
    title: "Ready to give clients and parents secure self-service document access?",
    subtitle: "Launch a role-isolated portal for statements, fee receipts, and signed PDFs in 2–4 weeks with full Source Code ownership.",
    primaryLabel: "Design your client portal",
    primaryHref: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Explore Web Capabilities",
    secondaryHref: "/services/web",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Web & E-Commerce", href: "/services/web" },
    { label: "Client & Parent Portals" },
  ],
  eyebrow: "WEB & E-COMMERCE · PORTALS",
  badge: "ROLE-GATED",
  title: "Authenticated client, parent, and partner portals for records and signed PDFs.",
  subtitle:
    "Give parents, clients, and partner admins secure browser access to live fee receipts, signed report cards, and account statements without endless WhatsApp file requests.",
  primaryCtaLabel: "Scope your portal",
  deliveryWindow: "2–4 weeks",
  quickAnswer:
    "Arch Computing brings 3 years of engineering experience in Uganda to build role-gated client and parent portals in 2–4 weeks — backed by our live Smart Report Engine in production (207 learners, 20+ teachers, 1,600+ records). Milestone payments accept MTN MoMo, Airtel Money, and Card, and you own 100% of your Source Code and Design Files.",
  interactiveProof: {
    eyebrow: "INTERACTIVE ROLE-GATED PORTAL",
    title: "Switch between Parent View and Partner Admin document permissions.",
    subtitle:
      "Toggle user roles below, filter by Fee Receipts or Signed PDFs, and trigger an instant document download confirmation.",
    widget: <ClientPortalWidget />,
  },
  whoItIsFor: [
    "Schools and training institutions sharing termly report cards and fee receipts with parents.",
    "Clinics, labs, and service firms delivering signed PDF reports to clients or partner organizations.",
    "B2B distributors giving wholesale buyers self-service access to invoices and order history.",
    "Member associations and SACCOs replacing manual email attachments with authenticated portals.",
    "Operations teams tired of resending lost receipts and PDFs over WhatsApp every week.",
  ],
  problemsSolved: [
    {
      before: "Parents and clients messaging staff daily to ask for lost fee receipts, statements, or report cards.",
      after: "Self-service authenticated portal where verified users filter and download their documents anytime.",
    },
    {
      before: "Sending sensitive PDFs in group chats or unverified email threads with no role separation.",
      after: "Strict role-gated permissions ensuring parents see only their own records while admins manage cohorts.",
    },
    {
      before: "Staff manually exporting spreadsheets and formatting individual PDFs one account at a time.",
      after: "Structured database records that generate clean, print-ready signed PDFs directly in the browser.",
    },
    {
      before: "Off-the-shelf portal tools charging per-user monthly fees that spike as your roster grows.",
      after: "Custom-built portal delivered in 2–4 weeks with 100% Source Code and Design Files ownership.",
    },
  ],
  deliverables: [
    {
      title: "Role-Based Authentication & Access",
      desc: "Separate scoped views for parents, clients, staff, and partner admins backed by row-level security.",
    },
    {
      title: "Document & Receipt Repository",
      desc: "Instant category filtering across Fee Receipts, Signed PDFs, and account statements.",
    },
    {
      title: "Automated Print-Ready PDF Generation",
      desc: "Generate clean, branded report cards, clearance slips, and receipts straight from live data.",
    },
    {
      title: "Fee & Payment History Views",
      desc: "Clear balance breakdowns tied to MTN MoMo, Airtel Money, Card, or cash confirmations.",
    },
    {
      title: "Mobile-Ready Browser Access",
      desc: "Responsive layouts engineered for parents and clients checking records from their phones.",
    },
    {
      title: "Admin Training & Full Handover",
      desc: "Staff walkthroughs plus 100% Source Code and Design Files transferred after full payment.",
    },
  ],
  techStack: [
    { category: "Portal Frontend", items: ["React", "TypeScript", "Responsive Tables", "PDF Export"] },
    { category: "Auth & Security", items: ["PostgreSQL RLS", "Role Permissions", "Audit Logging", "HTTPS / SSL"] },
    { category: "Payment Linking", items: ["MTN MoMo", "Airtel Money", "Card Receipts", "Ledger Sync"] },
    { category: "Ownership", items: ["Custom Domain", "Admin Onboarding", "Full Source Code", "Design Files"] },
  ],
  proofHighlight: {
    eyebrow: "PRODUCTION PORTAL PROOF",
    title: "Smart Report Engine & Academic Control Room",
    desc: "Built and deployed in live production for a Ugandan school — uniting teacher marks entry, cohort management, and automated browser-based PDF report generation into one reliable system.",
    metrics: [
      { value: "207", label: "Learners managed in live production" },
      { value: "20+", label: "Teachers using the portal" },
      { value: "1,600+", label: "Records processed in marks pipeline" },
      { value: "1", label: "Verified production portal running daily" },
    ],
    image: "/images/showcase/report-cards.jpg",
    note: "Demonstrating role-separated staff workflows and clean browser PDF generation in Uganda.",
  },
  pricingNote: {
    headline: "Scoped by user roles and document workflows.",
    detail:
      "Portals launch in 2–4 weeks with clear milestones payable via Mobile Money (MTN MoMo & Airtel Money) or Card. You retain 100% ownership of the Source Code and Design Files.",
    factors: [
      "Number of user roles (e.g., parent, client, staff, partner admin)",
      "Custom signed PDF templates and batch export requirements",
      "Payment ledger or Mobile Money receipt synchronization",
      "100% Source Code & Design Files included on final payment",
    ],
  },
  faqs: [
    {
      q: "How do you make sure parents or clients only see their own documents?",
      a: "We enforce role-based authentication and PostgreSQL row-level security so every user session is strictly scoped to its authorized learner, client, or partner account.",
    },
    {
      q: "Have you built a live portal like this before in Uganda?",
      a: "Yes. Our production Smart Report Engine serves a Ugandan school with 207 learners, 20+ teachers, and over 1,600+ records in its live browser-based marks and report pipeline.",
    },
    {
      q: "Can parents and clients download receipts and reports on mobile phones?",
      a: "Yes. All portals are built mobile-first so PDFs, fee receipts, and status filters work cleanly on standard smartphones over mobile data.",
    },
    {
      q: "How long does it take to build and launch a custom portal?",
      a: "Typical client and parent portals ship in 2–4 weeks, with milestone reviews allowing your administrators to verify roles and PDF layouts before go-live.",
    },
    {
      q: "What payment options and ownership terms apply?",
      a: "Milestone payments are accepted via Mobile Money (MTN MoMo & Airtel Money) and Card. Upon full payment, 100% of the Source Code and Design Files belong to you.",
    },
  ],
};

const HIGH_CONVERSION_SITES_CONFIG: ServicePageConfig = {
  themeKey: "web",
  deliveryPreset: "web",
  showCommercialTrust: false,
  showWhatHappensNext: false,
  closingModule: "insights",
  midPageCta: {
    headline: "Heavy page-builder templates slowing down your mobile visitors?",
    subtext: "Upgrade to a lean, code-split React site with 390px mobile readiness, JSON-LD metadata, and direct WhatsApp lead routing.",
    buttonLabel: "Build your high-speed site",
    href: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Inspect Web & Commerce",
    secondaryHref: "/services/web",
  },
  ctaConfig: {
    eyebrow: "HIGH-CONVERSION SITES & SEO",
    title: "Ready for a faster website engineered to convert mobile traffic?",
    subtitle: "Launch in 2–3 weeks with semantic HTML, structured JSON-LD schema, and 100% Source Code & Design Files handover.",
    primaryLabel: "Start your website build",
    primaryHref: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "View E-Commerce Storefronts",
    secondaryHref: "/services/web/ecommerce-storefronts",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Web & E-Commerce", href: "/services/web" },
    { label: "High-Conversion Sites & Technical SEO" },
  ],
  eyebrow: "WEB & E-COMMERCE · WEB & SEO",
  badge: "2–3 WEEKS",
  title: "High-conversion websites with lean bundles and technical SEO built in.",
  subtitle:
    "Fast, mobile-first company and product websites engineered to load cleanly on Ugandan connections, rank with structured JSON-LD metadata, and convert visitors into WhatsApp and form enquiries.",
  primaryCtaLabel: "Build your high-speed site",
  deliveryWindow: "2–3 weeks",
  quickAnswer:
    "With 3 years of engineering experience, Arch Computing builds high-conversion marketing websites in 2–3 weeks. Every site ships with lean React/TypeScript bundles, 390px mobile readiness, structured JSON-LD Schema, milestone billing via Mobile Money (MTN MoMo & Airtel Money) or Card, and 100% Source Code and Design Files ownership.",
  interactiveProof: {
    eyebrow: "BUNDLE & TECHNICAL SEO INSPECTOR",
    title: "Inspect bundle budgets, Core Web Vitals targets, and live JSON-LD schema.",
    subtitle:
      "Switch between Marketing Site, MoMo Store, and Web Portal profiles to review mobile viewport readiness and structured Organization metadata.",
    widget: <PerformanceSeoWidget />,
  },
  whoItIsFor: [
    "B2B firms, consultancies, and service providers replacing outdated brochure websites.",
    "Growing Ugandan brands whose slow WordPress or template sites lose mobile visitors.",
    "Teams needing clear service pages, WhatsApp lead routing, and structured enquiry forms.",
    "Organizations launching a new product line or rebrand that needs credible digital polish fast.",
    "Business owners who want clean, maintainable code and full ownership without agency lock-in.",
  ],
  problemsSolved: [
    {
      before: "Bloated page builders loading megabytes of unused scripts before visitors see a headline.",
      after: "Lean, code-split React builds engineered for fast first paint over 3G/4G mobile data.",
    },
    {
      before: "Generic copy and buried contact buttons that leave buyers unsure what you offer or how to reach you.",
      after: "Focused buyer-oriented messaging paired with instant WhatsApp and structured enquiry triggers.",
    },
    {
      before: "Missing metadata, broken heading hierarchies, and zero structured data for search engines.",
      after: "Semantic HTML5 structure, canonical metadata, and clean JSON-LD Organization schema.",
    },
    {
      before: "Being locked out of your own domain, hosting, or design assets when you need simple updates.",
      after: "Full domain control, production HTTPS, and 100% Source Code & Design Files handed over.",
    },
  ],
  deliverables: [
    {
      title: "Custom Editorial & Conversion Layout",
      desc: "Purpose-built page hierarchy designed around your buyers' questions and decision triggers.",
    },
    {
      title: "Lean Code-Split Frontend",
      desc: "Fast React and TypeScript builds with compressed media and minimal initial JavaScript payloads.",
    },
    {
      title: "Technical SEO & JSON-LD Setup",
      desc: "Semantic headings, OpenGraph tags, XML sitemap readiness, and structured Organization schema.",
    },
    {
      title: "Mobile-First 390px Engineering",
      desc: "Verified responsive grids with zero horizontal overflow and comfortable mobile tap targets.",
    },
    {
      title: "WhatsApp & Enquiry Routing",
      desc: "Direct WhatsApp CTAs and validated contact forms routed straight to your sales inbox.",
    },
    {
      title: "Full Code & Design Ownership",
      desc: "HTTPS deployment on your domain plus 100% Source Code and Design Files on final payment.",
    },
  ],
  techStack: [
    { category: "Speed & Bundle", items: ["React", "TypeScript", "Vite Code Splitting", "Compressed WebP"] },
    { category: "Technical SEO", items: ["JSON-LD Schema", "Semantic HTML", "Meta / OpenGraph", "Clean URLs"] },
    { category: "Conversion Flow", items: ["WhatsApp CTAs", "Lead Forms", "Clear Service Pages", "FAQ Structure"] },
    { category: "Handover", items: ["Custom Domain", "HTTPS / SSL", "Full Source Code", "Design Files"] },
  ],
  pricingNote: {
    headline: "Focused 2–3 week delivery with transparent milestones.",
    detail:
      "Most high-conversion company websites ship in 2–3 weeks, billed in agreed milestones via Mobile Money (MTN MoMo & Airtel Money) or Card, with 100% Source Code and Design Files ownership.",
    factors: [
      "Total page count and custom interactive sections",
      "Copy structuring, visual assets, and technical SEO metadata",
      "WhatsApp, booking, or enquiry workflow integrations",
      "100% Source Code & Design Files transferred on completion",
    ],
  },
  faqs: [
    {
      q: "How fast can Arch Computing launch a high-conversion company website?",
      a: "Most marketing and service websites launch in 2–3 weeks from scope agreement, with staging links shared during each milestone so you can review copy and mobile layouts live.",
    },
    {
      q: "Why build with React and TypeScript instead of a heavy template?",
      a: "Clean React and Vite code-splitting avoids bloated third-party plugins, keeping initial bundle sizes lean so pages load quickly for Ugandan mobile users and stay easy to extend later.",
    },
    {
      q: "What technical SEO elements are included at launch?",
      a: "Every site includes semantic HTML headings, clean page titles and meta descriptions, mobile viewport tuning, fast image loading, and structured JSON-LD Organization schema.",
    },
    {
      q: "Can visitors reach our team directly on WhatsApp from the site?",
      a: "Yes. We build direct WhatsApp call-to-action triggers alongside structured contact forms so high-intent visitors can message your team in one tap.",
    },
    {
      q: "Do I own the website Source Code and Design Files after paying?",
      a: "Yes. Milestone payments are accepted via Mobile Money (MTN MoMo & Airtel Money) or Card, and upon full payment you receive 100% of your Source Code and Design Files.",
    },
  ],
};

export function EcommerceStorefrontsPage() {
  return <ServicePageTemplate config={ECOMMERCE_STOREFRONTS_CONFIG} />;
}

export function ClientPortalsPage() {
  return <ServicePageTemplate config={CLIENT_PORTALS_CONFIG} />;
}

export function HighConversionSitesPage() {
  return <ServicePageTemplate config={HIGH_CONVERSION_SITES_CONFIG} />;
}
