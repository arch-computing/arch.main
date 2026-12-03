import type { CSSProperties } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Code2, Globe, Database, Sparkles, Palette, Film } from "lucide-react";
import { DOMAIN_THEMES, DomainThemeKey } from "../data/domainThemes";
import { WhatsAppIcon } from "../components/shared/ChannelBrandIcons";
import { getWhatsAppHref } from "../utils/contactLinks";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { QuickAnswerSection } from "../components/QuickAnswerSection";
import { ServicesSection } from "../components/ServicesSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { CTASection } from "../components/CTASection";
import {
  ScrollReveal,
  ScrollStaggerGroup,
  ScrollStaggerItem,
} from "../components/shared/ScrollMotion";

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
    label: "Aura AI (Beta)",
    desc: "WhatsApp intake routing & read-only operational Q&A.",
    href: "/services/aura-ai",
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

  return (
    <div className="bg-white text-[#121317]">
      {/* 1. Editorial Hero with Architectural Contour Atmosphere */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-12 md:pb-20">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
          <ScrollReveal y={18} className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
            <span>CAPABILITIES · 3 YEARS OF ENGINEERING EXPERIENCE</span>
          </div>

          <h1 className="arch-display-xl text-4xl sm:text-5xl md:text-[62px] text-[#121317] mb-6">
            Capabilities built around real workflows.
          </h1>

          <p className="text-lg md:text-xl text-[#45474D] leading-[1.55] max-w-2xl mb-9">
            From custom operational software and relational databases to fast web platforms, UI design, and practical AI automation — engineered in Uganda for teams that need dependable systems without agency overhead.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="arch-cta-primary px-7 py-3.5 rounded-full text-[15px] font-medium inline-flex items-center gap-2"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </button>
            <a
              href={getWhatsAppHref("/capabilities")}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-cta-secondary px-6 py-3.5 rounded-full text-[15px] font-medium inline-flex items-center gap-2"
            >
              <WhatsAppIcon size={17} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </ScrollReveal>

        {/* Visual Capability Deck Linking to the 5 Core Services */}
        <div className="pt-8 border-t border-[rgba(18,19,23,0.08)]">
          <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-4">
            JUMP TO A CAPABILITY
          </div>
          <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {CAPABILITY_PILLS.map((pill) => {
              const Icon = pill.Icon;
              const t = DOMAIN_THEMES[pill.themeKey];
              return (
                <ScrollStaggerItem key={pill.href}>
                  <Link
                    to={pill.href}
                    style={{ "--bento-accent": t.accentHex } as CSSProperties}
                    className="group arch-bento-card h-full rounded-2xl bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFF2F7] border-b border-[rgba(18,19,23,0.07)]">
                        <img
                          src={pill.image}
                          alt={pill.label}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                          loading="lazy"
                        />
                        <span className="arch-bento-sheen" aria-hidden="true" />
                      </div>
                      <div className="p-4 pb-1.5">
                        <div className="flex items-center justify-between mb-2">
                          <Icon size={16} style={{ color: t.accentHex }} strokeWidth={1.7} />
                          <ArrowUpRight size={13} className="text-[#45474D] group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                        <div className="text-sm font-medium text-[#121317] mb-1">
                          {pill.label}
                        </div>
                      </div>
                    </div>
                    <p className="px-4 pb-4 text-xs text-[#45474D] leading-relaxed">
                      {pill.desc}
                    </p>
                  </Link>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGroup>
        </div>
        </div>
      </section>

      {/* 2. Quick Answer Summary & Verified Facts */}
      <QuickAnswerSection />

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
