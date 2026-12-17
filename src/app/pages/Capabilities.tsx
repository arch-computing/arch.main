import type { CSSProperties } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Code2, Globe, Database, Sparkles, Palette, Film } from "lucide-react";
import { DOMAIN_THEMES, DomainThemeKey } from "../data/domainThemes";
import { WhatsAppIcon } from "../components/shared/ChannelBrandIcons";
import { getWhatsAppHref } from "../utils/contactLinks";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { QuickAnswerSection } from "../components/QuickAnswerSection";
import { PlatformMatrixSection } from "../components/shared/PlatformMatrixSection";
import { ServicesSection } from "../components/ServicesSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { CTASection } from "../components/CTASection";
import {
  ScrollReveal,
} from "../components/shared/ScrollMotion";
import {
  MobileSnapDots,
  useMobileSnapCarousel,
} from "../components/shared/InteractiveFeatureCards";

const CAPABILITY_PILLS: {
  label: string;
  desc: string;
  href: string;
  themeKey: DomainThemeKey;
  Icon: typeof Code2;
  image: string;
}[] = [
  {
    label: "Software & Data Systems",
    desc: "Custom operational portals, school/clinic systems & ERPs.",
    href: "/services/software-development",
    themeKey: "brand",
    Icon: Code2,
    image: "/assets/arch/media/software-stage.jpg",
  },
  {
    label: "Web & E-Commerce",
    desc: "High-speed sites, booking flows & Mobile Money commerce.",
    href: "/services/web",
    themeKey: "web",
    Icon: Globe,
    image: "/assets/arch/media/web-commerce-stage.png",
  },
  {
    label: "Database Architecture",
    desc: "PostgreSQL schemas, clean migrations & role audit logs.",
    href: "/services/database",
    themeKey: "data",
    Icon: Database,
    image: "/assets/arch/media/database-stage.png",
  },
  {
    label: "Arch Agent & AI",
    desc: "24/7 digital support employees ($15+/mo) & custom AI sprints.",
    href: "/products/arch-agent",
    themeKey: "ai",
    Icon: Sparkles,
    image: "/assets/arch/media/aura-ring-stage.jpg",
  },
  {
    label: "Brand & Product Design",
    desc: "Visual identity, clickable Figma systems & design tokens.",
    href: "/services/design",
    themeKey: "design",
    Icon: Palette,
    image: "/assets/arch/media/brand-identity-editorial.png",
  },
  {
    label: "Ads, Motion & Content Studio",
    desc: "Product launch films, 9:16 social ad creatives & campaign management.",
    href: "/services/design/ads-motion-content",
    themeKey: "ads",
    Icon: Film,
    image: "/assets/arch/media/ads-campaign-studio.png",
  },
];

export function Capabilities() {
  const navigate = useNavigate();
  const capabilityCarousel = useMobileSnapCarousel(CAPABILITY_PILLS.length);

  return (
    <div className="bg-white text-[#121317] overflow-x-clip">
      {/* 1. Editorial Hero with Architectural Contour Atmosphere */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-20">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
          <ScrollReveal y={18} className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.13em] text-[#45474D] mb-4 md:mb-6 max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B54D25] shrink-0" />
            <span className="truncate">CAPABILITIES · 3 YEARS OF ENGINEERING EXPERIENCE</span>
          </div>

          <h1 className="arch-display-xl text-[clamp(1.85rem,6.8vw,3.875rem)] sm:text-5xl md:text-[62px] leading-[1.06] break-words text-[#121317] mb-4 md:mb-6">
            Capabilities built around real workflows.
          </h1>

          <p className="text-[15.5px] sm:text-lg md:text-xl text-[#45474D] leading-[1.55] max-w-2xl mb-6 md:mb-9">
            From custom operational software and relational databases to fast web platforms, UI design, and practical AI automation — engineered in Uganda for teams that need dependable systems without agency overhead.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 mb-8 md:mb-12">
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="arch-cta-primary min-h-[46px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-[15px] font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </button>
            <a
              href={getWhatsAppHref("/capabilities")}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-cta-secondary min-h-[46px] px-6 py-3 sm:py-3.5 rounded-full text-[15px] font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97]"
            >
              <WhatsAppIcon size={17} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </ScrollReveal>

        {/* Visual Capability Deck Linking to the 5 Core Services */}
        <div className="pt-6 md:pt-8 border-t border-[rgba(18,19,23,0.08)]">
          <div className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-3.5 sm:mb-4">
            JUMP TO A CAPABILITY
          </div>
          <div tabIndex={0}
            ref={capabilityCarousel.trackRef}
            onScroll={capabilityCarousel.onScroll}
            className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 scroll-pl-4"
          >
            {CAPABILITY_PILLS.map((pill) => {
              const Icon = pill.Icon;
              const t = DOMAIN_THEMES[pill.themeKey];
              return (
                <Link
                  key={pill.href}
                  to={pill.href}
                  style={{ "--bento-accent": t.accentHex } as CSSProperties}
                  className="group arch-bento-card w-[76vw] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none h-auto sm:h-full rounded-2xl bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col justify-between active:scale-[0.98]"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFF2F7] border-b border-[rgba(18,19,23,0.07)]">
                      <img
                        src={pill.image}
                        alt={pill.label}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="arch-bento-sheen" aria-hidden="true" />
                    </div>
                    <div className="p-3.5 sm:p-4 pb-1.5">
                      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                        <Icon size={16} style={{ color: t.accentHex }} strokeWidth={1.7} />
                        <ArrowUpRight size={13} className="text-[#45474D] group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                      <div className="text-sm font-medium text-[#121317] mb-1">
                        {pill.label}
                      </div>
                    </div>
                  </div>
                  <p className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 text-xs text-[#45474D] leading-relaxed">
                    {pill.desc}
                  </p>
                </Link>
              );
            })}
          </div>
          <MobileSnapDots
            count={CAPABILITY_PILLS.length}
            activeIndex={capabilityCarousel.activeIndex}
            onSelect={capabilityCarousel.scrollToIndex}
            label="Capabilities deck carousel"
            breakpointClass="sm:hidden"
          />
        </div>
        </div>
      </section>

      {/* 2. Quick Answer Summary & Verified Facts */}
      <QuickAnswerSection />

      {/* 2b. Interactive Platform, Engineering & Industry Matrix */}
      <PlatformMatrixSection surface="whisper" />

      {/* 3. Five Core Capabilities Showcase */}
      <ServicesSection />

      {/* 4. 7-Stage Delivery Pipeline & Commercial Guarantees */}
      <DeliveryPipelineSection surface="whisper" />
      <CommercialTrustSection surface="white" />

      {/* 5. What Happens Next & Final CTA */}
      <WhatHappensNextSection surface="whisper" />
      <CTASection />
    </div>
  );
}
