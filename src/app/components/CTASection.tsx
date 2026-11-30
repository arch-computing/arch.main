import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";

export function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative rounded-[32px] bg-[#121317] text-white p-8 md:p-14 lg:p-16 overflow-hidden border border-white/10">
          {/* Subtle Top-Right Warm Arch Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-[100px]"
            style={{ background: "#CD5E33" }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#F8F9FC] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>READY TO BUILD</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[48px] font-[450] tracking-[-0.025em] leading-[1.1] text-white mb-4">
                Ready to build infrastructure around your workflows?
              </h2>

              <p className="text-base md:text-[17px] text-[#A1A6B3] leading-[1.6] max-w-xl">
                Share what your team needs — get a structured scope walkthrough, milestone timeline (2–4 weeks standard, 1–2 weeks automation), and a tailored proposal.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="px-7 py-4 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-[15px] font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Book a Consultation</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/capabilities")}
                className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[15px] font-medium inline-flex items-center justify-center whitespace-nowrap"
              >
                <span>Explore Capabilities</span>
              </button>
            </div>
          </div>

          {/* Verified Founder Guarantees */}
          <div className="relative z-10 mt-10 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#A1A6B3]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#CD5E33] shrink-0" />
              <span>2–4 weeks standard · 1–2 weeks automation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#CD5E33] shrink-0" />
              <span>Mobile Money (MTN / Airtel) &amp; Card accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#CD5E33] shrink-0" />
              <span>Source Code &amp; Design Files handed over on full payment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
