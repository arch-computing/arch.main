import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Database,
  Globe,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { BRAND } from "../../brand";
import { getPhoneHref, getWhatsAppHref } from "../../utils/contactLinks";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { WhatsAppIcon } from "../../components/shared/ChannelBrandIcons";
import { CTASection } from "../../components/CTASection";

interface GuideItem {
  id: string;
  num: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  icon: typeof Database;
  whyItMatters: string;
  checklist: string[];
  takeaways: string[];
}

const GUIDES: GuideItem[] = [
  {
    id: "prepare-school-sme-data",
    num: "01",
    category: "Data & Databases",
    readTime: "6 min checklist",
    title: "Preparing Your School or SME Data Before Building a Database",
    summary:
      "How to audit existing Excel sheets and paper registers before engineering starts—grounded in lessons from running 207 enrolled learners and 1,600+ live marks records.",
    icon: Database,
    whyItMatters:
      "Most database delays happen not during coding, but when three departments keep three conflicting copies of the same learner, patient, or customer list. Cleaning your identifiers and column rules upfront keeps a build inside a predictable 2–4 week window.",
    checklist: [
      "Collect every active Excel/CSV workbook and paper ledger currently used by staff.",
      "Pick one unique identifier per person or record (e.g., learner admission number, phone number, or invoice code).",
      "Separate historical archive sheets from current-term or current-year active records.",
      "List every staff role (headteacher, teacher, bursar, storekeeper) and write down who may view vs. edit each field.",
      "Identify your mandatory printed or PDF outputs—such as bilingual report cards or fee receipts—before finalizing tables.",
    ],
    takeaways: [
      "Clean input sheets let us ship relational databases and Academic Control Rooms faster with fewer mid-sprint revisions.",
      "Clear role permissions prevent accidental edits when 19+ active staff work in the same system simultaneously.",
    ],
  },
  {
    id: "milestone-payments-code-ownership",
    num: "02",
    category: "Commercial & Handover",
    readTime: "4 min checklist",
    title: "Milestone Payments & Code Ownership Checklist",
    summary:
      "How to structure a 2–4 week build with MTN MoMo, Airtel Money, or Card milestones—and exactly what Source Code and Design Files you receive upon full payment.",
    icon: ShieldCheck,
    whyItMatters:
      "Software buyers should never have to guess when deliverables arrive or whether they actually own what they paid for. Written milestones protect both your budget and delivery speed.",
    checklist: [
      "Confirm the written scope, milestone dates, and target launch window (2–4 weeks standard; 1–2 weeks automation).",
      "Agree on milestone verification demos so your team tests live progress before releasing the next stage.",
      "Confirm preferred payment method: Mobile Money (MTN MoMo / Airtel Money) or Card.",
      "Verify final handover deliverables upon full payment: full Source Code repository and Design Files.",
      "Ensure hosting accounts, domain DNS, and database credentials are registered under your organization's ownership.",
    ],
    takeaways: [
      "Zero vendor lock-in: upon full payment, Source Code and Design Files belong 100% to your business or institution.",
      "Milestone-tied approvals remove guesswork from kick-off through launch day.",
    ],
  },
  {
    id: "whatsapp-automation-arch-ai-beta",
    num: "03",
    category: "Aura AI (Beta)",
    readTime: "5 min checklist",
    title: "Planning a WhatsApp Automation with Aura AI (Beta)",
    summary:
      "How to scope a focused 1–2 week Aura AI (Beta) sprint for enquiry routing, intake capture, and human handoff without over-engineering.",
    icon: Bot,
    whyItMatters:
      "Aura AI (Beta) works best when tied to specific repetitive questions and structured operational data—like fee schedules, order status, or appointment booking—rather than open-ended chat.",
    checklist: [
      "Export your last 30–50 real customer or parent WhatsApp messages to spot the top 5 recurring requests.",
      "Define what Aura AI (Beta) should answer automatically vs. what must immediately escalate to a human staff member.",
      "Prepare your single source of truth (price list, availability table, or cohort calendar) so replies stay accurate.",
      "Decide where captured leads or bookings should land (your dashboard, Google Sheet, or relational database).",
      "Set a daily summary digest so managers review automated conversations in under 5 minutes.",
    ],
    takeaways: [
      "Focused Aura AI (Beta) automations typically ship in 1–2 weeks when your rules and escalation triggers are clear.",
      "Human-in-the-loop escalation protects trust when customers have edge-case or sensitive questions.",
    ],
  },
  {
    id: "website-mobile-money-checkout",
    num: "04",
    category: "Web & Payments",
    readTime: "5 min checklist",
    title: "Website & Mobile Money Checkout Essentials",
    summary:
      "Pre-launch checklist for fast mobile-first websites, clear product positioning, and reliable MTN MoMo, Airtel Money & Card checkout flows.",
    icon: Globe,
    whyItMatters:
      "Most visitors in Kampala, Mukono, and across East Africa browse on mobile connections. Heavy pages and confusing checkout steps cost conversions before a buyer ever reaches payment.",
    checklist: [
      "Test every landing page and product view at 390px mobile width on average 3G/4G speeds.",
      "Place your primary service promise, pricing clarity, and WhatsApp or checkout CTA above the fold.",
      "Verify MTN MoMo, Airtel Money, and Card payment confirmations trigger clean order receipts.",
      "Include an explicit fallback contact link (+256 762 336 559) if a buyer's mobile network times out mid-payment.",
      "Check OpenGraph titles, favicon, and clean URL routing before pointing your domain live.",
    ],
    takeaways: [
      "Fast, calm layouts outperform bloated animations on mobile data.",
      "Clear confirmation states reduce manual reconciliation work for your finance desk.",
    ],
  },
  {
    id: "post-launch-staff-handover",
    num: "05",
    category: "Launch Readiness",
    readTime: "4 min checklist",
    title: "Post-Launch Staff Handover & Continuity Playbook",
    summary:
      "Running role-based onboarding for teachers, clerks, and administrators so new software sticks in week one.",
    icon: Users,
    whyItMatters:
      "Even well-engineered software fails if staff revert to WhatsApp photos and paper notebooks out of habit. A calm, role-specific handover turns launch day into normal daily operations.",
    checklist: [
      "Group handover training by role (e.g., 20+ teachers on marks entry vs. admins on cohort setup and reports).",
      "Run one live dry-run using real records before retiring the old spreadsheet process.",
      "Assign one internal champion on your team to collect week-one feedback and edge cases.",
      "Save Arch Computing's direct WhatsApp (+256 762 336 559) and email (archcomputing3@gmail.com) in your admin runbook.",
      "Schedule a 14-day post-launch check-in to refine friction points spotted during live use.",
    ],
    takeaways: [
      "Short, role-specific walkthroughs beat generic 50-page manuals.",
      "Structured week-one feedback ensures the system fits how your team actually works.",
    ],
  },
];

export function Guides() {
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedGuide) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedGuide(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedGuide]);

  const toggleStep = (guideId: string, stepIdx: number) => {
    const key = `${guideId}-${stepIdx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Header */}
      <section className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-36 pb-8 md:pb-14 lg:pb-20 bg-white">
        <HeroAtmosphere variant="design" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-3 md:mb-5">
                <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  RESOURCES · IMPLEMENTATION GUIDES
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,6.8vw,3.5rem)] sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-3.5 md:mb-5">
                Practical guides for planning your software system
              </h1>

              <p className="text-[14.5px] sm:text-lg text-[#45474D] leading-[1.55] max-w-2xl">
                Field-tested checklists for Ugandan businesses, schools, and remote teams—covering data cleanup, milestone payments, Source Code ownership, and Aura AI (Beta) workflows.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-xs font-['JetBrains_Mono'] text-[#B54D25]">
                {GUIDES.length} actionable checklists
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Guides Grid (Mobile Horizontal Snap Rail -> Tablet 2-Col -> Desktop 3-Col) */}
      <section className="py-10 md:py-16 lg:py-24 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div
            tabIndex={0}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 md:gap-6 -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scroll-pl-4"
          >
            {GUIDES.map((guide) => {
              const Icon = guide.icon;
              return (
                <article
                  key={guide.id}
                  className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none bg-white rounded-2xl md:rounded-3xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] transition-colors overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Warm Header Strip */}
                    <div className="bg-[#FAF6F3] px-5 md:px-7 py-4 md:py-5 border-b border-[rgba(18,19,23,0.06)] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon size={19} strokeWidth={1.65} className="text-[#B54D25] shrink-0" />
                        <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.12em] text-[#45474D] truncate">
                          {guide.category}
                        </span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#B54D25] shrink-0">
                        {guide.num}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-5 md:p-7">
                      <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#4B5563] mb-2.5">
                        <Clock size={12} />
                        <span>{guide.readTime}</span>
                        <span>·</span>
                        <span>{guide.checklist.length} steps</span>
                      </div>

                      <h2 className="text-[18px] md:text-xl font-[450] tracking-[-0.015em] leading-snug text-[#121317] mb-2.5 line-clamp-2">
                        {guide.title}
                      </h2>

                      <p className="text-[13.5px] md:text-sm text-[#45474D] leading-[1.55] line-clamp-3 md:line-clamp-none">
                        {guide.summary}
                      </p>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-5 md:px-7 pb-5 md:pb-7 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGuide(guide)}
                      className="w-full py-3 px-5 min-h-[44px] rounded-full bg-[#121317] hover:bg-[#2F3034] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-between transition-all cursor-pointer"
                    >
                      <span>Open guide &amp; checklist</span>
                      <ArrowRight size={15} className="text-[#E87A4F] shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Companion Commercial Summary Card */}
            <div className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none bg-[#121317] text-white rounded-2xl md:rounded-3xl border border-white/10 p-5 md:p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1C22] text-[11px] font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#F8F9FC] mb-5">
                  <CreditCard size={12} className="text-[#E87A4F]" />
                  <span>READY TO SCOPE</span>
                </span>
                <h2 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] leading-snug mb-2.5">
                  Want us to walk through your spreadsheets or workflow live?
                </h2>
                <p className="text-[13.5px] md:text-sm text-[#C8CDD8] leading-[1.55] mb-5">
                  Bring your notes to a short consultation. We map your architecture, milestones (2–4 weeks standard, 1–2 weeks automation), and Mobile Money or Card schedule upfront.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-4 border-t border-white/10">
                <Link
                  to="/contact"
                  className="w-full min-h-[44px] py-3 px-5 rounded-full bg-[#B54D25] hover:bg-[#9E3F1C] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-between transition-all"
                >
                  <span>Book a consultation</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href={getWhatsAppHref("/resources/guides")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] py-3 px-5 rounded-full bg-[#1A1C22] hover:bg-[#23262F] active:scale-[0.97] text-white text-sm font-medium inline-flex items-center justify-between transition-all"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon size={16} />
                    <span>WhatsApp {BRAND.phoneDisplay}</span>
                  </span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href={getPhoneHref()}
                  className="w-full min-h-[44px] py-2.5 px-5 rounded-full bg-[#1A1C22]/70 hover:bg-[#23262F] text-[#C8CDD8] hover:text-white text-xs font-medium inline-flex items-center justify-between transition-colors"
                >
                  <span>Call {BRAND.phoneDisplay} directly</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Modal Reader */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121317]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[rgba(18,19,23,0.1)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white/70 backdrop-blur-xl backdrop-saturate-150 px-6 sm:px-8 py-5 border-b border-black/[0.06] flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33] mb-1.5">
                  <span>Guide {selectedGuide.num}</span>
                  <span>·</span>
                  <span>{selectedGuide.category}</span>
                  <span>·</span>
                  <span className="text-[#6B7280]">{selectedGuide.readTime}</span>
                </div>
                <h2
                  id="guide-modal-title"
                  className="text-xl sm:text-2xl font-[450] tracking-[-0.02em] text-[#121317] leading-snug"
                >
                  {selectedGuide.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label="Close guide"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] active:scale-[0.95] border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317] shrink-0 cursor-pointer transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 sm:px-8 py-7 space-y-8">
              <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.16)] p-5">
                <h3 className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] mb-2">
                  WHY THIS MATTERS
                </h3>
                <p className="text-[15px] text-[#121317] leading-[1.65]">
                  {selectedGuide.whyItMatters}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-base font-semibold text-[#121317]">
                    Interactive preparation checklist
                  </h3>
                  <span className="font-['JetBrains_Mono'] text-xs text-[#6B7280]">
                    Tap items to track
                  </span>
                </div>

                <div className="space-y-2.5">
                  {selectedGuide.checklist.map((step, idx) => {
                    const key = `${selectedGuide.id}-${idx}`;
                    const checked = Boolean(checkedSteps[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleStep(selectedGuide.id, idx)}
                        aria-pressed={checked}
                        className={`w-full text-left p-4 rounded-2xl border flex items-start gap-3.5 transition-colors ${
                          checked
                            ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.3)]"
                            : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                            checked
                              ? "bg-[#B54D25] border-[#CD5E33] text-white"
                              : "bg-white border-[rgba(18,19,23,0.2)] text-transparent"
                          }`}
                        >
                          <Check size={12} />
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            checked
                              ? "text-[#45474D] line-through"
                              : "text-[#121317]"
                          }`}
                        >
                          {step}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[rgba(18,19,23,0.08)]">
                <h3 className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D] mb-3">
                  KEY TAKEAWAYS
                </h3>
                <ul className="space-y-2.5">
                  {selectedGuide.takeaways.map((takeaway) => (
                    <li
                      key={takeaway}
                      className="flex items-start gap-2.5 text-sm text-[#45474D] leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#B54D25] shrink-0 mt-0.5"
                      />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-5 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#6B7280]">
                Need help applying this checklist to your project?
              </span>
              <div className="flex items-center gap-3">
                <Link
                  to="/contact"
                  onClick={() => setSelectedGuide(null)}
                  className="px-5 py-2.5 rounded-full bg-[#B54D25] hover:bg-[#B54D25] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2"
                >
                  <span>Discuss your scope</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </div>
  );
}
