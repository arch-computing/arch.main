import { MessageSquare, Zap, FileCheck, Database, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ParallaxMediaStage, ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";

const OUTCOMES = [
  {
    Icon: MessageSquare,
    title: "WhatsApp Lead Replies",
    desc: "Respond consistently to incoming customer enquiries, collect key details, and route qualified leads cleanly to staff approval.",
  },
  {
    Icon: Zap,
    title: "Automated Reporting",
    desc: "Turn recurring weekly spreadsheets, attendance summaries, and sales checks into scheduled, ready-to-read summaries.",
  },
  {
    Icon: FileCheck,
    title: "Receipt & Record Matching",
    desc: "Cross-check invoices, Mobile Money references, and operational records to cut manual data-entry errors.",
  },
  {
    Icon: Database,
    title: "Read-Only Database Assistants",
    desc: "Connect AI workflows safely to PostgreSQL SELECT-only views with strict role rules and audit logs.",
  },
];

export function AuraAISection() {
  return (
    <section
      id="aura"
      className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="rounded-[32px] bg-[#121317] text-white border border-white/10 p-7 sm:p-10 md:p-14 lg:p-16 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Outcome Grid */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-6">
                  <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                    AURA AI
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#5B4CE6]/30 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#C7D2FE]">
                    BETA
                  </span>
                </div>

                <h2 className="arch-display-lg text-white mb-5">
                  Practical automation around your workflows.
                </h2>

                <p className="text-base md:text-[17px] text-[#A1A6B3] leading-[1.6] max-w-2xl mb-8">
                  Currently in active Beta — Aura AI connects language models and workflow triggers directly to WhatsApp enquiries, reports, and operational databases. Focused automation sprints deliver in 1–2 weeks with human approval gates.
                </p>
              </ScrollReveal>

              <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                {OUTCOMES.map(({ Icon, title, desc }) => (
                  <ScrollStaggerItem
                    key={title}
                    className="rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 p-5 md:p-6 transition-colors"
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.65}
                      className="text-[#818CF8] mb-3.5"
                      aria-hidden="true"
                    />
                    <h3 className="text-[17px] font-medium tracking-[-0.015em] text-white mb-1.5">
                      {title}
                    </h3>
                    <p className="text-[13.5px] text-[#A1A6B3] leading-relaxed">{desc}</p>
                  </ScrollStaggerItem>
                ))}
              </ScrollStaggerGroup>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services/aura-ai"
                  className="px-7 py-3.5 rounded-full bg-[#5B4CE6] hover:bg-[#4F40D8] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(91,76,230,0.4)] text-white text-sm font-medium inline-flex items-center gap-2 transition-all duration-300"
                >
                  <span>Explore Aura AI (Beta)</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/demos/aura-ai-control-tower"
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 hover:-translate-y-0.5 border border-white/15 text-white text-sm font-medium transition-all duration-300"
                >
                  Launch Control Tower Demo
                </Link>
              </div>
            </div>

            {/* Right Obsidian Luminous Ring Visual */}
            <div className="lg:col-span-5">
              <Link
                to="/demos/aura-ai-control-tower"
                style={{ "--bento-accent": "#818CF8" } as CSSProperties}
                className="group arch-bento-card block rounded-[28px] md:rounded-[32px] border border-white/10 overflow-hidden"
              >
                <ParallaxMediaStage
                  src="/assets/arch/media/aura-ring-stage.jpg"
                  alt="Aura AI luminous indigo orchestration ring"
                  dark
                  aspectClass="aspect-[4/3] sm:aspect-square"
                  framed
                >
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0B0D14]/92 via-[#0B0D14]/45 to-transparent pointer-events-none z-10">
                    <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.14em] text-[#A5B4FC]">
                      READ-ONLY SQL · AUDIT LOGGED
                    </div>
                    <div className="text-sm font-medium text-white mt-0.5 flex items-center justify-between gap-2">
                      <span>Human sign-off enforced on every action</span>
                      <ArrowRight size={14} className="text-[#A5B4FC] group-hover:translate-x-1 transition-transform" />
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
