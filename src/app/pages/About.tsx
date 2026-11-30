import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  MapPin,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { BRAND } from "../brand";
import { CommercialTrustSection } from "../components/shared/CommercialTrustSection";
import { DeliveryPipelineSection } from "../components/shared/DeliveryPipelineSection";
import { CTASection } from "../components/CTASection";

const STUDIO_FACTS = [
  {
    value: "3 years",
    label: "Engineering experience",
    detail: "Production software, relational databases, web & UI/UX systems",
  },
  {
    value: "2–4 weeks",
    label: "Standard delivery",
    detail: "1–2 weeks for focused workflow automation & Arch AI (Beta)",
  },
  {
    value: "100%",
    label: "Client ownership",
    detail: "Source Code & Design Files handed over upon full payment",
  },
];

const UGANDA_PILLARS = [
  {
    icon: WifiOff,
    title: "Built for real connectivity",
    desc: "We design with IndexedDB offline queues, lean assets, and deterministic sync so schools, clinics, and field teams keep working even when internet drops.",
  },
  {
    icon: Smartphone,
    title: "Local payments & channels",
    desc: "We integrate naturally with Mobile Money (MTN MoMo & Airtel Money), Card milestones, and WhatsApp workflows that Ugandan customers and staff actually open.",
  },
  {
    icon: Code2,
    title: "Direct founder-led engineering",
    desc: "You work directly with the engineering team designing your database and shipping your interface—never filtered through layers of account managers.",
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    num: "01",
    title: "Clarity before code",
    desc: "We map user roles, edge cases, and data structures in plain language and clickable prototypes before writing production code—so scope stays predictable.",
  },
  {
    num: "02",
    title: "Built for everyday operators",
    desc: "Software succeeds when busy teachers, clerks, and managers enjoy using it on real phones and counter laptops—not just in ideal demo rooms.",
  },
  {
    num: "03",
    title: "Milestone transparency",
    desc: "Every build moves through visible stages with live staging previews and weekly check-ins. You inspect working software before releasing the next milestone payment.",
  },
  {
    num: "04",
    title: "Zero vendor lock-in",
    desc: "Your infrastructure shouldn’t be held hostage by proprietary retainers. Upon full payment, we hand over the full Source Code, Design Files, and walkthrough training.",
  },
];

const PRODUCTION_PROOF_METRICS = [
  { value: "1", label: "System in Production" },
  { value: "207", label: "Enrolled Learners" },
  { value: "19", label: "Active Staff & Cohorts" },
  { value: "20+", label: "Active Teachers" },
  { value: "1,600+", label: "Marks Records Logged" },
];

export function About() {
  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* 1. Hero Section */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ABOUT ARCH COMPUTING
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-6">
              Ugandan engineering studio built on clear systems and full client ownership.
            </h1>

            <p className="text-base md:text-[18px] text-[#45474D] leading-[1.65] max-w-3xl">
              Arch Computing is a founder-led engineering team operating out of Mukono and Kampala, Uganda. With 3 years of engineering experience, we build custom web platforms, operational databases, and practical automation systems for Ugandan, East African, and remote teams—with honest timelines and zero lock-in.
            </p>
          </div>

          {/* Verified Studio Metrics Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STUDIO_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-7"
              >
                <div className="text-3xl md:text-4xl font-[450] tracking-[-0.025em] text-[#121317] mb-2">
                  {fact.value}
                </div>
                <div className="text-[15px] font-medium text-[#121317] mb-1">
                  {fact.label}
                </div>
                <p className="text-sm text-[#45474D] leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Uganda-First Engineering Approach */}
      <section className="py-20 md:py-28 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  UGANDA-FIRST ENGINEERING
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-4">
                Designed from Mukono &amp; Kampala for real operating conditions.
              </h2>

              <p className="text-base text-[#45474D] leading-[1.65] mb-8">
                Many software agencies build for fast fibre connections and Western card-only billing, then hand clients tools that stall in everyday Ugandan operations. We engineer from the ground up for how teams here actually work—and those same resilient habits serve remote international teams just as well.
              </p>

              {/* Obsidian Location & Direct Access Card */}
              <div className="rounded-3xl bg-[#121317] text-white p-7 border border-white/10">
                <div className="flex items-center gap-2 text-[#CD5E33] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] mb-3">
                  <MapPin size={14} />
                  <span>ROOTED IN UGANDA</span>
                </div>
                <div className="text-xl font-[450] tracking-tight text-white mb-1">
                  Mukono &amp; Kampala, Uganda
                </div>
                <p className="text-sm text-[#A1A6B3] leading-relaxed mb-5">
                  Serving Ugandan businesses, East African organizations, and remote teams worldwide.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-col gap-2 text-xs font-['JetBrains_Mono'] text-[#F8F9FC]">
                  <a
                    href={`mailto:${BRAND.contactEmail}`}
                    className="hover:text-[#CD5E33] transition-colors w-fit"
                  >
                    {BRAND.contactEmail}
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CD5E33] transition-colors w-fit"
                  >
                    +256 762 336 559 (WhatsApp &amp; Phone)
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5">
              {UGANDA_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7 flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] flex items-center justify-center text-[#CD5E33] shrink-0">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-xl font-[450] tracking-[-0.015em] text-[#121317] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-[15px] text-[#45474D] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4 Crisp Engineering Principles */}
      <section className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ENGINEERING PRINCIPLES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              How we keep every build honest, clean, and durable.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-7 md:p-9"
              >
                <div className="font-['JetBrains_Mono'] text-xs font-medium text-[#CD5E33] mb-4">
                  {principle.num}
                </div>
                <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                  {principle.title}
                </h3>
                <p className="text-[15px] text-[#45474D] leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Verified Production Proof Summary */}
      <section className="py-16 md:py-24 bg-[#FAF6F3] border-t border-[rgba(205,94,51,0.18)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-7 md:p-11">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                    VERIFIED PRODUCTION PROOF
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-[36px] font-[450] tracking-[-0.025em] leading-[1.15] text-[#121317] mb-3">
                  Smart Report Engine &amp; Academic Control Room
                </h2>
                <p className="text-[15px] md:text-base text-[#45474D] leading-relaxed">
                  Our live Ugandan dual-curriculum school system runs daily in production with React, Supabase, IndexedDB offline sync, and a bilingual English/Arabic RTL-LTR PDF engine. School name omitted for client confidentiality.
                </p>
              </div>

              <Link
                to="/resources/case-studies"
                className="w-fit px-6 py-3.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium inline-flex items-center gap-2 shrink-0"
              >
                <span>Inspect 5 live modules</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 pt-6 border-t border-[rgba(18,19,23,0.08)]">
              {PRODUCTION_PROOF_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-4"
                >
                  <div className="text-2xl font-[500] text-[#121317] tracking-[-0.02em] mb-0.5">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#45474D]">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]">
              <div className="inline-flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#CD5E33]" />
                <span>All production figures verified directly from live deployment</span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-medium text-[#121317] hover:text-[#CD5E33]"
              >
                <span>Start a consultation</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CommercialTrustSection surface="white" />
      <DeliveryPipelineSection surface="whisper" />
      <CTASection />
    </div>
  );
}
