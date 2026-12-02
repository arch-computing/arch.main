import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";
import { DirectChannelPills, PaymentRailsStrip } from "./shared/ChannelBrandIcons";

const SNAPSHOT_STATS = [
  { value: "3 Years", label: "Engineering Experience", sub: "Building production web & data systems" },
  { value: "2–4 Weeks", label: "Standard Delivery", sub: "1–2 weeks for focused AI automations" },
  { value: "207", label: "Learners Managed Live", sub: "19 active cohorts & 19 active staff" },
  { value: "1,600+", label: "Records Processed", sub: "Verified live marks pipeline" },
];

export function QuickAnswerSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-[rgba(18,19,23,0.06)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-8">
        {/* Hurain-inspired Quick Answer Container rendered with Antigravity Calm */}
        <ScrollReveal>
          <div className="rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-7 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#CD5E33]">
                QUICK ANSWER · WHAT ARCH COMPUTING DOES
              </div>
              <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33]">
                UGANDA &amp; REMOTE WORLDWIDE
              </span>
            </div>
            <p className="text-[16px] md:text-[18px] text-[#121317] leading-[1.68] max-w-5xl font-normal">
              Arch Computing is a Ugandan software engineering studio based in Kampala and Mukono, backed by{" "}
              <strong className="font-medium">3 years of engineering experience</strong>. We design and build custom
              operational software, school and enterprise databases, high-speed websites and e-commerce stores, product
              design systems, and practical automation workflows (<strong className="font-medium">Aura AI Beta</strong>).
              Standard builds ship in <strong className="font-medium">2–4 weeks</strong> (and{" "}
              <strong className="font-medium">1–2 weeks</strong> for automations), accept{" "}
              <strong className="font-medium">Mobile Money and Card</strong> by milestone, and hand over 100% of your{" "}
              <strong className="font-medium">Source Code and Design Files</strong> upon full payment.
            </p>
            <div className="mt-6 pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mr-1">
                  DIRECT CHANNELS
                </span>
                <DirectChannelPills />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mr-1">
                  MILESTONE RAILS
                </span>
                <PaymentRailsStrip compact />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Verified Fact Tiles */}
        <ScrollStaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {SNAPSHOT_STATS.map((stat) => (
            <ScrollStaggerItem
              key={stat.label}
              className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] hover:bg-white hover:border-[rgba(18,19,23,0.16)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(18,19,23,0.04)] transition-all duration-200 p-6 flex flex-col justify-between"
            >
              <div className="text-3xl md:text-4xl font-[450] tracking-[-0.03em] text-[#121317] mb-2">
                {stat.value}
              </div>
              <div>
                <div className="text-sm font-medium text-[#121317]">{stat.label}</div>
                <div className="text-xs text-[#6B7280] mt-0.5">{stat.sub}</div>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>
      </div>
    </section>
  );
}
