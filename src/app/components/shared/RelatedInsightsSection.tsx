import { Link } from "react-router";
import { ArrowRight, BookOpen, FileText } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

interface InsightArticleCard {
  category: string;
  title: string;
  summary: string;
  href: string;
}

const INSIGHTS_BY_THEME: Partial<Record<DomainThemeKey, InsightArticleCard[]>> = {
  ai: [
    {
      category: "AURA AI (BETA)",
      title: "Why we wrap every AI assistant in read-only PostgreSQL views",
      summary: "How strict SELECT-only roles eliminate unauthorized database mutations while letting managers ask natural-language questions.",
      href: "/resources/insights",
    },
    {
      category: "GUARDRAILS",
      title: "Keeping operators in control of automated WhatsApp threads",
      summary: "Structuring pre-send confidence gates, PII redaction, and instant staff takeover instead of autonomous chatbots.",
      href: "/resources/insights",
    },
    {
      category: "IMPLEMENTATION GUIDE",
      title: "Checklist: Preparing your data tables before an automation sprint",
      summary: "Step-by-step guide to standardizing phone numbers, reference IDs, and lookup views for clean AI grounding.",
      href: "/resources/guides",
    },
  ],
  web: [
    {
      category: "WEB ENGINEERING",
      title: "Designing mobile-first checkout for MTN MoMo & Airtel Money",
      summary: "Reducing buyer drop-off on 390px smartphones by matching Uganda's real Mobile Money and Card payment flows.",
      href: "/resources/insights",
    },
    {
      category: "PERFORMANCE",
      title: "Lean React bundles for fast rendering over mobile data",
      summary: "Why code splitting, clean fonts, and lightweight SVGs convert more visitors than heavy template bundles.",
      href: "/resources/insights",
    },
    {
      category: "GUIDE",
      title: "Website & Storefront Launch Readiness Checklist",
      summary: "What to prepare across product photography, domain DNS, SSL, and WhatsApp routing before go-live.",
      href: "/resources/guides",
    },
  ],
  data: [
    {
      category: "ARCHITECTURE",
      title: "Replacing fragile Excel workbooks with PostgreSQL constraints",
      summary: "How foreign keys, canonical IDs, and Row-Level Security eliminate silent formula drift across departments.",
      href: "/resources/insights",
    },
    {
      category: "CASE STUDY",
      title: "Zero lost marks: Offline IndexedDB queuing for Ugandan schools",
      summary: "Inspect the sync queue powering 20+ teachers logging 1,600+ assessment records through campus power & Wi-Fi drops.",
      href: "/resources/case-studies",
    },
    {
      category: "MIGRATION GUIDE",
      title: "Preparing legacy spreadsheets for clean database migration",
      summary: "Deduplicating phone formats, standardizing dates, and verifying totals before importing into production.",
      href: "/resources/guides",
    },
  ],
  design: [
    {
      category: "PRODUCT DESIGN",
      title: "Task-first interfaces built for busy school & counter staff",
      summary: "Why calm typography and clear visual hierarchy reduce daily input errors more than decorative UI chrome.",
      href: "/resources/insights",
    },
    {
      category: "HANDOVER STANDARD",
      title: "Bridging Figma tokens straight into production React CSS variables",
      summary: "Keeping spacing, surface polarity, and WCAG AA contrast identical between design files and shipped code.",
      href: "/resources/guides",
    },
    {
      category: "OWNERSHIP",
      title: "What complete editable Design Files handover includes",
      summary: "Every component library, vector mark, font scale, and asset export transferred directly upon final payment.",
      href: "/about",
    },
  ],
};

const DEFAULT_INSIGHTS: InsightArticleCard[] = [
  {
    category: "PRODUCTION PROOF",
    title: "Inside Smart Report Engine: 207 learners & bilingual PDF output",
    summary: "How one Ugandan school replaced manual mark sheets with an offline-resilient Academic Control Room.",
    href: "/resources/case-studies",
  },
  {
    category: "ARCHITECTURE",
    title: "From spreadsheets to multi-role software without downtime",
    summary: "Our staged approach to normalizing messy legacy files while keeping daily operations moving.",
    href: "/resources/guides",
  },
  {
    category: "OWNERSHIP",
    title: "Milestone clarity & 100% Source Code ownership explained",
    summary: "How MTN MoMo, Airtel Money, and Card milestones align directly with testable working builds.",
    href: "/resources/faqs",
  },
];

export function RelatedInsightsSection({
  themeKey = "brand",
  surface = "whisper",
}: {
  themeKey?: DomainThemeKey;
  surface?: "white" | "whisper";
}) {
  const theme = getDomainTheme(themeKey);
  const cards = INSIGHTS_BY_THEME[themeKey] ?? DEFAULT_INSIGHTS;

  return (
    <section
      className={`py-20 md:py-24 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-5 h-px" style={{ backgroundColor: theme.accentHex }} aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                ENGINEERING FIELD NOTES
              </span>
            </div>
            <h2 className="text-3xl md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              Guides &amp; insights from real deployments
            </h2>
          </div>

          <Link
            to="/resources/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121317] hover:opacity-80 shrink-0"
          >
            <BookOpen size={15} style={{ color: theme.accentHex }} />
            <span>Browse all insights</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card) => (
            <Link
              key={card.title}
              to={card.href}
              className={`group rounded-2xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] p-6 flex flex-col justify-between transition-colors ${
                surface === "whisper" ? "bg-white" : "bg-[#F8F9FC]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: theme.accentDarkHex }}
                  >
                    {card.category}
                  </span>
                  <FileText size={16} strokeWidth={1.6} style={{ color: theme.accentHex }} />
                </div>
                <h3 className="text-lg font-medium text-[#121317] leading-snug mb-2.5 group-hover:underline">
                  {card.title}
                </h3>
                <p className="text-sm text-[#45474D] leading-relaxed mb-5">{card.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#121317]">
                <span>Read engineering note</span>
                <ArrowRight
                  size={13}
                  style={{ color: theme.accentHex }}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
