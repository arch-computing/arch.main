import { MessageSquare, Zap, FileCheck, Database, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const OUTCOMES = [
  {
    Icon: MessageSquare,
    title: "WhatsApp Lead Replies",
    desc: "Respond consistently to incoming customer enquiries, collect key details, and route qualified leads cleanly to your team.",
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
    title: "Live Database Assistants",
    desc: "Connect AI workflows safely to your own tables with strict role rules instead of generic public chatbots.",
  },
];

export function AuraAISection() {
  return (
    <section
      id="aura"
      className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="rounded-[32px] bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-8 md:p-14 lg:p-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[rgba(18,19,23,0.09)] mb-6">
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                ARCH AI
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[rgba(205,94,51,0.12)] font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#B54D25]">
                BETA
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.06] text-[#121317] mb-5">
              Practical automation around your workflows.
            </h2>

            <p className="text-base md:text-lg text-[#45474D] leading-[1.6] max-w-2xl mx-auto">
              Currently in active Beta — Arch AI connects language models and workflow triggers to your WhatsApp enquiries, reports, and operational databases. Focused automation sprints deliver in 1–2 weeks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 mb-10">
            {OUTCOMES.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] p-6 md:p-7 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] flex items-center justify-center text-[#CD5E33] mb-4">
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-medium tracking-[-0.015em] text-[#121317] mb-2">
                  {title}
                </h3>
                <p className="text-[14.5px] text-[#45474D] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              to="/services/aura-ai"
              className="px-7 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Explore Arch AI (Beta)</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium"
            >
              Request an automation sprint
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
