import { lazy, ReactNode, Suspense, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "../../brand";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
const HeroAtmosphere = lazy(() =>
  import("./HeroAtmosphere").then((m) => ({ default: m.HeroAtmosphere }))
);
import type { FloatingNavItem } from "./FloatingPillNav";

const FloatingPillNav = lazy(() =>
  import("./FloatingPillNav").then((m) => ({ default: m.FloatingPillNav }))
);
import { InlineCTABanner, InlineCTABannerProps } from "./InlineCTABanner";
import type { DeliveryPresetKey } from "./DeliveryPipelineSection";
import { PaymentRailsStrip, WhatsAppIcon } from "./ChannelBrandIcons";
import { useContextualContactLinks } from "../../utils/contactLinks";
import type { FAQItem } from "./FAQAccordionSection";
import type { SandboxSpotlightConfig } from "./SandboxSpotlightSection";
import type { InteractiveFeatureCardItem } from "./InteractiveFeatureCards";
import { MobileSnapDots, useMobileSnapCarousel } from "./InteractiveFeatureCards";

const InteractiveFeatureCards = lazy(() =>
  import("./InteractiveFeatureCards").then((m) => ({ default: m.InteractiveFeatureCards }))
);
import type { RelevantStoryItem } from "./RelevantStoriesSection";
import type { CTASectionProps } from "../CTASection";
import { LazySection } from "./LazySection";
import {
  ParallaxMediaStage,
  ScrollReveal,
} from "./ScrollMotion";

const DeliveryPipelineSection = lazy(() =>
  import("./DeliveryPipelineSection").then((m) => ({ default: m.DeliveryPipelineSection }))
);
const CommercialTrustSection = lazy(() =>
  import("./CommercialTrustSection").then((m) => ({ default: m.CommercialTrustSection }))
);
const FAQAccordionSection = lazy(() =>
  import("./FAQAccordionSection").then((m) => ({ default: m.FAQAccordionSection }))
);
const RelatedInsightsSection = lazy(() =>
  import("./RelatedInsightsSection").then((m) => ({ default: m.RelatedInsightsSection }))
);
const OperationalHighlightsSection = lazy(() =>
  import("./OperationalHighlightsSection").then((m) => ({ default: m.OperationalHighlightsSection }))
);
const SandboxSpotlightSection = lazy(() =>
  import("./SandboxSpotlightSection").then((m) => ({ default: m.SandboxSpotlightSection }))
);
const RelevantStoriesSection = lazy(() =>
  import("./RelevantStoriesSection").then((m) => ({ default: m.RelevantStoriesSection }))
);
const WhatHappensNextSection = lazy(() =>
  import("./WhatHappensNextSection").then((m) => ({ default: m.WhatHappensNextSection }))
);
const CTASection = lazy(() =>
  import("../CTASection").then((m) => ({ default: m.CTASection }))
);

const DOMAIN_STAGE_MEDIA: Record<
  DomainThemeKey,
  { src: string; badge: string; caption: string }
> = {
  brand: {
    src: "/assets/arch/media/software-stage.jpg",
    badge: "CUSTOM SOFTWARE ARCHITECTURE",
    caption: "Role-scoped backends, live operational portals & 100% source ownership.",
  },
  web: {
    src: "/assets/arch/media/web-commerce-stage.png",
    badge: "WEB & MOBILE MONEY COMMERCE",
    caption: "MTN MoMo, Airtel Money & Card checkouts engineered for fast East African loads.",
  },
  data: {
    src: "/assets/arch/media/database-stage.png",
    badge: "RELATIONAL DATA PLATFORMS",
    caption: "Normalized PostgreSQL schemas replacing fragmented multi-sheet workflows.",
  },
  ai: {
    src: "/assets/arch/media/aura-ring-stage.jpg",
    badge: "ARCH AGENT & AI ENGINEERING",
    caption: "Human-governed WhatsApp triage, read-only SQL Q&A & bounded execution.",
  },
  design: {
    src: "/assets/arch/media/brand-identity-editorial.png",
    badge: "BRAND & DESIGN SYSTEMS",
    caption: "Editorial identities, typography scales & 100% editable Figma tokens.",
  },
  ads: {
    src: "/assets/arch/media/ads-campaign-studio.png",
    badge: "DIGITAL ADS, MOTION & CONTENT STUDIO",
    caption: "60fps launch films, 9:16 paid social Reels & raw editable project masters.",
  },
  education: {
    src: "/assets/arch/media/sector-education.png",
    badge: "EDUCATION INFRASTRUCTURE",
    caption: "Smart Report Engine & Academic Control Room verified across 207+ learners.",
  },
  healthcare: {
    src: "/assets/arch/media/sector-healthcare.png",
    badge: "CLINIC & DIAGNOSTICS SYSTEMS",
    caption: "Clean patient triage, queue tracking & permission-separated clinical records.",
  },
  retail: {
    src: "/assets/arch/media/sector-commerce.png",
    badge: "MULTI-BRANCH & RETAIL OPS",
    caption: "Branch stock reconciliation, till closes & UGX MoMo settlement visibility.",
  },
  ngo: {
    src: "/assets/arch/media/sector-ngo.png",
    badge: "NGOs & FIELD REPORTING",
    caption: "Offline-resilient field intake synced cleanly to grant & compliance exports.",
  },
  professional: {
    src: "/assets/arch/media/sector-professional.png",
    badge: "CLIENT PORTALS & WORKFLOWS",
    caption: "Structured client onboarding, retainer billing & branded document vaults.",
  },
};

export interface ServiceDeliverable {
  title: string;
  desc: string;
}

export interface ServiceProblem {
  before: string;
  after: string;
}

export interface ServiceBreadcrumb {
  label: string;
  href?: string;
}

export interface SubServiceCard {
  title: string;
  desc: string;
  href: string;
  delivery?: string;
  badge?: string;
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface EngagementModel {
  title: string;
  badge: string;
  bestFor: string;
  cadence: string;
  points: string[];
}

export interface ServicePageConfig {
  themeKey?: DomainThemeKey;
  showSectionNav?: boolean;
  deliveryPreset?: DeliveryPresetKey;
  showDeliveryPipeline?: boolean;
  showCommercialTrust?: boolean;
  showWhatHappensNext?: boolean;
  midPageCta?: Omit<InlineCTABannerProps, "themeKey" | "surface">;
  closingModule?: "faqs" | "stories" | "insights" | "highlights" | "sandbox";
  relevantStories?: RelevantStoryItem[];
  featureShowcase?: {
    eyebrow: string;
    title: string;
    subtitle?: string;
    cards: InteractiveFeatureCardItem[];
  };
  sandboxSpotlight?: SandboxSpotlightConfig;
  ctaConfig?: Omit<CTASectionProps, "themeKey">;
  visualBanner?: {
    image: string;
    caption: string;
    badge: string;
  };
  breadcrumbs?: ServiceBreadcrumb[];
  eyebrow: string;
  badge?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  heroVisual?: ReactNode;
  editorialShowcase?: ReactNode;
  quickAnswer: string;
  deliveryWindow: string;
  interactiveProof?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    widget: ReactNode;
  };
  subServices?: SubServiceCard[];
  whoItIsFor: string[];
  problemsSolved: ServiceProblem[];
  deliverables: ServiceDeliverable[];
  techStack?: TechStackGroup[];
  proofHighlight?: {
    eyebrow: string;
    title: string;
    desc: string;
    metrics: { value: string; label: string }[];
    image?: string;
    note?: string;
  };
  pricingNote: {
    headline: string;
    detail: string;
    factors: string[];
  };
  engagementModels?: EngagementModel[];
  faqs: FAQItem[];
}

const DEFAULT_ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: "Fixed-Milestone Scope",
    badge: "MOST POPULAR",
    bestFor: "Defined operational systems, portals & e-commerce launches",
    cadence: "2–4 weeks typical delivery",
    points: [
      "Written requirements & clickable prototype upfront",
      "Pay by milestone via MTN MoMo, Airtel Money, or Card",
      "Full Source Code & Design Files on final payment",
    ],
  },
  {
    title: "Focused Automation Sprint",
    badge: "RAPID PILOT",
    bestFor: "Arch Agent custom workflows, WhatsApp routing & DB cleanup",
    cadence: "1–2 week turnaround",
    points: [
      "Narrow, high-impact workflow with verified guardrails",
      "Human-in-the-loop escalation & audit logging built in",
      "Expand cleanly once daily reliability is proven",
    ],
  },
  {
    title: "Discovery & Prototype Sprint",
    badge: "DE-RISK FIRST",
    bestFor: "Complex multi-department builds needing internal alignment",
    cadence: "1–3 week design & schema sprint",
    points: [
      "Editable Figma / Design Files & relational schema blueprint",
      "Role-by-role walkthrough before writing application code",
      "Keep all design artifacts with zero obligation to lock in",
    ],
  },
  {
    title: "Post-Launch Continuity",
    badge: "ONGOING",
    bestFor: "Production systems needing backups, updates & feature sprints",
    cadence: "Direct WhatsApp & email desk",
    points: [
      "Role-based staff onboarding & admin training",
      "Database health monitoring & dependency maintenance",
      "Scoped add-on sprints without agency retainers",
    ],
  },
];

export function ServicePageTemplate({ config }: { config: ServicePageConfig }) {
  const navigate = useNavigate();
  const themeKey: DomainThemeKey = config.themeKey ?? "brand";
  const theme = getDomainTheme(themeKey);
  const { whatsappHref } = useContextualContactLinks(config.title);
  const engagementModels = config.engagementModels ?? DEFAULT_ENGAGEMENT_MODELS;
  const showDelivery = config.showDeliveryPipeline ?? true;
  const showCommercial = config.showCommercialTrust ?? true;
  const showNext = config.showWhatHappensNext ?? true;
  const closingMode = config.closingModule ?? "faqs";
  const [showAllAudience, setShowAllAudience] = useState(false);
  const [showTechSpecs, setShowTechSpecs] = useState(false);

  const problemsCarousel = useMobileSnapCarousel(config.problemsSolved.length);
  const deliverablesCarousel = useMobileSnapCarousel(config.deliverables.length);
  const subServicesCarousel = useMobileSnapCarousel(config.subServices?.length ?? 0);
  const engagementCarousel = useMobileSnapCarousel(engagementModels.length);

  const sectionNavItems: FloatingNavItem[] = [
    { id: "overview", label: "Overview" },
    ...(config.interactiveProof ? [{ id: "interactive-proof", label: "Interactive Proof" }] : []),
    { id: "deliverables", label: "Deliverables" },
    ...(config.proofHighlight ? [{ id: "proof", label: "Production Proof" }] : []),
    { id: "pricing", label: "Pricing & Scope" },
    ...(showDelivery ? [{ id: "delivery-process", label: "Process" }] : []),
  ];

  const stageMedia = config.visualBanner
    ? {
        src: config.visualBanner.image,
        badge: config.visualBanner.badge,
        caption: config.visualBanner.caption,
      }
    : DOMAIN_STAGE_MEDIA[themeKey];
  const showAtmosphereStage = !config.heroVisual || Boolean(config.visualBanner);

  return (
    <div className="bg-white text-[#121317] overflow-x-clip">
      {/* 1. Architectural Hero Section */}
      <section id="overview" className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-12 lg:pb-16">
        <Suspense fallback={null}>
          <HeroAtmosphere variant={themeKey} />
        </Suspense>
        <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        {config.breadcrumbs && config.breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-4 md:mb-6"
          >
            {config.breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label + idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight size={12} className="opacity-50" />}
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-[#121317] transition-colors py-1">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#121317] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-12 items-center">
          <div className={config.heroVisual ? "lg:col-span-7" : "lg:col-span-9"}>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-4 md:mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D]">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: theme.accentHex }} />
                {config.eyebrow}
              </span>
              {config.badge && (
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full border font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: theme.softBgHex,
                    borderColor: theme.softBorderRgba,
                    color: theme.accentDarkHex,
                  }}
                >
                  {config.badge}
                </span>
              )}
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF2F7] text-[11.5px] sm:text-[12px] font-medium text-[#121317]">
                Typical delivery: {config.deliveryWindow}
              </span>
            </div>

            <h1 className="arch-display-xl text-[clamp(1.85rem,6.5vw,3.375rem)] sm:text-5xl md:text-[54px] leading-[1.08] tracking-[-0.03em] break-words text-[#121317] mb-4 md:mb-6">
              {config.title}
            </h1>

            <p className="text-[15.5px] sm:text-lg md:text-xl text-[#45474D] leading-[1.55] max-w-2xl mb-6 md:mb-9">
              {config.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="group arch-cta-primary min-h-[46px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white text-[15px] font-medium inline-flex items-center justify-center gap-2.5 active:scale-[0.97]"
              >
                <span>{config.primaryCtaLabel || "Discuss Your Project"}</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href={whatsappHref || BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group arch-cta-secondary min-h-[46px] px-6 py-3 sm:py-3.5 rounded-full text-[#121317] text-[15px] font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97]"
              >
                <WhatsAppIcon size={16} />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight size={15} className="text-[#45474D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {config.heroVisual && (
            <div className="lg:col-span-5">
              {config.heroVisual}
            </div>
          )}
        </div>

        {/* Quick Answer Bar */}
        <div className="mt-8 md:mt-14">
          <div
            className="rounded-2xl p-4 sm:p-6 md:p-8 border"
            style={{
              backgroundColor: theme.softBgHex,
              borderColor: theme.softBorderRgba,
            }}
          >
            <div
              className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5 sm:mb-2"
              style={{ color: theme.accentDarkHex }}
            >
              QUICK ANSWER
            </div>
            <p className="text-[14.5px] sm:text-[15.5px] md:text-[17px] text-[#121317] leading-[1.6] md:leading-[1.65] max-w-4xl">
              {config.quickAnswer}
            </p>
          </div>
        </div>

        {/* Bespoke Studio Visual Stage (for dedicated sub-service & sector pages) */}
        {showAtmosphereStage && (
          <LazySection minHeight="220px" rootMargin="-120px 0px">
            <div className="mt-7 md:mt-10 space-y-2.5 sm:space-y-3 group arch-bento-card rounded-2xl sm:rounded-[28px] md:rounded-[32px]">
              <ParallaxMediaStage
                priority
                src={stageMedia.src}
                alt={`${config.title} — ${stageMedia.badge}`}
                aspectClass="aspect-[16/9] sm:aspect-[16/7]"
                dark={themeKey === "ai" || themeKey === "retail" || themeKey === "ads"}
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <span className="w-fit inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#121317] shadow-2xs">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.accentHex }}
                  />
                  {stageMedia.badge}
                </span>
                <span className="text-xs font-medium text-[#45474D]">
                  {stageMedia.caption}
                </span>
              </div>
            </div>
          </LazySection>
        )}
        </div>
      </section>

      {/* Optional Aristek-Inspired Floating Section Anchor Nav */}
      {config.showSectionNav && (
        <LazySection minHeight="0px" rootMargin="-40px 0px">
          <FloatingPillNav items={sectionNavItems} mode="anchors" themeKey={themeKey} />
        </LazySection>
      )}

      {/* Optional Antigravity 3D Interactive Feature Pillars */}
      {config.featureShowcase && (
        <LazySection minHeight="280px" rootMargin="-20px 0px">
          <InteractiveFeatureCards
            eyebrow={config.featureShowcase.eyebrow}
            title={config.featureShowcase.title}
            subtitle={config.featureShowcase.subtitle}
            cards={config.featureShowcase.cards}
            surface="whisper"
          />
        </LazySection>
      )}

      {/* Optional Interactive Architecture / Product Proof Stage */}
      {config.interactiveProof && (
        <LazySection minHeight="280px">
        <section
          id="interactive-proof"
          className={`py-8 md:py-14 lg:py-24 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
            config.featureShowcase ? "bg-white" : "bg-[#F8F9FC]"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
            <ScrollReveal className="max-w-3xl mb-7 md:mb-10">
              <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
                <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  {config.interactiveProof.eyebrow}
                </span>
              </div>
              <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.625rem)] md:text-[42px] text-[#121317] mb-2.5 md:mb-3 break-words">
                {config.interactiveProof.title}
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] text-[#45474D] leading-[1.6]">
                {config.interactiveProof.subtitle}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>{config.interactiveProof.widget}</ScrollReveal>
          </div>
        </section>
        </LazySection>
      )}

      {/* Optional Bespoke Domain Editorial Showcase (Design Monograph / Ads Reel Gallery) */}
      {config.editorialShowcase && config.editorialShowcase}

      {/* 2. Who It Is For + Problems We Eliminate */}
      <section
        id="problems"
        className={`py-8 md:py-14 lg:py-24 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
          config.featureShowcase && config.interactiveProof
            ? "bg-[#F8F9FC]"
            : config.interactiveProof || config.featureShowcase
              ? "bg-white"
              : "bg-[#F8F9FC]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10">
          <div className="lg:col-span-5 min-w-0">
            <ScrollReveal className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2.5 mb-3 md:mb-4">
                <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  WHO THIS IS FOR
                </span>
              </div>
              <h2 className="arch-display-lg text-[clamp(1.55rem,5.6vw,2.375rem)] md:text-[38px] text-[#121317] mb-4 md:mb-6 break-words">
                Built around real operational bottlenecks.
              </h2>
              <ul className="space-y-2.5 sm:space-y-3">
                {config.whoItIsFor.map((item, idx) => (
                  <li
                    key={item}
                    className={`items-start gap-2.5 sm:gap-3 text-[14.5px] sm:text-[15.5px] text-[#45474D] ${
                      idx >= 3 && !showAllAudience ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <CheckCircle2 size={17} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {config.whoItIsFor.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllAudience((v) => !v)}
                  className="md:hidden mt-3 min-h-[44px] px-4 py-2 rounded-full bg-white border border-[rgba(18,19,23,0.12)] text-xs font-medium text-[#121317] inline-flex items-center gap-2 active:scale-[0.97] transition-all"
                >
                  <span>
                    {showAllAudience
                      ? "Show fewer profiles"
                      : `Show all ${config.whoItIsFor.length} team profiles`}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${showAllAudience ? "rotate-180" : ""}`}
                    style={{ color: theme.accentHex }}
                  />
                </button>
              )}
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div tabIndex={0}
              ref={problemsCarousel.trackRef}
              onScroll={problemsCarousel.onScroll}
              className="flex md:grid md:grid-cols-2 lg:block gap-3 md:gap-4 lg:space-y-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
            >
              {config.problemsSolved.map((p, idx) => (
                <div
                  key={idx}
                  className={`w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none rounded-2xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-5 ${
                    config.interactiveProof ? "bg-[#F8F9FC]" : "bg-white"
                  }`}
                >
                  <div className="pb-3 lg:pb-0 lg:pr-5 border-b lg:border-b-0 lg:border-r border-[rgba(18,19,23,0.07)]">
                    <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-1.5">
                      FROM TANGLED
                    </div>
                    <p className="text-[13.5px] sm:text-[15px] text-[#45474D] leading-relaxed">{p.before}</p>
                  </div>
                  <div>
                    <div
                      className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] mb-1.5"
                      style={{ color: theme.accentDarkHex }}
                    >
                      TO HANDLED
                    </div>
                    <p className="text-[13.5px] sm:text-[15px] font-medium text-[#121317] leading-relaxed">{p.after}</p>
                  </div>
                </div>
              ))}
            </div>
            <MobileSnapDots
              count={config.problemsSolved.length}
              activeIndex={problemsCarousel.activeIndex}
              onSelect={problemsCarousel.scrollToIndex}
              accentHex={theme.accentHex}
              label="Operational bottlenecks carousel"
            />
          </div>
        </div>
      </section>

      {/* Optional Mid-Page Compact Inline CTA Banner */}
      {config.midPageCta && (
        <InlineCTABanner
          {...config.midPageCta}
          themeKey={themeKey}
          surface={config.interactiveProof ? "whisper" : "white"}
        />
      )}

      {/* 3. What You Get (Deliverables Grid) */}
      <section
        id="deliverables"
        className={`py-8 md:py-14 lg:py-28 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
          config.interactiveProof ? "bg-[#F8F9FC]" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal className="max-w-2xl mb-5 md:mb-10 lg:mb-12">
            <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-4">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                WHAT YOU GET
              </span>
            </div>
            <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.625rem)] sm:text-4xl md:text-[42px] text-[#121317] break-words">
              Engineered deliverables, end to end.
            </h2>
          </ScrollReveal>

          <div tabIndex={0}
            ref={deliverablesCarousel.trackRef}
            onScroll={deliverablesCarousel.onScroll}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {config.deliverables.map((d, idx) => (
              <div
                key={d.title}
                className={`w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none h-auto md:h-full rounded-2xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] p-4 sm:p-6 lg:p-7 flex flex-col justify-between active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:shadow-[0_10px_28px_rgba(18,19,23,0.05)] ${
                  config.interactiveProof ? "bg-white" : "bg-[#F8F9FC]"
                }`}
              >
                <div>
                  <span
                    className="font-['JetBrains_Mono'] text-xs font-medium block mb-3 sm:mb-4"
                    style={{ color: theme.accentHex }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[17px] sm:text-lg font-medium tracking-[-0.015em] text-[#121317] mb-2 sm:mb-2.5">
                    {d.title}
                  </h3>
                  <p className="text-[13.5px] sm:text-[14.5px] text-[#45474D] leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <MobileSnapDots
            count={config.deliverables.length}
            activeIndex={deliverablesCarousel.activeIndex}
            onSelect={deliverablesCarousel.scrollToIndex}
            accentHex={theme.accentHex}
            label="Deliverables carousel"
          />

          {/* Optional Unbundled Sub-Services Explorer (Clean — zero timeline pill clutter) */}
          {config.subServices && config.subServices.length > 0 && (
            <div id="specialties" className="mt-10 pt-8 md:mt-16 md:pt-12 border-t border-[rgba(18,19,23,0.08)]">
              <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
                <div>
                  <div
                    className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] mb-2"
                    style={{ color: theme.accentDarkHex }}
                  >
                    <Layers size={14} style={{ color: theme.accentHex }} />
                    <span>UNBUNDLED SPECIALTIES</span>
                  </div>
                  <h3 className="text-[clamp(1.35rem,4.8vw,1.875rem)] md:text-3xl font-[450] tracking-[-0.02em] text-[#121317]">
                    Inspect dedicated scopes within this discipline
                  </h3>
                </div>
              </ScrollReveal>

              <div tabIndex={0}
                ref={subServicesCarousel.trackRef}
                onScroll={subServicesCarousel.onScroll}
                className="flex md:grid md:grid-cols-2 gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
              >
                {config.subServices.map((sub) => (
                  <Link
                    key={sub.href + sub.title}
                    to={sub.href}
                    className="group w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none h-auto md:h-full rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.22)] p-4 sm:p-6 flex flex-col justify-between active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:shadow-[0_10px_28px_rgba(18,19,23,0.05)]"
                  >
                    <div>
                      <h4 className="text-[17px] sm:text-lg font-medium text-[#121317] group-hover:underline mb-2">
                        {sub.title}
                      </h4>
                      <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed mb-4">{sub.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 min-h-[44px] -my-2 text-xs font-medium text-[#121317]">
                      <span>View standalone scope</span>
                      <ArrowRight
                        size={13}
                        style={{ color: theme.accentHex }}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
              </div>
              <MobileSnapDots
                count={config.subServices.length}
                activeIndex={subServicesCarousel.activeIndex}
                onSelect={subServicesCarousel.scrollToIndex}
                accentHex={theme.accentHex}
                label="Unbundled specialties carousel"
              />
            </div>
          )}

          {/* Optional Tech Stack & Engineering Standards Strip */}
          {config.techStack && config.techStack.length > 0 && (
            <div className="mt-10 pt-8 md:mt-14 md:pt-12 border-t border-[rgba(18,19,23,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 md:mb-6">
                <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#45474D]">
                  <ShieldCheck size={15} style={{ color: theme.accentHex }} />
                  <span>ENGINEERING STACK &amp; STANDARDS</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTechSpecs((v) => !v)}
                  aria-expanded={showTechSpecs}
                  className="md:hidden min-h-[44px] px-4 py-2 rounded-full bg-white border border-[rgba(18,19,23,0.12)] text-xs font-medium text-[#121317] inline-flex items-center gap-2 active:scale-[0.97] transition-all"
                >
                  <span>{showTechSpecs ? "Hide technical specs" : "Show technical specs"}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${showTechSpecs ? "rotate-180" : ""}`}
                    style={{ color: theme.accentHex }}
                  />
                </button>
              </div>
              <div
                className={`${
                  showTechSpecs ? "grid" : "hidden md:grid"
                } grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4`}
              >
                {config.techStack.map((group) => (
                  <div
                    key={group.category}
                    className="h-full rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] p-3.5 sm:p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:shadow-[0_10px_24px_rgba(18,19,23,0.04)]"
                  >
                    <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] uppercase tracking-[0.13em] text-[#6B7280] mb-2.5 sm:mb-3">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] text-[11px] sm:text-xs font-medium text-[#121317]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Optional Verified Production Proof */}
      {config.proofHighlight && (
        <LazySection minHeight="260px">
        <section id="proof" className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-[#121317] text-[#F8F9FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-center">
            <ScrollReveal className={config.proofHighlight.image ? "md:col-span-6" : "md:col-span-10"}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1C22] border border-white/10 text-[10.5px] sm:text-xs font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#F8F9FC] mb-3.5 md:mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                {config.proofHighlight.eyebrow}
              </div>
              <h2 className="arch-display-lg text-[clamp(1.6rem,5.8vw,2.5rem)] md:text-[32px] lg:text-[40px] text-white mb-2.5 md:mb-4 break-words">
                {config.proofHighlight.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-[#C8CDD8] leading-[1.55] md:leading-[1.65] mb-5 md:mb-7">
                {config.proofHighlight.desc}
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:gap-4 mb-4 md:mb-6">
                {config.proofHighlight.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-[#1A1C22] border border-white/10 p-3.5 sm:p-4">
                    <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                      {m.value}
                    </div>
                    <div className="text-[11.5px] sm:text-xs text-[#C8CDD8] mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
              {config.proofHighlight.note && (
                <p className="text-xs text-[#C8CDD8]/85 italic">{config.proofHighlight.note}</p>
              )}
            </ScrollReveal>

            {config.proofHighlight.image && (
              <ScrollReveal delay={0.08} className="md:col-span-6">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#1A1C22]">
                  <img
                    src={config.proofHighlight.image}
                    alt={config.proofHighlight.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </ScrollReveal>
            )}
          </div>
        </section>
        </LazySection>
      )}

      {/* 5. Pricing & Engagement Models */}
      <LazySection minHeight="260px">
      <section id="pricing" className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-7 md:space-y-10 lg:space-y-12">
          <ScrollReveal className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-5 sm:p-8 md:p-12">
            <div
              className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] mb-2.5 sm:mb-3"
              style={{ color: theme.accentDarkHex }}
            >
              PRICING &amp; SCOPE SIGNAL
            </div>
            <h2 className="text-[clamp(1.4rem,5vw,1.875rem)] md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-2.5 sm:mb-3">
              {config.pricingNote.headline}
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#45474D] leading-relaxed mb-5 sm:mb-6">
              {config.pricingNote.detail}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
              {config.pricingNote.factors.map((f) => (
                <div key={f} className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#121317]">
                  <CheckCircle2 size={16} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="w-full sm:w-auto min-h-[46px] px-6 sm:px-7 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
              >
                <span>Request a tailored scope &amp; estimate</span>
                <ArrowRight size={15} />
              </button>
              <PaymentRailsStrip compact />
            </div>
          </ScrollReveal>

          {/* Engagement Models Comparison Grid */}
          <div>
            <ScrollReveal className="max-w-2xl mb-6 md:mb-8">
              <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
                <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  ENGAGEMENT MODELS
                </span>
              </div>
              <h3 className="text-[clamp(1.4rem,5vw,1.875rem)] md:text-3xl font-[450] tracking-[-0.02em] text-[#121317]">
                Choose how we work together
              </h3>
            </ScrollReveal>

            <div tabIndex={0}
              ref={engagementCarousel.trackRef}
              onScroll={engagementCarousel.onScroll}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
            >
              {engagementModels.map((model) => (
                <div
                  key={model.title}
                  className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none h-auto md:h-full rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] hover:bg-white p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_28px_rgba(18,19,23,0.05)]"
                >
                  <div>
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] font-medium mb-3.5 sm:mb-4"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {model.badge}
                    </span>
                    <h4 className="text-base font-medium text-[#121317] mb-1.5">{model.title}</h4>
                    <p className="text-xs text-[#6B7280] mb-3">{model.cadence}</p>
                    <p className="text-[13px] sm:text-[13.5px] text-[#45474D] leading-relaxed mb-3.5 sm:mb-4 pb-3.5 sm:pb-4 border-b border-[rgba(18,19,23,0.07)]">
                      {model.bestFor}
                    </p>
                    <ul className="space-y-2">
                      {model.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-[#121317] leading-relaxed">
                          <CheckCircle2 size={13} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <MobileSnapDots
              count={engagementModels.length}
              activeIndex={engagementCarousel.activeIndex}
              onSelect={engagementCarousel.scrollToIndex}
              accentHex={theme.accentHex}
              label="Engagement models carousel"
            />
          </div>
        </div>
      </section>
      </LazySection>

      {/* 6. Contextualized Delivery Pipeline & Commercial Guarantees */}
      {showDelivery && (
        <LazySection minHeight="240px">
          <DeliveryPipelineSection
            surface="whisper"
            preset={config.deliveryPreset ?? "software"}
            themeKey={themeKey}
          />
        </LazySection>
      )}
      {showCommercial && (
        <LazySection minHeight="240px">
          <CommercialTrustSection surface={showDelivery ? "white" : "whisper"} themeKey={themeKey} />
        </LazySection>
      )}

      {/* 7. Varied Closing Knowledge / Stories / Outcomes / Sandbox / FAQs Module */}
      {closingMode === "faqs" && (
        <LazySection minHeight="240px">
          <FAQAccordionSection items={config.faqs} surface="whisper" />
        </LazySection>
      )}
      {closingMode === "stories" && (
        <LazySection minHeight="240px">
          <RelevantStoriesSection
            themeKey={themeKey}
            stories={config.relevantStories}
            surface="whisper"
          />
        </LazySection>
      )}
      {closingMode === "insights" && (
        <LazySection minHeight="240px">
          <RelatedInsightsSection themeKey={themeKey} surface="whisper" />
        </LazySection>
      )}
      {closingMode === "highlights" && (
        <LazySection minHeight="240px">
          <OperationalHighlightsSection themeKey={themeKey} surface="whisper" />
        </LazySection>
      )}
      {closingMode === "sandbox" && config.sandboxSpotlight ? (
        <LazySection minHeight="240px">
          <SandboxSpotlightSection
            config={config.sandboxSpotlight}
            themeKey={themeKey}
            surface="whisper"
          />
        </LazySection>
      ) : closingMode === "sandbox" ? (
        <LazySection minHeight="240px">
          <FAQAccordionSection items={config.faqs} surface="whisper" />
        </LazySection>
      ) : null}

      {showNext && (
        <LazySection minHeight="220px">
          <WhatHappensNextSection surface="white" themeKey={themeKey} />
        </LazySection>
      )}

      {/* 8. Tailored Final Portal CTA */}
      <LazySection minHeight="220px">
        <CTASection themeKey={themeKey} {...config.ctaConfig} />
      </LazySection>
    </div>
  );
}
