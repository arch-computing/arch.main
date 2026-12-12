import { useCallback, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, Code2, Globe, Database, Sparkles, Palette, Check, Film } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";
import { ParallaxMediaStage, ScrollReveal } from "./shared/ScrollMotion";

const CAPABILITIES: {
  num: string;
  shortLabel: string;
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
    shortLabel: "Software",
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
    shortLabel: "Web & Store",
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
    shortLabel: "Databases",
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
    shortLabel: "Aura AI",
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
    shortLabel: "Design",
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
    shortLabel: "Ads & Motion",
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
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRailRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const syncPillRail = useCallback((idx: number) => {
    const rail = pillRailRef.current;
    if (!rail) return;
    const pill = rail.children[idx] as HTMLElement | undefined;
    if (!pill) return;
    const target = pill.offsetLeft - rail.clientWidth / 2 + pill.offsetWidth / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, []);

  const handleTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const children = Array.from(el.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    children.forEach((child, i) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActiveIdx((prev) => {
      if (prev !== best) syncPillRail(best);
      return best;
    });
  }, [syncPillRail]);

  const jumpToCapability = (idx: number) => {
    const el = trackRef.current;
    const clamped = Math.max(0, Math.min(CAPABILITIES.length - 1, idx));
    setActiveIdx(clamped);
    syncPillRail(clamped);
    if (!el || window.innerWidth >= 768) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      const targetLeft = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
      el.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="py-10 md:py-10 bg-white border-t border-[rgba(18,19,23,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Top Editorial Intro (Antigravity Proportion) */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-5 md:mb-5">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.15em] text-[#374151]">
                EVERYTHING WE BUILD
              </span>
            </div>

            <h2 className="text-[clamp(1.75rem,4.2vw,2.6rem)] leading-[1.08] tracking-[-0.028em] font-[450] text-[#121317] mb-1.5">
              Custom software for every part of your operation.
            </h2>

            <p className="text-[14px] md:text-[15.5px] text-[#374151] leading-[1.5] max-w-2xl">
              One accountable engineering team for your workflows, databases, customer-facing web platforms, UI design, and automation — built cleanly without agency bloat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/capabilities"
              className="arch-cta-primary min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 active:scale-[0.97]"
            >
              <span>Explore all capabilities</span>
              <ArrowRight size={15} className="shrink-0" />
            </Link>
            <Link
              to="/resources/case-studies"
              className="arch-cta-secondary min-h-[44px] px-5 py-2.5 sm:py-3 rounded-full text-sm font-medium inline-flex items-center active:scale-[0.97]"
            >
              See live proof
            </Link>
          </div>
        </ScrollReveal>

        {/* Quick-Jump Capability Tabs (All viewports: single-screen tabbed inspection on md:+ AND pill rail on mobile!) */}
        <div tabIndex={0}
          ref={pillRailRef}
          role="tablist"
          aria-label="Quick-jump capability index"
          className="flex items-center gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-3 mb-2 md:mb-4"
        >
          {CAPABILITIES.map((cap, idx) => {
            const active = idx === activeIdx;
            const t = getDomainTheme(cap.themeKey);
            return (
              <button
                key={cap.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => jumpToCapability(idx)}
                className={`min-h-[44px] px-3.5 md:px-4 py-2 rounded-full text-xs md:text-[13px] font-medium shrink-0 inline-flex items-center gap-1.5 border transition-all active:scale-[0.97] cursor-pointer ${
                  active
                    ? "bg-[#121317] text-white border-[#121317] shadow-xs"
                    : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#374151] border-[rgba(18,19,23,0.08)]"
                }`}
              >
                <span
                  className="font-['JetBrains_Mono'] text-[11px]"
                  style={{ color: active ? "#F2B48A" : t.accentDarkHex }}
                >
                  {cap.num}
                </span>
                <span>{cap.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Touch-Snap Carousel (<768px) / Viewport-Fitted Interactive Split Stage (md:+) */}
        <ScrollReveal y={20}>
          <div tabIndex={0}
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3.5 pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth md:border-t md:border-b md:border-[rgba(18,19,23,0.08)] md:py-8"
          >
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.Icon;
              const t = getDomainTheme(cap.themeKey);
              const reverseDesktop = idx % 2 === 1;
              const isSelectedDesktop = idx === activeIdx;

              return (
                <div
                  key={cap.num}
                  className={`w-[85vw] max-w-[332px] shrink-0 snap-center rounded-2xl border border-[rgba(18,19,23,0.09)] bg-white p-4 shadow-[0_10px_28px_rgba(18,19,23,0.05)] flex flex-col justify-between md:w-full md:max-w-none md:shrink md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:grid-cols-1 lg:grid-cols-12 md:gap-8 lg:gap-12 md:items-center ${
                    isSelectedDesktop ? "md:grid" : "md:hidden"
                  }`}
                >
                  {/* Copy Column */}
                  <div
                    className={`order-2 flex-1 flex flex-col justify-between md:block lg:col-span-5 ${
                      reverseDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 md:gap-3 mb-2 md:mb-3">
                        <Icon size={20} strokeWidth={1.65} style={{ color: t.accentHex }} aria-hidden="true" />
                        <span
                          className="font-['JetBrains_Mono'] text-xs font-medium tracking-wider"
                          style={{ color: t.accentDarkHex }}
                        >
                          {cap.num}
                        </span>
                      </div>

                      <h3 className="text-[20px] md:text-[32px] font-[450] tracking-[-0.025em] leading-[1.15] md:leading-[1.1] text-[#121317] mb-2 md:mb-3">
                        {cap.title}
                      </h3>

                      <p className="text-[13.5px] md:text-[15.5px] text-[#45474D] leading-[1.54] md:leading-[1.6] mb-3.5 md:mb-5">
                        {cap.desc}
                      </p>

                      <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-6">
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[11px] md:text-xs font-medium text-[#45474D]"
                          >
                            <Check size={11} style={{ color: t.accentHex }} className="shrink-0" aria-hidden="true" />
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={cap.href}
                      className="group min-h-[44px] w-full md:w-auto max-w-full justify-between md:justify-start px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-[#EFF2F7] hover:bg-[#121317] md:hover:-translate-y-0.5 md:hover:shadow-[0_10px_24px_rgba(18,19,23,0.12)] active:scale-[0.97] text-[#121317] hover:text-white text-[13px] md:text-sm font-medium inline-flex items-center gap-2 transition-all duration-300"
                    >
                      <span className="truncate">Explore {cap.title}</span>
                      <ArrowRight
                        size={15}
                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>

                  {/* Cohesive Studio Frame with Dedicated Bottom Chrome & Elevated Hover Physics */}
                  <div
                    className={`order-1 mb-3.5 md:mb-0 lg:col-span-7 ${
                      reverseDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link
                      to={cap.href}
                      style={{ "--bento-accent": t.accentHex } as CSSProperties}
                      className={`group arch-bento-card block rounded-xl md:rounded-[28px] border overflow-hidden active:scale-[0.99] ${
                        cap.dark
                          ? "bg-[#0B0D14] border-white/12 shadow-[0_14px_34px_rgba(6,10,22,0.32)] md:shadow-[0_24px_60px_rgba(6,10,22,0.42)]"
                          : "bg-white border-[rgba(18,19,23,0.09)] shadow-[0_10px_28px_rgba(18,19,23,0.05)] md:shadow-[0_18px_48px_rgba(18,19,23,0.06)]"
                      }`}
                    >
                      <ParallaxMediaStage
                        src={cap.image}
                        alt={cap.imageAlt}
                        dark={cap.dark}
                        aspectClass="aspect-[16/10]"
                        framed
                        priority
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
                        className={`px-3.5 py-2.5 sm:px-6 sm:py-3.5 flex items-center justify-between gap-2.5 border-t transition-colors duration-300 ${
                          cap.dark
                            ? "bg-[#14161F] group-hover:bg-[#191C27] border-white/10 text-white"
                            : "bg-[#F8F9FC] group-hover:bg-white border-[rgba(18,19,23,0.07)] text-[#121317]"
                        }`}
                      >
                        <span
                          className={`font-['JetBrains_Mono'] text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.13em] truncate transition-colors duration-300 ${
                            cap.dark ? "text-[#C8CDD8] group-hover:text-white" : "text-[#4B5563] group-hover:text-[#121317]"
                          }`}
                        >
                          {cap.stageTag}
                        </span>
                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:translate-x-0.5 ${
                            cap.dark
                              ? "bg-white/10 border-white/15 text-white group-hover:bg-[#B54D25] group-hover:border-[#CD5E33]"
                              : "bg-white border-[rgba(18,19,23,0.1)] text-[#121317] shadow-xs group-hover:bg-[#121317] group-hover:border-[#121317] group-hover:text-white"
                          }`}
                          aria-hidden="true"
                        >
                          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mobile Active Dot Indicator & Swipe Counter (<768px only) */}
        <div className="mt-2 flex md:hidden flex-col items-center gap-1">
          <div className="flex items-center justify-center" role="tablist" aria-label="Capability slide progress">
            {CAPABILITIES.map((cap, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={cap.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View capability ${cap.num}: ${cap.title}`}
                  onClick={() => jumpToCapability(idx)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-[0.94]"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-6 bg-[#B54D25]" : "w-1.5 bg-[#121317]/20"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
            0{activeIdx + 1} / 0{CAPABILITIES.length} · Swipe capabilities →
          </span>
        </div>
      </div>
    </section>
  );
}
