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
                    AURA AI
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#5B4CE6]/30 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#C7D2FE]">
                    BETA
                  </span>
                </div>

                <h2 className="text-[clamp(1.7rem,4.5vw,2.75rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-white mb-2.5 sm:mb-3.5">
                  Practical automation around your workflows.
                </h2>

                <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-[#C8CDD8] leading-[1.5] max-w-2xl mb-4 sm:mb-6">
                  Currently in active Beta — Aura AI connects language models and workflow triggers directly to WhatsApp enquiries, reports, and operational databases. Focused sprints deliver in 1–2 weeks with human approval gates.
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
                  to="/services/aura-ai"
                  className="min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#5B4CE6] hover:bg-[#4F40D8] md:hover:-translate-y-0.5 md:hover:shadow-[0_12px_28px_rgba(91,76,230,0.35)] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center gap-2 transition-all duration-300"
                >
                  <span>Explore Aura AI (Beta)</span>
                  <ArrowRight size={15} className="shrink-0" />
                </Link>
                <Link
                  to="/demos/aura-ai-control-tower"
                  className="min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1A1C22] hover:bg-[#23262F] md:hover:-translate-y-0.5 active:scale-[0.97] border border-white/15 text-white text-sm font-medium inline-flex items-center transition-all duration-300"
                >
                  Launch Control Tower Demo
                </Link>
              </div>
            </div>

            {/* Right Obsidian Luminous Ring Visual */}
            <div className="md:col-span-5">
              <Link
                to="/demos/aura-ai-control-tower"
                style={{ "--bento-accent": "#818CF8" } as CSSProperties}
                className="group arch-bento-card block rounded-2xl sm:rounded-[26px] border border-white/10 overflow-hidden active:scale-[0.99]"
              >
                <ParallaxMediaStage
                  src="/assets/arch/media/aura-ring-stage.jpg"
                  alt="Aura AI luminous indigo orchestration ring"
                  dark
                  aspectClass="aspect-[16/10] lg:aspect-[5/4]"
                  framed
                >
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0B0D14]/92 via-[#0B0D14]/45 to-transparent pointer-events-none z-10">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs uppercase tracking-[0.14em] text-[#A5B4FC]">
                      READ-ONLY SQL · AUDIT LOGGED
                    </div>
                    <div className="text-[13px] sm:text-sm font-medium text-white mt-0.5 flex items-center justify-between gap-2">
                      <span>Human sign-off enforced on every action</span>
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
