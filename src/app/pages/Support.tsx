import { useMemo, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Database,
  FileCode2,
  HelpCircle,
  KeyRound,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { BRAND } from "../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../utils/contactLinks";
import { buildMailtoUrl, buildWhatsAppUrl, sanitizeText, TEL_HREF } from "../utils/enquiry";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { WhatsAppIcon } from "../components/shared/ChannelBrandIcons";
import { FAQAccordionSection, FAQItem } from "../components/shared/FAQAccordionSection";
import { CTASection } from "../components/CTASection";
import {
  MobileSnapDots,
  useMobileSnapCarousel,
} from "../components/shared/InteractiveFeatureCards";
import "./Support.css";

const SUPPORT_CHANNELS = [
  {
    icon: MessageSquare,
    eyebrow: "DIRECT WHATSAPP",
    title: BRAND.phoneDisplay,
    desc: "Fastest channel for urgent operational questions, bug reports, or quick walkthrough requests with our engineering team.",
    actionLabel: "Message on WhatsApp",
    href: getWhatsAppHref("/support"),
    external: true,
    accent: true,
  },
  {
    icon: Phone,
    eyebrow: "DIRECT PHONE DIALER",
    title: BRAND.phoneDisplay,
    desc: "Need immediate voice coordination during launch day or shift handover? Call our Kampala & Mukono engineering desk directly.",
    actionLabel: "Call engineering desk",
    href: getPhoneHref(),
    external: false,
    accent: false,
  },
  {
    icon: Mail,
    eyebrow: "EMAIL DESK",
    title: BRAND.contactEmail,
    desc: "Best for sharing spreadsheets, scope change notes, screenshots, or scheduling formal handover and maintenance sprints.",
    actionLabel: "Send an email",
    href: getMailtoHref("/support"),
    external: false,
    accent: false,
  },
];

const CONTINUITY_PILLARS = [
  {
    icon: Users,
    num: "01",
    title: "Role-based staff handover",
    desc: "Every live launch includes guided walkthroughs tailored to administrators, teachers, or front-desk operators so your team runs daily tasks confidently.",
    points: [
      "Practical training grounded in real daily workflows",
      "Clear admin & user access documentation",
    ],
  },
  {
    icon: LifeBuoy,
    num: "02",
    title: "Ongoing maintenance & stability",
    desc: "When your team relies on a production tool—like our Smart Report Engine serving 19 active staff and 207 enrolled learners—uptime and data integrity stay first.",
    points: [
      "Direct fixes without generic call-center handoffs",
      "Database health, backup checks & dependency updates",
    ],
  },
  {
    icon: RefreshCw,
    num: "03",
    title: "Focused feature & automation sprints",
    desc: "As your operations grow, add new modules, Mobile Money integrations, or Arch Agent AI workflows in focused 1–2 week or 2–4 week increments.",
    points: [
      "1–2 weeks for focused automation & Arch Agent custom sprints",
      "2–4 weeks for new portals, modules, or integrations",
    ],
  },
];

const QUICK_LINKS = [
  {
    icon: HelpCircle,
    eyebrow: "ANSWERS",
    title: "Frequently Asked Questions",
    desc: "Timelines, MTN MoMo & Airtel Money milestones, Source Code ownership, and Arch Agent plans.",
    to: "/resources/faqs",
    cta: "Browse FAQs",
  },
  {
    icon: BookOpen,
    eyebrow: "CHECKLISTS",
    title: "Implementation Guides",
    desc: "Step-by-step checklists for preparing spreadsheets, milestone handovers, and WhatsApp automations.",
    to: "/resources/guides",
    cta: "Read Guides",
  },
  {
    icon: FileCode2,
    eyebrow: "FIELD NOTES",
    title: "Engineering Insights",
    desc: "Technical notes from systems built in Uganda, including school reporting and relational data design.",
    to: "/resources/insights",
    cta: "Explore Insights",
  },
];

const SUPPORT_FAQS: FAQItem[] = [
  {
    q: "How do existing clients report an issue or request a change?",
    a: `Message us directly on WhatsApp (${BRAND.phone.replace("+256", "+256 ").replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")}) or email ${BRAND.contactEmail}. Because you speak directly with the engineers who built your system, we can diagnose issues quickly without ticket-queue delays.`,
  },
  {
    q: "Do we keep full access to our Source Code and Design Files?",
    a: "Yes. Upon full payment, 100% of your Source Code and Design Files are handed over directly to you. You are never locked into a proprietary platform or mandatory retainer to keep running what you paid for.",
  },
  {
    q: "What happens if new staff join our team after launch?",
    a: "We provide structured handover notes and can run a focused refresher walkthrough for new administrators, teachers, or operators so knowledge stays inside your organization.",
  },
  {
    q: "How are post-launch upgrades or new automations billed?",
    a: "New capabilities are scoped into clear written milestones—typically 1–2 weeks for focused custom AI workflows, and 2–4 weeks for larger feature modules—payable via Mobile Money (MTN MoMo & Airtel Money) or Card.",
  },
  {
    q: "Can Arch Computing support systems built for low-bandwidth or Ugandan school environments?",
    a: "Yes. Based in Kampala and Mukono with 3 years of engineering experience, we design lean interfaces and reliable workflows tested in real Ugandan operations—including our live Smart Report Engine & Academic Control Room used by over 20 teachers.",
  },
];

interface ContinuityTrack {
  id: "handover" | "maintenance" | "sprint";
  code: string;
  label: string;
  windowLabel: string;
  headline: string;
  summary: string;
  inclusions: string[];
  responseWorkflow: {
    step: string;
    detail: string;
  }[];
  billingStructure: {
    model: string;
    methods: string;
    ownershipNote: string;
  };
}

const CONTINUITY_TRACKS: ContinuityTrack[] = [
  {
    id: "handover",
    code: "01",
    label: "01 Launch Handover",
    windowLabel: "Included at Go-Live",
    headline: "Guided role training & full asset transfer from day one.",
    summary:
      "Every shipped project concludes with a structured handover so administrators, teachers, or counter staff run daily workflows without dependency.",
    inclusions: [
      "Role-based live walkthroughs for admins, operators, and teachers",
      "Written admin, role-permission, and operational checklist notes",
      "100% Source Code and Design Files transferred upon full payment",
      "Production environment, database backup, and access verification",
    ],
    responseWorkflow: [
      {
        step: "Direct Check-In",
        detail: "Reach Kampala & Mukono engineers on WhatsApp (+256 762 336 559) or email during launch week.",
      },
      {
        step: "Guided Onboarding",
        detail: "Screen-share or on-site walkthroughs for staff questions and role edge cases.",
      },
      {
        step: "Clean Sign-Off",
        detail: "Confirm staging-to-production stability before closing the final milestone.",
      },
    ],
    billingStructure: {
      model: "Included inside your final delivery milestone—zero hidden handover fees.",
      methods: "Mobile Money (MTN MoMo & Airtel Money) or Card.",
      ownershipNote: "100% Source Code & Design ownership transferred on final payment.",
    },
  },
  {
    id: "maintenance",
    code: "02",
    label: "02 Continuity Maintenance",
    windowLabel: "Ongoing Stability",
    headline: "Keep production databases, backups, and staff access dependable.",
    summary:
      "Designed for teams running mission-critical operations—like our live Smart Report Engine serving 207 learners, 19 staff, 20+ teachers, 19 cohorts, and 1,600+ marks.",
    inclusions: [
      "Direct bug triage and fixes with the engineers who built your codebase",
      "Scheduled PostgreSQL / Supabase health checks and backup verification",
      "Staff role updates, onboarding refreshers, and access permission audits",
      "Low-bandwidth reliability tuning and dependency security updates",
    ],
    responseWorkflow: [
      {
        step: "Severity Triage",
        detail: "Flag incidents as Routine or Blocking Staff using the Triage Helper below.",
      },
      {
        step: "Direct Diagnosis",
        detail: "Blocking Staff issues jump straight to engineering inspection—no call-center layers.",
      },
      {
        step: "Verified Resolution",
        detail: "Fix verified on staging or production data with a short summary back to your lead.",
      },
    ],
    billingStructure: {
      model: "Optional continuity arrangement or scoped checkup—pause or self-host anytime.",
      methods: "Mobile Money (MTN MoMo & Airtel Money) or Card.",
      ownershipNote: "Zero lock-in: you always hold 100% of your Source Code and Design Files.",
    },
  },
  {
    id: "sprint",
    code: "03",
    label: "03 Focused Feature Sprint",
    windowLabel: "1–2 wks or 2–4 wks",
    headline: "Ship new modules, MoMo integrations, or Arch Agent AI workflows.",
    summary:
      "Expand an existing platform incrementally without rewriting what already works—scoped in tight, inspectable delivery windows.",
    inclusions: [
      "1–2 week sprints for Arch Agent custom automations, WhatsApp routing, or read-only SQL views",
      "2–4 week sprints for new portals, MTN MoMo / Airtel Money APIs, or reporting modules",
      "Written scope brief and acceptance checklist agreed before coding begins",
      "Staging preview on real workflows followed by updated staff handover notes",
    ],
    responseWorkflow: [
      {
        step: "Scope Brief",
        detail: "Share your target workflow via WhatsApp, email, or the Triage Helper.",
      },
      {
        step: "Milestone Plan",
        detail: "Receive a written 1–2 week or 2–4 week sprint breakdown with clear deliverables.",
      },
      {
        step: "Staging & Release",
        detail: "Test working progress on staging before releasing the milestone to live staff.",
      },
    ],
    billingStructure: {
      model: "Fixed-milestone pricing agreed upfront in writing per sprint increment.",
      methods: "Mobile Money (MTN MoMo & Airtel Money) or Card tied to milestone sign-off.",
      ownershipNote: "100% Source Code & Design ownership of every new module on full payment.",
    },
  },
];

type IssueType =
  | "Operational Bug"
  | "Access / Role Update"
  | "Database / Backup Check"
  | "New Feature / Sprint";

type SeverityLevel = "Routine" | "Blocking Staff";

const ISSUE_TYPES: {
  id: IssueType;
  hint: string;
  icon: typeof Wrench;
}[] = [
  { id: "Operational Bug", hint: "Screen error, report layout, or sync issue", icon: Wrench },
  { id: "Access / Role Update", hint: "New staff account, role change, or permissions", icon: KeyRound },
  { id: "Database / Backup Check", hint: "Data export, backup audit, or ledger check", icon: Database },
  { id: "New Feature / Sprint", hint: "1–2 wk Arch Agent AI or 2–4 wk module", icon: Sparkles },
];

const SEVERITIES: {
  id: SeverityLevel;
  desc: string;
}[] = [
  { id: "Routine", desc: "Non-urgent fix, staff update, or planned sprint" },
  { id: "Blocking Staff", desc: "Active team workflow halted (marks, billing, logins)" },
];

export function Support() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTrackId, setActiveTrackId] = useState<ContinuityTrack["id"]>("handover");
  const [issueType, setIssueType] = useState<IssueType>("Operational Bug");
  const [severity, setSeverity] = useState<SeverityLevel>("Routine");
  const [summary, setSummary] = useState("");
  const [copiedTicket, setCopiedTicket] = useState(false);

  const channelsCarousel = useMobileSnapCarousel(SUPPORT_CHANNELS.length);
  const pillarsCarousel = useMobileSnapCarousel(CONTINUITY_PILLARS.length);
  const trackDetailsCarousel = useMobileSnapCarousel(3);
  const quickLinksCarousel = useMobileSnapCarousel(QUICK_LINKS.length);

  const activeTrack = useMemo(
    () => CONTINUITY_TRACKS.find((t) => t.id === activeTrackId) ?? CONTINUITY_TRACKS[0],
    [activeTrackId]
  );

  const formattedTicket = useMemo(() => {
    const cleanSummary = sanitizeText(summary, 900) || "[Describe affected screen, workflow, or goal]";
    const raw = [
      "ARCH COMPUTING · SUPPORT MESSAGE",
      `Issue Type: ${issueType}`,
      `Severity: ${severity}`,
      `Continuity Context: ${activeTrack.label} (${activeTrack.windowLabel})`,
      `Summary: ${cleanSummary}`,
    ].join("\n");
    return sanitizeText(raw, 1500);
  }, [issueType, severity, activeTrack, summary]);

  const whatsappTicketHref = useMemo(
    () => buildWhatsAppUrl(formattedTicket),
    [formattedTicket]
  );

  const mailtoTicketHref = useMemo(
    () => buildMailtoUrl(`Support — ${issueType} (${severity})`, formattedTicket),
    [issueType, severity, formattedTicket]
  );

  const handleCopyTicket = () => {
    navigator.clipboard?.writeText(formattedTicket).catch(() => {});
    setCopiedTicket(true);
    window.setTimeout(() => setCopiedTicket(false), 2200);
  };

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-24 bg-white">
        <HeroAtmosphere variant="data" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4 md:mb-5">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                CLIENT CONTINUITY · SUPPORT
              </span>
            </div>

            <h1 className="text-[clamp(1.85rem,6.8vw,3.625rem)] sm:text-5xl md:text-[58px] font-[450] tracking-[-0.03em] leading-[1.06] break-words text-[#121317] mb-4 md:mb-6">
              Client support &amp; system maintenance.
            </h1>

            <p className="text-[15px] sm:text-lg md:text-[19px] text-[#45474D] leading-[1.6] max-w-2xl mb-6 md:mb-8">
              Direct engineering continuity without call-center layers. Reach the team in Kampala &amp; Mukono who designed and shipped your software—for staff onboarding, troubleshooting, or your next sprint.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={getWhatsAppHref("/support")}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-6 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp {BRAND.phoneDisplay}</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={getPhoneHref()}
                className="min-h-[46px] px-5 py-3.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
              >
                <Phone size={15} className="text-[#B54D25]" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>

              <a
                href={getMailtoHref("/support")}
                className="min-h-[46px] px-5 py-3.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
              >
                <Mail size={15} className="text-[#45474D]" />
                <span className="truncate">{BRAND.contactEmail}</span>
              </a>
            </div>

            <div className="mt-6 md:mt-8 inline-flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#6B7280]">
              <MapPin size={14} className="text-[#B54D25] shrink-0" />
              <span>Kampala &amp; Mukono, Uganda · Serving local and remote teams</span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Support Channels + Continuity Pillars */}
      <section className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="mb-8 md:mb-12 lg:mb-14">
            <div
              ref={channelsCarousel.trackRef}
              onScroll={channelsCarousel.onScroll}
              tabIndex={0} className="flex md:grid md:grid-cols-3 gap-3 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
            >
              {SUPPORT_CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <div
                    key={ch.eyebrow}
                    className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 lg:p-9 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4 sm:mb-6">
                        <Icon
                          size={22}
                          strokeWidth={1.75}
                          className={ch.accent ? "text-[#B54D25]" : "text-emerald-600"}
                        />
                        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
                          {ch.eyebrow}
                        </span>
                      </div>

                      <h2 className="text-[18px] sm:text-2xl md:text-[26px] font-[450] tracking-[-0.02em] text-[#121317] mb-2.5 sm:mb-3 break-words">
                        {ch.title}
                      </h2>
                      <p className="text-[14px] sm:text-[15px] text-[#45474D] leading-[1.6] mb-6 sm:mb-8">
                        {ch.desc}
                      </p>
                    </div>

                    <a
                      href={ch.href}
                      target={ch.external ? "_blank" : undefined}
                      rel={ch.external ? "noopener noreferrer" : undefined}
                      className={`w-full sm:w-fit min-h-[44px] px-6 py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-all ${
                        ch.accent
                          ? "bg-[#B54D25] hover:bg-[#B54D25] text-white"
                          : "bg-[#121317] hover:bg-[#2F3034] text-white"
                      }`}
                    >
                      <span>{ch.actionLabel}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                );
              })}
            </div>
            <MobileSnapDots
              count={SUPPORT_CHANNELS.length}
              activeIndex={channelsCarousel.activeIndex}
              onSelect={channelsCarousel.scrollToIndex}
              label="Support channels carousel"
            />
          </div>

          <div className="mb-7 md:mb-10">
            <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                HOW CONTINUITY WORKS
              </span>
            </div>
            <h2 className="text-[clamp(1.6rem,5.8vw,2.25rem)] sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              Built to stay reliable after launch day.
            </h2>
          </div>

          <div
            ref={pillarsCarousel.trackRef}
            onScroll={pillarsCarousel.onScroll}
            tabIndex={0} className="flex md:grid md:grid-cols-3 gap-3 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {CONTINUITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 lg:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <Icon size={22} strokeWidth={1.75} className="text-[#B54D25]" />
                      <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#B54D25]">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-[450] tracking-[-0.015em] text-[#121317] mb-2 sm:mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-[1.6] sm:leading-[1.65] mb-5 sm:mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 sm:space-y-2.5 pt-4 sm:pt-5 border-t border-[rgba(18,19,23,0.08)]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs text-[#45474D]">
                        <CheckCircle2 size={14} className="text-[#B54D25] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <MobileSnapDots
            count={CONTINUITY_PILLARS.length}
            activeIndex={pillarsCarousel.activeIndex}
            onSelect={pillarsCarousel.scrollToIndex}
            label="Continuity pillars carousel"
          />
        </div>
      </section>

      {/* Interactive Post-Launch SLA & Continuity Selector */}
      <section className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-2xl mb-7 md:mb-10">
            <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                POST-LAUNCH CONTINUITY SELECTOR
              </span>
            </div>
            <h2 className="text-[clamp(1.6rem,5.8vw,2.25rem)] sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-2.5 sm:mb-3">
              Choose the continuity track that fits your stage.
            </h2>
            <p className="text-[15px] sm:text-base text-[#45474D] leading-[1.6]">
              Inspect exact inclusions, engineering response workflow, and Mobile Money or Card billing structure before you commit.
            </p>
          </div>

          <div tabIndex={0}
            className="flex sm:grid sm:grid-cols-3 gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 mb-6 sm:mb-8"
            role="tablist"
            aria-label="Post-launch continuity tracks"
          >
            {CONTINUITY_TRACKS.map((track) => {
              const isSelected = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`w-[78vw] max-w-[270px] shrink-0 snap-center sm:w-auto sm:max-w-none min-h-[52px] text-left rounded-2xl border p-4 sm:p-5 active:scale-[0.97] transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#121317] border-[#121317] text-white"
                      : "bg-[#F8F9FC] hover:bg-[#FAF6F3] border-[rgba(18,19,23,0.08)] text-[#121317]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5 sm:mb-2">
                    <span
                      className={`font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] ${
                        isSelected ? "text-[#E87A4F]" : "text-[#B54D25]"
                      }`}
                    >
                      {track.windowLabel}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? "bg-[#B54D25]" : "bg-[rgba(18,19,23,0.16)]"
                      }`}
                    />
                  </div>
                  <div className="text-[15px] sm:text-[17px] font-[450] tracking-[-0.01em]">
                    {track.label}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl sm:rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-9"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-5 sm:pb-7 mb-5 sm:mb-7 border-b border-[rgba(18,19,23,0.08)]">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#B54D25] mb-2">
                    <span>{activeTrack.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTrack.windowLabel}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-[28px] font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                    {activeTrack.headline}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] text-[#45474D] leading-[1.6]">
                    {activeTrack.summary}
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="w-full sm:w-fit shrink-0 px-5 py-3 min-h-[44px] rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Discuss {activeTrack.label}</span>
                  <ArrowRight size={14} className="text-[#B54D25] shrink-0" />
                </Link>
              </div>

              <div
                ref={trackDetailsCarousel.trackRef}
                onScroll={trackDetailsCarousel.onScroll}
                tabIndex={0} className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-1 px-1 pb-2 md:pb-0 scroll-pl-1"
              >
                {/* Exact Inclusions */}
                <div className="w-[80vw] max-w-[296px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.16)] transition-colors p-4 sm:p-5 lg:p-6">
                  <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-4">
                    <ShieldCheck size={14} className="text-[#B54D25]" />
                    <span>EXACT INCLUSIONS</span>
                  </div>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {activeTrack.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[#45474D] leading-[1.55]">
                        <CheckCircle2 size={15} className="text-[#B54D25] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Response Workflow */}
                <div className="w-[80vw] max-w-[296px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.16)] transition-colors p-4 sm:p-5 lg:p-6">
                  <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-4">
                    <Clock size={14} className="text-[#B54D25]" />
                    <span>RESPONSE WORKFLOW</span>
                  </div>
                  <div className="space-y-3.5 sm:space-y-4">
                    {activeTrack.responseWorkflow.map((item, idx) => (
                      <div key={item.step} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-lg bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[11px] font-medium text-[#B54D25] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[#121317] mb-0.5">
                            {item.step}
                          </div>
                          <p className="text-xs text-[#45474D] leading-[1.55]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing Structure */}
                <div className="w-[80vw] max-w-[296px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 lg:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-4">
                      <CreditCard size={14} className="text-[#B54D25]" />
                      <span>BILLING STRUCTURE</span>
                    </div>
                    <p className="text-sm text-[#121317] font-[450] leading-[1.55] mb-4">
                      {activeTrack.billingStructure.model}
                    </p>
                    <div className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.06)] p-3.5 mb-3">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280] mb-1">
                        ACCEPTED PAYMENTS
                      </div>
                      <div className="text-xs text-[#45474D]">
                        {activeTrack.billingStructure.methods}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.18)] p-3.5 text-xs text-[#121317] leading-[1.5]">
                    {activeTrack.billingStructure.ownershipNote}
                  </div>
                </div>
              </div>
              <MobileSnapDots
                count={3}
                activeIndex={trackDetailsCarousel.activeIndex}
                onSelect={trackDetailsCarousel.scrollToIndex}
                label="Continuity track details"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Support Issue Triage Helper */}
      <section className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-[#FAF6F3] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="max-w-2xl mb-7 md:mb-10">
            <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                SUPPORT ISSUE TRIAGE HELPER
              </span>
            </div>
            <h2 className="text-[clamp(1.6rem,5.8vw,2.25rem)] sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-2.5 sm:mb-3">
              Format a structured support report in seconds.
            </h2>
            <p className="text-[15px] sm:text-base text-[#45474D] leading-[1.6]">
              Pick the issue category and urgency so our engineers in Kampala &amp; Mukono get the exact context on the first message.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
              <div>
                <label className="block font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-2.5 sm:mb-3">
                  1 · ISSUE TYPE
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {ISSUE_TYPES.map((item) => {
                    const Icon = item.icon;
                    const active = issueType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setIssueType(item.id)}
                        className={`min-h-[48px] text-left rounded-2xl border p-3 sm:p-4 active:scale-[0.97] transition-all cursor-pointer ${
                          active
                            ? "bg-[#121317] border-[#121317] text-white"
                            : "bg-[#F8F9FC] hover:bg-white border-[rgba(18,19,23,0.08)] text-[#121317]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1 sm:mb-1.5">
                          <span className="text-[12.5px] sm:text-sm font-medium leading-snug">{item.id}</span>
                          <Icon
                            size={15}
                            className={`shrink-0 ${active ? "text-[#B54D25]" : "text-[#45474D]"}`}
                          />
                        </div>
                        <p
                          className={`text-[11px] sm:text-xs leading-[1.4] ${
                            active ? "text-white/75" : "text-[#6B7280]"
                          }`}
                        >
                          {item.hint}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-2.5 sm:mb-3">
                  2 · SEVERITY
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {SEVERITIES.map((sev) => {
                    const active = severity === sev.id;
                    const isBlocking = sev.id === "Blocking Staff";
                    return (
                      <button
                        key={sev.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSeverity(sev.id)}
                        className={`min-h-[48px] text-left rounded-2xl border p-3 sm:p-4 active:scale-[0.97] transition-all cursor-pointer ${
                          active
                            ? isBlocking
                              ? "bg-[#B54D25] border-[#CD5E33] text-white"
                              : "bg-[#121317] border-[#121317] text-white"
                            : "bg-[#F8F9FC] hover:bg-white border-[rgba(18,19,23,0.08)] text-[#121317]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[13px] sm:text-sm font-medium">{sev.id}</span>
                          {isBlocking && (
                            <AlertTriangle
                              size={15}
                              className={`shrink-0 ${active ? "text-white" : "text-[#B54D25]"}`}
                            />
                          )}
                        </div>
                        <p
                          className={`text-[11px] sm:text-xs leading-[1.4] ${
                            active ? "text-white/85" : "text-[#6B7280]"
                          }`}
                        >
                          {sev.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-triage-summary"
                  className="block font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-2"
                >
                  3 · SHORT SUMMARY
                </label>
                <textarea
                  id="support-triage-summary"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="e.g., S.3 marks export timing out on mobile data, or add bursar role for new staff member..."
                  className="w-full rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] focus:border-[#CD5E33] focus:bg-white focus:outline-none p-4 text-base sm:text-sm text-[#121317] placeholder:text-[#6B7280] transition-colors resize-y"
                />
              </div>
            </div>

            {/* Right Packet Preview + Actions */}
            <div className="lg:col-span-5 bg-[#121317] text-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.12)] p-5 sm:p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#E87A4F]">
                    SUPPORT MESSAGE PREVIEW
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.1em] ${
                      severity === "Blocking Staff"
                        ? "bg-[#B54D25]/20 text-[#FCA585] border border-[#CD5E33]/40"
                        : "bg-white/10 text-white/80"
                    }`}
                  >
                    {severity}
                  </span>
                </div>

                <pre className="rounded-2xl bg-[#1A1C22] border border-white/10 p-4 font-['JetBrains_Mono'] text-xs text-white/90 whitespace-pre-wrap break-words leading-[1.65] mb-5 sm:mb-6">
                  {formattedTicket}
                </pre>
              </div>

              <div className="space-y-3">
                <a
                  href={whatsappTicketHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-5 py-3.5 rounded-full bg-[#B54D25] hover:bg-[#B54D25] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare size={16} />
                  <span>Open in WhatsApp</span>
                  <ArrowUpRight size={15} />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyTicket}
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.97] border border-white/15 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copiedTicket ? (
                      <>
                        <Check size={14} className="text-[#B54D25]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoTicketHref}
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.97] border border-white/15 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Mail size={14} className="text-[#B54D25]" />
                    <span>Email</span>
                  </a>

                  <a
                    href={TEL_HREF}
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-[0.97] border border-white/15 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Phone size={14} className="text-[#B54D25]" />
                    <span>Call</span>
                  </a>
                </div>

                <div className="pt-2 space-y-1 text-[11px] text-white/70 leading-relaxed">
                  <p>
                    Nothing entered in this triage helper is submitted to a server. Tapping a button opens WhatsApp or your email app with your draft ready; you choose whether to send it.
                  </p>
                  <p>
                    Please don&apos;t send ID numbers, passwords or payment details in your first message.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Serve Resources */}
      <section className="py-8 md:py-14 lg:py-24 overflow-x-clip bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-7 md:mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  SELF-SERVE RESOURCES
                </span>
              </div>
              <h2 className="text-[clamp(1.6rem,5.8vw,2.25rem)] sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
                Guides, FAQs &amp; engineering notes.
              </h2>
            </div>

            <Link
              to="/contact"
              className="w-fit min-h-[44px] px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.97] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2 transition-all"
            >
              <span>Request a change sprint</span>
              <ArrowRight size={14} className="text-[#B54D25]" />
            </Link>
          </div>

          <div
            ref={quickLinksCarousel.trackRef}
            onScroll={quickLinksCarousel.onScroll}
            tabIndex={0} className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0"
          >
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group w-[84vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none bg-[#FAF6F3] hover:bg-white rounded-2xl sm:rounded-3xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] p-5 sm:p-7 flex flex-col justify-between active:scale-[0.98] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#B54D25] font-medium">
                        {item.eyebrow}
                      </span>
                      <Icon size={20} strokeWidth={1.65} className="text-[#121317]" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#B54D25] transition-colors mb-2 sm:mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-sm text-[#45474D] leading-[1.6] mb-5 sm:mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 min-h-[44px] -my-2 text-xs font-medium text-[#121317]">
                    <span>{item.cta}</span>
                    <ArrowRight size={13} className="text-[#B54D25] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
          <MobileSnapDots
            count={QUICK_LINKS.length}
            activeIndex={quickLinksCarousel.activeIndex}
            onSelect={quickLinksCarousel.scrollToIndex}
            label="Self-serve resources carousel"
          />
        </div>
      </section>

      {/* Post-Launch Handover & Maintenance FAQs */}
      <FAQAccordionSection
        eyebrow="CONTINUITY FAQ"
        title="Post-launch handover & maintenance"
        subtitle="Clear expectations on ownership, staff training, and how we support live client systems."
        items={SUPPORT_FAQS}
        surface="whisper"
      />

      <CTASection
        themeKey="web"
        eyebrow="SYSTEM CONTINUITY"
        title="Need hands-on technical support or a new feature sprint?"
        subtitle="Reach our Kampala & Mukono engineers directly for maintenance, staff onboarding refreshers, or scoped 1–4 week upgrades—paid transparently by milestone."
        primaryLabel="Request a Support Sprint"
        primaryHref="/contact"
        secondaryLabel="Explore Live Sandboxes"
        secondaryHref="/demos"
      />
    </div>
  );
}
