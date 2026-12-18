import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Layers,
  Link2,
  Mail,
  MessageSquare,
  Minus,
  Play,
  Plus,
  Search,
  X,
} from "lucide-react";
import { BRAND } from "../../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../../utils/contactLinks";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { WhatsAppIcon } from "../../components/shared/ChannelBrandIcons";
import { WhatHappensNextSection } from "../../components/shared/WhatHappensNextSection";
import { CTASection } from "../../components/CTASection";

type FAQCategory =
  | "All"
  | "Process & Timelines"
  | "Pricing & Payments"
  | "Ownership & Support"
  | "Arch Agent & Tech";

interface BuyerFAQLink {
  label: string;
  to: string;
}

interface BuyerFAQ {
  id: string;
  category: Exclude<FAQCategory, "All">;
  q: string;
  a: string;
  links?: BuyerFAQLink[];
}

const CATEGORIES: FAQCategory[] = [
  "All",
  "Process & Timelines",
  "Pricing & Payments",
  "Ownership & Support",
  "Arch Agent & Tech",
];

const BUYER_FAQS: BuyerFAQ[] = [
  {
    id: "timelines",
    category: "Process & Timelines",
    q: "How long does a typical software or web project take?",
    a: "Standard custom software platforms, web portals, and e-commerce builds are scoped for 2–4 weeks. Focused custom AI workflow sprints typically ship in 1–2 weeks once requirements are agreed, while Arch Agent SaaS workspaces ($15+/mo) onboard immediately.",
    links: [{ label: "Explore capabilities", to: "/capabilities" }],
  },
  {
    id: "getting-started",
    category: "Process & Timelines",
    q: "How do we start before committing to a full build?",
    a: "Test our interactive browser sandboxes on /demos first, or send us a few lines on WhatsApp (+256 762 336 559) or email (archcomputing3@gmail.com). We hold a focused discovery call to map your workflows, walk through relevant modules we have built in production, and share a clear written proposal with milestones before you pay anything.",
    links: [{ label: "Try interactive demos", to: "/demos" }],
  },
  {
    id: "interactive-demos-sandbox",
    category: "Process & Timelines",
    q: "How can we test Arch Computing's /demos interactive sandboxes before committing to build?",
    a: "Visit /demos to launch seven browser-based interactive prototypes running local synthetic data—covering the Academic Control Room (modeled on our Smart Report Engine), Retail POS & MTN MoMo / Airtel Money Settlement, Arch Agent Control Tower, Clinic Patient Ops, Kasra Couture Atelier, Eddy Motors OBD2 Rescue, and Savannah Table KDS. You can switch staff roles, simulate Mobile Money pushes, and test read-only SQL and PII guardrails with zero setup or login required.",
    links: [
      { label: "Open /demos hub", to: "/demos" },
      { label: "Arch Agent Control Tower demo", to: "/demos/aura-ai-control-tower" },
    ],
  },
  {
    id: "location-remote",
    category: "Process & Timelines",
    q: "Do you work only in Uganda, or with remote teams too?",
    a: "We are based in Kampala and Mukono, Uganda with 3 years of engineering experience. We build for Ugandan schools, clinics, and SMEs—tailoring systems for local Mobile Money and lean bandwidth—while also collaborating seamlessly with remote teams anywhere.",
  },
  {
    id: "production-proof",
    category: "Process & Timelines",
    q: "Can we see a real system Arch Computing has shipped in production?",
    a: "Yes. Our Smart Report Engine & Academic Control Room is 1 system in production used by over 20 teachers and 19 active staff, managing 207 enrolled learners, 19 active cohorts, and 1,600+ live marks records. You can explore an interactive sandbox of it on /demos or walk through the live architecture with us on a consultation.",
    links: [{ label: "Launch Academic Control Room demo", to: "/demos/academic-control-room" }],
  },
  {
    id: "unbundled-subservices",
    category: "Pricing & Payments",
    q: "Can we hire Arch Computing for a single unbundled capability instead of a full project?",
    a: "Yes. Every core discipline is available independently so you only pay for what your team needs right now. You can hire us strictly for Legacy Database Migration (clean Excel/CSV ledgers into PostgreSQL/Supabase), a Product UI/UX Prototype, Mobile Money (MTN MoMo & Airtel Money) API Integration, or a focused Custom SaaS MVP—each with written milestones and 100% Source Code and Design File handover on full payment.",
    links: [
      { label: "View all capabilities", to: "/capabilities" },
      { label: "Legacy Data Migration", to: "/services/database/legacy-data-migration" },
      { label: "Product UI/UX Design", to: "/services/design/product-ui-ux" },
      { label: "API & MoMo Integrations", to: "/services/software-development/api-payment-integrations" },
      { label: "Custom SaaS MVP", to: "/services/software-development/custom-saas" },
    ],
  },
  {
    id: "engagement-models",
    category: "Pricing & Payments",
    q: "Which engagement models does Arch Computing offer?",
    a: "We structure work around four transparent models: (1) Fixed-Milestone Scope for standard 2–4 week software, web, or portal builds with upfront pricing; (2) Focused Automation Sprint for 1–2 week Arch Agent custom workflows, WhatsApp routing, or reporting pipelines; (3) Discovery & Prototype Sprint when you want clickable UI/UX screens and a relational schema validated before engineering; and (4) Post-Launch Continuity for launch handover, ongoing maintenance, or incremental feature sprints — alongside Arch Agent SaaS subscriptions starting at $15/mo.",
    links: [
      { label: "Explore capabilities", to: "/capabilities" },
      { label: "Post-Launch Continuity & Support", to: "/support" },
    ],
  },
  {
    id: "pricing-model",
    category: "Pricing & Payments",
    q: "How do you structure pricing and project milestones?",
    a: "Every project is scoped upfront into clear written milestones with transparent pricing—no hidden fees or open-ended billing surprises. You inspect working progress on staging at each stage before releasing the next milestone.",
  },
  {
    id: "payment-methods",
    category: "Pricing & Payments",
    q: "Which payment methods do you accept?",
    a: "We accept Mobile Money (MTN MoMo & Airtel Money) as well as Card payments, tied directly to agreed delivery milestones.",
  },
  {
    id: "upfront-payment",
    category: "Pricing & Payments",
    q: "Do we have to pay 100% upfront?",
    a: "No. Payments are split across project milestones so your team sees tangible, testable software before moving to the next phase and final handover.",
  },
  {
    id: "ownership",
    category: "Ownership & Support",
    q: "Who owns the Source Code and Design Files when the project finishes?",
    a: "You do. Upon full payment, 100% of the Source Code and Design Files are handed over directly to your organization. You retain complete control to host, extend, and operate your software with zero vendor lock-in.",
  },
  {
    id: "post-launch",
    category: "Ownership & Support",
    q: "What happens after our system goes live?",
    a: "We conduct role-based Launch Handover sessions so your administrators, teachers, or operators know every workflow confidently. After launch, you can choose ongoing Continuity Maintenance or Focused Feature Sprints via our Support hub—reaching our Kampala & Mukono engineers directly on WhatsApp and email.",
    links: [{ label: "Open Support & Continuity hub", to: "/support" }],
  },
  {
    id: "data-migration",
    category: "Ownership & Support",
    q: "Can you migrate our existing spreadsheets or paper records into a new system?",
    a: "Yes. Before writing application screens, we help audit and clean your existing Excel/CSV spreadsheets or paper ledgers into a structured relational database with clean IDs, role permissions, and backups.",
    links: [{ label: "Database Migration service", to: "/services/database/legacy-data-migration" }],
  },
  {
    id: "arch-ai-beta",
    category: "Arch Agent & Tech",
    q: "What is Arch Agent and how does it differ from custom AI sprints?",
    a: "Arch Agent is our flagship 24/7 digital customer support employee platform (Starter $15/mo, Pro $49/mo, Enterprise $115+/mo) running on isolated PostgreSQL 17 tenant schemas, <2ms RAG retrieval, and a 4-check precision gate across 6 omnichannels. When you need bespoke internal pipelines — such as custom read-only SQL views or Mobile Money receipt matching — we deliver those as 1–2 week custom AI engineering sprints.",
    links: [
      { label: "Explore Arch Agent Hub", to: "/products/arch-agent" },
      { label: "Inspect Control Tower sandbox", to: "/demos/aura-ai-control-tower" },
    ],
  },
  {
    id: "aura-ai-governance",
    category: "Arch Agent & Tech",
    q: "How does Arch Agent handle read-only SQL views, PII masking, and human escalation gates?",
    a: "Every Arch Agent workflow is engineered with infrastructure-level guardrails rather than prompt-only promises: custom database assistants run against dedicated read-only SQL views (SELECT-only roles with zero write/delete permissions), pattern-based middleware masks common PII tokens before storage, and confidence thresholds or monetary limits trigger mandatory human escalation gates so staff approve high-stakes actions.",
    links: [
      { label: "AI Governance & Security", to: "/services/aura-ai/ai-governance-security" },
      { label: "Try Arch Agent Control Tower", to: "/demos/aura-ai-control-tower" },
    ],
  },
  {
    id: "tech-stack",
    category: "Arch Agent & Tech",
    q: "What technology stack do you build with?",
    a: "We engineer with React, TypeScript, modern CSS, relational SQL databases (including PostgreSQL and Supabase), server-side PDF report pipelines, and direct Mobile Money (MTN MoMo / Airtel Money) and WhatsApp APIs.",
    links: [{ label: "Browse all capabilities", to: "/capabilities" }],
  },
  {
    id: "low-bandwidth",
    category: "Arch Agent & Tech",
    q: "Will our software still feel fast on slower connections?",
    a: "Yes. We optimize payloads, avoid heavy visual bloat, and design resilient data-entry flows so staff on mobile data or uneven school Wi-Fi can complete marks entry, billing, or roster updates reliably.",
  },
];

export function FAQs() {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState<FAQCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(BUYER_FAQS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const hashId = location.hash.replace(/^#/, "");
    if (!hashId) return;
    const match = BUYER_FAQS.find((item) => item.id === hashId);
    if (match) {
      setActiveCategory("All");
      setSearchQuery("");
      setOpenId(match.id);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(match.id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [location.hash]);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BUYER_FAQS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleCopyLink = (faqId: string) => {
    const shareUrl = `${window.location.origin}/resources/faqs#${faqId}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    window.history.replaceState(null, "", `#${faqId}`);
    setCopiedId(faqId);
    window.setTimeout(() => {
      setCopiedId((current) => (current === faqId ? null : current));
    }, 2000);
  };

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Header + Search & Category Filters */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-16 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="inline-flex items-center gap-2.5 mb-3 md:mb-5">
            <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              RESOURCES · FAQS
            </span>
          </div>

          <h1 className="text-[clamp(1.85rem,6.8vw,3.5rem)] sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-3.5 md:mb-5">
            Frequently asked questions
          </h1>

          <p className="text-[14.5px] sm:text-lg text-[#45474D] leading-[1.55] max-w-2xl mb-5 md:mb-7">
            Direct answers on unbundled services, engagement models, Mobile Money and Card milestones, Source Code ownership, Arch Agent AI guardrails, and interactive sandboxes.
          </p>

          {/* Quick Cross-Links to /demos & /capabilities */}
          <div className="flex flex-wrap items-center gap-2 mb-5 md:mb-8">
            <Link
              to="/demos"
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#FAF6F3] hover:bg-white active:scale-[0.97] border border-[rgba(205,94,51,0.28)] text-xs sm:text-[13px] font-medium text-[#121317] inline-flex items-center gap-2 transition-all"
            >
              <Play size={13} className="text-[#B54D25]" />
              <span>Test interactive /demos</span>
              <ArrowRight size={13} className="text-[#B54D25]" />
            </Link>
            <Link
              to="/capabilities"
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#F8F9FC] hover:bg-white active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-xs sm:text-[13px] font-medium text-[#121317] inline-flex items-center gap-2 transition-all"
            >
              <Layers size={13} className="text-[#B54D25]" />
              <span>Explore /capabilities</span>
              <ArrowRight size={13} className="text-[#45474D]" />
            </Link>
          </div>

          {/* Search Input */}
          <div className="relative mb-4 md:mb-6">
            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B5563] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search timelines, unbundled services, MoMo, Arch Agent guardrails, /demos..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] focus:border-[#CD5E33] focus:bg-white focus:outline-none py-3.5 pl-12 pr-12 text-[15px] text-[#121317] placeholder:text-[#4B5563] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#45474D] hover:text-[#121317]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Pills + Result Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              tabIndex={0}
              className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible hide-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0"
              role="tablist"
              aria-label="FAQ categories"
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
                        : "bg-[#F8F9FC] text-[#45474D] border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.2)] hover:text-[#121317]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.12em] text-[#4B5563] shrink-0">
              {filteredFaqs.length} OF {BUYER_FAQS.length} QUESTIONS
            </span>
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="pb-12 md:pb-20 lg:pb-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
          {filteredFaqs.length > 0 ? (
            <div className="divide-y divide-[rgba(18,19,23,0.09)] border-y border-[rgba(18,19,23,0.09)]">
              {filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                const isCopied = copiedId === item.id;
                return (
                  <div key={item.id} id={item.id} className="py-5 md:py-6 scroll-mt-28">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full flex items-start justify-between gap-6 text-left group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] focus-visible:ring-offset-4 cursor-pointer"
                    >
                      <div>
                        <span className="block font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] mb-1.5">
                          {item.category}
                        </span>
                        <span className="text-[17px] md:text-[19px] font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#B54D25] transition-colors leading-snug block">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? "bg-[#121317] border-[#121317] text-white"
                            : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] text-[#121317] group-hover:border-[rgba(18,19,23,0.2)]"
                        }`}
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 pr-2 sm:pr-10 text-[15px] md:text-base text-[#45474D] leading-[1.65]">
                            <p>{item.a}</p>

                            <div className="mt-4 pt-3.5 border-t border-[rgba(18,19,23,0.06)] flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                {item.links?.map((link) => (
                                  <Link
                                    key={link.to}
                                    to={link.to}
                                    className="px-3.5 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#FAF6F3] border border-[rgba(18,19,23,0.08)] text-xs font-medium text-[#121317] inline-flex items-center gap-1.5 transition-colors"
                                  >
                                    <span>{link.label}</span>
                                    <ArrowRight size={12} className="text-[#B54D25]" />
                                  </Link>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleCopyLink(item.id)}
                                aria-label={`Copy link #${item.id} to ${item.q}`}
                                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[11px] text-[#45474D] hover:text-[#121317] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                {isCopied ? (
                                  <>
                                    <Check size={12} className="text-[#B54D25]" />
                                    <span>Copied #{item.id}</span>
                                  </>
                                ) : (
                                  <>
                                    <Link2 size={12} className="text-[#B54D25]" />
                                    <span>Copy link #{item.id}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-14 px-6 rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-center">
              <p className="text-base font-[450] text-[#121317] mb-2">
                No matching questions found
              </p>
              <p className="text-sm text-[#45474D] mb-6">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="px-5 py-2.5 rounded-full bg-[#121317] text-white text-sm font-medium hover:bg-[#2F3034]"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Direct Contact & Cross-Link Strip */}
          <div className="mt-12 rounded-3xl bg-[#FAF6F3] border border-[rgba(18,19,23,0.08)] p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] block mb-1.5">
                  STILL HAVE A SPECIFIC QUESTION?
                </span>
                <p className="text-base font-[450] text-[#121317]">
                  Ask our Kampala &amp; Mukono engineering desk directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={getWhatsAppHref("/resources/faqs")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2"
                >
                  <WhatsAppIcon size={15} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={getPhoneHref()}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-xs sm:text-sm font-medium inline-flex items-center gap-2"
                >
                  <span>Call</span>
                </a>
                <a
                  href={getMailtoHref("/resources/faqs")}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-xs sm:text-sm font-medium inline-flex items-center gap-2"
                >
                  <Mail size={14} className="text-[#45474D]" />
                  <span>Email us</span>
                </a>
                <Link
                  to="/support"
                  className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#45474D] hover:text-[#121317] inline-flex items-center gap-1.5"
                >
                  <span>Support hub</span>
                  <ArrowRight size={13} className="text-[#B54D25]" />
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3 text-xs text-[#45474D]">
              <span className="font-['JetBrains_Mono'] uppercase tracking-[0.12em] text-[11px] text-[#4B5563]">
                QUICK NEXT STEPS
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/demos"
                  className="font-medium text-[#121317] hover:text-[#B54D25] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Try /demos interactive sandboxes</span>
                  <ArrowRight size={13} className="text-[#B54D25]" />
                </Link>
                <Link
                  to="/capabilities"
                  className="font-medium text-[#121317] hover:text-[#B54D25] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Browse /capabilities &amp; unbundled services</span>
                  <ArrowRight size={13} className="text-[#B54D25]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatHappensNextSection surface="whisper" />
      <CTASection />
    </div>
  );
}
