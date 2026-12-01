import { useState } from "react";
import { Compass, FileCheck2, Layers, MessageSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./ScrollMotion";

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

function StepIllustration({
  stepNum,
  accentHex,
  softBgHex,
  isActive,
}: {
  stepNum: string;
  accentHex: string;
  softBgHex: string;
  isActive: boolean;
}) {
  return (
    <div
      className="h-[136px] w-full rounded-2xl border border-[rgba(18,19,23,0.07)] overflow-hidden relative mb-5 p-3.5 flex flex-col justify-between transition-colors duration-300"
      style={{ backgroundColor: isActive ? softBgHex : "#F4F6FA" }}
      aria-hidden="true"
    >
      {stepNum === "01" && (
        <>
          <div className="flex justify-end">
            <div className="rounded-xl rounded-br-xs bg-[#121317] text-white px-2.5 py-1.5 text-[10px] font-medium shadow-xs max-w-[82%] truncate">
              Need portal + MoMo integration
            </div>
          </div>
          <div className="flex justify-start">
            <div
              className={`rounded-xl rounded-bl-xs bg-white border border-[rgba(18,19,23,0.08)] px-2.5 py-2 shadow-xs w-[86%] transition-transform duration-300 ${
                isActive ? "-translate-y-0.5" : ""
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-['JetBrains_Mono'] text-[9px] font-semibold uppercase tracking-wider text-[#121317]">
                  Direct Engineer Reply
                </span>
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-[#121317]/10" />
            </div>
          </div>
        </>
      )}

      {stepNum === "02" && (
        <div className="relative h-full w-full flex items-center justify-between gap-2">
          <div className="space-y-1.5 z-10">
            {["Roles", "Bottlenecks", "MoMo / API"].map((label) => (
              <div
                key={label}
                className="px-2 py-1 rounded-lg bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[9px] text-[#45474D] shadow-2xs"
              >
                {label}
              </div>
            ))}
          </div>
          <svg
            className="flex-1 h-20 overflow-visible"
            viewBox="0 0 80 80"
            fill="none"
          >
            <path
              d="M2 16 C 36 16, 40 40, 76 40 M2 40 H76 M2 64 C 36 64, 40 40, 76 40"
              stroke={accentHex}
              strokeOpacity={isActive ? 0.85 : 0.45}
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle cx="76" cy="40" r="3.5" fill={accentHex} />
          </svg>
          <div
            className={`z-10 px-2.5 py-2 rounded-xl bg-[#121317] text-white font-['JetBrains_Mono'] text-[9.5px] font-medium shadow-sm transition-transform duration-300 ${
              isActive ? "scale-105" : ""
            }`}
          >
            Arch
            <br />
            Scope
          </div>
        </div>
      )}

      {stepNum === "03" && (
        <div
          className={`w-full h-full rounded-xl bg-white border border-[rgba(18,19,23,0.09)] shadow-xs flex flex-col overflow-hidden transition-transform duration-300 ${
            isActive ? "-translate-y-0.5" : ""
          }`}
        >
          <div className="h-5 px-2.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.07)] flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]/75" />
              <span className="w-1.5 h-1.5 rounded-full bg-black/15" />
              <span className="w-1.5 h-1.5 rounded-full bg-black/15" />
            </div>
            <span
              className="font-['JetBrains_Mono'] text-[8.5px] font-semibold uppercase tracking-wider px-1.5 py-0.2 rounded bg-white border border-black/10"
              style={{ color: accentHex }}
            >
              Live Blueprint
            </span>
          </div>
          <div className="flex-1 p-2.5 grid grid-cols-12 gap-2">
            <div className="col-span-3 rounded-lg bg-[#F8F9FC] p-1.5 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-[#121317]/15" />
              <div className="h-1.5 w-3/4 rounded bg-[#121317]/10" />
              <div className="h-1.5 w-4/5 rounded bg-[#121317]/10" />
            </div>
            <div className="col-span-9 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-6 rounded-md bg-[#F8F9FC] border border-black/5 px-1.5 flex items-center">
                  <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: accentHex }} />
                </div>
                <div className="h-6 rounded-md bg-[#F8F9FC] border border-black/5 px-1.5 flex items-center">
                  <span className="h-1.5 w-6 rounded-full bg-emerald-500/70" />
                </div>
              </div>
              <div className="flex-1 rounded-md bg-[#F8F9FC] border border-black/5 p-1.5 flex items-end gap-1">
                {[38, 62, 50, 84, 72, 94].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-xs"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i >= 4 ? accentHex : "rgba(18,19,23,0.14)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {stepNum === "04" && (
        <div
          className={`w-full h-full rounded-xl bg-white border border-[rgba(18,19,23,0.09)] shadow-xs p-2.5 flex flex-col justify-between transition-transform duration-300 ${
            isActive ? "-translate-y-0.5" : ""
          }`}
        >
          <div className="space-y-1.5">
            {[
              { code: "M1", label: "Scope & Schema", ok: true },
              { code: "M2", label: "Build Sprint", ok: true },
              { code: "M3", label: "Launch & Code IP", ok: true },
            ].map((row) => (
              <div
                key={row.code}
                className="flex items-center justify-between text-[9.5px] font-['JetBrains_Mono'] bg-[#F8F9FC] rounded-md px-2 py-1"
              >
                <span className="text-[#121317] font-medium">
                  {row.code} · {row.label}
                </span>
                <span className="text-emerald-600 font-bold">✓</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-1 pt-1">
            <span className="font-['JetBrains_Mono'] text-[8.5px] text-[#6B7280]">MoMo · Card</span>
            <span className="font-['JetBrains_Mono'] text-[8.5px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              100% Owned IP
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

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
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                {eyebrow}
              </span>
            </div>
            <h2 className="arch-display-lg text-[#121317]">
              {title}
            </h2>
          </div>

          <p className="text-xs font-['JetBrains_Mono'] text-[#6B7280] tracking-wide">
            Kampala &amp; Mukono · Local &amp; Remote Teams
          </p>
        </ScrollReveal>

        {/* Interactive Architectural Onboarding Track */}
        <div className="relative">
          <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEFAULT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeIdx === idx;
              return (
                <ScrollStaggerItem key={step.num}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group h-full w-full text-left relative rounded-[24px] border p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] cursor-pointer ${
                      isActive
                        ? "bg-white border-[rgba(18,19,23,0.18)] -translate-y-0.5 shadow-[0_12px_32px_rgba(18,19,23,0.06)]"
                        : surface === "whisper"
                          ? "bg-white/80 border-[rgba(18,19,23,0.08)] hover:bg-white hover:border-[rgba(18,19,23,0.16)]"
                          : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] hover:bg-white hover:border-[rgba(18,19,23,0.16)]"
                    }`}
                  >
                    <div>
                      {/* Self-explanatory Micro-UI / SVG Vignette */}
                      <StepIllustration
                        stepNum={step.num}
                        accentHex={theme.accentHex}
                        softBgHex={theme.softBgHex}
                        isActive={isActive}
                      />

                      {/* Step number + icon */}
                      <div className="flex items-center justify-between gap-3 mb-3.5">
                        <span
                          className="font-['JetBrains_Mono'] text-sm font-semibold tracking-tight transition-colors duration-300"
                          style={{ color: isActive ? theme.accentDarkHex : "#6B7280" }}
                        >
                          {step.num}
                        </span>
                        <Icon
                          size={19}
                          strokeWidth={1.65}
                          style={{ color: isActive ? theme.accentHex : "#45474D" }}
                          className="transition-colors duration-300"
                          aria-hidden="true"
                        />
                      </div>

                      <div
                        className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] mb-1.5"
                        style={{ color: isActive ? theme.accentDarkHex : "#6B7280" }}
                      >
                        {step.pill}
                      </div>

                      <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#121317] mb-2 leading-snug">
                        {step.title}
                      </h3>

                      <p className="text-sm text-[#45474D] leading-relaxed mb-5">{step.desc}</p>
                    </div>

                    <div className="pt-3.5 border-t border-[rgba(18,19,23,0.07)] flex items-center justify-between gap-2 w-full">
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
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGroup>
        </div>
      </div>
    </section>
  );
}
