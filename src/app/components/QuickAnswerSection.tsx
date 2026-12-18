import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";
import { DirectChannelPills, PaymentRailsStrip } from "./shared/ChannelBrandIcons";

const SNAPSHOT_STATS = [
  { value: "3 Years", label: "Engineering Experience", sub: "Production web & data systems" },
  { value: "2–4 Weeks", label: "Standard Delivery", sub: "1–2 weeks for AI automations" },
  { value: "207", label: "Learners Managed Live", sub: "19 active cohorts & 19 staff" },
  { value: "1,600+", label: "Records Processed", sub: "Verified live marks pipeline" },
];

export function QuickAnswerSection() {
  return (
    <section className="py-8 sm:py-10 md:py-16 lg:py-24 bg-white border-t border-[rgba(18,19,23,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-4 sm:space-y-6 lg:space-y-8">
        {/* Architectural Quick Answer Container */}
        <ScrollReveal>
          <div className="rounded-2xl sm:rounded-[24px] lg:rounded-[28px] bg-[#FAF6F3] border border-[rgba(205,94,51,0.18)] p-4 sm:p-6 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
              <div className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#B54D25]">
                QUICK ANSWER · WHAT ARCH COMPUTING DOES
              </div>
              <span className="hidden sm:inline font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#B54D25]">
                UGANDA &amp; REMOTE WORLDWIDE
              </span>
            </div>
            <p className="text-[14.5px] sm:text-[16px] md:text-[17px] lg:text-[18px] text-[#121317] leading-[1.55] md:leading-[1.68] max-w-5xl font-normal">
              Arch Computing is a Ugandan software engineering studio based in Kampala and Mukono, backed by{" "}
              <strong className="font-medium">3 years of engineering experience</strong>. We design and build custom
              operational software, school and enterprise databases, high-speed websites and e-commerce stores, product
              design systems, and our flagship <strong className="font-medium">Arch Agent</strong> 24/7 AI employee platform &amp; custom automation sprints.
              Standard builds ship in <strong className="font-medium">2–4 weeks</strong> (and{" "}
              <strong className="font-medium">1–2 weeks</strong> for automations), accept{" "}
              <strong className="font-medium">Mobile Money and Card</strong> by milestone, and hand over 100% of your{" "}
              <strong className="font-medium">Source Code and Design Files</strong> upon full payment.
            </p>
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 [&_a]:min-h-[44px] [&_a]:py-2.5 [&_a]:active:scale-[0.97] [&_a]:max-w-full [&_a>span]:truncate">
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mr-1">
                  DIRECT CHANNELS
                </span>
                <DirectChannelPills />
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mr-1">
                  MILESTONE RAILS
                </span>
                <PaymentRailsStrip compact />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Compact 2-Column Bento Micro-Grid on Mobile -> 4-Column on Tablet & Desktop */}
        <ScrollStaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 md:gap-4 lg:gap-5">
          {SNAPSHOT_STATS.map((stat) => (
            <ScrollStaggerItem
              key={stat.label}
              className="rounded-2xl sm:rounded-[22px] lg:rounded-[28px] bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] hover:bg-white hover:border-[rgba(18,19,23,0.16)] md:hover:-translate-y-0.5 md:hover:shadow-[0_8px_24px_rgba(18,19,23,0.04)] transition-all duration-200 p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between"
            >
              <div className="text-[clamp(1.375rem,5.5vw,2.25rem)] font-[450] tracking-[-0.03em] leading-none text-[#121317] mb-2">
                {stat.value}
              </div>
              <div>
                <div className="text-[13px] sm:text-sm font-medium text-[#121317] leading-snug">{stat.label}</div>
                <div className="text-[11.5px] sm:text-xs text-[#6B7280] mt-0.5 leading-snug">{stat.sub}</div>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>
      </div>
    </section>
  );
}
