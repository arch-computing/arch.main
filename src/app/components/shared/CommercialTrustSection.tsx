import { CreditCard, ShieldCheck, Layers, LifeBuoy, CheckCircle2 } from "lucide-react";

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

export function CommercialTrustSection({ surface = "white" }: { surface?: "white" | "whisper" }) {
  return (
    <section
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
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
          {PILLARS.map((pillar) => {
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
                    <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33]">
                      {pillar.eyebrow}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317]">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] text-[#45474D] leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-5 border-t border-[rgba(18,19,23,0.07)]">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#121317]">
                      <CheckCircle2 size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
