import { lazy, useState } from "react";
import { useSearchParams } from "react-router";
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../utils/contactLinks";
import { NEED_OPTIONS } from "../utils/enquiry";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { WhatsAppIcon } from "../components/shared/ChannelBrandIcons";
import { EnquiryComposer } from "../components/shared/EnquiryComposer";
import { LazySection } from "../components/shared/LazySection";
import type { FAQItem } from "../components/shared/FAQAccordionSection";

const WhatHappensNextSection = lazy(() =>
  import("../components/shared/WhatHappensNextSection").then((m) => ({ default: m.WhatHappensNextSection }))
);
const FAQAccordionSection = lazy(() =>
  import("../components/shared/FAQAccordionSection").then((m) => ({ default: m.FAQAccordionSection }))
);

const COMMITMENTS = [
  "Written scope & milestone plan agreed before build begins",
  "Typical timelines: 2–4 weeks standard · 1–2 weeks automation (estimates agreed in writing)",
  "Milestone payments via Card (USD) or MTN MoMo & Airtel Money (UGX)",
  "100% custom Source Code & Design Files handed over upon full payment",
  "Direct collaboration with Kampala & Mukono engineers — zero call-center layers",
];

const CONTACT_FAQS: FAQItem[] = [
  {
    q: "How does a discovery conversation work?",
    a: "Send your short brief via WhatsApp, email, or phone. We review your workflows, walk through relevant live sandboxes or production proof, and align on a clear written scope and milestone schedule before you pay anything.",
  },
  {
    q: "How do I start with Arch Agent SaaS ($15 / $49 / $115+)?",
    a: "Select Arch Agent SaaS in the scoping form above or message us on WhatsApp with your industry and preferred plan. We help provision your isolated PostgreSQL 17 workspace, load your initial playbook, and confirm Card (USD) or MTN MoMo / Airtel Money (UGX) billing.",
  },
  {
    q: "Do we pay 100% upfront for custom software?",
    a: "No. Custom builds are split into written milestones so you review working software on staging before releasing each milestone.",
  },
  {
    q: "Who owns the Source Code and Design Files?",
    a: "For custom builds, 100% of custom deliverable Source Code and Design Files are transferred to your organization upon full payment. For Arch Agent SaaS subscriptions, Arch Computing retains platform IP while your organization owns all of its workspace data.",
  },
];

function resolveServiceOption(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;

  const exact = (NEED_OPTIONS as readonly string[]).find((opt) => opt.toLowerCase() === cleaned);
  if (exact) return exact;

  if (cleaned.includes("smart report") || cleaned.includes("school") || cleaned.includes("education")) {
    return "Smart Report Engine (School Platform)";
  }
  if (
    cleaned.includes("custom ai") ||
    cleaned.includes("sprint") ||
    cleaned.includes("automation") ||
    cleaned.includes("rag") ||
    cleaned.includes("triage")
  ) {
    return "Arch Agent Custom AI Sprint";
  }
  if (
    cleaned.includes("arch agent") ||
    cleaned.includes("agent") ||
    cleaned.includes("aura") ||
    cleaned.includes("ai") ||
    cleaned.includes("whatsapp")
  ) {
    return "Arch Agent SaaS ($15–$115+/mo)";
  }
  if (
    cleaned.includes("database") ||
    cleaned.includes("sql") ||
    cleaned.includes("schema") ||
    cleaned.includes("postgres")
  ) {
    return "Database Architecture";
  }
  if (
    cleaned.includes("ads") ||
    cleaned.includes("motion") ||
    cleaned.includes("content") ||
    cleaned.includes("reel")
  ) {
    return "Digital Ads, Motion & Content";
  }
  if (
    cleaned.includes("web") ||
    cleaned.includes("commerce") ||
    cleaned.includes("store") ||
    cleaned.includes("checkout") ||
    cleaned.includes("site")
  ) {
    return "Web & E-Commerce";
  }
  if (
    cleaned.includes("brand") ||
    cleaned.includes("design") ||
    cleaned.includes("ui") ||
    cleaned.includes("ux") ||
    cleaned.includes("figma")
  ) {
    return "Brand & Product Design";
  }
  if (
    cleaned.includes("software") ||
    cleaned.includes("system") ||
    cleaned.includes("erp") ||
    cleaned.includes("pos") ||
    cleaned.includes("retail") ||
    cleaned.includes("clinic") ||
    cleaned.includes("healthcare") ||
    cleaned.includes("enterprise") ||
    cleaned.includes("data")
  ) {
    return "Software & Data Systems";
  }
  if (cleaned.includes("advice") || cleaned.includes("not sure") || cleaned.includes("consult")) {
    return "Not sure yet — need advice";
  }

  return null;
}

function buildPlanBrief(planRaw: string | null): string | undefined {
  if (!planRaw) return undefined;
  const p = planRaw.trim().toLowerCase();
  if (p === "starter") {
    return "Interested in setting up an Arch Agent Starter workspace ($15/mo — Web Widget & Email).";
  }
  if (p === "pro") {
    return "Interested in setting up an Arch Agent Pro workspace ($49/mo — WhatsApp + all 6 omnichannels).";
  }
  if (p === "enterprise") {
    return "Interested in an Arch Agent Enterprise workspace ($115+/mo — dedicated setup, BYOK & custom integrations).";
  }
  return undefined;
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service");
  const preselectedPlan = searchParams.get("plan");
  const resolvedNeed = resolveServiceOption(preselectedService);
  const prefilledBrief = buildPlanBrief(preselectedPlan);

  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  const copyToClipboard = (value: string, field: "phone" | "email") => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Editorial Header */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-12 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3.5 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                CONTACT · DIRECT SCOPING
              </span>
            </div>

            <h1 className="text-[clamp(1.85rem,6.8vw,3.375rem)] sm:text-5xl md:text-[54px] font-[450] tracking-[-0.03em] leading-[1.08] break-words text-[#121317] mb-4 md:mb-5">
              Start a conversation with our team.
            </h1>

            <p className="text-[15px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.6] md:leading-[1.65] max-w-2xl">
              Share what you need, your business type, and your target timeline below—then open WhatsApp, copy your message, or reach us by email or phone.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Consultation Grid */}
      <section className="pb-14 md:pb-24 overflow-x-clip bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Left Column: Direct Enquiry Composer */}
            <div className="lg:col-span-7 min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-8 md:p-9">
              <div className="pb-5 mb-6 border-b border-[rgba(18,19,23,0.08)]">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#B54D25]">
                  DIRECT ENQUIRY
                </div>
                <h2 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mt-0.5">
                  Scope your project or Arch Agent setup
                </h2>
              </div>
              <EnquiryComposer
                defaultNeed={resolvedNeed ?? undefined}
                defaultBrief={prefilledBrief}
              />
            </div>

            {/* Right Column: Direct Channels + Commercial Commitments */}
            <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
              {/* Direct Channels Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#121317] text-white p-5 sm:p-7 md:p-8 border border-white/10">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#E87A4F] mb-2.5 sm:mb-3">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-white mb-2">
                  Speak with the engineering team directly
                </h2>
                <p className="text-sm text-[#C8CDD8] leading-relaxed mb-5 sm:mb-7">
                  Prefer a quick message or call instead of filling out a brief? Reach us directly on WhatsApp, phone, or email.
                </p>

                <div className="space-y-3.5 sm:space-y-4">
                  {/* Direct Phone Dialer + WhatsApp */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <Phone size={20} strokeWidth={1.75} className="text-[#E87A4F] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs text-[#C8CDD8] mb-0.5">
                            Direct Phone Dialer
                          </div>
                          <a
                            href={getPhoneHref()}
                            aria-label={`Call Arch Computing at ${BRAND.phoneDisplay}`}
                            className="text-[15px] font-medium text-white hover:text-[#E87A4F] transition-colors block truncate"
                          >
                            {BRAND.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(BRAND.phoneDisplay, "phone")}
                        aria-label="Copy phone number"
                        className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all cursor-pointer"
                      >
                        {copiedField === "phone" ? <Check size={15} /> : <Copy size={15} />}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                      <a
                        href={getPhoneHref()}
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.97] text-xs font-medium text-white inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Phone size={13} className="text-[#E87A4F]" />
                        <span>Call Dialer</span>
                      </a>
                      <a
                        href={getWhatsAppHref(resolvedNeed || "/contact")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-white/10 hover:bg-emerald-500/20 active:scale-[0.97] text-xs font-medium text-white inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <WhatsAppIcon size={14} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <Mail size={20} strokeWidth={1.75} className="text-[#E87A4F] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs text-[#C8CDD8] mb-0.5">Email App (Prefilled)</div>
                        <a
                          href={getMailtoHref(resolvedNeed || "/contact")}
                          className="text-[14.5px] sm:text-[15px] font-medium text-white hover:text-[#E87A4F] transition-colors block truncate"
                        >
                          {BRAND.contactEmail}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(BRAND.contactEmail, "email")}
                      aria-label="Copy email address"
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all cursor-pointer"
                    >
                      {copiedField === "email" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 flex items-start gap-3">
                    <MapPin size={20} strokeWidth={1.75} className="text-[#E87A4F] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#C8CDD8] mb-0.5">Location</div>
                      <div className="text-[15px] font-medium text-white">
                        Mukono &amp; Kampala, Uganda
                      </div>
                      <div className="text-xs text-[#C8CDD8] mt-0.5">
                        Serving Ugandan, East African &amp; remote teams
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Commercial Terms & Commitments Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 sm:p-7 md:p-8">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#B54D25] mb-2">
                  COMMERCIAL TERMS &amp; COMMITMENTS
                </div>
                <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-5">
                  What you can count on
                </h3>

                <ul className="space-y-3">
                  {COMMITMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#121317] leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#B54D25] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LazySection minHeight="220px">
        <WhatHappensNextSection surface="whisper" />
      </LazySection>

      <div className="pb-8 md:pb-12 bg-white">
        <LazySection minHeight="220px">
          <FAQAccordionSection
            eyebrow="CONSULTATION FAQ"
            title="Before you reach out"
            subtitle="Straightforward answers on discovery calls, Arch Agent onboarding, milestone payments, and handover."
            items={CONTACT_FAQS}
            surface="white"
          />
        </LazySection>
      </div>
    </div>
  );
}
