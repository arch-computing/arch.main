import { Link } from "react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WorkShowcase } from "../../components/WorkShowcase";
import { DeliveryPipelineSection } from "../../components/shared/DeliveryPipelineSection";
import { WhatHappensNextSection } from "../../components/shared/WhatHappensNextSection";
import { CTASection } from "../../components/CTASection";

export function CaseStudies() {
  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Page Hero */}
      <section className="pt-28 md:pt-36 pb-14 md:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ENGINEERING SHOWCASE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-5">
              Verified systems in production, and what we’re building next.
            </h1>

            <p className="text-base md:text-[18px] text-[#45474D] leading-[1.65] max-w-2xl mb-8">
              We don’t pad our portfolio with fictional case studies or inflated numbers. Inspect the real modules of our live Ugandan school platform alongside our internal Labs tools in active development.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium inline-flex items-center gap-2"
              >
                <span>Discuss a similar system</span>
                <ArrowRight size={15} />
              </Link>
              <div className="inline-flex items-center gap-2 text-xs text-[#45474D]">
                <CheckCircle2 size={15} className="text-[#CD5E33]" />
                <span>2–4 weeks standard · 1–2 weeks automation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkShowcase showIntro={false} />

      <DeliveryPipelineSection surface="whisper" />
      <WhatHappensNextSection surface="white" />
      <CTASection />
    </div>
  );
}
