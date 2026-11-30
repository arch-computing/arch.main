import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileCode2,
  HelpCircle,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquare,
  RefreshCw,
  Users,
} from "lucide-react";
import { BRAND } from "../brand";
import { FAQAccordionSection, FAQItem } from "../components/shared/FAQAccordionSection";
import { CTASection } from "../components/CTASection";
import "./Support.css";

const SUPPORT_CHANNELS = [
  {
    icon: MessageSquare,
    eyebrow: "DIRECT WHATSAPP",
    title: "+256 762 336 559",
    desc: "Fastest channel for urgent operational questions, bug reports, or quick walkthrough requests with our engineering team.",
    actionLabel: "Message on WhatsApp",
    href: BRAND.whatsappUrl,
    external: true,
    accent: true,
  },
  {
    icon: Mail,
    eyebrow: "EMAIL DESK",
    title: BRAND.contactEmail,
    desc: "Best for sharing spreadsheets, scope change notes, screenshots, or scheduling formal handover and maintenance sprints.",
    actionLabel: "Send an email",
    href: `mailto:${BRAND.contactEmail}`,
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
    desc: "As your operations grow, add new modules, Mobile Money integrations, or Arch AI (Beta) automations in focused 1–2 week or 2–4 week increments.",
    points: [
      "1–2 weeks for focused automation & Arch AI (Beta)",
      "2–4 weeks for new portals, modules, or integrations",
    ],
  },
];

const QUICK_LINKS = [
  {
    icon: HelpCircle,
    eyebrow: "ANSWERS",
    title: "Frequently Asked Questions",
    desc: "Timelines, MTN MoMo & Airtel Money milestones, Source Code ownership, and Arch AI (Beta) scope.",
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
    a: "New capabilities are scoped into clear written milestones—typically 1–2 weeks for focused automations or Arch AI (Beta) workflows, and 2–4 weeks for larger feature modules—payable via Mobile Money (MTN MoMo & Airtel Money) or Card.",
  },
  {
    q: "Can Arch Computing support systems built for low-bandwidth or Ugandan school environments?",
    a: "Yes. Based in Kampala and Mukono with 3 years of engineering experience, we design lean interfaces and reliable workflows tested in real Ugandan operations—including our live Smart Report Engine & Academic Control Room used by over 20 teachers.",
  },
];

export function Support() {
  return (
    <div className="flex flex-col bg-white overflow-x-clip">
      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                CLIENT CONTINUITY · SUPPORT
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[58px] font-[450] tracking-[-0.03em] leading-[1.06] text-[#121317] mb-6">
              Client support &amp; system maintenance.
            </h1>

            <p className="text-base sm:text-lg md:text-[19px] text-[#45474D] leading-[1.6] max-w-2xl mb-8">
              Direct engineering continuity without call-center layers. Reach the team in Kampala &amp; Mukono who designed and shipped your software—for staff onboarding, troubleshooting, or your next sprint.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2"
              >
                <MessageSquare size={16} className="text-[#CD5E33]" />
                <span>WhatsApp +256 762 336 559</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="px-6 py-3.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium inline-flex items-center gap-2"
              >
                <Mail size={16} className="text-[#45474D]" />
                <span>{BRAND.contactEmail}</span>
              </a>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#6B7280]">
              <MapPin size={14} className="text-[#CD5E33]" />
              <span>Kampala &amp; Mukono, Uganda · Serving local and remote teams</span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Support Channels + Continuity Pillars */}
      <section className="py-16 md:py-24 bg-[#F8F9FC] border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {SUPPORT_CHANNELS.map((ch) => {
              const Icon = ch.icon;
              return (
                <div
                  key={ch.eyebrow}
                  className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7 md:p-9 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] flex items-center justify-center text-[#CD5E33]">
                        <Icon size={20} />
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
                        {ch.eyebrow}
                      </span>
                    </div>

                    <h2 className="text-2xl md:text-[26px] font-[450] tracking-[-0.02em] text-[#121317] mb-3 break-words">
                      {ch.title}
                    </h2>
                    <p className="text-[15px] text-[#45474D] leading-[1.6] mb-8">
                      {ch.desc}
                    </p>
                  </div>

                  <a
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className={`w-fit px-6 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 ${
                      ch.accent
                        ? "bg-[#CD5E33] hover:bg-[#B54D25] text-white"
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

          <div className="mb-10">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                HOW CONTINUITY WORKS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              Built to stay reliable after launch day.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CONTINUITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317]">
                        <Icon size={18} />
                      </div>
                      <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#CD5E33]">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-xl font-[450] tracking-[-0.015em] text-[#121317] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#45474D] leading-[1.65] mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-5 border-t border-[rgba(18,19,23,0.08)]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs text-[#45474D]">
                        <CheckCircle2 size={14} className="text-[#CD5E33] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Self-Serve Resources */}
      <section className="py-16 md:py-24 bg-white border-t border-[rgba(18,19,23,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
                <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                  SELF-SERVE RESOURCES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
                Guides, FAQs &amp; engineering notes.
              </h2>
            </div>

            <Link
              to="/contact"
              className="w-fit px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-sm font-medium text-[#121317] inline-flex items-center gap-2"
            >
              <span>Request a change sprint</span>
              <ArrowRight size={14} className="text-[#CD5E33]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group bg-[#FAF6F3] hover:bg-white rounded-3xl border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.18)] p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#CD5E33] font-medium">
                        {item.eyebrow}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-white border border-[rgba(18,19,23,0.08)] flex items-center justify-center text-[#121317]">
                        <Icon size={16} />
                      </div>
                    </div>

                    <h3 className="text-xl font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#CD5E33] transition-colors mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#45474D] leading-[1.6] mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#121317]">
                    <span>{item.cta}</span>
                    <ArrowRight size={13} className="text-[#CD5E33] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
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

      <CTASection />
    </div>
  );
}
