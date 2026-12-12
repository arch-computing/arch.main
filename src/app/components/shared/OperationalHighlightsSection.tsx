import { ShieldCheck, Layers, KeyRound, CheckCircle2 } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { MobileSnapDots, useMobileSnapCarousel } from "./InteractiveFeatureCards";

interface HighlightItem {
  eyebrow: string;
  title: string;
  desc: string;
  proof: string;
}

const HIGHLIGHTS_BY_THEME: Partial<Record<DomainThemeKey, HighlightItem[]>> = {
  data: [
    {
      eyebrow: "RELATIONAL INTEGRITY",
      title: "Zero orphaned records or broken sheet links",
      desc: "Every learner, cohort, stock SKU, and payment reference is bound by strict foreign keys and unique constraints.",
      proof: "Proven across 1,600+ live marks records",
    },
    {
      eyebrow: "ROLE ISOLATION",
      title: "Engine-enforced Row-Level Security",
      desc: "Teachers, cashiers, and reception staff only read and write rows permitted by their authenticated database role.",
      proof: "PostgreSQL RLS verified per role",
    },
    {
      eyebrow: "ACCOUNT OWNERSHIP",
      title: "Migrations & schema docs belong to you",
      desc: "Your database sits under your organization's control with automated snapshots and full SQL source transfer.",
      proof: "100% Schema & Source Code handover",
    },
  ],
  design: [
    {
      eyebrow: "TASK CLARITY",
      title: "Designed for real operators on phones & laptops",
      desc: "Clear contrast ratios, readable type sizes, and 390px mobile-first layouts built for everyday operational speed.",
      proof: "Tested at 390px, 768px & 1440px",
    },
    {
      eyebrow: "CODE FIDELITY",
      title: "Tokens that map cleanly into CSS & React",
      desc: "No awkward developer handoff gaps — surface colors, spacing scales, and pill states follow buildable system tokens.",
      proof: "Zero agency translation drift",
    },
    {
      eyebrow: "EDITABLE IP",
      title: "Full editable source files transferred to you",
      desc: "Upon completion of full payment, every component file, SVG brand mark, and guideline deck is handed over directly.",
      proof: "100% Design Files ownership",
    },
  ],
  ngo: [
    {
      eyebrow: "FIELD RESILIENCE",
      title: "Offline IndexedDB queuing in low-signal zones",
      desc: "Enumerators and district officers record beneficiary visits offline without losing entries when mobile data drops.",
      proof: "Deterministic idempotent sync",
    },
    {
      eyebrow: "DONOR ACCOUNTABILITY",
      title: "Timestamped grant & disbursement audit logs",
      desc: "Every edit, approval, and district roll-up preserves clean operator history ready for donor review.",
      proof: "Append-only operational trail",
    },
    {
      eyebrow: "FLEXIBLE HANDOVER",
      title: "Pay by milestone & own your platform",
      desc: "Milestone billing via Mobile Money (MTN MoMo / Airtel) or Card with complete Source Code transferred on completion.",
      proof: "Zero recurring license lock-in",
    },
  ],
};

const DEFAULT_HIGHLIGHTS: HighlightItem[] = [
  {
    eyebrow: "PRODUCTION BENCHMARK",
    title: "Built with 3 years of Ugandan software craft",
    desc: "Our team ships focused operational platforms built for real connectivity constraints and Mobile Money accountability.",
    proof: "Smart Report Engine live · 207 learners",
  },
  {
    eyebrow: "MILESTONE TRANSPARENCY",
    title: "Review working software before paying next stage",
    desc: "Written requirements upfront, staging previews every sprint, and Mobile Money (MTN / Airtel) or Card milestone rails.",
    proof: "Structured client sign-off gates",
  },
  {
    eyebrow: "FULL IP OWNERSHIP",
    title: "Source Code & Design Files are yours on payment",
    desc: "Clean repositories, migration scripts, and staff walkthroughs handed over with zero proprietary agency lock-in.",
    proof: "100% Client IP transfer",
  },
];

export function OperationalHighlightsSection({
  themeKey = "brand",
  surface = "whisper",
}: {
  themeKey?: DomainThemeKey;
  surface?: "white" | "whisper";
}) {
  const theme = getDomainTheme(themeKey);
  const items = HIGHLIGHTS_BY_THEME[themeKey] ?? DEFAULT_HIGHLIGHTS;
  const icons = [ShieldCheck, Layers, KeyRound];
  const { trackRef, activeIndex, onScroll, scrollToIndex } = useMobileSnapCarousel(items.length);

  return (
    <section
      className={`py-12 md:py-24 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="max-w-2xl mb-7 md:mb-10">
          <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
            <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              VERIFIED ENGINEERING STANDARDS
            </span>
          </div>
          <h2 className="text-[clamp(1.55rem,5.5vw,2.375rem)] md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
            Built to hold up in daily operations
          </h2>
        </div>

        <div tabIndex={0}
          ref={trackRef}
          onScroll={onScroll}
          className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className={`w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none rounded-2xl border border-[rgba(18,19,23,0.08)] p-5 sm:p-7 flex flex-col justify-between ${
                  surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                    <span
                      className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {item.eyebrow}
                    </span>
                    <Icon size={20} strokeWidth={1.6} style={{ color: theme.accentHex }} />
                  </div>
                  <h3 className="text-[17px] sm:text-lg font-medium text-[#121317] mb-2">{item.title}</h3>
                  <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed mb-4 sm:mb-5">{item.desc}</p>
                </div>

                <div className="pt-3.5 sm:pt-4 border-t border-[rgba(18,19,23,0.07)] flex items-center gap-2 text-xs font-medium text-[#121317]">
                  <CheckCircle2 size={14} style={{ color: theme.accentHex }} className="shrink-0" />
                  <span>{item.proof}</span>
                </div>
              </div>
            );
          })}
        </div>

        <MobileSnapDots
          count={items.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          accentHex={theme.accentHex}
          label="Engineering standards carousel"
        />
      </div>
    </section>
  );
}
