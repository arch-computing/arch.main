import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Layers,
  ShieldCheck,
  Store,
} from "lucide-react";
import { FloatingPillNav } from "../components/shared/FloatingPillNav";
import { RelevantStoriesSection } from "../components/shared/RelevantStoriesSection";
import { getDomainTheme, DomainThemeKey } from "../data/domainThemes";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { CTASection } from "../components/CTASection";
import { ScrollReveal } from "../components/shared/ScrollMotion";
import {
  MobileSnapDots,
  useMobileSnapCarousel,
} from "../components/shared/InteractiveFeatureCards";

type SectorId = "all" | "education" | "smes" | "healthcare" | "ngos" | "professional";

const FILTER_CATEGORIES: { id: SectorId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "smes", label: "SMEs & Retail" },
  { id: "healthcare", label: "Healthcare" },
  { id: "ngos", label: "NGOs" },
  { id: "professional", label: "Professional Services" },
];

function normalizeFilterParam(param: string | null): SectorId {
  if (!param) return "all";
  const lower = param.toLowerCase().trim();
  if (lower === "e-com" || lower === "smes-retail" || lower === "retail") return "smes";
  if (FILTER_CATEGORIES.some((c) => c.id === lower)) {
    return lower as SectorId;
  }
  return "all";
}

interface UseCaseCard {
  id: string;
  sector: Exclude<SectorId, "all">;
  sectorLabel: string;
  icon: typeof GraduationCap;
  title: string;
  summary: string;
  deliveryWindow: "2–4 weeks" | "1–2 weeks";
  deliveryNote: string;
  verifiedBadge?: string;
  verifiedLink?: string;
  painPoints: string[];
  modules: string[];
  contactService: string;
}

const USE_CASES: UseCaseCard[] = [
  {
    id: "edu-control-room",
    sector: "education",
    sectorLabel: "Education",
    icon: GraduationCap,
    title: "Academic Control Room & Bilingual Report Engine",
    summary:
      "End-to-end marks collection, attendance roll-ups, and batch PDF report card generation engineered for multi-stream schools with intermittent campus connectivity.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    verifiedBadge: "Verified Live · 207 learners · 19 cohorts · 1,600+ marks",
    verifiedLink: "/resources/case-studies",
    painPoints: [
      "Spreadsheet version conflicts and lost marks when teachers work offline",
      "Manual formatting headaches mixing English LTR and Arabic RTL report layouts",
      "Leadership chasing term deadlines without real-time cohort completion visibility",
    ],
    modules: [
      "Keyboard-driven marks entry grid",
      "IndexedDB offline sync queue",
      "Bilingual English/Arabic PDF engine",
      "Daily attendance & cohort roster",
    ],
    contactService: "Software & Data Systems",
  },
  {
    id: "edu-admissions-fees",
    sector: "education",
    sectorLabel: "Education",
    icon: Bot,
    title: "Admissions Intake & Parent Fee Follow-Up",
    summary:
      "Structured online admissions forms paired with automated WhatsApp parent updates and fee balance reconciliation.",
    deliveryWindow: "1–2 weeks",
    deliveryNote: "Automation sprint",
    verifiedBadge: "Education workflow · Aura AI (Beta) compatible",
    painPoints: [
      "Bursars manually matching Mobile Money screenshots against student ledgers",
      "Parents repeatedly calling the front office for term dates and fee instructions",
    ],
    modules: [
      "Digital admissions & document intake",
      "MoMo & Card receipt matching",
      "WhatsApp enquiry triage (Aura AI Beta)",
      "Scheduled leadership summaries",
    ],
    contactService: "Automation & Aura AI (Beta)",
  },
  {
    id: "sme-pos-inventory",
    sector: "smes",
    sectorLabel: "SMEs & Retail",
    icon: Store,
    title: "POS, Inventory & Multi-Branch Stock Control",
    summary:
      "Fast counter checkout, supplier purchase ledgers, and real-time stock visibility built for shops, pharmacies, and distributors across Uganda.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    painPoints: [
      "Stock shrinkage and expired items missed between manual notebooks and Excel",
      "Zero live visibility across branches when the owner is away from the shop",
      "Slow end-of-day cash, MTN MoMo, and Airtel Money till reconciliation",
    ],
    modules: [
      "POS & barcode-ready checkout",
      "Low-stock & reorder alerts",
      "MoMo & cash shift reconciliation",
      "Role-based staff permissions",
    ],
    contactService: "Software & Data Systems",
  },
  {
    id: "sme-storefront-momo",
    sector: "smes",
    sectorLabel: "SMEs & Retail",
    icon: Layers,
    title: "High-Speed Storefront & WhatsApp Order Desk",
    summary:
      "Clean, mobile-first web catalog connected directly to order tracking and automated WhatsApp order confirmations.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    painPoints: [
      "Customers dropping off slow sites or losing track of WhatsApp-only orders",
      "Repeated manual quoting for standard catalog items and delivery zones",
    ],
    modules: [
      "Mobile-first product storefront",
      "Structured order & delivery tracker",
      "Automated order confirmation (Beta)",
      "Inventory-synced availability",
    ],
    contactService: "Web & E-Commerce",
  },
  {
    id: "health-clinic-ops",
    sector: "healthcare",
    sectorLabel: "Healthcare",
    icon: HeartPulse,
    title: "Clinic Intake, Scheduling & Role-Scoped Records",
    summary:
      "Calm front-desk patient registration, doctor queue management, and permission-separated visit records designed for private clinics and diagnostics centres.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    painPoints: [
      "Paper patient files slowing reception queues and causing repeat intake questions",
      "No clear separation between front-desk billing views and clinical notes",
      "Manual follow-ups leading to missed lab pickups and review appointments",
    ],
    modules: [
      "Patient intake & visit queue",
      "Appointment calendar & room routing",
      "Strict role-based access control",
      "Billing & Mobile Money receipt log",
    ],
    contactService: "Software & Data Systems",
  },
  {
    id: "health-whatsapp-reminders",
    sector: "healthcare",
    sectorLabel: "Healthcare",
    icon: Bot,
    title: "Clinic Appointment Triage & Automated Reminders",
    summary:
      "Automated WhatsApp booking intake and pre-visit reminders that reduce no-shows without adding front-desk workload.",
    deliveryWindow: "1–2 weeks",
    deliveryNote: "Automation sprint",
    painPoints: [
      "Reception staff spending hours daily confirming next-day appointments by phone",
      "After-hours patient enquiries going unanswered until morning",
    ],
    modules: [
      "WhatsApp booking intake (Aura AI Beta)",
      "Scheduled appointment reminders",
      "Staff escalation routing",
    ],
    contactService: "Automation & Aura AI (Beta)",
  },
  {
    id: "ngo-field-data",
    sector: "ngos",
    sectorLabel: "NGOs",
    icon: Globe2,
    title: "Offline Field Collection & Beneficiary Tracking",
    summary:
      "Mobile-friendly field intake that captures household or programme records offline in rural districts and syncs reliably into a central PostgreSQL dashboard.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    painPoints: [
      "Field officers losing form entries or duplicating beneficiary IDs in low-signal areas",
      "Weeks of manual spreadsheet cleaning before programme coordinators see totals",
    ],
    modules: [
      "Offline IndexedDB field forms",
      "Duplicate check & validation rules",
      "District & cohort progress dashboard",
      "Exportable audit-ready datasets",
    ],
    contactService: "Database Architecture",
  },
  {
    id: "ngo-donor-reporting",
    sector: "ngos",
    sectorLabel: "NGOs",
    icon: Bot,
    title: "Automated Programme & Donor Reporting Pipeline",
    summary:
      "Scheduled operational digests and clean PDF/CSV reporting packs compiled automatically from verified field databases.",
    deliveryWindow: "1–2 weeks",
    deliveryNote: "Automation sprint",
    painPoints: [
      "Programme managers spending days copying metrics into monthly stakeholder reports",
      "Inconsistent definitions between district spreadsheets and HQ summaries",
    ],
    modules: [
      "Single-source SQL reporting views",
      "Scheduled weekly/monthly digests",
      "Branded PDF summary generator",
    ],
    contactService: "Automation & Aura AI (Beta)",
  },
  {
    id: "pro-client-portal",
    sector: "professional",
    sectorLabel: "Professional Services",
    icon: Briefcase,
    title: "Client Portal, Document Intake & Authority Site",
    summary:
      "Structured client onboarding, milestone document sharing, and credible company web presence for law firms, consultancies, and engineering practices.",
    deliveryWindow: "2–4 weeks",
    deliveryNote: "Standard build",
    painPoints: [
      "Important client documents buried across email threads and WhatsApp chats",
      "Outdated websites that undersell the team’s real operational standards",
    ],
    modules: [
      "Client document & brief portal",
      "Milestone status & approval log",
      "Fast, credible marketing website",
      "Full Source Code & Design handover",
    ],
    contactService: "Web & E-Commerce",
  },
  {
    id: "pro-receipt-ops",
    sector: "professional",
    sectorLabel: "Professional Services",
    icon: Bot,
    title: "Enquiry Qualification & Invoice Receipt Matching",
    summary:
      "Streamlined consultation intake and automated matching of Mobile Money or Card payment confirmations against active client invoices.",
    deliveryWindow: "1–2 weeks",
    deliveryNote: "Automation sprint",
    painPoints: [
      "Principals fielding repetitive discovery questions manually on WhatsApp",
      "Manual cross-checking of retainer milestone transfers at month-end",
    ],
    modules: [
      "Structured lead & brief capture",
      "Receipt & milestone matching (Beta)",
      "Automated weekly pipeline digest",
    ],
    contactService: "Automation & Aura AI (Beta)",
  },
];

export function UseCases() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterParam = searchParams.get("filter");
  const [activeFilter, setActiveFilter] = useState<SectorId>(() =>
    normalizeFilterParam(filterParam)
  );

  useEffect(() => {
    setActiveFilter(normalizeFilterParam(filterParam));
  }, [filterParam]);

  const handleSelectFilter = (sectorId: SectorId) => {
    setActiveFilter(sectorId);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (sectorId === "all") {
          next.delete("filter");
        } else {
          next.set("filter", sectorId);
        }
        return next;
      },
      { replace: true }
    );
  };

  const visibleCases =
    activeFilter === "all"
      ? USE_CASES
      : USE_CASES.filter((item) => item.sector === activeFilter);
  const casesCarousel = useMobileSnapCarousel(visibleCases.length);

const SECTOR_THEME_MAP: Record<Exclude<SectorId, "all">, DomainThemeKey> = {
  education: "education",
  smes: "retail",
  healthcare: "healthcare",
  ngos: "ngo",
  professional: "professional",
};

const SECTOR_SOLUTION_HREF: Record<Exclude<SectorId, "all">, string> = {
  education: "/solutions/education",
  smes: "/solutions/retail-smes",
  healthcare: "/solutions/healthcare",
  ngos: "/solutions/ngos-field-ops",
  professional: "/solutions/professional-services",
};

const SECTOR_MEDIA_MAP: Record<Exclude<SectorId, "all">, string> = {
  education: "/assets/arch/media/sector-education.png",
  smes: "/assets/arch/media/sector-commerce.png",
  healthcare: "/assets/arch/media/sector-healthcare.png",
  ngos: "/assets/arch/media/sector-ngo.png",
  professional: "/assets/arch/media/sector-professional.png",
};

function getUseCaseMedia(item: UseCaseCard): string {
  if (item.contactService.includes("Aura AI")) {
    return "/assets/arch/media/aura-ring-stage.jpg";
  }
  if (item.id === "sme-storefront-momo" || item.id === "pro-client-portal") {
    return "/assets/arch/media/web-commerce-stage.png";
  }
  return SECTOR_MEDIA_MAP[item.sector];
}

  return (
    <div className="min-h-screen bg-white text-[#121317] overflow-x-clip">
      {/* Architectural Hero */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-6 md:pb-12 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <ScrollReveal y={18} className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                USE CASES &amp; SECTORS
              </span>
            </div>

            <h1 className="arch-display-xl text-[clamp(1.85rem,6.8vw,3.625rem)] sm:text-5xl md:text-[58px] leading-[1.08] break-words text-[#121317] mb-4 md:mb-5">
              Practical software shaped around how your team actually works.
            </h1>

            <p className="text-[15px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.6] md:leading-[1.65] max-w-2xl">
              Explore concrete operational workflows we build for Ugandan, East African, and remote organizations — tailored cleanly per department with full source ownership.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Aristek-Inspired Floating Pill Filter Nav */}
      <FloatingPillNav
        mode="filter"
        items={FILTER_CATEGORIES}
        activeId={activeFilter}
        onSelect={(id) => handleSelectFilter(id as SectorId)}
        themeKey={activeFilter === "all" ? "brand" : SECTOR_THEME_MAP[activeFilter]}
        rightMeta={`${visibleCases.length} ${visibleCases.length === 1 ? "workflow" : "workflows"}`}
      />

      {/* Sector Cards Grid */}
      <section className="py-8 md:py-14 lg:py-16 overflow-x-clip bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div tabIndex={0}
            ref={casesCarousel.trackRef}
            onScroll={casesCarousel.onScroll}
            className="flex md:grid md:grid-cols-2 gap-3.5 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {visibleCases.map((item) => {
              const Icon = item.icon;
              const t = getDomainTheme(SECTOR_THEME_MAP[item.sector]);
              const solutionHref = SECTOR_SOLUTION_HREF[item.sector];
              const mediaSrc = getUseCaseMedia(item);
              return (
                <article
                  key={item.id}
                  className="group w-[82vw] max-w-[316px] shrink-0 snap-start md:w-auto md:max-w-none h-auto md:h-full rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)] overflow-hidden flex flex-col justify-between transition-all duration-300 md:hover:-translate-y-0.5 md:hover:shadow-[0_14px_34px_rgba(18,19,23,0.06)]"
                >
                  <div>
                    <div className="aspect-[16/8] w-full overflow-hidden bg-[#EFF2F7] border-b border-[rgba(18,19,23,0.07)]">
                      <img
                        src={mediaSrc}
                        alt={`${item.sectorLabel} — ${item.title}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="p-5 sm:p-7 md:p-8">
                      {/* Top Row: Open Borderless Domain-Colored Icon + Sector Label */}
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-5">
                        <div className="inline-flex items-center gap-2.5 sm:gap-3">
                          <Icon
                            size={22}
                            strokeWidth={1.6}
                            style={{ color: t.accentHex }}
                            aria-hidden="true"
                          />
                          <span
                            className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em]"
                            style={{ color: t.accentDarkHex }}
                          >
                            {item.sectorLabel}
                          </span>
                        </div>

                        <Link
                          to={solutionHref}
                          className="min-h-[44px] -my-2 inline-flex items-center gap-1 text-xs font-medium text-[#45474D] hover:text-[#121317] active:scale-[0.97] transition-all"
                        >
                          <span>Sector solution</span>
                          <ArrowUpRight size={13} style={{ color: t.accentHex }} />
                        </Link>
                      </div>

                      {/* Optional Verified Production Badge (Education) */}
                      {item.verifiedBadge && (
                        <div className="mb-3.5 sm:mb-4">
                          {item.verifiedLink ? (
                            <Link
                              to={item.verifiedLink}
                              style={{ backgroundColor: t.softBgHex, borderColor: t.softBorderRgba }}
                              className="inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 rounded-full border text-[11.5px] sm:text-xs font-medium text-[#121317] hover:opacity-90 active:scale-[0.97]"
                            >
                              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                              <span>{item.verifiedBadge}</span>
                              <ArrowUpRight size={13} style={{ color: t.accentHex }} className="shrink-0" />
                            </Link>
                          ) : (
                            <span
                              style={{ backgroundColor: t.softBgHex, borderColor: t.softBorderRgba }}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11.5px] sm:text-xs font-medium text-[#121317]"
                            >
                              <ShieldCheck size={13} style={{ color: t.accentHex }} className="shrink-0" />
                              <span>{item.verifiedBadge}</span>
                            </span>
                          )}
                        </div>
                      )}

                      <h2 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-2 sm:mb-2.5">
                        {item.title}
                      </h2>
                      <p className="text-[14px] sm:text-[15px] text-[#45474D] leading-relaxed mb-5 sm:mb-6">
                        {item.summary}
                      </p>

                      {/* Operational Pain Points */}
                      <div className="mb-5 sm:mb-6">
                        <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-2.5 sm:mb-3">
                          OPERATIONAL PAIN POINTS WE SOLVE
                        </div>
                        <ul className="space-y-2">
                          {item.painPoints.map((pain) => (
                            <li
                              key={pain}
                              className="flex items-start gap-2.5 text-[13px] sm:text-sm text-[#45474D] leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                style={{ backgroundColor: t.accentHex }}
                              />
                              <span>{pain}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Software Modules Built */}
                      <div className="mb-5 sm:mb-7">
                        <div className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-2.5 sm:mb-3">
                          MODULES ARCH BUILDS
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {item.modules.map((mod) => (
                            <div
                              key={mod}
                              className="flex items-start gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl bg-white border border-[rgba(18,19,23,0.07)] text-[12px] sm:text-[13px] text-[#121317]"
                            >
                              <CheckCircle2
                                size={14}
                                className="shrink-0 mt-0.5"
                                style={{ color: t.accentHex }}
                              />
                              <span>{mod}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="px-5 sm:px-7 md:px-8 pb-5 sm:pb-7 md:pb-8 pt-4 sm:pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <span className="text-xs text-[#6B7280]">
                      Full Source Code &amp; Design Files handed over on completion
                    </span>

                    <Link
                      to={`/contact?service=${encodeURIComponent(item.contactService)}`}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#121317] hover:opacity-90 active:scale-[0.97] text-white text-xs font-medium inline-flex items-center gap-2 shrink-0 transition-all"
                    >
                      <span>Scope this setup</span>
                      <ArrowRight size={13} style={{ color: t.accentHex }} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <MobileSnapDots
            count={visibleCases.length}
            activeIndex={casesCarousel.activeIndex}
            onSelect={casesCarousel.scrollToIndex}
            label="Sector workflows carousel"
          />
        </div>
      </section>

      <RelevantStoriesSection themeKey="brand" surface="white" />
      <WhatHappensNextSection surface="whisper" />
      <CTASection />
    </div>
  );
}
