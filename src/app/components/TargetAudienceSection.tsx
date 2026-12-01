import { useRef } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, ArrowUpRight, GraduationCap, Store, HeartPulse, Globe2, Briefcase } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";

const SECTORS: {
  id: string;
  themeKey: DomainThemeKey;
  icon: typeof GraduationCap;
  eyebrow: string;
  title: string;
  desc: string;
  badge: string;
  href: string;
}[] = [
  {
    id: "education",
    themeKey: "education",
    icon: GraduationCap,
    eyebrow: "EDUCATION · VERIFIED PRODUCTION",
    title: "Schools & Training Institutions",
    desc: "Marks pipelines, bilingual PDF report cards, daily roll call, fees tracking, and parent communication tools engineered for offline resilience.",
    badge: "Live proof: 207 learners & 1,600+ records",
    href: "/solutions/education",
  },
  {
    id: "smes",
    themeKey: "retail",
    icon: Store,
    eyebrow: "SMES & RETAIL",
    title: "Shops, Distributors & Growing Teams",
    desc: "POS & stock dashboards, supplier tracking, Mobile Money reconciliation, and clean customer storefronts built for fast everyday operations.",
    badge: "POS, stock & MoMo reconciliation",
    href: "/solutions/retail-smes",
  },
  {
    id: "healthcare",
    themeKey: "healthcare",
    icon: HeartPulse,
    eyebrow: "HEALTHCARE",
    title: "Clinics & Health Practices",
    desc: "Patient intake queues, appointment scheduling, role-scoped clinical records, and automated WhatsApp appointment reminders.",
    badge: "Structured permissions",
    href: "/solutions/healthcare",
  },
  {
    id: "ngos",
    themeKey: "ngo",
    icon: Globe2,
    eyebrow: "NGOS & ORGANIZATIONS",
    title: "Non-Profits & Field Programmes",
    desc: "Field data collection synced cleanly into central dashboards, beneficiary tracking, and automated donor reporting workflows.",
    badge: "Offline-capable forms",
    href: "/solutions/ngos-field-ops",
  },
  {
    id: "professional",
    themeKey: "professional",
    icon: Briefcase,
    eyebrow: "PROFESSIONAL SERVICES",
    title: "Consultancies, Law & Agencies",
    desc: "Client portals, automated document intake, invoice/receipt matching, and authoritative company websites designed for trust.",
    badge: "Full source ownership",
    href: "/solutions/professional-services",
  },
];

export function TargetAudienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header with Antigravity Circular Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                SECTORS WE SERVE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              Built for organizations across Uganda and beyond.
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll sectors left"
              className="w-10 h-10 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll sectors right"
              className="w-10 h-10 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2 pr-8"
          >
            {SECTORS.map((sec) => {
              const Icon = sec.icon;
              const t = getDomainTheme(sec.themeKey);
              return (
                <Link
                  key={sec.id}
                  to={sec.href}
                  className="group min-w-[82%] sm:min-w-[330px] lg:min-w-[350px] snap-start rounded-3xl bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.16)] p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <Icon
                        size={26}
                        strokeWidth={1.6}
                        style={{ color: t.accentHex }}
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        size={18}
                        className="text-[#6B7280] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        style={{ color: undefined }}
                      />
                    </div>

                    <div
                      className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] mb-2"
                      style={{ color: t.accentDarkHex }}
                    >
                      {sec.eyebrow}
                    </div>
                    <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-2.5">
                      {sec.title}
                    </h3>
                    <p className="text-[14.5px] text-[#45474D] leading-relaxed mb-6">
                      {sec.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[rgba(18,19,23,0.07)] text-xs font-medium text-[#121317]">
                    {sec.badge}
                  </div>
                </Link>
              );
            })}
          </div>
          <div
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
