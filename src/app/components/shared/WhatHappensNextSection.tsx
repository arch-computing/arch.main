import { useCallback, useRef, useState } from "react";
import { Compass, FileCheck2, Layers, MessageSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { ScrollReveal } from "./ScrollMotion";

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
    pill: "1–2h Same-Day Reply",
    title: "We respond to your enquiry",
    desc: "Reach out by WhatsApp, form, or email — a few lines on what you are streamlining or launching gets an engineering reply in 1–2 hours (Uganda EAT).",
    outputLabel: "WhatsApp · Form · Direct email",
    icon: MessageSquare,
  },
  {
    num: "02",
    pill: "Discovery & NDA",
    title: "We map workflows & protect IP",
    desc: "In a focused conversation we align on roles, manual bottlenecks, MoMo/API integrations, and budget — with a mutual NDA signed immediately on request.",
    outputLabel: "Workflow map · NDA on request",
    icon: Compass,
  },
  {
    num: "03",
    pill: "48–72h Blueprint",
    title: "You inspect a working preview first",
    desc: "Within 48–72 hours we walk you through a tailored architecture blueprint and clickable sandbox so you see your product before committing.",
    outputLabel: "48–72h blueprint · Live preview",
    icon: Layers,
  },
  {
    num: "04",
    pill: "Written Milestones · 100% IP",
    title: "Clear milestones & full handover",
    desc: "Approved scope locks into written milestones paid via MTN MoMo, Airtel Money, or Card — culminating in 100% Source Code & Design file handover.",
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
      className="h-[120px] sm:h-[148px] w-full rounded-2xl border border-[rgba(18,19,23,0.08)] overflow-hidden relative mb-3.5 sm:mb-5 p-3 sm:p-4 flex items-center justify-center transition-colors duration-300"
      style={{ backgroundColor: isActive ? softBgHex : "#F5F3EE" }}
      aria-hidden="true"
    >
      {stepNum === "01" && (
        <svg viewBox="0 0 220 112" className="w-full h-full" fill="none">
          {/* Clean minimalist clock + message bubble vector */}
          <circle cx="84" cy="56" r="34" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="84" cy="56" r="28" stroke={accentHex} strokeOpacity={isActive ? "0.7" : "0.3"} strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M84 39V56L95 62" stroke="#121317" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="84" cy="56" r="3" fill={accentHex} />
          {/* Incoming reply speech pill */}
          <rect
            x="110"
            y="18"
            width="86"
            height="30"
            rx="15"
            fill="#121317"
            className="transition-transform duration-300"
            style={{ transform: isActive ? "translateY(-2px)" : "translateY(0)" }}
          />
          <text x="153" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            1–2h EAT
          </text>
          {/* Live online ping */}
          <rect x="116" y="64" width="76" height="22" rx="11" fill="#FFFFFF" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="130" cy="75" r="4" fill="#10B981" />
          <rect x="140" y="72.5" width="38" height="5" rx="2.5" fill="#121317" fillOpacity="0.22" />
        </svg>
      )}

      {stepNum === "02" && (
        <svg viewBox="0 0 220 112" className="w-full h-full" fill="none">
          {/* Two collaborating engineering + founder nodes bridged cleanly + NDA shield */}
          <circle cx="58" cy="48" r="14" fill="#FFFFFF" stroke={accentHex} strokeWidth="2" />
          <path d="M36 86C36 73.5 45.8 66 58 66C70.2 66 80 73.5 80 86" fill="#FFFFFF" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          <circle cx="162" cy="48" r="14" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.65" strokeWidth="2" />
          <path d="M140 86C140 73.5 149.8 66 162 66C174.2 66 184 73.5 184 86" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          {/* Connecting line + Mutual NDA Shield */}
          <path d="M78 48H142" stroke="#121317" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="4 4" />
          <g style={{ transform: isActive ? "scale(1.06)" : "scale(1)", transformOrigin: "110px 48px", transition: "transform 300ms ease" }}>
            <path d="M110 26L129 33.5V48.5C129 59.5 121 68.2 110 72C99 68.2 91 59.5 91 48.5V33.5L110 26Z" fill="#121317" />
            <text x="110" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NDA
            </text>
          </g>
        </svg>
      )}

      {stepNum === "03" && (
        <svg viewBox="0 0 220 112" className="w-full h-full" fill="none">
          {/* Clean interactive wireframe browser + Play preview + 48–72h badge */}
          <rect x="28" y="16" width="164" height="80" rx="12" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.14" strokeWidth="1.5" />
          <path d="M28 34H192" stroke="#121317" strokeOpacity="0.08" strokeWidth="1.5" />
          <circle cx="41" cy="25" r="2.8" fill={accentHex} />
          <circle cx="51" cy="25" r="2.8" fill="#121317" fillOpacity="0.2" />
          <circle cx="61" cy="25" r="2.8" fill="#121317" fillOpacity="0.2" />
          {/* Interactive play screen tile */}
          <rect x="42" y="45" width="48" height="38" rx="8" fill={accentHex} fillOpacity="0.12" stroke={accentHex} strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M62 56L75 64L62 72V56Z" fill={accentHex} />
          {/* Clean blueprint rows */}
          <rect x="100" y="49" width="76" height="6" rx="3" fill="#121317" fillOpacity="0.7" />
          <rect x="100" y="61" width="60" height="5" rx="2.5" fill="#121317" fillOpacity="0.2" />
          <rect x="100" y="72" width="46" height="5" rx="2.5" fill="#121317" fillOpacity="0.2" />
          {/* 48-72h pill */}
          <rect x="122" y="78" width="76" height="24" rx="12" fill="#121317" />
          <text x="160" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            48–72h
          </text>
        </svg>
      )}

      {stepNum === "04" && (
        <svg viewBox="0 0 220 112" className="w-full h-full" fill="none">
          {/* Milestone agreement sheet + emerald checkmarks + 100% IP circular seal */}
          <rect x="44" y="14" width="112" height="84" rx="12" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.14" strokeWidth="1.5" />
          <rect x="58" y="29" width="54" height="6" rx="3" fill="#121317" fillOpacity="0.75" />
          <rect x="58" y="47" width="68" height="5" rx="2.5" fill="#121317" fillOpacity="0.2" />
          <rect x="58" y="62" width="62" height="5" rx="2.5" fill="#121317" fillOpacity="0.2" />
          <rect x="58" y="77" width="48" height="5" rx="2.5" fill="#0F4D25" fillOpacity="0.5" />
          <circle cx="139" cy="49" r="6" fill="#DCFCE7" />
          <path d="M136 49L138 51L142 47" stroke="#0F4D25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="139" cy="64" r="6" fill="#DCFCE7" />
          <path d="M136 64L138 66L142 62" stroke="#0F4D25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* 100% IP Seal */}
          <g style={{ transform: isActive ? "translateY(-2px)" : "translateY(0)", transition: "transform 300ms ease" }}>
            <circle cx="164" cy="70" r="24" fill={accentHex} stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="164" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              100%
            </text>
            <text x="164" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              IP OWN
            </text>
          </g>
        </svg>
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || window.innerWidth >= 768) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const children = Array.from(el.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    setActiveIdx(best);
  }, []);

  const scrollToStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(DEFAULT_STEPS.length - 1, idx));
    setActiveIdx(clamped);
    const el = trackRef.current;
    if (!el || window.innerWidth >= 768) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      const left = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
      el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  };

  return (
    <section
      className={`py-10 md:py-16 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-6 md:mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3 md:mb-4">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,5.2vw,3.5rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-[#121317]">
              {title}
            </h2>
          </div>

          <p className="text-xs font-['JetBrains_Mono'] text-[#6B7280] tracking-wide">
            Kampala &amp; Mukono · Local &amp; Remote Teams
          </p>
        </ScrollReveal>

        {/* Interactive Architectural Onboarding Track */}
        <ScrollReveal y={20} className="relative">
          <div tabIndex={0}
            ref={trackRef}
            onScroll={handleScroll}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 md:gap-5 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth"
          >
            {DEFAULT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeIdx === idx;
              return (
                <div
                  key={step.num}
                  className="w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => scrollToStep(idx)}
                    className={`group h-full w-full text-left relative rounded-2xl sm:rounded-[24px] border p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer ${
                      isActive
                        ? "bg-white border-[rgba(18,19,23,0.18)] md:-translate-y-0.5 shadow-[0_12px_32px_rgba(18,19,23,0.06)]"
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
                      <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3.5">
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

                      <h3 className="text-[16.5px] sm:text-[17px] font-medium tracking-[-0.015em] text-[#121317] mb-1.5 sm:mb-2 leading-snug">
                        {step.title}
                      </h3>

                      <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed mb-4 sm:mb-5">{step.desc}</p>
                    </div>

                    <div className="pt-3 sm:pt-3.5 border-t border-[rgba(18,19,23,0.07)] flex items-center justify-between gap-2 w-full">
                      <span className="font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                        {step.outputLabel}
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0 transition-opacity duration-300"
                        style={{
                          backgroundColor: theme.accentHex,
                          opacity: isActive ? 1 : 0.25,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Mobile Progress Pills (<768px only) */}
          <div className="mt-2 flex md:hidden flex-col items-center gap-0.5">
            <div className="flex items-center justify-center" role="tablist" aria-label="Onboarding step progress">
              {DEFAULT_STEPS.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Step ${step.num}: ${step.title}`}
                    onClick={() => scrollToStep(idx)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-[0.94]"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        active ? "w-6" : "w-1.5 bg-[#121317]/20"
                      }`}
                      style={active ? { backgroundColor: theme.accentHex } : undefined}
                    />
                  </button>
                );
              })}
            </div>
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
              0{activeIdx + 1} / 0{DEFAULT_STEPS.length} · Swipe build steps →
            </span>
          </div>

          <p className="mt-5 md:mt-8 text-center font-['JetBrains_Mono'] text-[11px] sm:text-xs text-[#6B7280]">
            Operating on East Africa Time (EAT, UTC+3) · Mukono &amp; Kampala, Uganda · NDA available on request.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
