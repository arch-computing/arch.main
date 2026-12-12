import { useCallback, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "./shared/ScrollMotion";

const ARTICLES = [
  {
    id: "school-reporting",
    category: "Engineering",
    readTime: "4 min read",
    title: "Moving from paper marksheets to an offline-ready bilingual school report engine",
    summary: "How structured data models eliminate end-of-term calculation bottlenecks for over 20 teachers.",
    image: "/assets/arch/media/sector-education.png",
  },
  {
    id: "databases-vs-spreadsheets",
    category: "Architecture",
    readTime: "5 min read",
    title: "When growing Ugandan businesses outgrow spreadsheets — and what to build instead",
    summary: "Spotting duplicate records, broken formulas, and permission leaks before they slow down operations.",
    image: "/assets/arch/media/database-stage.png",
  },
  {
    id: "practical-ai-workflows",
    category: "Aura AI (Beta)",
    readTime: "4 min read",
    title: "Practical AI for SMEs: WhatsApp enquiry routing, reporting & receipt matching",
    summary: "Where focused 1–2 week automations save staff hours without over-engineering.",
    image: "/assets/arch/media/aura-ring-stage.jpg",
  },
];

export function NewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const children = Array.from(el.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    setActiveIdx(best);
  }, []);

  const scrollToArticle = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(ARTICLES.length - 1, idx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      const left = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
      el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      setActiveIdx(clamped);
    }
  };

  return (
    <section id="blog" className="py-10 md:py-16 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-7 md:mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3 md:mb-4">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INSIGHTS &amp; GUIDES
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,5.2vw,3.5rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-[#121317]">
              Notes from our engineering desk.
            </h2>
          </div>

          <Link
            to="/resources/insights"
            className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-all"
          >
            <span>All insights</span>
            <ArrowRight size={14} className="text-[#B54D25] shrink-0" />
          </Link>
        </ScrollReveal>

        <ScrollReveal y={20}>
          <div tabIndex={0}
            ref={trackRef}
            onScroll={handleScroll}
            className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 md:gap-6 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth"
          >
            {ARTICLES.map((a) => (
              <div
                key={a.id}
                className="w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink h-auto md:h-full"
              >
                <Link
                  to="/resources/insights"
                  className="group h-full bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col hover:border-[rgba(18,19,23,0.18)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(18,19,23,0.05)] active:scale-[0.98] transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] bg-[#121317] overflow-hidden border-b border-[rgba(18,19,23,0.06)]">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#6B7280] mb-2.5 sm:mb-3">
                        <span className="text-[#B54D25] font-medium">{a.category}</span>
                        <span>·</span>
                        <span>{a.readTime}</span>
                      </div>
                      <h3 className="text-[16.5px] sm:text-lg font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#B54D25] transition-colors leading-snug mb-2">
                        {a.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-relaxed">{a.summary}</p>
                    </div>

                    <div className="pt-4 sm:pt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#121317]">
                      <span>Read note</span>
                      <ArrowRight size={13} className="text-[#B54D25] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Mobile Progress Pills (<768px only) */}
        <div className="mt-2 flex md:hidden flex-col items-center gap-0.5">
          <div className="flex items-center justify-center" role="tablist" aria-label="Insights slide progress">
            {ARTICLES.map((a, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Jump to ${a.category} note`}
                  onClick={() => scrollToArticle(idx)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-[0.94]"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-6 bg-[#B54D25]" : "w-1.5 bg-[#121317]/20"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
            0{activeIdx + 1} / 0{ARTICLES.length} · Swipe notes →
          </span>
        </div>
      </div>
    </section>
  );
}
