import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Mail, MessageSquare, Minus, Plus, Search, X } from "lucide-react";
import { BRAND } from "../../brand";
import { WhatHappensNextSection } from "../../components/shared/WhatHappensNextSection";
import { CTASection } from "../../components/CTASection";

type FAQCategory =
  | "All"
  | "Process & Timelines"
  | "Pricing & Payments"
  | "Ownership & Support"
  | "Arch AI & Tech";

interface BuyerFAQ {
  id: string;
  category: Exclude<FAQCategory, "All">;
  q: string;
  a: string;
}

const CATEGORIES: FAQCategory[] = [
  "All",
  "Process & Timelines",
  "Pricing & Payments",
  "Ownership & Support",
  "Arch AI & Tech",
];

const BUYER_FAQS: BuyerFAQ[] = [
  {
    id: "timelines",
    category: "Process & Timelines",
    q: "How long does a typical software or web project take?",
    a: "Standard custom software platforms, web portals, and e-commerce builds are scoped for 2–4 weeks. Focused workflow automations and Arch AI (Beta) integrations typically ship in 1–2 weeks once requirements are agreed.",
  },
  {
    id: "getting-started",
    category: "Process & Timelines",
    q: "How do we start before committing to a full build?",
    a: "Send us a few lines on WhatsApp (+256 762 336 559) or email (archcomputing3@gmail.com). We hold a focused discovery call to map your workflows, walk through relevant modules we have built in production, and share a clear written proposal with milestones before you pay anything.",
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
    a: "Yes. Our Smart Report Engine & Academic Control Room is 1 system in production used by over 20 teachers and 19 active staff, managing 207 enrolled learners, 19 active cohorts, and 1,600+ live marks records. We can walk you through the live architecture during a consultation.",
  },
  {
    id: "pricing-model",
    category: "Pricing & Payments",
    q: "How do you structure pricing and project milestones?",
    a: "Every project is scoped upfront into clear written milestones with transparent pricing—no hidden fees or open-ended billing surprises. You inspect working progress at each stage before releasing the next milestone.",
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
    a: "We conduct role-based handover sessions so your administrators, teachers, or operators know every workflow confidently. After launch, you have direct access to us via WhatsApp and email for ongoing maintenance or new feature sprints.",
  },
  {
    id: "data-migration",
    category: "Ownership & Support",
    q: "Can you migrate our existing spreadsheets or paper records into a new system?",
    a: "Yes. Before writing application screens, we help audit and clean your existing Excel/CSV spreadsheets or paper ledgers into a structured relational database with clean IDs, role permissions, and backups.",
  },
  {
    id: "arch-ai-beta",
    category: "Arch AI & Tech",
    q: "What is Arch AI (Beta) and what does it actually automate?",
    a: "Arch AI is currently in Beta. Rather than vague chatbots, we build focused 1–2 week automations anchored to your real data—such as WhatsApp enquiry routing, structured intake capture, receipt matching, and automated operational summaries with human handoff.",
  },
  {
    id: "tech-stack",
    category: "Arch AI & Tech",
    q: "What technology stack do you build with?",
    a: "We engineer with React, TypeScript, modern CSS, relational SQL databases (including PostgreSQL and Supabase), server-side PDF report pipelines, and direct Mobile Money (MTN MoMo / Airtel Money) and WhatsApp APIs.",
  },
  {
    id: "low-bandwidth",
    category: "Arch AI & Tech",
    q: "Will our software still feel fast on slower connections?",
    a: "Yes. We optimize payloads, avoid heavy visual bloat, and design resilient data-entry flows so staff on mobile data or uneven school Wi-Fi can complete marks entry, billing, or roster updates reliably.",
  },
];

export function FAQs() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(BUYER_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BUYER_FAQS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Header + Search & Category Filters */}
      <section className="pt-28 md:pt-36 pb-12 md:pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              RESOURCES · FAQS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-5">
            Frequently asked questions
          </h1>

          <p className="text-base sm:text-lg text-[#45474D] leading-[1.6] max-w-2xl mb-9">
            Direct answers on project timelines, Mobile Money and Card milestones, Source Code ownership, Arch AI (Beta), and post-launch support.
          </p>

          {/* Search Input */}
          <div className="relative mb-6">
            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search timelines, Mobile Money, ownership, Arch AI..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] focus:border-[#CD5E33] focus:bg-white focus:outline-none py-3.5 pl-12 pr-12 text-[15px] text-[#121317] placeholder:text-[#6B7280] transition-colors"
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

          {/* Category Pills */}
          <div
            className="flex flex-wrap gap-2"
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors ${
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
        </div>
      </section>

      {/* Accordion List */}
      <section className="pb-20 md:pb-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {filteredFaqs.length > 0 ? (
            <div className="divide-y divide-[rgba(18,19,23,0.09)] border-y border-[rgba(18,19,23,0.09)]">
              {filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-5 md:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 text-left group focus:outline-none"
                    >
                      <div>
                        <span className="block font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                          {item.category}
                        </span>
                        <span className="text-[17px] md:text-[19px] font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#CD5E33] transition-colors leading-snug block">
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

                    {isOpen && (
                      <div className="pt-4 pr-10 text-[15px] md:text-base text-[#45474D] leading-[1.65]">
                        {item.a}
                      </div>
                    )}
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

          {/* Direct Contact Strip */}
          <div className="mt-12 rounded-3xl bg-[#FAF6F3] border border-[rgba(18,19,23,0.08)] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33] block mb-1.5">
                STILL HAVE A SPECIFIC QUESTION?
              </span>
              <p className="text-base font-[450] text-[#121317]">
                Ask our Kampala &amp; Mukono engineering desk directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2"
              >
                <MessageSquare size={14} className="text-[#CD5E33]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${BRAND.contactEmail}`}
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
                <ArrowRight size={13} className="text-[#CD5E33]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhatHappensNextSection surface="whisper" />
      <CTASection />
    </div>
  );
}
