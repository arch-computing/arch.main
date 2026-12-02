import { CreditCard, ShieldCheck, Layers, LifeBuoy, CheckCircle2, Mail, Phone } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { useContextualContactLinks } from "../../utils/contactLinks";
import { PaymentRailsStrip, WhatsAppIcon } from "./ChannelBrandIcons";

const PILLARS = [
  {
    icon: CreditCard,
    eyebrow: "PAYMENT TERMS",
    title: "Pay by milestone — Mobile Money or Card",
    desc: "Every build is broken into clear milestones agreed in writing upfront. You review working progress before releasing the next stage.",
    points: [
      "MTN MoMo, Airtel Money & Card accepted",
      "Milestone-tied approvals with zero surprise fees",
      "Transparent scope agreed before work begins",
    ],
  },
  {
    icon: ShieldCheck,
    eyebrow: "SOURCE CODE & DESIGN OWNERSHIP",
    title: "Your system belongs to you — zero lock-in",
    desc: "We never hold client infrastructure hostage behind proprietary retainers. Once full payment is complete, everything we built for you is handed over.",
    points: [
      "Complete Source Code handed over after full payment",
      "All Design Files handed over after full payment",
      "Freedom to host, extend, and operate independently",
    ],
  },
  {
    icon: Layers,
    eyebrow: "ENGAGEMENT MODELS",
    title: "Built at the pace your operation needs",
    desc: "Whether you need one critical workflow automated next week or a full custom system built for your team, scopes stay lean and focused.",
    points: [
      "1–2 weeks for focused automation & AI sprints",
      "2–4 weeks for standard web, portal & software builds",
      "Fixed-scope delivery or ongoing engineering support",
    ],
  },
  {
    icon: LifeBuoy,
    eyebrow: "POST-LAUNCH CONTINUITY",
    title: "Structured handover & ongoing support",
    desc: "Going live is when your staff start relying on the system every day. We stay available to onboard users, refine workflows, and add capabilities.",
    points: [
      "Role-based walkthroughs for admins and staff",
      "Direct WhatsApp & email engineering communication",
      "Optional maintenance & new feature sprints as you grow",
    ],
  },
];

const EXAMPLE_MILESTONES = [
  {
    stage: "01",
    milestone: "Kick-off & Written Scope Sign-Off",
    acceptance: "Workflow map, feature list, and delivery calendar agreed in writing before engineering starts.",
  },
  {
    stage: "02",
    milestone: "UX Prototypes & Data Schema",
    acceptance: "Screen layouts and core database structure reviewed and confirmed with your team.",
  },
  {
    stage: "03",
    milestone: "Working System in Staging",
    acceptance: "Live staging build tested on real operational data across desktop and mobile phones.",
  },
  {
    stage: "04",
    milestone: "Production Launch & Full Handover",
    acceptance: "Live deployment, staff training walkthroughs, and Source Code & Design Files handed over on final payment.",
  },
];

export function CommercialTrustSection({
  surface = "white",
  themeKey = "brand",
}: {
  surface?: "white" | "whisper";
  themeKey?: DomainThemeKey;
}) {
  const theme = getDomainTheme(themeKey);
  const { whatsappHref, mailtoHref, phoneHref, phoneDisplay, contextTopic } =
    useContextualContactLinks();

  return (
    <section
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              COMMERCIAL CLARITY
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-4">
            Straightforward terms, full ownership.
          </h2>
          <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
            Hiring an engineering partner shouldn’t feel like a gamble. Here is exactly how payments, timelines, and handover work at Arch Computing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.eyebrow}
                className={`rounded-3xl border border-[rgba(18,19,23,0.08)] p-7 md:p-9 flex flex-col justify-between ${
                  surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em]"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {pillar.eyebrow}
                    </span>
                    <Icon size={22} strokeWidth={1.6} style={{ color: theme.accentHex }} aria-hidden="true" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] text-[#45474D] leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                </div>

                <div>
                  <ul className="space-y-2.5 pt-5 border-t border-[rgba(18,19,23,0.07)]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#121317]">
                        <CheckCircle2 size={16} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {idx === 0 && (
                    <div className="mt-4 pt-3.5 border-t border-[rgba(18,19,23,0.06)]">
                      <PaymentRailsStrip compact />
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="mt-4 pt-3.5 border-t border-[rgba(18,19,23,0.06)] flex flex-wrap items-center gap-2 text-xs font-medium text-[#45474D]">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message Arch Computing on WhatsApp about ${contextTopic}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] transition-all"
                      >
                        <WhatsAppIcon size={14} />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={phoneHref}
                        aria-label={`Call Arch Computing at ${phoneDisplay}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] transition-all"
                      >
                        <Phone size={12.5} className="text-[#121317]" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={mailtoHref}
                        aria-label={`Email Arch Computing about ${contextTopic}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] transition-all"
                      >
                        <Mail size={13} className="text-[#CD5E33]" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Example Milestone Schedule (Hurain-inspired payment clarity) */}
        <div
          className={`mt-8 rounded-3xl border border-[rgba(18,19,23,0.08)] overflow-hidden ${
            surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
          }`}
        >
          <div className="px-6 md:px-8 py-5 border-b border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div
                className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em]"
                style={{ color: theme.accentDarkHex }}
              >
                EXAMPLE MILESTONE PLAN
              </div>
              <h3 className="text-lg font-medium text-[#121317] mt-0.5">
                How payments align with working software
              </h3>
            </div>
            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
              Mobile Money &amp; Card accepted
            </span>
          </div>

          <div className="divide-y divide-[rgba(18,19,23,0.07)]">
            {EXAMPLE_MILESTONES.map((m) => (
              <div
                key={m.stage}
                className="px-6 md:px-8 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start md:items-center"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <span
                    className="font-['JetBrains_Mono'] text-xs font-medium w-6 shrink-0"
                    style={{ color: theme.accentHex }}
                  >
                    {m.stage}
                  </span>
                  <span className="text-sm font-medium text-[#121317]">{m.milestone}</span>
                </div>
                <div className="md:col-span-8 text-sm text-[#45474D]">{m.acceptance}</div>
              </div>
            ))}
          </div>

          <div
            className="px-6 md:px-8 py-3.5 border-t text-xs text-[#45474D]"
            style={{
              backgroundColor: theme.softBgHex,
              borderColor: theme.softBorderRgba,
            }}
          >
            Exact milestone splits and schedule are tailored in writing to your project scope (2–4 weeks standard; 1–2 weeks automation).
          </div>
        </div>
      </div>
    </section>
  );
}
