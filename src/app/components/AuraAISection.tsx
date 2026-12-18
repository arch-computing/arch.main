import { MessageSquare, ShieldCheck, Layers, Database, ArrowRight, ArrowUpRight, Bot, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";

const OUTCOMES = [
  {
    Icon: MessageSquare,
    title: "6 Omnichannels + 5 SDKs",
    desc: "Web Widget & Email on Starter ($15/mo); add WhatsApp, Instagram, SMS, Slack & 5 mobile SDKs on Pro ($49/mo).",
  },
  {
    Icon: ShieldCheck,
    title: "4-Check Precision Gate",
    desc: "Every answer is audited for Factual Grounding (40%), Coverage (30%), Policy Compliance (15%) & Tone (15%).",
  },
  {
    Icon: Database,
    title: "Isolated Postgres 17 Schemas",
    desc: "Physical schema-per-tenant isolation (100% RLS) with <2ms RAG retrieval and zero public LLM training.",
  },
  {
    Icon: Layers,
    title: "8 Industry Blueprints",
    desc: "Pre-configured for E-Commerce, Education, Healthcare, FinTech, SaaS, Hospitality, Real Estate & Telecom.",
  },
];

export function AuraAISection() {
  return (
    <section
      id="arch-agent"
      className="py-8 md:py-12 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="rounded-2xl sm:rounded-[28px] bg-[#121317] text-white border border-white/10 p-4 sm:p-6 md:p-8 lg:p-10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Copy & Outcome Grid */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 mb-3 sm:mb-4">
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                    ARCH AGENT
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#5B4CE6]/30 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#C7D2FE]">
                    FLAGSHIP AI · FROM $15/MO
                  </span>
                </div>

                <h2 className="text-[clamp(1.7rem,4.4vw,2.65rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-white mb-2.5 sm:mb-3.5">
                  Stop losing after-hours WhatsApp &amp; web leads to slow replies.
                </h2>

                <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-[#C8CDD8] leading-[1.52] max-w-2xl mb-4 sm:mb-6">
                  Deploy Arch Agent across 8 industries with verified playbook grounding and 1-click human takeover — or commission a custom 1–2 week AI workflow sprint integrated directly into your database.
                </p>
              </ScrollReveal>

              {/* Compact 2-Column Bento Micro-Grid */}
              <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 mb-5 sm:mb-6">
                {OUTCOMES.map(({ Icon, title, desc }) => (
                  <ScrollStaggerItem
                    key={title}
                    className="rounded-xl sm:rounded-2xl bg-[#1A1C22] hover:bg-[#23262F] border border-white/10 p-3.5 sm:p-4 transition-colors duration-200"
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.65}
                      className="text-[#A5B4FC] mb-1.5 sm:mb-2"
                      aria-hidden="true"
                    />
                    <h3 className="text-[14px] sm:text-[15px] font-medium tracking-[-0.015em] leading-snug text-white mb-1">
                      {title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-[#C8CDD8] leading-[1.45]">{desc}</p>
                  </ScrollStaggerItem>
                ))}
              </ScrollStaggerGroup>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                <Link
                  to="/products/arch-agent"
                  className="min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#5B4CE6] hover:bg-[#4F40D8] md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_28px_rgba(91,76,230,0.35)] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>Explore Arch Agent &amp; Pricing</span>
                  <ArrowRight size={15} className="shrink-0" />
                </Link>
                <a
                  href="https://arch-ai-pied-psi.vercel.app/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1A1C22] hover:bg-[#23262F] md:hover:-translate-y-0.5 active:scale-[0.97] border border-white/15 text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all duration-300"
                >
                  <span>Launch Live Sandbox</span>
                  <ArrowUpRight size={14} className="shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Inspectable Precision Gate UI Preview (Replaces Generic Stock Ring) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#1A1C22] border border-white/12 p-4 sm:p-5 space-y-3.5 shadow-[0_20px_48px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-[#5B4CE6]/25 border border-[#A5B4FC]/30 text-[#C7D2FE] inline-flex items-center justify-center shrink-0">
                      <Bot size={16} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-white truncate">4-Check Verification Gate</div>
                      <div className="font-['JetBrains_Mono'] text-[10px] text-[#C8CDD8] truncate">
                        ILLUSTRATIVE PLAYBOOK AUDIT
                      </div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-['JetBrains_Mono'] text-[10px] text-emerald-300 shrink-0">
                    0.98 PASS
                  </span>
                </div>

                <div className="rounded-xl bg-[#121317] border border-white/10 p-3.5 space-y-2">
                  <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#A5B4FC]">
                    WHATSAPP INQUIRY · 11:42 PM EAT
                  </div>
                  <p className="text-[13px] text-white font-medium leading-snug">
                    “Can we pay Term 2 fees via MTN MoMo and check if S.1 boarding still has space?”
                  </p>
                  <p className="text-[12.5px] text-[#CBD5E1] leading-[1.5] pt-2 border-t border-white/10">
                    “Yes — S.1 boarding has verified space open for Term 2, and fees are accepted via MTN MoMo or Airtel Money with bursar receipt verification. Would you like me to notify the admissions desk?”
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Factual Grounding", score: "40/40" },
                    { label: "Coverage", score: "30/30" },
                    { label: "Policy Gate", score: "15/15" },
                    { label: "Tone & Clarity", score: "14/15" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="rounded-xl bg-[#121317] border border-white/8 px-3 py-2 flex items-center justify-between gap-2"
                    >
                      <span className="text-[11px] text-[#C8CDD8] truncate">{c.label}</span>
                      <span className="font-['JetBrains_Mono'] text-[11px] font-semibold text-emerald-300 shrink-0">
                        {c.score}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[11.5px] text-[#C8CDD8]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    <span>Zero public LLM training</span>
                  </span>
                  <Link
                    to="/products/arch-agent#pricing"
                    className="font-medium text-[#A5B4FC] hover:text-white inline-flex items-center gap-1"
                  >
                    <span>$15 / $49 / $115+</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
