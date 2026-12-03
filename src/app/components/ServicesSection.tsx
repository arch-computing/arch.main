import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, Code2, Globe, Database, Sparkles, Palette, Check, Film } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";
import { ParallaxMediaStage, ScrollReveal } from "./shared/ScrollMotion";

const CAPABILITIES: {
  num: string;
  themeKey: DomainThemeKey;
  title: string;
  tags: string[];
  desc: string;
  image: string;
  imageAlt: string;
  stageTag: string;
  dark?: boolean;
  href: string;
  Icon: typeof Code2;
}[] = [
  {
    num: "01",
    themeKey: "brand",
    title: "Software & Data Systems",
    tags: ["Internal dashboards", "POS & inventory", "Mobile Money integrations"],
    desc: "Replace fragile spreadsheets and disconnected tools with custom operational software engineered around how your staff actually work — complete with role permissions, offline resilience, and MoMo/Card workflows.",
    image: "/assets/arch/media/software-stage.jpg",
    imageAlt: "Modular software architecture composition",
    stageTag: "CUSTOM SYSTEMS · 2–4 WEEKS",
    href: "/services/software-development",
    Icon: Code2,
  },
  {
    num: "02",
    themeKey: "web",
    title: "Web & E-Commerce",
    tags: ["Company & product sites", "Online storefronts", "MoMo & Card checkout"],
    desc: "Fast, mobile-first websites, client portals, and online stores built cleanly from the ground up — designed to earn trust quickly on Ugandan and international connections alike.",
    image: "/assets/arch/media/commerce-momo-editorial.png",
    imageAlt: "Mobile-first e-commerce storefront and Mobile Money checkout",
    stageTag: "STOREFRONTS & PORTALS",
    dark: true,
    href: "/services/web",
    Icon: Globe,
  },
  {
    num: "03",
    themeKey: "data",
    title: "Database Architecture",
    tags: ["Schema design", "Spreadsheet migration", "Offline-first sync"],
    desc: "Turn scattered Excel sheets and manual registers into clean, relational PostgreSQL / Supabase databases with automated backups, audit trails, and conflict-free reporting.",
    image: "/assets/arch/media/database-stage.png",
    imageAlt: "Relational database schema layers and synchronization topology",
    stageTag: "POSTGRESQL · ROW-LEVEL SECURITY",
    href: "/services/database",
    Icon: Database,
  },
  {
    num: "04",
    themeKey: "ai",
    title: "Automation & Aura AI",
    tags: ["WhatsApp lead replies", "Automated reporting", "Receipt matching"],
    desc: "Practical AI workflows connected directly to your databases and WhatsApp channels — qualifying enquiries, generating scheduled summaries, and reconciling receipts without manual busywork.",
    image: "/assets/arch/media/aura-ring-stage.jpg",
    imageAlt: "Aura AI orchestration luminous ring sculpture",
    stageTag: "AURA AI (BETA) · HUMAN-GATED",
    dark: true,
    href: "/services/aura-ai",
    Icon: Sparkles,
  },
  {
    num: "05",
    themeKey: "design",
    title: "Brand & Product Design",
    tags: ["UI/UX interfaces", "Design systems", "Brand identity"],
    desc: "High-clarity interfaces and cohesive visual identities crafted for usability first — shipped with complete Figma / source design files handed over upon final payment.",
    image: "/assets/arch/media/brand-identity-editorial.png",
    imageAlt: "Editorial brand identity monograph and design swatch system",
    stageTag: "FIGMA & CSS TOKENS",
    href: "/services/design",
    Icon: Palette,
  },
  {
    num: "06",
    themeKey: "ads",
    title: "Digital Ads, Motion & Content Studio",
    tags: ["Product launch films", "Paid social 9:16 ads", "Content management"],
    desc: "Convert attention into inbound inquiries with crisp 60fps product launch reels, scroll-stopping Meta/TikTok ad creatives, and ongoing campaign management — built around real brand equity.",
    image: "/assets/arch/media/ads-campaign-studio.png",
    imageAlt: "Arch Computing Digital Ads, Motion & Content Studio 16:9 and 9:16 campaign frames",
    stageTag: "LAUNCH FILMS · PAID SOCIAL · REELS",
    dark: true,
    href: "/services/design/ads-motion-content",
    Icon: Film,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Editorial Intro (Antigravity Proportion) */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.15em] text-[#374151]">
                EVERYTHING WE BUILD
              </span>
            </div>

            <h2 className="arch-display-lg text-[#121317] mb-4">
              Custom software for every part of your operation.
            </h2>

            <p className="text-base md:text-[18px] text-[#374151] leading-[1.6] max-w-2xl">
              One accountable engineering team for your workflows, databases, customer-facing web platforms, UI design, and automation — built cleanly without agency bloat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/capabilities"
              className="arch-cta-primary px-6 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Explore all capabilities</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/resources/case-studies"
              className="arch-cta-secondary px-5 py-3 rounded-full text-sm font-medium"
            >
              See live proof
            </Link>
          </div>
        </ScrollReveal>

        {/* Antigravity Split-Scroll Visual Rows */}
        <div className="divide-y divide-[rgba(18,19,23,0.07)] border-t border-b border-[rgba(18,19,23,0.07)]">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.Icon;
            const t = getDomainTheme(cap.themeKey);
            const reverseDesktop = idx % 2 === 1;

            return (
              <div
                key={cap.num}
                className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-center"
              >
                {/* Copy Column */}
                <ScrollReveal
                  className={`lg:col-span-5 ${reverseDesktop ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={22} strokeWidth={1.65} style={{ color: t.accentHex }} aria-hidden="true" />
                    <span
                      className="font-['JetBrains_Mono'] text-xs font-medium tracking-wider"
                      style={{ color: t.accentDarkHex }}
                    >
                      {cap.num}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317] mb-4">
                    {cap.title}
                  </h3>

                  <p className="text-[15.5px] md:text-[16.5px] text-[#45474D] leading-[1.65] mb-6">
                    {cap.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-xs font-medium text-[#45474D]"
                      >
                        <Check size={12} style={{ color: t.accentHex }} aria-hidden="true" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  <Link
                    to={cap.href}
                    className="group px-6 py-3 rounded-full bg-[#EFF2F7] hover:bg-[#121317] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,19,23,0.12)] active:scale-[0.98] text-[#121317] hover:text-white text-sm font-medium inline-flex items-center gap-2 transition-all duration-300"
                  >
                    <span>Explore {cap.title}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </ScrollReveal>

                {/* Cohesive Studio Frame with Dedicated Bottom Chrome & Elevated Hover Physics */}
                <div className={`lg:col-span-7 ${reverseDesktop ? "lg:order-1" : "lg:order-2"}`}>
                  <Link
                    to={cap.href}
                    style={{ "--bento-accent": t.accentHex } as CSSProperties}
                    className={`group arch-bento-card block rounded-[28px] md:rounded-[32px] border overflow-hidden active:scale-[0.99] ${
                      cap.dark
                        ? "bg-[#0B0D14] border-white/12 shadow-[0_24px_60px_rgba(6,10,22,0.42)]"
                        : "bg-white border-[rgba(18,19,23,0.09)] shadow-[0_18px_48px_rgba(18,19,23,0.06)]"
                    }`}
                  >
                    <ParallaxMediaStage
                      src={cap.image}
                      alt={cap.imageAlt}
                      dark={cap.dark}
                      aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                      framed
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 ring-1 ring-inset transition-colors duration-300 ${
                          cap.dark
                            ? "ring-white/[0.06] group-hover:ring-white/20"
                            : "ring-black/[0.04] group-hover:ring-black/10"
                        }`}
                        aria-hidden="true"
                      />
                    </ParallaxMediaStage>

                    <div
                      className={`px-5 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-3 border-t transition-colors duration-300 ${
                        cap.dark
                          ? "bg-[#14161F] group-hover:bg-[#191C27] border-white/10 text-white"
                          : "bg-[#F8F9FC] group-hover:bg-white border-[rgba(18,19,23,0.07)] text-[#121317]"
                      }`}
                    >
                      <span
                        className={`font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.13em] truncate transition-colors duration-300 ${
                          cap.dark ? "text-[#C8CDD8] group-hover:text-white" : "text-[#4B5563] group-hover:text-[#121317]"
                        }`}
                      >
                        {cap.stageTag}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:translate-x-0.5 ${
                          cap.dark
                            ? "bg-white/10 border-white/15 text-white group-hover:bg-[#CD5E33] group-hover:border-[#CD5E33]"
                            : "bg-white border-[rgba(18,19,23,0.1)] text-[#121317] shadow-xs group-hover:bg-[#121317] group-hover:border-[#121317] group-hover:text-white"
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
