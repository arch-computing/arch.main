import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "./shared/ScrollMotion";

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
  return (
    <section id="blog" className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INSIGHTS &amp; GUIDES
              </span>
            </div>
            <h2 className="arch-display-lg text-[#121317]">
              Notes from our engineering desk.
            </h2>
          </div>

          <Link
            to="/resources/insights"
            className="w-fit px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2"
          >
            <span>All insights</span>
            <ArrowRight size={14} className="text-[#CD5E33]" />
          </Link>
        </ScrollReveal>

        <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((a) => (
            <ScrollStaggerItem key={a.id} className="h-full">
              <Link
                to="/resources/insights"
                className="group h-full bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] overflow-hidden flex flex-col hover:border-[rgba(18,19,23,0.18)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(18,19,23,0.05)] active:scale-[0.99] transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-[#121317] overflow-hidden border-b border-[rgba(18,19,23,0.06)]">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 font-['JetBrains_Mono'] text-[11px] text-[#6B7280] mb-3">
                      <span className="text-[#CD5E33] font-medium">{a.category}</span>
                      <span>·</span>
                      <span>{a.readTime}</span>
                    </div>
                    <h3 className="text-lg font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#CD5E33] transition-colors leading-snug mb-2.5">
                      {a.title}
                    </h3>
                    <p className="text-sm text-[#45474D] leading-relaxed">{a.summary}</p>
                  </div>

                  <div className="pt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#121317]">
                    <span>Read note</span>
                    <ArrowRight size={13} className="text-[#CD5E33] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>
      </div>
    </section>
  );
}
