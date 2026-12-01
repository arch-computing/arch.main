import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, ArrowUpRight, GraduationCap, Store, HeartPulse, Globe2, Briefcase } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";
import { ScrollReveal } from "./shared/ScrollMotion";

const SECTORS: {
  id: string;
  themeKey: DomainThemeKey;
  icon: typeof GraduationCap;
  eyebrow: string;
  title: string;
  desc: string;
  badge: string;
  image: string;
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
    image: "/assets/arch/media/sector-education.png",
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
    image: "/assets/arch/media/sector-commerce.png",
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
    image: "/assets/arch/media/sector-healthcare.jpg",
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
    image: "/assets/arch/media/database-stage.png",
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
    image: "/assets/arch/media/design-craft-stage.png",
    href: "/solutions/professional-services",
  },
];

export function TargetAudienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const left = el.scrollLeft;

    setCanPrev(left > 12);
    setCanNext(left < maxScroll - 12);

    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;

    let closest = 0;
    let closestDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - left);
      if (dist < closestDist) {
        closestDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState, { passive: true });
    return () => window.removeEventListener("resize", syncScrollState);
  }, [syncScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(SECTORS.length - 1, index));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
      setActiveIndex(clamped);
      setCanPrev(clamped > 0);
      setCanNext(clamped < SECTORS.length - 1);
    }
  };

  const scrollByCard = (dir: -1 | 1) => {
    scrollToIndex(activeIndex + dir);
  };

  return (
    <section className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                SECTORS WE SERVE
              </span>
            </div>
            <h2 className="arch-display-lg text-[#121317]">
              Built for organizations across Uganda and beyond.
            </h2>
          </div>

          <Link
            to="/use-cases"
            className="w-fit px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.98] border border-[rgba(18,19,23,0.09)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-all shrink-0"
          >
            <span>Explore all use cases</span>
            <ArrowUpRight size={15} className="text-[#CD5E33]" />
          </Link>
        </ScrollReveal>

        {/* Horizontal Snap Visual Carousel */}
        <div className="relative">
          <div
            ref={trackRef}
            onScroll={syncScrollState}
            className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-3 pr-6 sm:pr-8 scroll-smooth"
          >
            {SECTORS.map((sec) => {
              const Icon = sec.icon;
              const t = getDomainTheme(sec.themeKey);
              return (
                <Link
                  key={sec.id}
                  to={sec.href}
                  className="group min-w-[86%] sm:min-w-[360px] lg:min-w-[390px] snap-start rounded-[28px] bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] overflow-hidden flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(18,19,23,0.06)] active:scale-[0.99]"
                >
                  <div>
                    {/* Upper Studio Visual Cover */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(18,19,23,0.07)] bg-[#EFF2F7]">
                      <img
                        src={sec.image}
                        alt={sec.title}
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="p-6 md:p-7">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="inline-flex items-center gap-2">
                          <Icon
                            size={20}
                            strokeWidth={1.65}
                            style={{ color: t.accentHex }}
                            aria-hidden="true"
                          />
                          <span
                            className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em]"
                            style={{ color: t.accentDarkHex }}
                          >
                            {sec.eyebrow}
                          </span>
                        </div>
                        <ArrowUpRight
                          size={17}
                          className="text-[#6B7280] group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </div>

                      <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                        {sec.title}
                      </h3>
                      <p className="text-[14.5px] text-[#45474D] leading-relaxed">
                        {sec.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 md:px-7 py-4 border-t border-[rgba(18,19,23,0.07)] text-xs font-medium text-[#121317] flex items-center justify-between">
                    <span>{sec.badge}</span>
                    <span style={{ color: t.accentHex }} className="font-['JetBrains_Mono'] text-[11px]">
                      View setup
                    </span>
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

        {/* Antigravity Unified Capsule Controls + Progress Dots (Mobile & Desktop) */}
        <div className="mt-6 flex items-center justify-between sm:justify-center gap-5">
          {/* Interactive Progress Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Select sector slide">
            {SECTORS.map((sec, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Jump to ${sec.title}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? "w-6 bg-[#CD5E33]" : "w-1.5 bg-[#121317]/20 hover:bg-[#121317]/40"
                  }`}
                />
              );
            })}
          </div>

          {/* Joined Previous / Next Pill Capsule */}
          <div className="inline-flex items-center rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] p-1 shadow-xs">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Scroll sectors left"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#121317] hover:bg-white active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
            >
              <ChevronLeft size={17} />
            </button>
            <div className="w-px h-4 bg-[rgba(18,19,23,0.1)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Scroll sectors right"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#121317] hover:bg-white active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
