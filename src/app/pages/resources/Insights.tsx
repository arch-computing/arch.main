import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, BookOpen, Calendar, CheckCircle2, Clock, X } from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";

type InsightCategory = "All" | "Engineering" | "Architecture" | "Aura AI (Beta)";

interface InsightSection {
  heading: string;
  body: string;
}

interface InsightArticle {
  id: string;
  category: Exclude<InsightCategory, "All">;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  featured?: boolean;
  sections: InsightSection[];
  takeaways: string[];
}

const ARTICLES: InsightArticle[] = [
  {
    id: "school-reporting-engine",
    category: "Engineering",
    date: "Oct 2026",
    readTime: "5 min read",
    title: "Moving from paper marksheets to an offline-ready bilingual school report engine",
    summary:
      "How our Smart Report Engine & Academic Control Room eliminated end-of-term calculation bottlenecks—now 1 system in production serving 207 enrolled learners, 19 active staff, and over 20 teachers.",
    image: "/images/showcase/control-room.jpg",
    featured: true,
    sections: [
      {
        heading: "Why spreadsheets break at the end of term",
        body: "When over 20 teachers enter continuous assessment and exam scores into separate spreadsheets, simple formula drags or mismatched learner names stall report card printing for days. Admins spend nights reconciling columns instead of reviewing academic performance.",
      },
      {
        heading: "Structuring cohorts, subjects, and 1,600+ live marks records",
        body: "Inside our Smart Report Engine & Academic Control Room, every learner belongs to one canonical record across 19 active cohorts. Teachers enter marks in focused subject views with instant validation, while grades, totals, and class rankings compute deterministically on the server.",
      },
      {
        heading: "Bilingual PDF output built for real Ugandan school hardware",
        body: "Instead of expecting every staff member to format Word templates, the engine compiles clean, print-ready bilingual PDF report cards on demand—tested across 19 active staff workflows and uneven school connectivity.",
      },
    ],
    takeaways: [
      "1 system in production handling 207 enrolled learners and 1,600+ live marks records.",
      "Used by over 20 teachers and 19 active staff across 19 active cohorts.",
      "Zero manual copy-paste between marks entry and final report card PDFs.",
    ],
  },
  {
    id: "databases-vs-spreadsheets",
    category: "Architecture",
    date: "Oct 2026",
    readTime: "5 min read",
    title: "When growing Ugandan businesses outgrow spreadsheets — and what to build instead",
    summary:
      "Spotting duplicate records, broken formulas, and permission leaks before they slow down daily operations.",
    image: "/images/showcase/marks-entry.jpg",
    sections: [
      {
        heading: "Three signs a spreadsheet has become a bottleneck",
        body: "First, two staff members edit conflicting copies on WhatsApp. Second, deleting one row breaks summary totals across three tabs. Third, everyone can see sensitive payroll or fee balances because sheet-level permissions are too coarse.",
      },
      {
        heading: "Relational tables with role-based access",
        body: "Moving to a relational database enforces unique identifiers, foreign keys, and role-scoped views. Clerks see daily intake, managers see summaries, and audit timestamps record who changed what—without slowing down data entry.",
      },
      {
        heading: "Shipping the transition in 2–4 weeks",
        body: "You do not need a six-month enterprise overhaul. By cleaning existing sheets first and scoping the core operational tables, most Ugandan SMEs and schools can move to a custom web portal in 2–4 weeks.",
      },
    ],
    takeaways: [
      "Eliminates duplicate customer, patient, or learner rows at the database layer.",
      "Enforces role-based permissions instead of sharing raw master workbooks.",
    ],
  },
  {
    id: "practical-ai-workflows",
    category: "Aura AI (Beta)",
    date: "Sep 2026",
    readTime: "4 min read",
    title: "Practical AI for SMEs: WhatsApp enquiry routing, reporting & receipt matching",
    summary:
      "Where focused 1–2 week Aura AI (Beta) automations save staff hours without over-engineering or risky autonomy.",
    image: "/images/showcase/report-cards.jpg",
    sections: [
      {
        heading: "Anchored to your verified business data",
        body: "In Aura AI (Beta), we avoid open-ended bots that invent answers. Instead, automated workflows read directly from your structured price lists, cohort schedules, or order tables so responses stay grounded in facts.",
      },
      {
        heading: "Human handoff by design",
        body: "Routine questions—like fee structures, delivery zones, or office hours—are answered and logged automatically. Complex disputes or custom quotes route straight to a human operator with the conversation summary attached.",
      },
      {
        heading: "Scoped for 1–2 week delivery",
        body: "Because each Aura AI (Beta) workflow focuses on one clear bottleneck—enquiry routing, intake logging, or receipt matching—teams can validate real time savings within 1–2 weeks.",
      },
    ],
    takeaways: [
      "Aura AI (Beta) focuses on narrow, verifiable workflows tied to live records.",
      "Standard automation sprints ship in 1–2 weeks with human escalation rules.",
    ],
  },
  {
    id: "cohorts-low-bandwidth",
    category: "Engineering",
    date: "Sep 2026",
    readTime: "4 min read",
    title: "Designing for 19 active cohorts and uneven connectivity in school portals",
    summary:
      "Why calm, low-payload UI outlasts heavy animations when teachers submit marks on mobile data.",
    image: "/images/showcase/classes-cohorts.jpg",
    sections: [
      {
        heading: "Every kilobyte matters on staff mobile data",
        body: "Many dashboards ship megabytes of JavaScript and heavy 3D canvases that stall on mid-range Android phones or crowded school Wi-Fi. Stripping out decorative bloat keeps page loads predictable and battery-friendly.",
      },
      {
        heading: "Optimistic UI and clear save confirmations",
        body: "When a teacher enters scores for a class, clear row-level save states and lightweight JSON payloads ensure work is confirmed before moving to the next learner—preventing accidental data loss.",
      },
    ],
    takeaways: [
      "Lightweight screens stay responsive across 390px phones and desktop control rooms.",
      "Explicit save states build staff confidence on variable networks.",
    ],
  },
  {
    id: "source-code-handover",
    category: "Architecture",
    date: "Aug 2026",
    readTime: "3 min read",
    title: "Why full Source Code & Design File handover should be the default",
    summary:
      "How milestone-based ownership protects schools and businesses from vendor lock-in.",
    image: "/images/showcase/attendance-roster.png",
    sections: [
      {
        heading: "Lock-in slows down growing organizations",
        body: "Too many local agencies keep clients on opaque platforms where even simple text edits or exports require waiting weeks. When an organization funds custom software, it should own the underlying asset.",
      },
      {
        heading: "Our handover standard at Arch Computing",
        body: "Projects run on transparent written milestones payable via Mobile Money (MTN MoMo & Airtel Money) or Card. Once full payment is complete, 100% of the Source Code and Design Files are handed over directly to the client.",
      },
    ],
    takeaways: [
      "Source Code and Design Files are handed over upon full payment.",
      "Clients stay with Arch Computing for engineering quality—not forced lock-in.",
    ],
  },
  {
    id: "arch-ai-beta-guardrails",
    category: "Aura AI (Beta)",
    date: "Aug 2026",
    readTime: "4 min read",
    title: "Guardrails for Aura AI (Beta): Keeping operators in control of customer threads",
    summary:
      "Practical patterns for validation, confidence thresholds, and audit trails in automated WhatsApp workflows.",
    image: "/assets/arch/media/web-commerce-stage.png",
    sections: [
      {
        heading: "Deterministic steps around probabilistic models",
        body: "Payment references, Mobile Money confirmations, and inventory counts should never be guessed by a language model. We keep calculations and database writes strictly deterministic in typed application code.",
      },
      {
        heading: "Clear Beta boundaries for clients",
        body: "Because Aura AI is explicitly in Beta, every workflow launches with clear logging, operator overrides, and daily review summaries so business owners see exactly how every enquiry was handled.",
      },
    ],
    takeaways: [
      "Deterministic backend logic handles all numbers, inventory, and payment states.",
      "Every Aura AI (Beta) workflow includes logging and clean human takeover.",
    ],
  },
];

const CATEGORIES: InsightCategory[] = [
  "All",
  "Engineering",
  "Architecture",
  "Aura AI (Beta)",
];

export function Insights() {
  const [activeCategory, setActiveCategory] = useState<InsightCategory>("All");
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(
    null
  );

  const featuredArticle = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];

  const gridArticles = useMemo(() => {
    return ARTICLES.filter((article) => {
      if (article.id === featuredArticle.id) return false;
      if (activeCategory === "All") return true;
      return article.category === activeCategory;
    });
  }, [activeCategory, featuredArticle.id]);

  useEffect(() => {
    if (!selectedArticle) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedArticle(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Header */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-12 lg:pb-14 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-3 md:mb-5">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  RESOURCES · ENGINEERING INSIGHTS
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,6.8vw,3.5rem)] sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-3.5 md:mb-5">
                Notes from our engineering desk
              </h1>

              <p className="text-[14.5px] sm:text-lg text-[#45474D] leading-[1.55] max-w-2xl">
                Architecture notes, production lessons from Kampala and Mukono, and practical thinking on software delivery, databases, and Aura AI (Beta).
              </p>
            </div>

            <Link
              to="/resources/guides"
              className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 shrink-0 transition-all"
            >
              <BookOpen size={14} className="text-[#B54D25]" />
              <span>Implementation guides</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Insight Card */}
      <section className="pb-10 md:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <article className="relative rounded-2xl sm:rounded-[28px] md:rounded-[32px] bg-[#121317] text-white border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Subtle Warm Glow (Desktop/Tablet) */}
            <div
              className="hidden sm:block pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-[90px]"
              style={{ background: "#CD5E33" }}
              aria-hidden="true"
            />

            <div className="relative z-10 md:col-span-7 p-5 sm:p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3.5 sm:mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#1A1C22] border border-white/12 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#F8F9FC]">
                    FEATURED · {featuredArticle.category}
                  </span>
                  <span className="font-['JetBrains_Mono'] text-xs text-[#C8CDD8]">
                    {featuredArticle.date} · {featuredArticle.readTime}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[36px] font-[450] tracking-[-0.025em] leading-[1.14] text-white mb-3 sm:mb-4">
                  {featuredArticle.title}
                </h2>

                <p className="text-[14px] sm:text-base text-[#C8CDD8] leading-[1.55] max-w-2xl mb-5 sm:mb-8">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(featuredArticle)}
                  className="px-6 py-3 min-h-[44px] rounded-full bg-[#B54D25] hover:bg-[#9E3F1C] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Read engineering note</span>
                  <ArrowRight size={15} className="shrink-0" />
                </button>
                <span className="font-['JetBrains_Mono'] text-[11px] text-[#C8CDD8]">
                  19 active cohorts · 1,600+ live marks records
                </span>
              </div>
            </div>

            <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-full bg-[#1A1C22] border-t md:border-t-0 md:border-l border-white/10 ring-1 ring-inset ring-white/[0.06]">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover object-left-top"
              />
            </div>
          </article>
        </div>
      </section>

      {/* Category Filter + Grid */}
      <section className="py-10 md:py-16 lg:py-20 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-5 md:pb-8 mb-6 md:mb-10 border-b border-[rgba(18,19,23,0.08)]">
            <div
              tabIndex={0}
              className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible hide-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0"
              role="tablist"
              aria-label="Insight categories"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium active:scale-[0.97] transition-all cursor-pointer ${
                      active
                        ? "bg-[#121317] text-white"
                        : "bg-white text-[#45474D] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)] hover:text-[#121317]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="font-['JetBrains_Mono'] text-xs text-[#4B5563]">
              Showing {gridArticles.length}{" "}
              {gridArticles.length === 1 ? "note" : "notes"}
            </span>
          </div>

          {/* Article Cards (Mobile Horizontal Snap Rail -> Tablet 2-Col -> Desktop 3-Col) */}
          <div
            tabIndex={0}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 md:gap-6 -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {gridArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none group text-left bg-white rounded-2xl md:rounded-3xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)] overflow-hidden flex flex-col justify-between active:scale-[0.985] transition-all cursor-pointer"
              >
                <div className="w-full">
                  <div className="aspect-[16/10] bg-[#151820] overflow-hidden border-b border-[rgba(18,19,23,0.06)]">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-4 sm:p-6 md:p-7">
                    <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#4B5563] mb-2.5 truncate">
                      <span className="text-[#B54D25] font-medium">
                        {article.category}
                      </span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                      <span>·</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="text-[17px] md:text-lg font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#B54D25] transition-colors leading-snug mb-2 line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-[13.5px] md:text-sm text-[#45474D] leading-[1.52] line-clamp-2 sm:line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-6 md:px-7 pb-5 pt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#121317]">
                  <span>Read note</span>
                  <ArrowRight
                    size={13}
                    className="text-[#B54D25] transition-transform group-hover:translate-x-1"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Drawer/Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121317]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[rgba(18,19,23,0.1)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 bg-white/70 backdrop-blur-xl backdrop-saturate-150 px-6 sm:px-8 py-4 border-b border-black/[0.06] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.12em] text-[#B54D25]">
                <span>{selectedArticle.category}</span>
                <span className="text-[#6B7280]">·</span>
                <span className="text-[#6B7280] inline-flex items-center gap-1">
                  <Calendar size={11} />
                  {selectedArticle.date}
                </span>
                <span className="text-[#6B7280]">·</span>
                <span className="text-[#6B7280] inline-flex items-center gap-1">
                  <Clock size={11} />
                  {selectedArticle.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.95] border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317] shrink-0 cursor-pointer transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Cover Image */}
            <div className="aspect-[16/9] bg-[#121317] border-b border-[rgba(18,19,23,0.08)] overflow-hidden">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Reader Content */}
            <div className="px-6 sm:px-8 py-7 space-y-6">
              <div>
                <h2
                  id="insight-modal-title"
                  className="text-2xl sm:text-3xl font-[450] tracking-[-0.025em] leading-[1.15] text-[#121317] mb-3"
                >
                  {selectedArticle.title}
                </h2>
                <p className="text-base text-[#45474D] leading-[1.65]">
                  {selectedArticle.summary}
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-[rgba(18,19,23,0.08)]">
                {selectedArticle.sections.map((section) => (
                  <section key={section.heading}>
                    <h3 className="text-lg font-[450] tracking-[-0.015em] text-[#121317] mb-2">
                      {section.heading}
                    </h3>
                    <p className="text-[15px] text-[#45474D] leading-[1.7]">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.16)] p-5">
                <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] block mb-3">
                  ENGINEERING TAKEAWAYS
                </span>
                <ul className="space-y-2">
                  {selectedArticle.takeaways.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#121317] leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#B54D25] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reader Footer */}
            <div className="px-6 sm:px-8 py-5 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#6B7280]">
                Arch Computing · Kampala &amp; Mukono, Uganda
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/resources/guides"
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317]"
                >
                  View checklists
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 rounded-full bg-[#B54D25] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <span>Book a consultation</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      )}

      <CTASection />
    </div>
  );
}
