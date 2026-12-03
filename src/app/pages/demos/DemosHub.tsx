import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Car,
  CheckCircle2,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";

type DemoCategory =
  | "All"
  | "Operations"
  | "Commerce & MoMo"
  | "Luxury Couture"
  | "Auto & Field Ops"
  | "Food & Quick-Commerce"
  | "Aura AI (Beta)"
  | "Healthcare";

const CATEGORIES: DemoCategory[] = [
  "All",
  "Operations",
  "Luxury Couture",
  "Auto & Field Ops",
  "Food & Quick-Commerce",
  "Commerce & MoMo",
  "Aura AI (Beta)",
  "Healthcare",
];

interface DemoPrototype {
  id: string;
  category: Exclude<DemoCategory, "All">;
  badge: string;
  badgeTone: "orange" | "obsidian" | "subtle";
  title: string;
  subtitle: string;
  deliveryWindow: string;
  launchHref: string;
  scopeHref: string;
  icon: typeof GraduationCap;
  proofNote?: string;
  highlights: string[];
  roles: string[];
}

const PROTOTYPES: DemoPrototype[] = [
  {
    id: "academic-control-room",
    category: "Operations",
    badge: "VERIFIED PRODUCTION PROOF",
    badgeTone: "orange",
    title: "Academic Control Room & Smart Report Engine",
    subtitle:
      "Interactive role-switching sandbox modeled on our live Ugandan school production platform — test marks entry, automatic grading, offline IndexedDB queuing, and bilingual English/Arabic LTR/RTL report generation.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/academic-control-room",
    scopeHref: "/contact?service=Software%20%26%20Data%20Systems",
    icon: GraduationCap,
    proofNote:
      "1 system in production · 207 enrolled learners · 19 active staff · 20+ teachers · 19 active cohorts · 1,600+ marks records",
    highlights: [
      "Editable marks grid with live grade & class average recalculation",
      "Campus Online / Offline (IndexedDB) sync queue simulation",
      "Bilingual English LTR + Arabic RTL report card preview",
      "Role-scoped Teacher, Principal, and Bursar views",
    ],
    roles: ["Teacher", "Principal", "Bursar"],
  },
  {
    id: "commerce-pos-momo",
    category: "Commerce & MoMo",
    badge: "COMMERCE SANDBOX",
    badgeTone: "obsidian",
    title: "Retail POS, Stock Audit & Mobile Money Settlement",
    subtitle:
      "Fast cashier counter terminal and branch inventory audit built for Ugandan shops, pharmacies, and distributors — ring up UGX SKUs, trigger synthetic MTN MoMo / Airtel Money / Card pushes, and watch the settlement ledger auto-match.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/commerce-pos-momo",
    scopeHref: "/contact?service=Software%20%26%20Data%20Systems",
    icon: ShoppingCart,
    highlights: [
      "Clickable UGX SKU catalog with dynamic stock deduction",
      "MTN MoMo, Airtel Money & Card payment push simulation",
      "Live auto-matched settlement ledger with transaction refs",
      "Cashier Counter & Branch Manager stock audit switch",
    ],
    roles: ["Cashier Counter", "Branch Manager"],
  },
  {
    id: "aura-ai-control-tower",
    category: "Aura AI (Beta)",
    badge: "AURA AI (BETA)",
    badgeTone: "orange",
    title: "Aura AI Control Tower & WhatsApp Triage",
    subtitle:
      "Inspect how Arch Computing keeps AI workflows accountable — test WhatsApp inquiry routing, read-only database guardrails, confidence thresholds, and mandatory human-in-the-loop approvals.",
    deliveryWindow: "1–2 weeks",
    launchHref: "/demos/aura-ai-control-tower",
    scopeHref: "/contact?service=Automation%20%26%20Aura%20AI%20(Beta)",
    icon: Bot,
    highlights: [
      "WhatsApp intake classification with policy guardrails",
      "Human-in-the-loop approve, edit, or escalate controls",
      "Grounded PostgreSQL lookup without hallucinated figures",
      "Full prompt & action audit trail for compliance",
    ],
    roles: ["Operations Lead", "Support Agent"],
  },
  {
    id: "clinic-patient-ops",
    category: "Healthcare",
    badge: "HEALTHCARE OPS",
    badgeTone: "subtle",
    title: "Clinic Patient Ops, Triage & Pharmacy Billing",
    subtitle:
      "Coordinate outpatient check-ins, clinician consultation notes, lab requests, and Mobile Money / Card pharmacy checkout without paper folders or front-desk bottlenecks.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/clinic-patient-ops",
    scopeHref: "/contact?service=Software%20%26%20Data%20Systems",
    icon: Stethoscope,
    highlights: [
      "Live reception triage queue with priority tags",
      "Role-locked clinical notes vs billing visibility",
      "Pharmacy dispensing tied to stock & UGX billing",
      "MTN MoMo, Airtel Money & Card receipt logging",
    ],
    roles: ["Reception", "Clinician", "Pharmacy"],
  },
  {
    id: "kasra-luxury-atelier",
    category: "Luxury Couture",
    badge: "LUXURY COUTURE · UGX/USD/GBP",
    badgeTone: "orange",
    title: "Kasra — Modest Women’s Couture & Bespoke Men’s Shirts",
    subtitle:
      "Full editorial storefront and Kampala atelier backend covering Graduation, Nikah, Silk Abayas & Everyday Sets plus luxury Men's Giza-87 Shirts Only — featuring bespoke measurements, keepsake gift boxes, and live tailoring queues.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/kasra-luxury-atelier",
    scopeHref: "/contact?service=Web%20%26%20E-Commerce",
    icon: Sparkles,
    highlights: [
      "Women's modest line + Men's Luxury Shirts ONLY catalog",
      "Live UGX / USD / GBP currency switcher & MoMo checkout",
      "Bespoke measurement form & Keepsake Gift Box option",
      "Synced Boutique Shopper & Atelier Store Admin workflow",
    ],
    roles: ["Boutique Shopper", "Atelier Store Admin"],
  },
  {
    id: "eddy-motors",
    category: "Auto & Field Ops",
    badge: "WANTONI MUKONO · AI OBD2",
    badgeTone: "obsidian",
    title: "Eddy Motors — Wantoni HQ Auto Care & Nationwide Mobile Rescue",
    subtitle:
      "Flagship Kampala–Jinja Highway workshop in Wantoni, Mukono paired with nationwide Uganda mobile mechanic rescue. Test AI OBD2 & symptom triage, itemized MoMo escrow quotes, digital repair approvals, and 8-point safety checklists.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/eddy-motors",
    scopeHref: "/contact?service=Software%20%26%20Data%20Systems",
    icon: Car,
    highlights: [
      "Aura AI OBD2 code & symptom fault triage with severity verdict",
      "Wantoni bay booking, home pickup & Uganda-wide rescue dispatch",
      "Field Mechanic 8-point checklist & driver digital photo approval",
      "Instant technician MTN MoMo payout & bay capacity board",
    ],
    roles: ["Driver / Car Owner", "Field Mechanic", "Eddy Motors HQ"],
  },
  {
    id: "restaurant-food-ops",
    category: "Food & Quick-Commerce",
    badge: "KDS & RIDER OPS",
    badgeTone: "subtle",
    title: "Savannah Table — Restaurant Ordering, Kitchen KDS & Rider P&L",
    subtitle:
      "Unified hospitality and quick-commerce demo connecting QR dining / Kampala delivery orders directly to a live Kitchen Display bump board (KDS), rider dispatch zones, and real-time kitchen net margin metrics.",
    deliveryWindow: "2–4 weeks",
    launchHref: "/demos/restaurant-food-ops",
    scopeHref: "/contact?service=Web%20%26%20E-Commerce",
    icon: Utensils,
    highlights: [
      "Dine-in QR, Counter Pickup & Kampala Delivery order flows",
      "Customer MTN MoMo checkout fires tickets directly into KDS",
      "Kitchen Display SLA status progression (Queued -> Handed Off)",
      "Live daily revenue, COGS & kitchen margin P&L ledger",
    ],
    roles: ["Customer Ordering", "Kitchen Display (KDS)", "Rider & Owner P&L"],
  },
];

const PRODUCTION_METRICS = [
  { value: "1", label: "System in production" },
  { value: "207", label: "Enrolled learners" },
  { value: "19", label: "Active staff" },
  { value: "20+", label: "Teachers" },
  { value: "19", label: "Active cohorts" },
  { value: "1,600+", label: "Marks records" },
];

export function DemosHub() {
  const reduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<DemoCategory>("All");

  const filteredPrototypes =
    selectedCategory === "All"
      ? PROTOTYPES
      : PROTOTYPES.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-10 md:pb-16">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-6"
        >
          <Link to="/" className="hover:text-[#121317] transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <span className="text-[#121317] font-medium">Live Demos</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#45474D]">
                INTERACTIVE ENGINEERING SANDBOXES
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-5">
              Explore live working prototypes before we scope a single line.
            </h1>

            <p className="text-base md:text-[18px] text-[#45474D] leading-[1.65] max-w-2xl">
              Built in Kampala &amp; Mukono across 3 years of engineering experience. Test our
              multi-role permissions, offline IndexedDB queuing, UGX Mobile Money settlement, and
              Aura AI (Beta) guardrails directly in your browser.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 space-y-2.5">
              <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25]">
                DELIVERY &amp; OWNERSHIP GUARANTEE
              </div>
              <p className="text-sm text-[#121317] font-medium leading-snug">
                2–4 weeks standard delivery · 1–2 weeks automation sprints.
              </p>
              <p className="text-xs text-[#45474D] leading-relaxed">
                Milestone payments via MTN MoMo, Airtel Money &amp; Card. 100% Source Code &amp;
                Design Files handed over on full payment.
              </p>
            </div>
          </div>
        </div>

        {/* Verified School Production Proof Strip */}
        <div className="mt-10 rounded-3xl bg-[#121317] text-white p-6 md:p-8 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#F4A282] mb-1.5">
                <ShieldCheck size={14} />
                <span>VERIFIED PRODUCTION SYSTEM · UGANDA</span>
              </div>
              <h2 className="text-lg md:text-xl font-medium text-white">
                Smart Report Engine &amp; Academic Control Room
              </h2>
            </div>
            <Link
              to="/demos/academic-control-room"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] active:scale-[0.98] text-white text-xs sm:text-sm font-medium w-fit transition-all"
            >
              <span>Launch Academic Sandbox</span>
              <ArrowRight size={15} className="shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-6">
            {PRODUCTION_METRICS.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <div className="text-2xl font-medium text-white tracking-tight">
                  {metric.value}
                </div>
                <div className="text-[11.5px] text-[#A1A6B3] mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* Filter Pills + Prototype Cards */}
      <section className="py-10 md:py-16 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.16em] text-[#45474D] mb-1">
                CHOOSE A WORKFLOW SANDBOX
              </div>
              <p className="text-sm text-[#6B7280]">
                All interactive demos run locally in your browser with synthetic data.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter demo prototypes by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border active:scale-[0.98] transition-all ${
                      active
                        ? "bg-[#121317] text-white border-[#121317] shadow-[0_6px_16px_rgba(18,19,23,0.12)]"
                        : "bg-white hover:bg-[#EFF2F7] text-[#45474D] border-[rgba(18,19,23,0.1)]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPrototypes.map((proto) => {
                const Icon = proto.icon;
                const badgeStyles =
                  proto.badgeTone === "orange"
                    ? "bg-[rgba(205,94,51,0.1)] border-[rgba(205,94,51,0.24)] text-[#B54D25]"
                    : proto.badgeTone === "obsidian"
                    ? "bg-[#121317] border-[#121317] text-white"
                    : "bg-[#F8F9FC] border-[rgba(18,19,23,0.1)] text-[#45474D]";

                return (
                  <motion.article
                    key={proto.id}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-3xl bg-white border border-[rgba(18,19,23,0.08)] p-6 md:p-8 flex flex-col justify-between shadow-[0_1px_2px_rgba(18,19,23,0.03)] hover:border-[rgba(18,19,23,0.18)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(18,19,23,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.12em] ${badgeStyles}`}
                        >
                          {proto.badge}
                        </span>

                        <Icon
                          size={22}
                          strokeWidth={1.65}
                          className={
                            proto.theme === "ai"
                              ? "text-[#5B4CE6]"
                              : proto.theme === "retail"
                              ? "text-[#059669]"
                              : proto.theme === "healthcare"
                              ? "text-[#0F9D76]"
                              : "text-[#2563EB]"
                          }
                        />
                      </div>

                      <h3 className="text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
                        {proto.title}
                      </h3>

                      <p className="text-sm text-[#45474D] leading-relaxed mb-5">
                        {proto.subtitle}
                      </p>

                      {proto.proofNote && (
                        <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] px-4 py-3 mb-5 text-xs text-[#121317]">
                          <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#B54D25] block mb-1">
                            LIVE PRODUCTION FOOTPRINT
                          </span>
                          <span className="font-medium">{proto.proofNote}</span>
                        </div>
                      )}

                      <div className="mb-5">
                        <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280] mb-2.5">
                          WHAT YOU CAN TEST INSIDE
                        </div>
                        <ul className="space-y-2">
                          {proto.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#45474D]"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-[#CD5E33] shrink-0 mt-0.5"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mb-6">
                        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280] mr-1">
                          ROLES:
                        </span>
                        {proto.roles.map((role) => (
                          <span
                            key={role}
                            className="px-2.5 py-0.5 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[11px] font-medium text-[#121317]"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={proto.launchHref}
                        className="px-5 py-3 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
                      >
                        <span>Launch Interactive Demo</span>
                        <ArrowRight size={15} />
                      </Link>

                      {proto.id === "academic-control-room" && (
                        <Link
                          to="/products/smart-report-engine"
                          className="px-4 py-2.5 rounded-full bg-[#FAF7F2] hover:bg-[#F0ECE4] border border-[rgba(18,19,23,0.1)] text-[#121317] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Product Page</span>
                          <ArrowUpRight size={14} className="text-[#0F4D25]" />
                        </Link>
                      )}
                      <Link
                        to={proto.scopeHref}
                        className="px-4 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.08)] text-[#121317] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Scope similar build</span>
                        <ArrowUpRight size={14} className="text-[#CD5E33]" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Arch Engineering Sandboxes */}
      <section className="py-14 md:py-20 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
              <Layers size={22} strokeWidth={1.65} className="text-[#CD5E33] mb-4" />
              <h3 className="text-lg font-medium text-[#121317] mb-2">
                Click-through clarity upfront
              </h3>
              <p className="text-sm text-[#45474D] leading-relaxed">
                Your staff test realistic screens and role boundaries early so nothing is lost in
                translation between Kampala, Mukono, or remote teams.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
              <Sparkles size={22} strokeWidth={1.65} className="text-[#5B4CE6] mb-4" />
              <h3 className="text-lg font-medium text-[#121317] mb-2">
                Built for Ugandan realities
              </h3>
              <p className="text-sm text-[#45474D] leading-relaxed">
                Offline-capable IndexedDB sync for intermittent connections, native UGX currency
                math, and direct MTN MoMo, Airtel Money &amp; Card reconciliation.
              </p>
            </div>

            <div className="rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-6 transition-all duration-300 hover:-translate-y-0.5">
              <Code2 size={22} strokeWidth={1.65} className="text-[#CD5E33] mb-4" />
              <h3 className="text-lg font-medium text-[#121317] mb-2">
                100% Source Code &amp; Design ownership
              </h3>
              <p className="text-sm text-[#45474D] leading-relaxed">
                Zero monthly lock-in. Upon full milestone payment, all Git repositories, database
                migrations, and design files transfer cleanly to your organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
