import { CreditCard, ShieldCheck, Layers, LifeBuoy, CheckCircle2, Mail, Phone } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";
import { useContextualContactLinks } from "../../utils/contactLinks";
import { PaymentRailsStrip, WhatsAppIcon } from "./ChannelBrandIcons";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./ScrollMotion";

const PILLARS = [
  {
    icon: CreditCard,
    eyebrow: "PAYMENT TERMS",
    shortBadge: "MoMo & Card",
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
    shortBadge: "100% IP Yours",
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
    shortBadge: "1–4 Wk Sprints",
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
    shortBadge: "Direct Support",
    title: "Structured handover & ongoing support",
    desc: "Going live is when your staff start relying on the system every day. We stay available to onboard users, refine workflows, and add capabilities.",
    points: [
      "Role-based walkthroughs for admins and staff",
      "Direct WhatsApp & email engineering communication",
      "Optional maintenance & new feature sprints as you grow",
    ],
  },
];

const TRUST_MICRO_BADGES = [
  { k: "PAYMENT RAILS", v: "MTN MoMo · Airtel · Card" },
  { k: "OWNERSHIP", v: "100% Code & Design Files" },
  { k: "CADENCE", v: "1–4 Week Written Sprints" },
  { k: "HANDOVER", v: "Staff Training & Support" },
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
      className={`py-10 md:py-16 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 md:mb-7">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                COMMERCIAL CLARITY
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,4.4vw,2.5rem)] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317] mb-1.5">
              Straightforward terms, full ownership.
            </h2>
            <p className="text-[14.5px] md:text-[16px] text-[#45474D] leading-[1.55]">
              Hiring an engineering partner shouldn’t feel like a gamble. Here is exactly how payments, timelines, and handover work at Arch Computing.
            </p>
          </div>
        </ScrollReveal>

        {/* Mobile 2-Column Trust Micro-Badges (<640px) */}
        <ScrollStaggerGroup className="grid grid-cols-2 gap-2.5 mb-5 sm:hidden">
          {TRUST_MICRO_BADGES.map((badge) => (
            <ScrollStaggerItem
              key={badge.k}
              className={`rounded-2xl border border-[rgba(18,19,23,0.08)] p-3.5 ${
                surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
              }`}
            >
              <div
                className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.12em] mb-1"
                style={{ color: theme.accentDarkHex }}
              >
                {badge.k}
              </div>
              <div className="text-[13px] font-medium text-[#121317] leading-snug">{badge.v}</div>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>

        {/* Pillars Grid — Horizontal Touch-Snap on Mobile (<768px), 4-Col Crisp Strip on lg:+ */}
        <ScrollStaggerGroup className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 sm:gap-4 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollStaggerItem
                key={pillar.eyebrow}
                className={`w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink rounded-2xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 flex flex-col justify-between ${
                  surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                    <span
                      className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em]"
                      style={{ color: theme.accentDarkHex }}
                    >
                      {pillar.eyebrow}
                    </span>
                    <Icon size={18} strokeWidth={1.6} style={{ color: theme.accentHex }} className="shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="text-[17px] sm:text-[18px] font-[500] tracking-[-0.02em] text-[#121317] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] text-[#45474D] leading-[1.5] mb-3">
                    {pillar.desc}
                  </p>
                </div>

                <div>
                  <ul className="space-y-1.5 pt-3 border-t border-[rgba(18,19,23,0.07)]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[12.5px] text-[#121317]">
                        <CheckCircle2 size={14} style={{ color: theme.accentHex }} className="shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {idx === 0 && (
                    <div className="mt-3 pt-2.5 border-t border-[rgba(18,19,23,0.06)]">
                      <PaymentRailsStrip compact />
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="mt-3 pt-2.5 border-t border-[rgba(18,19,23,0.06)] flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#45474D]">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message Arch Computing on WhatsApp about ${contextTopic}`}
                        className="min-h-[44px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] active:scale-[0.97] transition-all"
                      >
                        <WhatsAppIcon size={13} />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={phoneHref}
                        aria-label={`Call Arch Computing at ${phoneDisplay}`}
                        className="min-h-[44px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] active:scale-[0.97] transition-all"
                      >
                        <Phone size={12} className="text-[#121317]" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={mailtoHref}
                        aria-label={`Email Arch Computing about ${contextTopic}`}
                        className="min-h-[44px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF6F3] ring-1 ring-inset ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] active:scale-[0.97] transition-all"
                      >
                        <Mail size={12} className="text-[#CD5E33]" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    </div>
                  )}
                </div>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStaggerGroup>

        {/* Transparent Milestone Schedule — Compact Bar */}
        <ScrollReveal
          y={20}
          className={`mt-4 sm:mt-5 rounded-2xl border border-[rgba(18,19,23,0.08)] overflow-hidden ${
            surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
          }`}
        >
          <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-b border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em]"
                style={{ color: theme.accentDarkHex }}
              >
                EXAMPLE MILESTONE PLAN
              </span>
              <span className="text-sm font-medium text-[#121317]">
                How payments align with working software
              </span>
            </div>
            <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
              Mobile Money &amp; Card accepted
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 p-3 sm:p-4">
            {EXAMPLE_MILESTONES.map((m) => (
              <div
                key={m.stage}
                className="rounded-xl border border-[rgba(18,19,23,0.07)] bg-[#F8F9FC]/70 p-3 flex flex-col justify-between gap-1"
              >
                <div className="md:col-span-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                  <span
                    className="font-['JetBrains_Mono'] text-xs font-medium w-6 shrink-0"
                    style={{ color: theme.accentHex }}
                  >
                    {m.stage}
                  </span>
                  <span className="text-[13px] sm:text-sm font-medium text-[#121317] leading-snug">{m.milestone}</span>
                </div>
                <div className="md:col-span-8 text-[12px] sm:text-sm text-[#45474D] leading-snug sm:leading-relaxed">{m.acceptance}</div>
              </div>
            ))}
          </div>

          <div
            className="px-4 sm:px-6 md:px-8 py-3 sm:py-3.5 border-t text-[11.5px] sm:text-xs text-[#45474D]"
            style={{
              backgroundColor: theme.softBgHex,
              borderColor: theme.softBorderRgba,
            }}
          >
            Exact milestone splits and schedule are tailored in writing to your project scope (2–4 weeks standard; 1–2 weeks automation).
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
