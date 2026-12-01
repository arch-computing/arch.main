import { Link } from "react-router";
import { ArrowRight, Code2, Globe, Database, Sparkles, Palette, Check } from "lucide-react";
import { WebCommerceVisual, ArchAIVisual, DesignSystemVisual } from "./shared/CapabilityVisuals";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";

const CAPABILITIES: {
  num: string;
  themeKey: DomainThemeKey;
  title: string;
  tags: string[];
  desc: string;
  image?: string;
  visual?: React.ReactNode;
  href: string;
  Icon: typeof Code2;
}[] = [
  {
    num: "01",
    themeKey: "brand",
    title: "Software & Data Systems",
    tags: ["Internal dashboards", "POS & inventory", "Mobile Money integrations"],
    desc: "Replace fragile spreadsheets and disconnected tools with custom operational software engineered around how your staff actually work — complete with role permissions, offline resilience, and MoMo/Card workflows.",
    image: "/images/showcase/control-room.jpg",
    href: "/services/software-development",
    Icon: Code2,
  },
  {
    num: "02",
    themeKey: "web",
    title: "Web & E-Commerce",
    tags: ["Company & product sites", "Online storefronts", "MoMo & Card checkout"],
    desc: "Fast, mobile-first websites, client portals, and online stores built cleanly from the ground up — designed to earn trust quickly on Ugandan and international connections alike.",
    visual: <WebCommerceVisual compact />,
    href: "/services/web",
    Icon: Globe,
  },
  {
    num: "03",
    themeKey: "data",
    title: "Database Architecture",
    tags: ["Schema design", "Spreadsheet migration", "Offline-first sync"],
    desc: "Turn scattered Excel sheets and manual registers into clean, relational PostgreSQL / Supabase databases with automated backups, audit trails, and conflict-free reporting.",
    image: "/images/showcase/marks-entry.jpg",
    href: "/services/database",
    Icon: Database,
  },
  {
    num: "04",
    themeKey: "ai",
    title: "Automation & Aura AI",
    tags: ["WhatsApp lead replies", "Automated reporting", "Receipt matching"],
    desc: "Practical AI workflows connected directly to your databases and WhatsApp channels — qualifying enquiries, generating scheduled summaries, and reconciling receipts without manual busywork.",
    visual: <ArchAIVisual compact />,
    href: "/services/aura-ai",
    Icon: Sparkles,
  },
  {
    num: "05",
    themeKey: "design",
    title: "Brand & Product Design",
    tags: ["UI/UX interfaces", "Design systems", "Brand identity"],
    desc: "High-clarity interfaces and cohesive visual identities crafted for usability first — shipped with complete Figma / source design files handed over upon final payment.",
    visual: <DesignSystemVisual compact />,
    href: "/services/design",
    Icon: Palette,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro (Antigravity Pattern) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                EVERYTHING WE BUILD
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317] mb-5">
              Custom software for every part of your operation.
            </h2>

            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.62] mb-8">
              One accountable engineering team for your workflows, databases, customer-facing web platforms, UI design, and automation — built cleanly without agency bloat.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/capabilities"
                className="px-6 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center gap-2"
              >
                <span>Explore all capabilities</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/resources/case-studies"
                className="px-5 py-3 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-[#121317] text-sm font-medium"
              >
                See live proof
              </Link>
            </div>
          </div>

          {/* Right Capability Showcase Stack */}
          <div className="lg:col-span-7 space-y-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.Icon;
              const t = getDomainTheme(cap.themeKey);
              return (
                <Link
                  key={cap.num}
                  to={cap.href}
                  className="group block rounded-3xl bg-[#F8F9FC] hover:bg-white border border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.16)] overflow-hidden transition-colors duration-200"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                    {/* Text Content */}
                    <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2.5 mb-4">
                          <Icon size={20} strokeWidth={1.65} style={{ color: t.accentHex }} />
                          <span
                            className="font-['JetBrains_Mono'] text-xs font-medium"
                            style={{ color: t.accentDarkHex }}
                          >
                            {cap.num}
                          </span>
                        </div>

                        <h3 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317] mb-2.5 transition-colors">
                          {cap.title}
                        </h3>

                        <p className="text-[14.5px] text-[#45474D] leading-[1.6] mb-5">
                          {cap.desc}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {cap.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.07)] text-xs text-[#45474D]"
                            >
                              <Check size={11} style={{ color: t.accentHex }} />
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#121317] pt-1">
                          <span>View scope &amp; deliverables</span>
                          <ArrowRight
                            size={13}
                            className="transition-transform group-hover:translate-x-1"
                            style={{ color: t.accentHex }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Visual Frame */}
                    <div className="md:col-span-5 p-3.5 md:p-4 flex items-center justify-center bg-[#EFF2F7]/60 border-t md:border-t-0 md:border-l border-[rgba(18,19,23,0.06)]">
                      {cap.visual ? (
                        cap.visual
                      ) : (
                        <div className="w-full rounded-2xl overflow-hidden border border-[rgba(18,19,23,0.1)] bg-[#121317] shadow-sm">
                          <div className="px-3 py-1.5 flex items-center justify-between border-b border-white/10">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#CD5E33]" />
                              <span className="w-2 h-2 rounded-full bg-white/25" />
                              <span className="w-2 h-2 rounded-full bg-white/25" />
                            </div>
                            <span className="font-['JetBrains_Mono'] text-[9.5px] text-emerald-400">
                              PRODUCTION
                            </span>
                          </div>
                          <div className="aspect-[16/10] bg-white overflow-hidden">
                            <img
                              src={cap.image}
                              alt={cap.title}
                              className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
