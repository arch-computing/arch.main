import { MessageSquare, ShieldCheck, Layers, Database, ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ParallaxMediaStage, ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";

const OUTCOMES = [
  {
    Icon: MessageSquare,
    title: "6 Omnichannels + 5 SDKs",
    desc: "Deploy across Web Widget, WhatsApp, Email, SMS, Instagram & Slack — plus Flutter, React Native, React, iOS & Android SDKs.",
  },
  {
    Icon: ShieldCheck,
    title: "4-Check Precision Gate",
    desc: "Every reply is audited for Factual Grounding (40%), Coverage (30%), Policy Compliance (15%) & Tone (15%) before delivery.",
  },
  {
    Icon: Database,
    title: "Schema-per-Tenant Postgres 17",
    desc: "Physical schema isolation (tenant_{id}, 28 tables) with 100% Row-Level Security, <2ms compiled RAG & pre-storage PII redaction.",
  },
  {
    Icon: Layers,
    title: "8 Pre-Trained Industry Roles",
    desc: "Ready on day one for E-Commerce, Education, Healthcare, FinTech, SaaS, Hospitality, Real Estate & Telecom — starting at $15/mo.",
  },
];

export function AuraAISection() {
  return (
    <section
      id="arch-agent"
      className="py-8 md:py-11 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="rounded-2xl sm:rounded-[28px] bg-[#121317] text-white border border-white/10 p-4 sm:p-6 md:p-8 lg:p-10 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
            {/* Left Copy & Outcome Grid */}
            <div className="md:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 mb-3 sm:mb-4">
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                    ARCH AGENT
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#5B4CE6]/30 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#C7D2FE]">
                    FLAGSHIP AI · $15+/MO
                  </span>
                </div>

                <h2 className="text-[clamp(1.7rem,4.5vw,2.75rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-white mb-2.5 sm:mb-3.5">
                  Hire a 24/7 digital customer support employee you actually trust.
                </h2>

                <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-[#C8CDD8] leading-[1.5] max-w-2xl mb-4 sm:mb-6">
                  Onboard Arch Agent in minutes across 8 industries and 6 channels with Human-Grade verification, sandboxed proactive subagents, and human takeover — or commission a custom 1–2 week AI workflow sprint built into your stack.
                </p>
              </ScrollReveal>

              {/* Compact 2-Column Bento Micro-Grid (Stepped Dark Surface Elevation) */}
              <ScrollStaggerGroup className="grid grid-cols-2 gap-2.5 sm:gap-3.5 mb-4 sm:mb-6">
                {OUTCOMES.map(({ Icon, title, desc }) => (
                  <ScrollStaggerItem
                    key={title}
                    className="rounded-xl sm:rounded-2xl bg-[#1A1C22] hover:bg-[#23262F] border border-white/10 p-3 sm:p-4 transition-colors duration-200"
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.65}
                      className="text-[#A5B4FC] mb-1.5 sm:mb-2"
                      aria-hidden="true"
                    />
                    <h3 className="text-[13.5px] sm:text-[15.5px] font-medium tracking-[-0.015em] leading-snug text-white mb-1 line-clamp-2">
                      {title}
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[#C8CDD8] leading-[1.45] line-clamp-2 sm:line-clamp-none">{desc}</p>
                  </ScrollStaggerItem>
                ))}
              </ScrollStaggerGroup>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Link
                  to="/products/arch-agent"
                  className="min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#5B4CE6] hover:bg-[#4F40D8] md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_28px_rgba(91,76,230,0.35)] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center gap-2 transition-all duration-300"
                >
                  <span>Explore Arch Agent</span>
                  <ArrowRight size={15} className="shrink-0" />
                </Link>
                <a
                  href="https://arch-ai-pied-psi.vercel.app/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1A1C22] hover:bg-[#23262F] md:hover:-translate-y-0.5 active:scale-[0.97] border border-white/15 text-white text-sm font-medium inline-flex items-center gap-1.5 transition-all duration-300"
                >
                  <span>Launch Live Sandbox</span>
                  <ArrowUpRight size={14} className="shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Obsidian Luminous Ring Visual */}
            <div className="md:col-span-5">
              <Link
                to="/products/arch-agent"
                style={{ "--bento-accent": "#818CF8" } as CSSProperties}
                className="group arch-bento-card block rounded-2xl sm:rounded-[26px] border border-white/10 overflow-hidden active:scale-[0.99]"
              >
                <ParallaxMediaStage
                  src="/assets/arch/media/aura-ring-stage.jpg"
                  alt="Arch Agent AI luminous indigo orchestration ring"
                  dark
                  aspectClass="aspect-[16/10] lg:aspect-[5/4]"
                  framed
                >
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#121317]/95 via-[#121317]/55 to-transparent pointer-events-none z-10">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs uppercase tracking-[0.14em] text-[#A5B4FC]">
                      HUMAN-GRADE GATE · 59 TESTS GREEN
                    </div>
                    <div className="text-[13px] sm:text-sm font-medium text-white mt-0.5 flex items-center justify-between gap-2">
                      <span>Schema-per-tenant isolation &amp; HITL controls</span>
                      <ArrowRight size={14} className="text-[#A5B4FC] shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </ParallaxMediaStage>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
