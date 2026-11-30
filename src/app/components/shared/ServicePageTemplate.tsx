import { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { BRAND } from "../../brand";
import { DeliveryPipelineSection } from "./DeliveryPipelineSection";
import { CommercialTrustSection } from "./CommercialTrustSection";
import { FAQAccordionSection, FAQItem } from "./FAQAccordionSection";
import { WhatHappensNextSection } from "./WhatHappensNextSection";
import { CTASection } from "../CTASection";

export interface ServiceDeliverable {
  title: string;
  desc: string;
}

export interface ServiceProblem {
  before: string;
  after: string;
}

export interface ServicePageConfig {
  eyebrow: string;
  badge?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  heroVisual?: ReactNode;
  quickAnswer: string;
  deliveryWindow: string;
  whoItIsFor: string[];
  problemsSolved: ServiceProblem[];
  deliverables: ServiceDeliverable[];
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
  faqs: FAQItem[];
}

export function ServicePageTemplate({ config }: { config: ServicePageConfig }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-[#121317] pt-24 md:pt-28">
      {/* 1. Hero Section (Antigravity Calm Typography + Pure White) */}
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className={config.heroVisual ? "lg:col-span-7" : "lg:col-span-9"}>
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
                {config.eyebrow}
              </span>
              {config.badge && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[rgba(205,94,51,0.1)] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54D25]">
                  {config.badge}
                </span>
              )}
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF2F7] text-[12px] font-medium text-[#121317]">
                Typical delivery: {config.deliveryWindow}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[60px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-6">
              {config.title}
            </h1>

            <p className="text-lg md:text-xl text-[#45474D] leading-[1.55] max-w-2xl mb-9">
              {config.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="px-7 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-[15px] font-medium inline-flex items-center gap-2"
              >
                <span>{config.primaryCtaLabel || "Discuss Your Project"}</span>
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
          </div>

          {config.heroVisual && (
            <div className="lg:col-span-5">{config.heroVisual}</div>
          )}
        </div>

        {/* Hurain-style Quick Answer Bar */}
        <div className="mt-14 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-6 md:p-8">
          <div className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CD5E33] mb-2">
            QUICK ANSWER
          </div>
          <p className="text-[15.5px] md:text-[17px] text-[#121317] leading-[1.65] max-w-4xl">
            {config.quickAnswer}
          </p>
        </div>
      </section>

      {/* 2. Who It Is For + Problems We Eliminate */}
      <section className="py-16 md:py-24 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Sticky Who It Is For */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  WHO THIS IS FOR
                </span>
              </div>
              <h2 className="text-3xl md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.15] text-[#121317] mb-6">
                Built around real operational bottlenecks.
              </h2>
              <ul className="space-y-3">
                {config.whoItIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15.5px] text-[#45474D]">
                    <CheckCircle2 size={18} className="text-[#CD5E33] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Before / After Operational Contrast */}
          <div className="lg:col-span-7 space-y-4">
            {config.problemsSolved.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] p-6 grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div className="pb-4 sm:pb-0 sm:pr-5 border-b sm:border-b-0 sm:border-r border-[rgba(18,19,23,0.07)]">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-1.5">
                    FROM TANGLED
                  </div>
                  <p className="text-[15px] text-[#45474D] leading-relaxed">{p.before}</p>
                </div>
                <div>
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                    TO HANDLED
                  </div>
                  <p className="text-[15px] font-medium text-[#121317] leading-relaxed">{p.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What You Get (Deliverables Grid) */}
      <section className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                WHAT YOU GET
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              Engineered deliverables, end to end.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.deliverables.map((d, idx) => (
              <div
                key={d.title}
                className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#CD5E33] block mb-4">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-medium tracking-[-0.015em] text-[#121317] mb-2.5">
                    {d.title}
                  </h3>
                  <p className="text-[14.5px] text-[#45474D] leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Optional Verified Production Proof */}
      {config.proofHighlight && (
        <section className="py-20 md:py-24 bg-[#121317] text-[#F8F9FC]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className={config.proofHighlight.image ? "lg:col-span-6" : "lg:col-span-10"}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#F8F9FC] mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {config.proofHighlight.eyebrow}
              </div>
              <h2 className="text-3xl md:text-[40px] font-[450] tracking-[-0.025em] leading-[1.14] text-white mb-4">
                {config.proofHighlight.title}
              </h2>
              <p className="text-[15.5px] text-[#A1A6B3] leading-[1.65] mb-8">
                {config.proofHighlight.desc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 mb-6">
                {config.proofHighlight.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-[#1B1C22] border border-white/10 p-4">
                    <div className="text-2xl font-semibold text-white tracking-tight">
                      {m.value}
                    </div>
                    <div className="text-xs text-[#A1A6B3] mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
              {config.proofHighlight.note && (
                <p className="text-xs text-[#A1A6B3]/80 italic">{config.proofHighlight.note}</p>
              )}
            </div>

            {config.proofHighlight.image && (
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#1B1C22]">
                  <img
                    src={config.proofHighlight.image}
                    alt={config.proofHighlight.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Pricing & Scope Signal */}
      <section className="py-16 md:py-24 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-8 md:p-12">
            <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#CD5E33] mb-3">
              PRICING & SCOPE SIGNAL
            </div>
            <h2 className="text-2xl md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
              {config.pricingNote.headline}
            </h2>
            <p className="text-[15.5px] text-[#45474D] leading-relaxed mb-6">
              {config.pricingNote.detail}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {config.pricingNote.factors.map((f) => (
                <div key={f} className="flex items-start gap-2.5 text-sm text-[#121317]">
                  <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="px-7 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Request a tailored scope & estimate</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Shared Delivery Pipeline & Commercial Guarantees */}
      <DeliveryPipelineSection surface="whisper" />
      <CommercialTrustSection surface="white" />

      {/* 7. Service FAQs & What Happens Next */}
      <FAQAccordionSection items={config.faqs} surface="whisper" />
      <WhatHappensNextSection surface="white" />

      {/* 8. Final Portal CTA */}
      <CTASection />
    </div>
  );
}
