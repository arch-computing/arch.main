import { Check } from "lucide-react";

interface PipelineStage {
  num: string;
  title: string;
  highlight?: boolean;
  bullets: string[];
  gateLabel: string;
}

const DEFAULT_STAGES: PipelineStage[] = [
  {
    num: "01",
    title: "Discover",
    bullets: [
      "Requirement workshops",
      "Workflow & user mapping",
      "Scope & constraint review",
      "Clear architecture brief",
    ],
    gateLabel: "Scope signed off",
  },
  {
    num: "02",
    title: "Design",
    bullets: [
      "Clickable UX prototypes",
      "Clean UI & design tokens",
      "Database & role model",
      "Feedback iterations",
    ],
    gateLabel: "UX approved",
  },
  {
    num: "03",
    title: "Build",
    bullets: [
      "Focused build sprints",
      "Clean, typed engineering",
      "Live staging previews",
      "Iterative refinements",
    ],
    gateLabel: "Build reviewed",
  },
  {
    num: "04",
    title: "Secure & Test",
    highlight: true,
    bullets: [
      "Mobile & desktop QA",
      "Access & role checks",
      "Offline & speed validation",
      "Real-user acceptance",
    ],
    gateLabel: "QA signed off",
  },
  {
    num: "05",
    title: "Deploy",
    bullets: [
      "Production environment",
      "Custom domain & SSL",
      "Monitoring & backups",
      "Go-live checklist",
    ],
    gateLabel: "Go-live approved",
  },
  {
    num: "06",
    title: "Handover",
    bullets: [
      "Team & staff training",
      "System walkthroughs",
      "Source code handover",
      "Design files transferred",
    ],
    gateLabel: "Handover signed",
  },
  {
    num: "07",
    title: "Support",
    bullets: [
      "Post-launch adjustments",
      "Direct engineering access",
      "Security & dependency updates",
      "Planned enhancements",
    ],
    gateLabel: "Support active",
  },
];

const CADENCE_CARDS = [
  {
    num: "01",
    title: "Progress updates",
    accent: true,
    kicker: "REGULAR WORKING DAYS",
    bullets: [
      "What was built and tested",
      "What is scheduled next",
      "Any decisions needed from your team",
      "Direct links to staging previews",
    ],
  },
  {
    num: "02",
    title: "Weekly review",
    accent: false,
    kicker: "SCHEDULED CHECK-IN IN YOUR HOURS",
    bullets: [
      "Completed features walked through live",
      "Progress measured against milestones",
      "Feedback captured straight into the build",
      "Priorities confirmed for the week ahead",
    ],
  },
  {
    num: "03",
    title: "Milestone sign-off",
    accent: false,
    kicker: "AT EACH AGREED MILESTONE",
    bullets: [
      "Working software verified on real data",
      "Mobile and desktop checklists passed",
      "Clear deliverable summary shared",
      "Written approval before next payment",
    ],
  },
];

export interface DeliveryPipelineProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  id?: string;
  surface?: "white" | "whisper";
}

export function DeliveryPipelineSection({
  eyebrow = "HOW WE WORK",
  title = "How we deliver your software",
  subtitle = "Every Arch Computing project follows the same staged, quality-gated process — shaped around your requirements. You see working software early and confirm each milestone as we ship.",
  id = "how-we-deliver",
  surface = "whisper",
}: DeliveryPipelineProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-4">
            {title}
          </h2>
          <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
            {subtitle}
          </p>
        </div>

        {/* 7-Stage Pipeline — horizontal snap on mobile/tablet, clean 7 columns on desktop */}
        <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto pb-2 lg:pb-0 snap-x snap-mandatory hide-scrollbar">
          {DEFAULT_STAGES.map((stage) => (
            <div
              key={stage.num}
              className="min-w-[230px] sm:min-w-[240px] lg:min-w-0 snap-start flex flex-col justify-between bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] overflow-hidden"
            >
              <div>
                {/* Dark / Arch-Orange Top Cap */}
                <div
                  className={`px-4 py-3 ${
                    stage.highlight
                      ? "bg-[#CD5E33] text-white"
                      : "bg-[#121317] text-white"
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[13px] font-medium tracking-tight">
                    <span className="font-['JetBrains_Mono'] text-[11px] opacity-75">
                      {stage.num}
                    </span>
                    <span className="truncate">{stage.title}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="p-4 space-y-2.5">
                  {stage.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-[12.5px] leading-[1.45] text-[#45474D] pb-2 border-b border-[rgba(18,19,23,0.05)] last:border-b-0 last:pb-0"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gate Pill */}
              <div className="px-3.5 pb-3.5 pt-1">
                <div className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[#121317] text-[11.5px] font-medium text-center leading-tight">
                  <Check size={12} className="text-[#CD5E33] shrink-0" strokeWidth={2.5} />
                  <span>{stage.gateLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Guarantee Callout Pill */}
        <div className="mt-5 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] px-5 py-3.5 flex items-center justify-center gap-2 text-center text-sm font-medium text-[#121317]">
          <Check size={15} className="text-[#CD5E33] shrink-0" strokeWidth={2.5} />
          <span>
            Client sign-off at every milestone — you review the working result before releasing the next payment.
          </span>
        </div>

        {/* Communication Cadence Sub-section */}
        <div className="mt-14 md:mt-16">
          <div className="max-w-2xl mb-8">
            <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
              You always know what was built — and what happens next
            </h3>
            <p className="text-sm md:text-[15.5px] text-[#45474D] leading-relaxed">
              Clear written updates, live staging links, and structured milestone reviews so there are never surprises at launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CADENCE_CARDS.map((card) => (
              <div
                key={card.num}
                className="bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col"
              >
                <div
                  className={`px-5 py-3.5 flex items-center gap-2 text-white ${
                    card.accent ? "bg-[#CD5E33]" : "bg-[#121317]"
                  }`}
                >
                  <span className="font-['JetBrains_Mono'] text-xs opacity-75">
                    {card.num}
                  </span>
                  <span className="text-[15px] font-medium tracking-tight">
                    {card.title}
                  </span>
                </div>

                <div className="p-5 flex-1">
                  <div className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#CD5E33] mb-3.5">
                    {card.kicker}
                  </div>
                  <ul className="space-y-2.5">
                    {card.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#45474D]">
                        <Check size={14} className="text-[#CD5E33] mt-0.5 shrink-0" strokeWidth={2.2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
