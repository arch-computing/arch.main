import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

interface NextStep {
  num: string;
  pill: string;
  title: string;
  desc: string;
  illustration: "clock" | "meeting" | "preview" | "proposal";
}

const DEFAULT_STEPS: NextStep[] = [
  {
    num: "01",
    pill: "Direct reply",
    title: "We respond to your enquiry",
    desc: "Reach out by WhatsApp, form, or email — a few lines on what you are trying to streamline or launch is enough to get started.",
    illustration: "clock",
  },
  {
    num: "02",
    pill: "Discovery call",
    title: "We understand your workflows",
    desc: "In a focused conversation we map your users, manual bottlenecks, integrations, timeline, and budget so the architecture fits your real operation.",
    illustration: "meeting",
  },
  {
    num: "03",
    pill: "Scope & walkthrough",
    title: "You see the blueprint first",
    desc: "We share a clear scope breakdown and workflow walkthrough — or show relevant production modules we have already shipped — before you commit.",
    illustration: "preview",
  },
  {
    num: "04",
    pill: "Clear milestones",
    title: "We share a tailored proposal",
    desc: "Transparent scope, clear milestone dates, and Mobile Money (MTN MoMo / Airtel Money) or Card payment terms with zero hidden costs.",
    illustration: "proposal",
  },
];

function StepIllustration({
  type,
  accentHex,
  softBgHex,
  softBorderRgba,
}: {
  type: NextStep["illustration"];
  accentHex: string;
  softBgHex: string;
  softBorderRgba: string;
}) {
  if (type === "clock") {
    return (
      <svg viewBox="0 0 180 96" className="w-40 h-24" fill="none" aria-hidden="true">
        <rect x="26" y="54" width="38" height="16" rx="8" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.16" />
        <line x1="36" y1="62" x2="54" y2="62" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="90" cy="48" r="28" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.22" strokeWidth="1.5" />
        <path d="M90 32V48L101 55" stroke="#121317" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="114" y="18" width="44" height="20" rx="10" fill={accentHex} />
        <text x="136" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          DIRECT
        </text>
      </svg>
    );
  }
  if (type === "meeting") {
    return (
      <svg viewBox="0 0 180 96" className="w-40 h-24" fill="none" aria-hidden="true">
        <rect x="64" y="16" width="52" height="22" rx="10" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.16" />
        <line x1="75" y1="25" x2="105" y2="25" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
        <line x1="75" y1="31" x2="96" y2="31" stroke="#121317" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        <circle cx="62" cy="54" r="10" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M44 80C44 70 52 65 62 65C72 65 80 70 80 80" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="118" cy="54" r="10" fill="#FFFFFF" stroke={accentHex} strokeWidth="1.5" />
        <path d="M100 80C100 70 108 65 118 65C128 65 136 70 136 80" fill="#FFFFFF" stroke={accentHex} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="34" y1="81" x2="146" y2="81" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "preview") {
    return (
      <svg viewBox="0 0 180 96" className="w-40 h-24" fill="none" aria-hidden="true">
        <rect x="34" y="16" width="112" height="64" rx="10" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.18" strokeWidth="1.5" />
        <line x1="34" y1="30" x2="146" y2="30" stroke="#121317" strokeOpacity="0.1" />
        <circle cx="44" cy="23" r="2.2" fill={accentHex} />
        <circle cx="52" cy="23" r="2.2" fill="#121317" fillOpacity="0.22" />
        <circle cx="60" cy="23" r="2.2" fill="#121317" fillOpacity="0.22" />
        <rect x="46" y="38" width="48" height="30" rx="6" fill={softBgHex} stroke={softBorderRgba} />
        <path d="M66 47L77 53L66 59V47Z" fill={accentHex} />
        <line x1="104" y1="43" x2="134" y2="43" stroke="#121317" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="104" y1="53" x2="128" y2="53" stroke="#121317" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
        <rect x="106" y="64" width="44" height="20" rx="10" fill="#121317" />
        <text x="128" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          LIVE
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 96" className="w-40 h-24" fill="none" aria-hidden="true">
      <circle cx="48" cy="40" r="10" fill="#FFFFFF" stroke={accentHex} strokeWidth="1.5" />
      <path d="M44 40L47 43L53 37" stroke={accentHex} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="64" y="14" width="60" height="68" rx="8" fill="#FFFFFF" stroke="#121317" strokeOpacity="0.18" strokeWidth="1.5" />
      <line x1="74" y1="26" x2="112" y2="26" stroke="#121317" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="74" y1="36" x2="106" y2="36" stroke="#121317" strokeOpacity="0.15" strokeWidth="2" strokeLinecap="round" />
      <line x1="74" y1="45" x2="114" y2="45" stroke="#121317" strokeOpacity="0.15" strokeWidth="2" strokeLinecap="round" />
      <rect x="74" y="56" width="22" height="14" rx="4" fill={softBgHex} stroke={softBorderRgba} />
      <path d="M80 63L83 66L89 60" stroke={accentHex} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="128" cy="66" r="14" fill={accentHex} />
      <text x="128" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        UGX
      </text>
    </svg>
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

  return (
    <section
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEFAULT_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col"
            >
              <div
                className="relative px-5 pt-7 pb-5 flex items-center justify-center border-b border-[rgba(18,19,23,0.06)]"
                style={{ backgroundColor: theme.softBgHex }}
              >
                <span
                  className="absolute top-3.5 left-4 font-['JetBrains_Mono'] text-xs font-medium"
                  style={{ color: theme.accentDarkHex }}
                >
                  {step.num}
                </span>
                <StepIllustration
                  type={step.illustration}
                  accentHex={theme.accentHex}
                  softBgHex={theme.softBgHex}
                  softBorderRgba={theme.softBorderRgba}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <span
                  className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-medium mb-3.5"
                  style={{
                    backgroundColor: theme.softBgHex,
                    color: theme.accentDarkHex,
                  }}
                >
                  {step.pill}
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[#121317] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#45474D] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-['JetBrains_Mono'] text-[#6B7280] tracking-wide">
          Direct founder-led engineering · Kampala &amp; Mukono, Uganda · Serving local &amp; remote teams
        </p>
      </div>
    </section>
  );
}
