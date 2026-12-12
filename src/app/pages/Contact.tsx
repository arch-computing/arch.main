import { lazy, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarClock,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Database,
  Film,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../utils/contactLinks";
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

type StepId = 1 | 2 | 3;

interface CapabilityOption {
  label: string;
  summary: string;
  accentHex: string;
  softBgHex: string;
  borderRgba: string;
  icon: typeof Database;
}

const CAPABILITY_OPTIONS: CapabilityOption[] = [
  {
    label: "Software & Data Systems",
    summary: "Operational portals, school/clinic systems, POS & custom ERPs.",
    accentHex: "#B54D25",
    softBgHex: "#FAF6F3",
    borderRgba: "rgba(205, 94, 51, 0.35)",
    icon: Layers,
  },
  {
    label: "Web & E-Commerce",
    summary: "High-trust websites, booking portals & Mobile Money storefronts.",
    accentHex: "#0F766E",
    softBgHex: "#F0FDFA",
    borderRgba: "rgba(15, 118, 110, 0.35)",
    icon: Globe,
  },
  {
    label: "Database Architecture",
    summary: "PostgreSQL schema design, spreadsheet migration & audit trails.",
    accentHex: "#2563EB",
    softBgHex: "#EFF6FF",
    borderRgba: "rgba(37, 99, 235, 0.35)",
    icon: Database,
  },
  {
    label: "Automation & Aura AI (Beta)",
    summary: "WhatsApp intake routing, read-only SQL Q&A & human guardrails.",
    accentHex: "#5B4CE6",
    softBgHex: "#F4F3FF",
    borderRgba: "rgba(91, 76, 230, 0.35)",
    icon: Bot,
  },
  {
    label: "Brand & Product Design",
    summary: "Brand identity systems, UI/UX prototypes & Figma component specs.",
    accentHex: "#BE185D",
    softBgHex: "#FDF2F8",
    borderRgba: "rgba(190, 24, 93, 0.35)",
    icon: Palette,
  },
  {
    label: "Digital Ads, Motion & Content",
    summary: "Launch films, 9:16 paid social creatives & ongoing content management.",
    accentHex: "#B54D25",
    softBgHex: "#FAF6F3",
    borderRgba: "rgba(205, 94, 51, 0.35)",
    icon: Film,
  },
  {
    label: "Not sure yet — need advice",
    summary: "Bring the workflow bottleneck and we’ll map the cleanest architecture.",
    accentHex: "#334155",
    softBgHex: "#F8FAFC",
    borderRgba: "rgba(51, 65, 85, 0.35)",
    icon: Compass,
  },
];

const SERVICE_OPTIONS = CAPABILITY_OPTIONS.map((item) => item.label);

const SPECIALTY_CHIPS = [
  "Operational Dashboard / ERP",
  "POS & Inventory",
  "E-Commerce Storefront",
  "Mobile Money Checkout",
  "Spreadsheet Migration",
  "WhatsApp Triage (Aura AI Beta)",
  "Read-Only SQL Assistant",
  "UI/UX Prototype Sprint",
  "Launch Film & Paid Social",
] as const;

const INTEGRATION_OPTIONS = [
  {
    label: "MTN MoMo & Airtel Money",
    detail: "Collection, reconciliation & milestone receipts",
  },
  {
    label: "Card Payments",
    detail: "Visa / Mastercard gateway checkout",
  },
  {
    label: "Excel/CSV Migration",
    detail: "Validated import from legacy sheets",
  },
  {
    label: "Offline Sync (IndexedDB)",
    detail: "Resilient local capture on low connectivity",
  },
  {
    label: "Aura AI Human Guardrails",
    detail: "Audit logs, PII filtering & staff approval",
  },
] as const;

const TIMELINE_OPTIONS = [
  {
    label: "Automation Sprint (1–2 weeks)",
    detail: "Focused Aura AI Beta workflow, WhatsApp routing, or single automation module.",
  },
  {
    label: "Standard Build (2–4 weeks)",
    detail: "Production web platform, operational portal, or storefront with core integrations.",
  },
  {
    label: "Custom Multi-Module System",
    detail: "Phased architecture spanning multiple departments, roles, and data migrations.",
  },
  {
    label: "Need scoping advice first",
    detail: "Start with a technical walkthrough to size milestones and priorities cleanly.",
  },
] as const;

const ENGAGEMENT_MODELS = [
  {
    label: "Fixed-Milestone Scope",
    detail: "Written deliverables tied to M1–M4 milestone sign-offs via MoMo, Airtel, or Card.",
  },
  {
    label: "Focused Automation Sprint",
    detail: "1–2 week pilot to prove an Aura AI Beta or operational workflow in staging.",
  },
  {
    label: "Discovery & Prototype Sprint",
    detail: "1–3 week architecture blueprint, database schema, and clickable UI/UX prototype.",
  },
  {
    label: "Post-Launch SLA Continuity",
    detail: "Full M1–M4 delivery plus ongoing uptime monitoring, backups, and feature iterations.",
  },
] as const;

const GUARANTEES = [
  "2–4 weeks standard · 1–2 weeks Aura AI Beta · 1–3 weeks Design sprints",
  "MTN MoMo, Airtel Money & Card milestone payments",
  "100% Source Code & Design Files handed over upon full payment",
  "3 years engineering experience · Direct founder-led team",
  "Weekly walkthroughs & milestone sign-off before next payment",
];

const CONTACT_FAQS: FAQItem[] = [
  {
    q: "What should I include in my first message?",
    a: "A few sentences explaining what your team does today, where manual work or spreadsheets are slowing you down, and any target date is plenty. We will help structure the technical scope during our discovery call.",
  },
  {
    q: "How quickly will Arch Computing respond?",
    a: "Enquiries sent via WhatsApp or email are answered directly by our engineering team, so we can schedule a focused discovery walkthrough.",
  },
  {
    q: "How do milestone payments work with Mobile Money or Card?",
    a: "Before any engineering starts, we agree on written milestones. You can pay each milestone via MTN MoMo, Airtel Money, or Card after reviewing working progress from the stage.",
  },
  {
    q: "Do we keep the Source Code and Design Files?",
    a: "Yes. Upon full payment, 100% of the Source Code and Design Files are handed over directly to your organization so you can host, extend, and operate independently.",
  },
  {
    q: "Can we work together if we are outside Kampala or outside Uganda?",
    a: "Yes. While we are based in Mukono and Kampala, Uganda, we collaborate smoothly with teams across East Africa and remote international clients using live staging links and scheduled video check-ins.",
  },
];

const STEP_META: Array<{ id: StepId; code: string; label: string; shortLabel: string }> = [
  { id: 1, code: "01", label: "Capability & Specialties", shortLabel: "Capability" },
  { id: 2, code: "02", label: "Integrations & Model", shortLabel: "Readiness" },
  { id: 3, code: "03", label: "Schedule & Send", shortLabel: "Schedule & Send" },
];

function resolveServiceOption(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;

  const exact = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === cleaned);
  if (exact) return exact;

  const partial = SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase().includes(cleaned) || cleaned.includes(opt.toLowerCase())
  );
  if (partial) return partial;

  if (
    cleaned.includes("aura") ||
    cleaned.includes("automation") ||
    cleaned.includes("ai") ||
    cleaned.includes("whatsapp") ||
    cleaned.includes("triage")
  ) {
    return "Automation & Aura AI (Beta)";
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
    cleaned.includes("data") ||
    cleaned.includes("clinic") ||
    cleaned.includes("school")
  ) {
    return "Software & Data Systems";
  }
  if (cleaned.includes("advice") || cleaned.includes("not sure") || cleaned.includes("consult")) {
    return "Not sure yet — need advice";
  }

  return null;
}

interface MilestoneItem {
  code: string;
  title: string;
  window: string;
  deliverable: string;
}

function buildMilestoneSchedule({
  service,
  timeline,
  engagementModel,
  integrations,
}: {
  service: string;
  timeline: string;
  engagementModel: string;
  integrations: string[];
}): MilestoneItem[] {
  const isAutomationSprint =
    timeline === "Automation Sprint (1–2 weeks)" ||
    engagementModel === "Focused Automation Sprint" ||
    service === "Automation & Aura AI (Beta)";
  const isDesignFocus =
    service === "Brand & Product Design" ||
    engagementModel === "Discovery & Prototype Sprint";
  const isMultiModule = timeline === "Custom Multi-Module System";
  const isAdviceFirst = timeline === "Need scoping advice first";
  const hasSLA = engagementModel === "Post-Launch SLA Continuity";

  let windows = ["Week 1", "Weeks 2–3", "Week 3–4", "Week 4"];
  if (isAdviceFirst) {
    windows = ["Day 1–2", "Week 1", "Weeks 2–3", "Launch Week"];
  } else if (isAutomationSprint && timeline === "Automation Sprint (1–2 weeks)") {
    windows = ["Days 1–2", "Days 3–7", "Days 8–10", "Days 11–14"];
  } else if (isDesignFocus && timeline !== "Custom Multi-Module System") {
    windows = ["Days 1–3", "Week 1–2", "Week 2–3", "Week 3"];
  } else if (isMultiModule) {
    windows = ["Week 1", "Sprints 1–2", "Pre-Rollout", "Go-Live"];
  }

  const integrationNote =
    integrations.length > 0
      ? ` including ${integrations.slice(0, 2).join(" & ")}${
          integrations.length > 2 ? ` (+${integrations.length - 2} more)` : ""
        }`
      : "";

  const m1Deliverable = isAdviceFirst
    ? "Discovery workshop, workflow audit, and written technical scope before engineering begins."
    : isDesignFocus
      ? "Brand/UX audit, information architecture, wireframes, and interactive prototype structure."
      : isAutomationSprint
        ? "Workflow triggers, guardrails, and staging schema mapped for your 1–2 week Aura AI Beta sprint."
        : "Written scope sign-off, database schema, and clickable Figma/system architecture blueprint.";

  const m2Deliverable = isDesignFocus
    ? `Full visual system, responsive UI screens, and design tokens built in Figma${integrationNote}.`
    : isAutomationSprint
      ? `Core automation & routing workflows built in staging${integrationNote} with human-in-the-loop controls.`
      : `Production frontend, API, and database modules shipped to staging${integrationNote} with weekly walkthroughs.`;

  const m3Deliverable = isDesignFocus
    ? "Usability walkthrough, responsive breakpoints audit, accessibility checks, and developer handoff prep."
    : "End-to-end testing, role/permission checks, payment or guardrail verification, and team UAT sign-off.";

  const m4Deliverable = hasSLA
    ? "Production cutover, 100% Source Code & Design Files handover, plus ongoing Post-Launch SLA continuity."
    : "Production deployment, staff walkthrough, and 100% Source Code & Design Files handed over upon final milestone.";

  return [
    {
      code: "M1",
      title: "Kickoff & Schema/Prototype",
      window: windows[0],
      deliverable: m1Deliverable,
    },
    {
      code: "M2",
      title: "Core Build",
      window: windows[1],
      deliverable: m2Deliverable,
    },
    {
      code: "M3",
      title: "QA & Security",
      window: windows[2],
      deliverable: m3Deliverable,
    },
    {
      code: "M4",
      title: "Launch & Source Handover",
      window: windows[3],
      deliverable: m4Deliverable,
    },
  ];
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service");
  const shouldReduceMotion = useReducedMotion();
  const step3FormRef = useRef<HTMLFormElement>(null);

  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [integrations, setIntegrations] = useState<string[]>(["MTN MoMo & Airtel Money"]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1].label);
  const [engagementModel, setEngagementModel] = useState<string>(ENGAGEMENT_MODELS[0].label);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+256 ");
  const [organization, setOrganization] = useState("");
  const [brief, setBrief] = useState("");

  const [submittedVia, setSubmittedVia] = useState<"whatsapp" | "email" | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "brief" | null>(null);

  useEffect(() => {
    const resolved = resolveServiceOption(preselectedService);
    if (resolved) {
      setService(resolved);
      if (resolved === "Automation & Aura AI (Beta)") {
        setTimeline("Automation Sprint (1–2 weeks)");
        setEngagementModel("Focused Automation Sprint");
      } else if (resolved === "Brand & Product Design") {
        setEngagementModel("Discovery & Prototype Sprint");
      }
    }
  }, [preselectedService]);

  const milestones = useMemo(
    () =>
      buildMilestoneSchedule({
        service,
        timeline,
        engagementModel,
        integrations,
      }),
    [service, timeline, engagementModel, integrations]
  );

  const toggleSpecialty = (chip: string) => {
    setSpecialties((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  const toggleIntegration = (itemLabel: string) => {
    setIntegrations((prev) =>
      prev.includes(itemLabel) ? prev.filter((item) => item !== itemLabel) : [...prev, itemLabel]
    );
  };

  const buildSummary = () => {
    const milestoneLines = milestones.map(
      (m) => `  - ${m.code} (${m.window}): ${m.title}`
    );

    return [
      "Hello Arch Computing, I would like to scope a project.",
      "",
      `Primary Capability: ${service}`,
      `Specialties: ${specialties.length > 0 ? specialties.join(", ") : "To be scoped together"}`,
      `Integrations & Readiness: ${
        integrations.length > 0 ? integrations.join(", ") : "Standard setup / none selected"
      }`,
      `Timeline: ${timeline}`,
      `Engagement Model: ${engagementModel}`,
      "",
      "Projected Milestone Plan:",
      ...milestoneLines,
      "",
      `Name: ${name || "Not provided"}`,
      `Organization: ${organization || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Phone/WhatsApp: ${phone || "Not provided"}`,
      `Brief: ${brief || "Would like to schedule a discovery call."}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildSummary())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  const handleEmailSubmit = () => {
    if (step3FormRef.current && !step3FormRef.current.reportValidity()) {
      return;
    }
    const subject = encodeURIComponent(
      `Project Scope — ${service}${name ? ` (${name})` : ""}`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
    setSubmittedVia("email");
  };

  const copyToClipboard = (value: string, field: "email" | "phone" | "brief") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const stepMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.2, ease: "easeOut" as const },
      };

  return (
    <div className="min-h-screen bg-white text-[#121317] overflow-x-clip">
      {/* Hero Header */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 md:pt-34 pb-7 md:pb-12 bg-white">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                INTERACTIVE PROJECT SCOPING
              </span>
            </div>

            <h1 className="text-[clamp(1.85rem,6.8vw,3.375rem)] sm:text-5xl md:text-[54px] font-[450] tracking-[-0.03em] leading-[1.08] break-words text-[#121317] mb-4 md:mb-5">
              Start a conversation with our team.
            </h1>

            <p className="text-[15px] sm:text-base md:text-[18px] text-[#45474D] leading-[1.6] md:leading-[1.65] max-w-2xl">
              Share what you need, your business type, and your target timeline below—then open WhatsApp, copy your message, or send by email or phone.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Consultation Grid */}
      <section className="pb-14 md:pb-28 overflow-x-clip bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Left Column: Zero-Data Enquiry Composer */}
            <div className="lg:col-span-7 min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-8 md:p-9">
              <div className="pb-5 mb-6 border-b border-[rgba(18,19,23,0.08)]">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#B54D25]">
                  DIRECT ENQUIRY
                </div>
                <h2 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mt-0.5">
                  Scope your project in one step
                </h2>
              </div>
              <EnquiryComposer defaultNeed={resolveServiceOption(preselectedService) ?? undefined} />
            </div>

            {/* Right Column: Direct Channels + Commercial Guarantees */}
            <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
              {/* Direct Channels Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#121317] text-white p-5 sm:p-7 md:p-8 border border-white/10">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-2.5 sm:mb-3">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-white mb-2">
                  Speak with the engineering team directly
                </h2>
                <p className="text-sm text-[#A1A6B3] leading-relaxed mb-5 sm:mb-7">
                  Prefer a quick message or call instead of scoping step by step? Reach us directly on WhatsApp, phone, or email.
                </p>

                <div className="space-y-3.5 sm:space-y-4">
                  {/* Direct Phone Dialer + WhatsApp Inbox */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <Phone size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs text-[#A1A6B3] mb-0.5">
                            Direct Phone Dialer
                          </div>
                          <a
                            href={getPhoneHref()}
                            aria-label={`Call Arch Computing at ${BRAND.phoneDisplay}`}
                            className="text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                          >
                            {BRAND.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(BRAND.phoneDisplay, "phone")}
                        aria-label="Copy phone number"
                        className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all"
                      >
                        {copiedField === "phone" ? <Check size={15} /> : <Copy size={15} />}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                      <a
                        href={getPhoneHref()}
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.97] text-xs font-medium text-white inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Phone size={13} className="text-[#CD5E33]" />
                        <span>Call Dialer</span>
                      </a>
                      <a
                        href={getWhatsAppHref(service || "/contact")}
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
                      <Mail size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs text-[#A1A6B3] mb-0.5">Email App (Prefilled)</div>
                        <a
                          href={getMailtoHref(service || "/contact")}
                          className="text-[14.5px] sm:text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                        >
                          {BRAND.contactEmail}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(BRAND.contactEmail, "email")}
                      aria-label="Copy email address"
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.95] flex items-center justify-center text-white shrink-0 transition-all"
                    >
                      {copiedField === "email" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-3.5 sm:p-4 flex items-start gap-3">
                    <MapPin size={20} strokeWidth={1.75} className="text-[#CD5E33] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[#A1A6B3] mb-0.5">Location</div>
                      <div className="text-[15px] font-medium text-white">
                        Mukono &amp; Kampala, Uganda
                      </div>
                      <div className="text-xs text-[#A1A6B3] mt-0.5">
                        Serving Ugandan, East African &amp; remote teams
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Commercial Guarantees Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-5 sm:p-7 md:p-8">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#B54D25] mb-2">
                  COMMERCIAL GUARANTEES
                </div>
                <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-5">
                  What you can count on
                </h3>

                <ul className="space-y-3">
                  {GUARANTEES.map((item) => (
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
            subtitle="Straightforward answers on how discovery calls, milestone payments, and handover work."
            items={CONTACT_FAQS}
            surface="white"
          />
        </LazySection>
      </div>
    </div>
  );
}
