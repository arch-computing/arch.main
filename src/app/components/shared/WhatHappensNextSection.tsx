import { useState } from "react";
import { Compass, FileCheck2, Layers, MessageSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

interface NextStep {
  num: string;
  pill: string;
  title: string;
  desc: string;
  outputLabel: string;
  icon: LucideIcon;
}

const DEFAULT_STEPS: NextStep[] = [
  {
    num: "01",
    pill: "Direct reply",
    title: "We respond to your enquiry",
    desc: "Reach out by WhatsApp, form, or email — a few lines on what you are trying to streamline or launch is enough to get started.",
    outputLabel: "WhatsApp · Form · Direct email",
    icon: MessageSquare,
  },
  {
    num: "02",
    pill: "Discovery call",
    title: "We understand your workflows",
    desc: "In a focused conversation we map your users, manual bottlenecks, integrations, timeline, and budget so the architecture fits your real operation.",
    outputLabel: "Workflow & role mapping",
    icon: Compass,
  },
  {
    num: "03",
    pill: "Scope & walkthrough",
    title: "You see the blueprint first",
    desc: "We share a clear scope breakdown and workflow walkthrough — or show relevant production modules we have already shipped — before you commit.",
    outputLabel: "Architecture & sandbox demo",
    icon: Layers,
  },
  {
    num: "04",
    pill: "Clear milestones",
    title: "We share a tailored proposal",
    desc: "Transparent scope, clear milestone dates, and Mobile Money (MTN MoMo / Airtel Money) or Card payment terms with zero hidden costs.",
    outputLabel: "Written milestones · 100% IP",
    icon: FileCheck2,
  },
];

export interface WhatHappensNextProps {
  eyebrow?: string;
  title?: string;
  surface?: "white" | "whisper";
  themeKey?: DomainThemeKey;
}

export function WhatHappensNextSection({
  eyebrow = "WHAT HAPPENS NEXT",
  title = "From your first message to a clear build plan",
  surface = "white",
  themeKey = "brand",
}: WhatHappensNextProps) {
  const theme = getDomainTheme(themeKey);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              {title}
            </h2>
          </div>

          <p className="text-xs font-['JetBrains_Mono'] text-[#6B7280] tracking-wide">
            Kampala &amp; Mukono · Local &amp; Remote Teams
          </p>
        </div>

        {/* Interactive Architectural Onboarding Track */}
        <div className="relative">
          {/* Desktop horizontal connector hairline */}
          <div
            className="hidden lg:block absolute top-[22px] left-6 right-6 h-px bg-[rgba(18,19,23,0.08)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEFAULT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group text-left relative rounded-[24px] border p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-white border-[rgba(18,19,23,0.16)] -translate-y-0.5 shadow-[0_12px_32px_rgba(18,19,23,0.06)]"
                      : surface === "whisper"
                        ? "bg-white/75 border-[rgba(18,19,23,0.07)] hover:bg-white hover:border-[rgba(18,19,23,0.16)]"
                        : "bg-[#F8F9FC] border-[rgba(18,19,23,0.07)] hover:bg-white hover:border-[rgba(18,19,23,0.16)]"
                  }`}
                >
                  <div>
                    {/* Top hairline progress accent */}
                    <div
                      className="h-[2px] w-full rounded-full mb-5 transition-colors duration-300"
                      style={{
                        backgroundColor: isActive ? theme.accentHex : "rgba(18,19,23,0.08)",
                      }}
                    />

                    {/* Step number + open borderless icon */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className="font-['JetBrains_Mono'] text-lg font-medium tracking-tight transition-colors duration-300"
                        style={{ color: isActive ? theme.accentDarkHex : "#6B7280" }}
                      >
                        {step.num}
                      </span>
                      <Icon
                        size={22}
                        strokeWidth={1.65}
                        style={{ color: isActive ? theme.accentHex : "#45474D" }}
                        className="transition-colors duration-300"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] mb-2"
                      style={{ color: isActive ? theme.accentDarkHex : "#6B7280" }}
                    >
                      {step.pill}
                    </div>

                    <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#121317] mb-2.5 leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#45474D] leading-relaxed mb-6">{step.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-[rgba(18,19,23,0.07)] flex items-center justify-between gap-2">
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                      {step.outputLabel}
                    </span>
                    <span
                      className="w-1.5 h-1.5 rounded-full transition-opacity duration-300"
                      style={{
                        backgroundColor: theme.accentHex,
                        opacity: isActive ? 1 : 0.25,
                      }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
