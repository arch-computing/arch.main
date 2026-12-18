import { Link } from "react-router";
import { ArrowRight, Compass, Home, Layers, MessageSquare } from "lucide-react";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";

export function NotFound() {
  return (
    <section className="relative overflow-hidden min-h-[78vh] flex items-center py-28 px-6 md:px-12 bg-white">
      <HeroAtmosphere variant="brand" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[rgba(18,19,23,0.09)] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#B54D25]" />
          <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#121317]">
            404 · PAGE NOT FOUND
          </span>
        </div>

        <h1 className="arch-display-xl text-[#121317] mb-4">
          This route does not exist.
        </h1>

        <p className="text-base md:text-lg text-[#45474D] leading-relaxed max-w-xl mx-auto mb-10">
          The URL may have moved or been mistyped. Jump back into our engineering capabilities, live product sandboxes, or Smart Report Engine below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Link
            to="/"
            className="arch-cta-primary px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2"
          >
            <Home size={15} className="text-[#CD5E33]" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/products/arch-agent"
            className="px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF7F2] border border-[rgba(18,19,23,0.12)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-colors"
          >
            <span>Arch Agent AI</span>
            <ArrowRight size={14} className="text-[#5B4CE6]" />
          </Link>
          <Link
            to="/products/smart-report-engine"
            className="px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF7F2] border border-[rgba(18,19,23,0.12)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-colors"
          >
            <span>Smart Report Engine</span>
            <ArrowRight size={14} className="text-[#CD5E33]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
          <Link
            to="/capabilities"
            className="rounded-2xl bg-white/90 hover:bg-white border border-[rgba(18,19,23,0.09)] p-4 transition-all hover:-translate-y-0.5"
          >
            <Layers size={17} className="text-[#B54D25] mb-2" />
            <div className="text-sm font-semibold text-[#121317]">Capabilities</div>
            <div className="text-xs text-[#6B7280] mt-0.5">Software, Web, AI, Data &amp; Design</div>
          </Link>
          <Link
            to="/demos"
            className="rounded-2xl bg-white/90 hover:bg-white border border-[rgba(18,19,23,0.09)] p-4 transition-all hover:-translate-y-0.5"
          >
            <Compass size={17} className="text-[#0F4D25] mb-2" />
            <div className="text-sm font-semibold text-[#121317]">Live Sandboxes</div>
            <div className="text-xs text-[#6B7280] mt-0.5">Test workflows interactively</div>
          </Link>
          <Link
            to="/contact"
            className="rounded-2xl bg-white/90 hover:bg-white border border-[rgba(18,19,23,0.09)] p-4 transition-all hover:-translate-y-0.5"
          >
            <MessageSquare size={17} className="text-[#5B4CE6] mb-2" />
            <div className="text-sm font-semibold text-[#121317]">Scope a Build</div>
            <div className="text-xs text-[#6B7280] mt-0.5">MTN MoMo &amp; Card milestones</div>
          </Link>
        </div>
      </div>
    </section>
  );
}
