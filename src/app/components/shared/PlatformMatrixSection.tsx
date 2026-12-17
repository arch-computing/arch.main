import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Palette,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
} from "lucide-react";
import { ScrollReveal } from "./ScrollMotion";
import { MobileSnapDots, useMobileSnapCarousel } from "./InteractiveFeatureCards";

type MatrixTabId = "products" | "services" | "industries";

interface MatrixItem {
  id: string;
  badge: string;
  accentHex: string;
  title: string;
  summary: string;
  specs: string[];
  primaryAction: { label: string; href: string; external?: boolean };
  secondaryAction: { label: string; href: string; external?: boolean };
  scopeHref: string;
  Icon: typeof Bot;
}

interface MatrixTab {
  id: MatrixTabId;
  label: string;
  shortLabel: string;
  count: string;
  eyebrow: string;
  description: string;
  items: MatrixItem[];
}

const MATRIX_TABS: MatrixTab[] = [
  {
    id: "products",
    label: "Flagship Products",
    shortLabel: "Products",
    count: "03",
    eyebrow: "OWNED ARCH COMPUTING PLATFORMS",
    description:
      "Production-ready software engineered in-house — launch SaaS workspaces immediately or deploy dedicated custom instances.",
    items: [
      {
        id: "arch-agent",
        badge: "LIVE SAAS · FROM $15/MO",
        accentHex: "#5B4CE6",
        title: "Arch Agent — 24/7 Digital Support Employee",
        summary:
          "Policy-grounded AI employee across Web, WhatsApp, Email, SMS, Instagram & Slack with 4-check precision scoring and schema-per-tenant Postgres 17 isolation.",
        specs: [
          "<2ms compiled BM25 + N-Gram RAG",
          "8 industry blueprints · 5 mobile/web SDKs",
          "$15 Starter · $49 Pro · $115+ Enterprise",
        ],
        primaryAction: { label: "Explore Arch Agent", href: "/products/arch-agent" },
        secondaryAction: {
          label: "Live Sandbox",
          href: "https://arch-ai-pied-psi.vercel.app/demo",
          external: true,
        },
        scopeHref: "/contact?service=Arch%20Agent",
        Icon: Bot,
      },
      {
        id: "smart-report-engine",
        badge: "PRODUCTION · 207 LEARNERS",
        accentHex: "#0D7A5F",
        title: "Smart Report Engine v2 — School Control Room",
        summary:
          "Multi-tenant Ugandan school operating system handling UNEB D1–F9 & Arabic IPLE RTL report cards, offline WA-SQLite sync, and bursar fee tracking.",
        specs: [
          "1,600+ verified marks records in production",
          "Offline-first IndexedDB / WA-SQLite sync",
          "Teacher, Principal & Bursar role separation",
        ],
        primaryAction: {
          label: "Product Overview",
          href: "/products/smart-report-engine",
        },
        secondaryAction: {
          label: "Live Sandbox",
          href: "/demos/academic-control-room",
        },
        scopeHref: "/contact?service=Smart%20Report%20Engine",
        Icon: GraduationCap,
      },
      {
        id: "arch-control-tower",
        badge: "CUSTOM AI SPRINT · 1–2 WKS",
        accentHex: "#B54D25",
        title: "Arch Agent Control Tower & Private RAG",
        summary:
          "Embed deterministic agent workflows, read-only PostgreSQL views, pre-prompt PII redaction, and human-in-the-loop approval queues into your internal systems.",
        specs: [
          "READ_ONLY_VIEW SQL roles (zero silent writes)",
          "WhatsApp & Mobile Money claim triage",
          "100% custom Source Code ownership",
        ],
        primaryAction: { label: "AI Engineering", href: "/services/aura-ai" },
        secondaryAction: {
          label: "Control Tower Demo",
          href: "/demos/aura-ai-control-tower",
        },
        scopeHref: "/contact?service=Arch%20Agent%20Custom%20Sprint",
        Icon: ShieldCheck,
      },
    ],
  },
  {
    id: "services",
    label: "Core Engineering",
    shortLabel: "Engineering",
    count: "04",
    eyebrow: "FULL-STACK DELIVERY PRACTICE · 2–4 WEEK SPRINTS",
    description:
      "Bespoke systems scoped with written milestones, payable via MTN MoMo, Airtel Money, or Card — with 100% Source Code handover.",
    items: [
      {
        id: "software-systems",
        badge: "2–4 WEEK BUILD",
        accentHex: "#B54D25",
        title: "Custom Software, Portals & Operations Systems",
        summary:
          "Replace spreadsheets with fast web apps, multi-branch POS/inventory dashboards, clinic desks, and field-dispatch control rooms.",
        specs: [
          "Role-based access & audit trails",
          "Offline-tolerant data sync for Uganda",
          "100% Git repo & source ownership",
        ],
        primaryAction: {
          label: "Software Services",
          href: "/services/software-development",
        },
        secondaryAction: { label: "POS & MoMo Demo", href: "/demos/commerce-pos-momo" },
        scopeHref: "/contact?service=Software%20%26%20Data%20Systems",
        Icon: Code2,
      },
      {
        id: "web-commerce",
        badge: "2–4 WEEK BUILD",
        accentHex: "#0284C7",
        title: "High-Speed Websites & Mobile Money Commerce",
        summary:
          "Conversion-engineered marketing sites, luxury multi-currency storefronts (UGX/USD/GBP), and automated MTN MoMo & Airtel Money checkout flows.",
        specs: [
          "Mobile-first 3G/4G performance budget",
          "MTN MoMo, Airtel Money & Card rails",
          "Technical SEO & clean CMS handoff",
        ],
        primaryAction: { label: "Web & E-Commerce", href: "/services/web" },
        secondaryAction: {
          label: "Kasra Couture Demo",
          href: "/demos/kasra-luxury-atelier",
        },
        scopeHref: "/contact?service=Web%20%26%20E-Commerce",
        Icon: Globe,
      },
      {
        id: "database-arch",
        badge: "1–3 WEEK SPRINT",
        accentHex: "#0D7A5F",
        title: "PostgreSQL Architecture & Data Migrations",
        summary:
          "Clean relational schemas, Supabase RLS multi-tenant isolation, legacy spreadsheet cleanup, and fast reporting queries built to scale.",
        specs: [
          "Row-Level Security & schema isolation",
          "Zero-downtime legacy data cleanup",
          "Automated backups & query tuning",
        ],
        primaryAction: { label: "Database Services", href: "/services/database" },
        secondaryAction: { label: "All Capabilities", href: "/capabilities" },
        scopeHref: "/contact?service=Database%20Architecture",
        Icon: Database,
      },
      {
        id: "design-ads",
        badge: "1–3 WEEK SPRINT",
        accentHex: "#7C3AED",
        title: "Product UI/UX, Brand Systems & Launch Ads",
        summary:
          "Interactive Figma prototypes, cohesive brand guidelines, and 60fps product launch reels + paid social campaigns built around real conversion.",
        specs: [
          "Clickable Figma flows before coding",
          "Tokenized design systems & brand kits",
          "9:16 social reels & Meta/TikTok ads",
        ],
        primaryAction: { label: "Design Studio", href: "/services/design" },
        secondaryAction: {
          label: "Ads & Motion",
          href: "/services/design/ads-motion-content",
        },
        scopeHref: "/contact?service=Design%20%26%20Creative",
        Icon: Palette,
      },
    ],
  },
  {
    id: "industries",
    label: "Industry Blueprints",
    shortLabel: "Industries",
    count: "04",
    eyebrow: "PROVEN VERTICAL ARCHITECTURES",
    description:
      "Pre-tested operational patterns adapted for Ugandan institutions, SMEs, and remote international teams.",
    items: [
      {
        id: "ind-education",
        badge: "EDUCATION · LIVE PROOF",
        accentHex: "#0D7A5F",
        title: "Schools, Academies & Multi-Campus Institutions",
        summary:
          "UNEB & international grading, bilingual English/Arabic report cards, parent WhatsApp Arch Agent desks, and termly fee reconciliation.",
        specs: [
          "Smart Report Engine + Arch Agent EDU",
          "Instant bulk PDF dossier generation",
          "Offline marks capture for low bandwidth",
        ],
        primaryAction: { label: "Education Solution", href: "/solutions/education" },
        secondaryAction: {
          label: "Academic Demo",
          href: "/demos/academic-control-room",
        },
        scopeHref: "/contact?service=Education%20System",
        Icon: GraduationCap,
      },
      {
        id: "ind-retail",
        badge: "COMMERCE & RETAIL",
        accentHex: "#B54D25",
        title: "Retail Chains, Boutiques & Distribution",
        summary:
          "Branch POS counters, live stock variance audits, multi-currency couture stores, and 24/7 Arch Agent order lookup on WhatsApp.",
        specs: [
          "MTN MoMo & Airtel Money settlement",
          "SKU stock sync & audit ledger",
          "Automated order-status AI support",
        ],
        primaryAction: { label: "Retail Solution", href: "/solutions/retail-pos" },
        secondaryAction: { label: "POS Sandbox", href: "/demos/commerce-pos-momo" },
        scopeHref: "/contact?service=Retail%20%26%20Commerce",
        Icon: ShoppingCart,
      },
      {
        id: "ind-healthcare",
        badge: "HEALTHCARE & CLINICS",
        accentHex: "#0284C7",
        title: "Clinics, Pharmacies & Diagnostic Centers",
        summary:
          "Outpatient triage queues, role-locked clinician notes, pharmacy stock billing, and appointment booking via privacy-gated Arch Agent.",
        specs: [
          "Reception, Clinician & Pharmacy isolation",
          "Pre-storage PII masking for patient chats",
          "Mobile Money & Card receipt tracking",
        ],
        primaryAction: { label: "Healthcare Solution", href: "/solutions/healthcare" },
        secondaryAction: { label: "Clinic Sandbox", href: "/demos/clinic-patient-ops" },
        scopeHref: "/contact?service=Healthcare%20System",
        Icon: Stethoscope,
      },
      {
        id: "ind-enterprise",
        badge: "SME · AUTO · HOSPITALITY",
        accentHex: "#5B4CE6",
        title: "Field Dispatch, Hospitality & Remote Teams",
        summary:
          "Workshop bays & roadside rescue, restaurant Kitchen Display Systems (KDS), rider dispatch, and multi-channel enterprise support hubs.",
        specs: [
          "Eddy Motors OBD2 & Wantoni bay demo",
          "Savannah Table KDS & net-margin P&L",
          "50+ seat Enterprise Arch Agent tiers",
        ],
        primaryAction: { label: "SME Solutions", href: "/solutions/sme-operations" },
        secondaryAction: { label: "Explore All Demos", href: "/demos" },
        scopeHref: "/contact?service=Enterprise%20Operations",
        Icon: Building2,
      },
    ],
  },
];

export function PlatformMatrixSection({
  surface = "whisper",
}: {
  surface?: "white" | "whisper";
}) {
  const reduceMotion = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState<MatrixTabId>("products");
  const activeTab = MATRIX_TABS.find((t) => t.id === activeTabId) ?? MATRIX_TABS[0];
  const mobileCarousel = useMobileSnapCarousel(activeTab.items.length);

  const sectionBg =
    surface === "whisper"
      ? "bg-[#F8F9FC] border-y border-[rgba(18,19,23,0.06)]"
      : "bg-white border-b border-[rgba(18,19,23,0.06)]";

  return (
    <section
      id="platform-matrix"
      aria-labelledby="platform-matrix-heading"
      className={`py-10 md:py-16 ${sectionBg} text-[#121317]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header + Tab Switcher */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-6 md:mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <Layers size={14} className="text-[#B54D25] shrink-0" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#B54D25]">
                ARCHITECTURE &amp; PRODUCT MATRIX
              </span>
            </div>
            <h2
              id="platform-matrix-heading"
              className="text-[clamp(1.65rem,4vw,2.65rem)] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-2"
            >
              One studio. Owned platforms, custom engineering, and vertical blueprints.
            </h2>
            <p className="text-[14.5px] md:text-[15.5px] text-[#45474D] leading-[1.55]">
              {activeTab.description}
            </p>
          </div>

          {/* Enterprise Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Arch Computing catalog categories"
            className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto hide-scrollbar p-1 rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] shadow-[0_2px_10px_rgba(18,19,23,0.03)] shrink-0 self-start lg:self-end max-w-full"
          >
            {MATRIX_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`matrix-panel-${tab.id}`}
                  id={`matrix-tab-${tab.id}`}
                  onClick={() => {
                    setActiveTabId(tab.id);
                    mobileCarousel.scrollToIndex(0);
                  }}
                  className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl text-[12.5px] sm:text-[13.5px] font-medium inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                    isSelected
                      ? "bg-[#121317] text-white shadow-[0_6px_16px_rgba(18,19,23,0.16)]"
                      : "text-[#45474D] hover:text-[#121317] hover:bg-[#F3F4F6]"
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span
                    className={`font-['JetBrains_Mono'] text-[10px] px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#F3F4F6] text-[#4B5563]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Active Matrix Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`matrix-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`matrix-tab-${activeTab.id}`}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              ref={mobileCarousel.trackRef}
              onScroll={mobileCarousel.onScroll}
              tabIndex={0}
              className={`flex md:grid ${
                activeTab.items.length === 3
                  ? "md:grid-cols-2 lg:grid-cols-3"
                  : "md:grid-cols-2 lg:grid-cols-4"
              } overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3 md:gap-4 pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-pl-4 scroll-smooth`}
            >
              {activeTab.items.map((item) => {
                const Icon = item.Icon;
                return (
                  <article
                    key={item.id}
                    style={{ "--matrix-accent": item.accentHex } as CSSProperties}
                    className="w-[84vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] shadow-[0_8px_28px_rgba(18,19,23,0.04)] hover:border-[rgba(18,19,23,0.16)] hover:shadow-[0_14px_34px_rgba(18,19,23,0.08)] transition-all duration-200 flex flex-col justify-between p-4 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span
                          className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${item.accentHex}12`,
                            color: item.accentHex,
                          }}
                        >
                          <Icon size={19} strokeWidth={1.75} />
                        </span>
                        <span
                          className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.09em] px-2.5 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[#374151] truncate max-w-[72%]"
                        >
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="text-[16.5px] sm:text-[17.5px] font-medium tracking-[-0.02em] leading-snug text-[#121317] mb-2 line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-[13.5px] text-[#45474D] leading-[1.52] mb-4 line-clamp-3">
                        {item.summary}
                      </p>

                      <ul className="space-y-1.5 pt-3 border-t border-[rgba(18,19,23,0.06)] mb-4">
                        {item.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2 text-[12.5px] text-[#374151] leading-snug"
                          >
                            <CheckCircle2
                              size={13.5}
                              className="shrink-0 mt-0.5"
                              style={{ color: item.accentHex }}
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 3-Action Footer Row */}
                    <div className="pt-3 border-t border-[rgba(18,19,23,0.06)] flex flex-wrap items-center justify-between gap-2">
                      {item.primaryAction.external ? (
                        <a
                          href={item.primaryAction.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#121317] hover:text-[#B54D25] active:scale-[0.97] transition-all"
                        >
                          <span>{item.primaryAction.label}</span>
                          <ArrowUpRight size={14} className="shrink-0" />
                        </a>
                      ) : (
                        <Link
                          to={item.primaryAction.href}
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#121317] hover:text-[#B54D25] active:scale-[0.97] transition-all"
                        >
                          <span>{item.primaryAction.label}</span>
                          <ArrowRight size={14} className="shrink-0" />
                        </Link>
                      )}

                      <div className="flex items-center gap-3 text-[12px]">
                        {item.secondaryAction.external ? (
                          <a
                            href={item.secondaryAction.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center gap-1 font-medium text-[#4B5563] hover:text-[#121317] underline underline-offset-4 transition-colors"
                          >
                            <span>{item.secondaryAction.label}</span>
                            <ArrowUpRight size={12} className="shrink-0" />
                          </a>
                        ) : (
                          <Link
                            to={item.secondaryAction.href}
                            className="min-h-[44px] inline-flex items-center font-medium text-[#4B5563] hover:text-[#121317] underline underline-offset-4 transition-colors"
                          >
                            {item.secondaryAction.label}
                          </Link>
                        )}
                        <Link
                          to={item.scopeHref}
                          className="min-h-[44px] inline-flex items-center font-medium text-[#B54D25] hover:text-[#121317] transition-colors"
                        >
                          Scope
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <MobileSnapDots
              count={activeTab.items.length}
              activeIndex={mobileCarousel.activeIndex}
              onSelect={mobileCarousel.scrollToIndex}
              label={`${activeTab.label} cards`}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
