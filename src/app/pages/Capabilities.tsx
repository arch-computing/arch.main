import { Link, useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Code2, Globe, Database, Sparkles, Palette } from "lucide-react";
import { BRAND } from "../brand";
import { DOMAIN_THEMES, DomainThemeKey } from "../data/domainThemes";
import { QuickAnswerSection } from "../components/QuickAnswerSection";
import { ServicesSection } from "../components/ServicesSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { CTASection } from "../components/CTASection";

const CAPABILITY_PILLS: { label: string; href: string; themeKey: DomainThemeKey; Icon: typeof Code2 }[] = [
  { label: "Software & Data Systems", href: "/services/software-development", themeKey: "brand", Icon: Code2 },
  { label: "Web & E-Commerce", href: "/services/web", themeKey: "web", Icon: Globe },
  { label: "Database Architecture", href: "/services/database", themeKey: "data", Icon: Database },
  { label: "Aura AI (Beta)", href: "/services/aura-ai", themeKey: "ai", Icon: Sparkles },
  { label: "Brand & Product Design", href: "/services/design", themeKey: "design", Icon: Palette },
];

export function Capabilities() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-[#121317] pt-24 md:pt-28">
      {/* 1. Editorial Hero on Pure White */}
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
            <span>CAPABILITIES · 3 YEARS OF ENGINEERING EXPERIENCE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[60px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-6">
            Capabilities built around real workflows.
          </h1>

          <p className="text-lg md:text-xl text-[#45474D] leading-[1.55] max-w-2xl mb-9">
            From custom operational software and relational databases to fast web platforms, UI design, and practical AI automation — engineered in Uganda for teams that need dependable systems without agency overhead.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="px-7 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-[15px] font-medium inline-flex items-center gap-2"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </button>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-[#121317] text-[15px] font-medium inline-flex items-center gap-2"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Direct Pill Links to the 5 Core Services */}
          <div className="pt-8 border-t border-[rgba(18,19,23,0.08)]">
            <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-3.5">
              JUMP TO A CAPABILITY
            </div>
            <div className="flex flex-wrap gap-2.5">
              {CAPABILITY_PILLS.map((pill) => {
                const Icon = pill.Icon;
                const t = DOMAIN_THEMES[pill.themeKey];
                return (
                  <Link
                    key={pill.href}
                    to={pill.href}
                    className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] text-sm font-medium text-[#121317] transition-colors"
                  >
                    <Icon size={16} style={{ color: t.accentHex }} strokeWidth={1.7} />
                    <span>{pill.label}</span>
                  </Link>
                );
              })}
            </div>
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
