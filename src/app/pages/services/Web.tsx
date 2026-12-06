import { CreditCard, Search, Smartphone } from "lucide-react";
import { ServicePageTemplate, ServicePageConfig } from "../../components/shared/ServicePageTemplate";
import { WebCommerceVisual } from "../../components/shared/CapabilityVisuals";
import { WebCommercePreview } from "../../components/interactive/WebCommercePreview";

const WEB_CONFIG: ServicePageConfig = {
  themeKey: "web",
  showSectionNav: true,
  deliveryPreset: "web",
  closingModule: "insights",
  featureShowcase: {
    eyebrow: "WEB & COMMERCE ENGINEERING",
    title: "Built to load fast on 3G/4G phones and settle locally via MoMo & Card.",
    subtitle:
      "Every company site, portal, and online store pairs lean frontend bundles with frictionless East African checkout and search clarity.",
    cards: [
      {
        eyebrow: "01 · MOBILE VELOCITY",
        title: "390px Performance Budgets",
        description:
          "Featherweight React & TypeScript bundles engineered for instant first paint on mobile data across Kampala, Mukono, and remote regions.",
        icon: Smartphone,
        accentHex: "#14B8A6",
        spotlightRgba: "rgba(20, 184, 166, 0.28)",
        bgStart: "#091616",
        bgEnd: "#102A2A",
        pattern: "viewport-grid",
        metaLabel: "390PX MOBILE-FIRST",
      },
      {
        eyebrow: "02 · UGX & USD RAILS",
        title: "MTN MoMo, Airtel & Card",
        description:
          "Clean multi-rail payment flows with instant Mobile Money prompt feedback, HMAC-signed webhook verification, and inventory-linked order state.",
        icon: CreditCard,
        accentHex: "#CD5E33",
        spotlightRgba: "rgba(205, 94, 51, 0.28)",
        bgStart: "#150D0A",
        bgEnd: "#261712",
        pattern: "motion-wave",
        metaLabel: "VERIFIED CHECKOUT",
      },
      {
        eyebrow: "03 · BUYER CONVERSION",
        title: "Structured SEO & Portals",
        description:
          "Semantic HTML, JSON-LD metadata, WhatsApp lead capture, and role-gated client/parent portals — shipped with 100% Source Code ownership.",
        icon: Search,
        accentHex: "#3B82F6",
        spotlightRgba: "rgba(59, 130, 246, 0.26)",
        bgStart: "#0B111E",
        bgEnd: "#142038",
        pattern: "token-prism",
        metaLabel: "100% CODE HANDOVER",
      },
    ],
  },
  midPageCta: {
    headline: "Need Mobile Money (MTN MoMo & Airtel) working cleanly on mobile checkout?",
    subtext: "Preview how we structure lightweight catalogs, localized UGX/USD pricing, and signed webhook settlements.",
    buttonLabel: "Scope your web platform",
    href: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "Try POS & MoMo Sandbox",
    secondaryHref: "/demos/commerce-pos-momo",
  },
  ctaConfig: {
    eyebrow: "WEB & E-COMMERCE PLATFORMS",
    title: "Ready to launch a faster website, store, or client portal?",
    subtitle: "Built mobile-first for real bandwidth, wired to MTN MoMo & Card where needed, with full code ownership on completion.",
    primaryLabel: "Start your web project",
    primaryHref: "/contact?service=Web%20%26%20E-Commerce",
    secondaryLabel: "View E-Commerce Specialty",
    secondaryHref: "/services/web/ecommerce-storefronts",
  },
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Web & E-Commerce" },
  ],
  eyebrow: "WEB & E-COMMERCE",
  title: "Fast websites, client portals, and online stores built to convert.",
  subtitle:
    "Mobile-first company websites, parent and client portals, and e-commerce platforms with MTN MoMo, Airtel Money, and Card checkout — engineered to load cleanly on Ugandan and international connections.",
  primaryCtaLabel: "Start your web build",
  deliveryWindow: "2–4 weeks",
  heroVisual: (
    <div className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-2.5 sm:p-3 md:p-4">
      <WebCommerceVisual />
      <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#45474D]">
        <span className="font-medium text-[#121317]">Mobile-First Web &amp; Commerce</span>
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#CD5E33]">
          MOMO &amp; CARD READY · 2–4 WEEKS
        </span>
      </div>
    </div>
  ),
  quickAnswer:
    "Arch Computing engineers custom websites, e-commerce storefronts, and browser-based portals in 2–4 weeks. Built with 3 years of engineering experience, every site is optimized for mobile users, supports MTN MoMo, Airtel Money, and Card payments where needed, accepts milestone payments via Mobile Money or Card, and hands over 100% of your Source Code and Design Files on final payment.",
  interactiveProof: {
    eyebrow: "INTERACTIVE CHECKOUT & CURRENCY PREVIEW",
    title: "Test dual-currency UGX/USD checkout across MoMo and Card rails.",
    subtitle:
      "Adjust order quantity, switch currency between UGX and USD, choose MTN MoMo, Airtel Money, or Card, and simulate HMAC-signed payment confirmation.",
    widget: <WebCommercePreview />,
  },
  whoItIsFor: [
    "Ugandan businesses that need a credible, fast-loading digital presence instead of generic templates.",
    "Retailers and brands launching online stores with Mobile Money (MTN MoMo & Airtel Money) and Card checkout.",
    "Schools, clinics, and service organizations needing browser-based portals for staff, parents, or clients.",
    "B2B firms and consultancies looking to turn website visitors into qualified WhatsApp and email enquiries.",
    "Teams replacing slow, fragile sites that break on mobile screens or fail to rank in search.",
  ],
  problemsSolved: [
    {
      before: "Heavy, bloated template websites that take forever to open on mobile data and frustrate visitors.",
      after: "Clean, lightweight React and TypeScript builds tuned for fast rendering on phones and office connections.",
    },
    {
      before: "Online stores where Ugandan buyers drop off because only international credit cards are accepted.",
      after: "Smooth checkout experiences supporting MTN MoMo, Airtel Money, and Card payments in UGX or USD.",
    },
    {
      before: "Static brochure pages that look disconnected from WhatsApp enquiries and actual sales follow-up.",
      after: "Direct WhatsApp routing, clear enquiry forms, and structured service pages built around buyer questions.",
    },
    {
      before: "Agencies holding domain access, website code, or editable assets hostage behind monthly retainers.",
      after: "Complete Source Code, Design Files, and deployment ownership transferred to you after full payment.",
    },
  ],
  deliverables: [
    {
      title: "Custom Company & Product Sites",
      desc: "Editorial layouts, responsive mobile design, and clear service messaging tailored to your buyers.",
    },
    {
      title: "E-Commerce Catalog & Checkout",
      desc: "Product variants, cart management, order tracking, and MTN MoMo, Airtel Money, and Card payment flows.",
    },
    {
      title: "Browser-Based Client & Staff Portals",
      desc: "Authenticated web portals where authorized staff, parents, or customers view live records and documents.",
    },
    {
      title: "WhatsApp & Lead Capture Routing",
      desc: "Frictionless contact forms and direct WhatsApp triggers so serious leads reach your team immediately.",
    },
    {
      title: "Technical SEO & Performance Tuning",
      desc: "Semantic HTML structure, clean metadata, compressed media, and responsive layouts across all screen sizes.",
    },
    {
      title: "Domain, SSL & Full Handover",
      desc: "Production deployment on your domain with HTTPS plus full Source Code and Design Files on completion.",
    },
  ],
  subServices: [
    {
      title: "E-Commerce Stores with MoMo & Card",
      desc: "Catalog storefronts, cart rules, UGX/USD pricing, and MTN MoMo / Airtel Money checkout.",
      href: "/services/web/ecommerce-storefronts",
      delivery: "2–4 weeks",
      badge: "COMMERCE",
    },
    {
      title: "Authenticated Client & Parent Portals",
      desc: "Role-gated portals for statements, PDFs, deliverables, and order history.",
      href: "/services/web/client-portals",
      delivery: "2–4 weeks",
      badge: "PORTALS",
    },
    {
      title: "High-Performance Websites & Technical SEO",
      desc: "Lean React bundles, structured JSON-LD metadata, and clear buyer-converting copy.",
      href: "/services/web/high-conversion-sites",
      delivery: "2–3 weeks",
      badge: "WEB & SEO",
    },
  ],
  techStack: [
    { category: "Web Engineering", items: ["React", "TypeScript", "Vite Code Splitting", "Responsive Grid"] },
    { category: "Checkout Rails", items: ["MTN MoMo API", "Airtel Money", "Card Payments", "Receipt PDFs"] },
    { category: "SEO & Speed", items: ["JSON-LD Schema", "Semantic HTML", "Lazy Media", "Sub-second FCP"] },
    { category: "Handover", items: ["Custom Domain", "HTTPS / SSL", "Full Git Source", "Design Files"] },
  ],
  proofHighlight: {
    eyebrow: "WEB PORTAL & REPORT ENGINE PROOF",
    title: "Smart Report Engine & Academic Control Room",
    desc: "A production browser platform serving a Ugandan school — enabling teachers and staff to manage cohorts, log assessments, and generate print-ready student report cards cleanly from any modern browser.",
    metrics: [
      { value: "1", label: "System in production" },
      { value: "207", label: "Enrolled learners" },
      { value: "20+", label: "Teachers using the portal" },
      { value: "1,600+", label: "Records logged in live marks pipeline" },
    ],
    image: "/images/showcase/report-cards.jpg",
    note: "Supporting 19 active staff and 19 active cohorts with browser-based report generation.",
  },
  pricingNote: {
    headline: "Clear scope, milestone billing, full web ownership.",
    detail:
      "Whether you are launching a focused marketing site, a MoMo-enabled online store, or a custom web portal, standard delivery runs 2–4 weeks with milestone payments via Mobile Money (MTN MoMo & Airtel Money) and Card.",
    factors: [
      "Page count and custom interactive portal features",
      "E-commerce catalog size and MoMo / Card checkout setup",
      "Custom visual assets, copy structure, and SEO setup",
      "Source Code and Design Files handed over on final payment",
    ],
  },
  faqs: [
    {
      q: "Can my online store accept MTN MoMo, Airtel Money, and Card?",
      a: "Yes. We integrate Ugandan Mobile Money (MTN MoMo & Airtel Money) alongside Card checkout flows so local and international customers can pay without friction.",
    },
    {
      q: "How long does it take to launch a website or e-commerce platform?",
      a: "Most company websites, portals, and e-commerce builds take 2–4 weeks from scope sign-off to live deployment, with staging previews shared at every milestone.",
    },
    {
      q: "Will the site work smoothly on mobile phones in Uganda?",
      a: "Yes. We build mobile-first from 390px screens upward, keeping bundle sizes lean and images optimized so pages open quickly over mobile data.",
    },
    {
      q: "Do I own my website code and design files after launch?",
      a: "Yes. Once full payment is complete, all Source Code, Design Files, and deployment configurations are handed over directly to you.",
    },
    {
      q: "Can you connect website enquiries straight to our WhatsApp?",
      a: "Yes. We can pair structured web enquiry forms with direct WhatsApp links and automated acknowledgement workflows (including Aura AI Beta where needed).",
    },
    {
      q: "What payment methods do you accept for building the website?",
      a: "We accept Mobile Money (MTN MoMo and Airtel Money) and Card, structured around agreed delivery milestones.",
    },
  ],
};

export function Web() {
  return <ServicePageTemplate config={WEB_CONFIG} />;
}
