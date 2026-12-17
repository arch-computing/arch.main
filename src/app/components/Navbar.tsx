import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Palette,
  Bot,
  Sparkles,
  ArrowUpRight,
  X,
  Phone,
  Server,
  Layers,
  Building2,
  FileCheck2,
  BookOpen,
  HelpCircle,
  LifeBuoy,
  ShieldCheck,
  Workflow,
  MessageSquare,
  Terminal,
  ShoppingCart,
  Stethoscope,
  GraduationCap,
  Briefcase,
  Globe2,
  Play,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";
import { MEGA_MENUS, MegaMenuConfig, TaxonomyIconName } from "../data/siteTaxonomy";
import { getDomainTheme } from "../data/domainThemes";
import { getWhatsAppHref } from "../utils/contactLinks";
import { WhatsAppIcon } from "./shared/ChannelBrandIcons";
// @ts-ignore - allow side-effect CSS import in TS
import "./Navbar.css";

function renderTaxonomyIcon(iconName?: TaxonomyIconName) {
  switch (iconName) {
    case "code":
      return <Sparkles size={17} strokeWidth={1.65} />;
    case "globe":
      return <Globe size={17} strokeWidth={1.65} />;
    case "database":
      return <Server size={17} strokeWidth={1.65} />;
    case "bot":
      return <Bot size={17} strokeWidth={1.65} />;
    case "palette":
      return <Palette size={17} strokeWidth={1.65} />;
    case "layers":
      return <Layers size={17} strokeWidth={1.65} />;
    case "shield":
      return <ShieldCheck size={17} strokeWidth={1.65} />;
    case "workflow":
      return <Workflow size={17} strokeWidth={1.65} />;
    case "message":
      return <MessageSquare size={17} strokeWidth={1.65} />;
    case "terminal":
      return <Terminal size={17} strokeWidth={1.65} />;
    case "cart":
      return <ShoppingCart size={17} strokeWidth={1.65} />;
    case "building":
      return <Building2 size={17} strokeWidth={1.65} />;
    case "stethoscope":
      return <Stethoscope size={17} strokeWidth={1.65} />;
    case "graduation":
      return <GraduationCap size={17} strokeWidth={1.65} />;
    case "briefcase":
      return <Briefcase size={17} strokeWidth={1.65} />;
    case "globe2":
      return <Globe2 size={17} strokeWidth={1.65} />;
    case "file":
      return <FileCheck2 size={17} strokeWidth={1.65} />;
    case "book":
      return <BookOpen size={17} strokeWidth={1.65} />;
    case "help":
      return <HelpCircle size={17} strokeWidth={1.65} />;
    case "lifebuoy":
      return <LifeBuoy size={17} strokeWidth={1.65} />;
    case "play":
      return <Play size={17} strokeWidth={1.65} />;
    default:
      return <Sparkles size={17} strokeWidth={1.65} />;
  }
}

const DESKTOP_MENU_KEYS: Array<MegaMenuConfig["key"]> = [
  "platform",
  "capabilities",
  "solutions",
  "work",
  "company",
];

const MOBILE_QUICK_LINKS = [
  { label: "Arch Agent", href: "/products/arch-agent", badge: "Live" },
  { label: "Live Demos", href: "/demos", badge: "7" },
  { label: "All Capabilities", href: "/capabilities" },
  { label: "Case Studies", href: "/resources/case-studies" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  const [activeDropdown, setActiveDropdown] = useState<MegaMenuConfig["key"] | null>(null);
  const [hoveredNav, setHoveredNav] = useState<MegaMenuConfig["key"] | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<Record<string, string>>({
    platform: "arch-agent",
    capabilities: "software",
  });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hamburgerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 12);
      if (
        currentScrollY > lastScrollY &&
        currentScrollY > 120 &&
        !activeDropdown &&
        !isMobileMenuOpen
      ) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeDropdown, isMobileMenuOpen]);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    setMobileDropdown(null);
  }, [location.pathname, location.search, location.hash]);

  // Lock body scroll and broadcast mobile-nav state to floating UI chrome
  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const body = document.body;

    if (isMobileMenuOpen) {
      setNavHidden(false);
      body.style.overflow = "hidden";
      html.setAttribute("data-mobile-nav-open", "true");
      window.dispatchEvent(
        new CustomEvent("arch:mobile-nav-change", { detail: { open: true } })
      );
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus({ preventScroll: true });
      }, 40);
      return () => {
        window.clearTimeout(focusTimer);
        body.style.overflow = "";
        html.removeAttribute("data-mobile-nav-open");
        window.dispatchEvent(
          new CustomEvent("arch:mobile-nav-change", { detail: { open: false } })
        );
      };
    }

    body.style.overflow = "";
    html.removeAttribute("data-mobile-nav-open");
    window.dispatchEvent(
      new CustomEvent("arch:mobile-nav-change", { detail: { open: false } })
    );
    return undefined;
  }, [isMobileMenuOpen]);

  // Close mobile drawer on Escape or when resizing to desktop
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        window.setTimeout(() => hamburgerBtnRef.current?.focus({ preventScroll: true }), 20);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (key: MegaMenuConfig["key"]) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const handleNavClick = (href: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      if (!isHome) {
        navigate("/");
        setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }), 140);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const [pathPart, hashPart] = href.split("#");
    navigate(href);
    if (hashPart) {
      setTimeout(() => {
        document.getElementById(hashPart)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else if (pathPart !== location.pathname) {
      window.scrollTo(0, 0);
    }
  };

  const toggleMobileDropdown = (key: string) => {
    setMobileDropdown((cur) => (cur === key ? null : key));
  };

  const mobilePortal =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                id="arch-mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, transform: "translate3d(0, -10px, 0) scale(0.985)" }
                }
                animate={{ opacity: 1, transform: "translate3d(0, 0px, 0) scale(1)" }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: "translate3d(0, -8px, 0) scale(0.985)" }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "top left" }}
                className="mobile-nav-portal lg:hidden"
              >
                {/* Crisp Top Header Bar inside Portal (z-[9995]) */}
                <div className="mobile-nav-topbar">
                  <div className="mobile-nav-topbar-inner">
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick("/");
                      }}
                      className="inline-flex items-center gap-2.5 min-h-[44px] min-w-0 hover:opacity-85 active:scale-[0.98] transition-all"
                      aria-label={`${BRAND.name} home`}
                    >
                      <img
                        src={BRAND_LOGO}
                        alt=""
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain shrink-0"
                      />
                      <span className="font-semibold text-[16px] tracking-[-0.02em] text-[#121317] truncate">
                        Arch Computing
                      </span>
                    </a>

                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label="Close navigation menu"
                      className="mobile-nav-close-btn"
                    >
                      <X size={20} strokeWidth={2} />
                    </button>
                  </div>
                </div>

                {/* Scrollable Middle Navigation Body */}
                <div className="mobile-nav-scroll">
                  {/* Direct Quick-Destination Bento */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, transform: "translate3d(0, 10px, 0)" }
                    }
                    animate={{ opacity: 1, transform: "translate3d(0, 0px, 0)" }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.22,
                      delay: shouldReduceMotion ? 0 : 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="grid grid-cols-2 gap-2 mb-4"
                  >
                    {MOBILE_QUICK_LINKS.map((item) => {
                      const isActiveRoute = location.pathname === item.href;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.href);
                          }}
                          className={`min-h-[46px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-1.5 text-[13px] font-medium active:scale-[0.97] transition-all ${
                            isActiveRoute
                              ? "bg-[#FAF6F3] border-[#CD5E33]/35 text-[#121317]"
                              : "bg-white/90 border-[rgba(18,19,23,0.08)] text-[#121317] hover:bg-[#F8F9FC]"
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          {item.badge ? (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] font-['JetBrains_Mono'] text-[9.5px] font-semibold uppercase tracking-wider text-[#B54D25] shrink-0">
                              {item.badge}
                            </span>
                          ) : (
                            <ArrowUpRight size={14} className="text-[#6B7280] shrink-0" />
                          )}
                        </a>
                      );
                    })}
                  </motion.div>

                  {/* Staggered Accordion Sections: Platform / Capabilities / Solutions / Work / Company */}
                  <nav aria-label="Mobile primary navigation" className="divide-y divide-[rgba(18,19,23,0.08)] border-y border-[rgba(18,19,23,0.08)]">
                    {DESKTOP_MENU_KEYS.map((key, idx) => {
                      const menu = MEGA_MENUS[key];
                      const isOpen = mobileDropdown === key;
                      const groups =
                        menu.layout === "master-detail" && menu.categories
                          ? menu.categories.map((c) => ({
                              heading: c.label,
                              overviewHref: c.overviewHref,
                              items: c.items,
                            }))
                          : (menu.columns ?? []).map((c) => ({
                              heading: c.heading,
                              overviewHref: undefined,
                              items: c.items,
                            }));

                      return (
                        <motion.div
                          key={key}
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, transform: "translate3d(0, 12px, 0)" }
                          }
                          animate={{ opacity: 1, transform: "translate3d(0, 0px, 0)" }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.24,
                            delay: shouldReduceMotion ? 0 : 0.05 + idx * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => toggleMobileDropdown(key)}
                            aria-expanded={isOpen}
                            className="w-full min-h-[54px] flex items-center justify-between gap-3 py-3 text-left text-[17px] font-medium tracking-[-0.015em] text-[#121317] active:scale-[0.99] transition-colors"
                          >
                            <span>{menu.label}</span>
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                isOpen
                                  ? "bg-[#FAF6F3] text-[#B54D25]"
                                  : "bg-[rgba(18,19,23,0.04)] text-[#45474D]"
                              }`}
                            >
                              <ChevronDown
                                size={17}
                                className={`transition-transform duration-200 ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={
                                  shouldReduceMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, transform: "translate3d(0, -4px, 0)" }
                                }
                                animate={{ opacity: 1, transform: "translate3d(0, 0px, 0)" }}
                                exit={
                                  shouldReduceMotion
                                    ? { opacity: 0 }
                                    : { opacity: 0, transform: "translate3d(0, -4px, 0)" }
                                }
                                transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                                className="pb-4 space-y-3.5"
                              >
                                {/* Section Overview Pill */}
                                <a
                                  href={menu.ctaHref}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(menu.ctaHref);
                                  }}
                                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[13px] font-medium text-[#121317] active:scale-[0.97] transition-all"
                                >
                                  <span>{menu.ctaLabel}</span>
                                  <ArrowUpRight size={14} className="text-[#B54D25]" />
                                </a>

                                <div className="space-y-3">
                                  {groups.map((grp) => (
                                    <div
                                      key={grp.heading}
                                      className="rounded-[20px] bg-white/92 border border-[rgba(18,19,23,0.07)] p-2 space-y-0.5"
                                    >
                                      <div className="px-2.5 pt-1.5 pb-1 font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#4B5563]">
                                        {grp.heading}
                                      </div>
                                      {grp.items.map((item) => {
                                        const t = getDomainTheme(item.themeKey);
                                        return (
                                          <a
                                            key={item.href + item.label}
                                            href={item.href}
                                            onClick={(e) => {
                                              e.preventDefault();
                                              handleNavClick(item.href);
                                            }}
                                            className="w-full min-h-[44px] py-2 px-2.5 rounded-[12px] text-left text-[14px] text-[#121317] hover:bg-[#F8F9FC] active:bg-[#EFF2F7] active:scale-[0.99] flex items-center justify-between gap-2.5 transition-all"
                                          >
                                            <span className="flex items-center gap-2.5 min-w-0">
                                              {item.iconName ? (
                                                <span
                                                  className="shrink-0"
                                                  style={{ color: t.accentHex }}
                                                >
                                                  {renderTaxonomyIcon(item.iconName)}
                                                </span>
                                              ) : (
                                                <span
                                                  className="w-1.5 h-1.5 rounded-full shrink-0"
                                                  style={{ backgroundColor: t.accentHex }}
                                                />
                                              )}
                                              <span className="min-w-0">
                                                <span className="block font-medium leading-snug text-[#121317]">
                                                  {item.label}
                                                </span>
                                                {item.desc && (
                                                  <span className="block text-[12px] text-[#6B7280] leading-snug mt-0.5">
                                                    {item.desc}
                                                  </span>
                                                )}
                                              </span>
                                            </span>

                                            <span className="flex items-center gap-1.5 shrink-0">
                                              {item.badge && (
                                                <span
                                                  className="px-2 py-0.5 rounded-full text-[10px] font-['JetBrains_Mono'] font-semibold border"
                                                  style={{
                                                    color: t.accentDarkHex,
                                                    backgroundColor: t.softBgHex,
                                                    borderColor: t.softBorderRgba,
                                                  }}
                                                >
                                                  {item.badge}
                                                </span>
                                              )}
                                              <ChevronRight
                                                size={14}
                                                className="text-[#9CA3AF]"
                                              />
                                            </span>
                                          </a>
                                        );
                                      })}
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* Sticky Bottom Direct-Action CTAs (Talk to our team, WhatsApp, Phone) */}
                <div className="mobile-nav-footer">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/contact");
                    }}
                    className="w-full min-h-[48px] px-5 rounded-full arch-cta-primary text-white font-medium text-[14.5px] flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
                  >
                    <span>Talk to our team</span>
                    <ArrowRight size={16} />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                    <a
                      href={getWhatsAppHref(location.pathname)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="min-h-[44px] px-3.5 rounded-full bg-[#EFF2F7] hover:bg-[#E5E9F0] border border-[rgba(18,19,23,0.08)] text-[#121317] font-medium text-[13px] flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
                    >
                      <WhatsAppIcon size={16} />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={BRAND.phoneHref}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label={`Call ${BRAND.name} at ${BRAND.phoneDisplay}`}
                      className="min-h-[44px] px-3.5 rounded-full bg-[#FAF6F3] hover:bg-[#F3ECE6] border border-[rgba(205,94,51,0.22)] text-[#121317] font-medium text-[13px] flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
                    >
                      <Phone size={15} className="text-[#B54D25] shrink-0" />
                      <span>Phone</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`navbar ${navHidden ? "navbar--hidden" : ""} ${scrolled ? "scrolled" : ""}`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2 h-full">
          {/* Left: Mobile Trigger + Brand */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              ref={hamburgerBtnRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] -ml-2 rounded-full text-[#121317] hover:bg-[rgba(18,19,23,0.05)] active:scale-[0.95] transition-all shrink-0"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="arch-mobile-nav-drawer"
            >
              <span
                className={`arch-menu-trigger ${isMobileMenuOpen ? "is-open" : ""}`}
                aria-hidden="true"
              >
                <span className="arch-menu-bar arch-menu-bar--top" />
                <span className="arch-menu-bar arch-menu-bar--bottom" />
              </span>
            </button>

            {/* Desktop Brand */}
            <button
              type="button"
              onClick={() => handleNavClick("/")}
              className="navbar-brand hidden lg:flex items-center gap-2.5 flex-shrink-0 hover:opacity-85"
              aria-label={`${BRAND.name} home`}
            >
              <img src={BRAND_LOGO} alt="" width={32} height={32} className="w-8 h-8 object-contain" />
              <span className="navbar-brand-name font-semibold text-[18px] tracking-[-0.02em] text-[#121317] whitespace-nowrap">
                Arch Computing
              </span>
            </button>

            {/* Mobile Brand */}
            <button
              type="button"
              onClick={() => handleNavClick("/")}
              className="navbar-brand-mobile flex lg:hidden items-center gap-2 min-w-0 min-h-[44px] hover:opacity-85 active:scale-[0.98] transition-all"
              aria-label={`${BRAND.name} home`}
            >
              <img src={BRAND_LOGO} alt="" width={28} height={28} className="w-7 h-7 object-contain shrink-0" />
              <span className="navbar-brand-name font-semibold text-[15.5px] tracking-[-0.02em] text-[#121317] truncate">
                Arch Computing
              </span>
            </button>
          </div>

          {/* Center Desktop Navigation Links */}
          <div
            className="hidden lg:flex items-center gap-1 h-full"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {DESKTOP_MENU_KEYS.map((key) => {
              const menu = MEGA_MENUS[key];
              const isHighlighted = hoveredNav === key || activeDropdown === key;
              return (
                <div
                  key={key}
                  className="h-full flex items-center"
                  onMouseEnter={() => {
                    setHoveredNav(key);
                    handleMouseEnter(key);
                  }}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(menu.ctaHref)}
                    className={`nav-link-btn relative flex items-center gap-1 ${
                      activeDropdown === key ? "nav-link-active" : ""
                    }`}
                    aria-expanded={activeDropdown === key}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="desktopNavHoverPill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-[rgba(18,19,23,0.055)] -z-10"
                        aria-hidden="true"
                      />
                    )}
                    <span>{menu.label}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === key ? "rotate-180 text-[#B54D25]" : "opacity-60"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick("/contact")}
              className="navbar-mobile-contact lg:hidden inline-flex items-center justify-center min-h-[44px] py-1 active:scale-[0.96] transition-transform"
            >
              <span className="navbar-mobile-contact-pill">Contact</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("/contact")}
              className="navbar-desktop-contact arch-cta-primary group hidden lg:inline-flex items-center gap-2"
            >
              <span>Talk to our team</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </nav>

        {/* Desktop Aristek-Inspired Mega-Menus */}
        {DESKTOP_MENU_KEYS.map((key) => {
          const menu = MEGA_MENUS[key];
          const isOpen = activeDropdown === key;
          const activeCat =
            menu.layout === "master-detail" && menu.categories
              ? menu.categories.find((c) => c.id === activeCategoryId[key]) ?? menu.categories[0]
              : null;

          return (
            <AnimatePresence key={key}>
              {isOpen && (
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="dropdown-panel"
                  onMouseEnter={() => handleMouseEnter(key)}
                  onMouseLeave={handleMouseLeave}
                >
                  {menu.layout === "master-detail" && menu.categories && activeCat ? (
                    <div className="dropdown-inner-3col">
                      {/* Left Context Blurb — Antigravity individual element stagger */}
                      <div className="dropdown-left">
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-heading"
                        >
                          {menu.statement}
                        </motion.div>
                        <motion.p
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-description"
                        >
                          {menu.description}
                        </motion.p>
                        <motion.button
                          type="button"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-overview-btn"
                          onClick={() => handleNavClick(menu.ctaHref)}
                        >
                          <span>{menu.ctaLabel}</span>
                          <ArrowUpRight size={14} />
                        </motion.button>
                      </div>

                      {/* Center Category Master List — individual stagger */}
                      <div className="dropdown-master-col">
                        {menu.categories.map((cat, cIdx) => {
                          const catTheme = getDomainTheme(cat.themeKey);
                          const isCatActive = cat.id === activeCat.id;
                          return (
                            <motion.button
                              key={cat.id}
                              type="button"
                              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: shouldReduceMotion ? 0 : 0.06 + cIdx * 0.035,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              onMouseEnter={() =>
                                setActiveCategoryId((prev) => ({ ...prev, [key]: cat.id }))
                              }
                              onClick={() => handleNavClick(cat.overviewHref)}
                              style={
                                isCatActive
                                  ? { color: catTheme.accentHex, backgroundColor: catTheme.softBgHex }
                                  : undefined
                              }
                              className={`dropdown-master-btn ${isCatActive ? "active" : ""}`}
                            >
                              <span>{cat.label}</span>
                              <ChevronRight
                                size={15}
                                className={isCatActive ? "opacity-100" : "opacity-40"}
                              />
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Right Unbundled Sub-Links — re-staggers cleanly per active category */}
                      <motion.div
                        key={activeCat.id}
                        className="dropdown-detail-col"
                      >
                        {activeCat.items.map((item, iIdx) => {
                          const itemTheme = getDomainTheme(item.themeKey ?? activeCat.themeKey);
                          return (
                            <motion.button
                              key={item.href + item.label}
                              type="button"
                              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: shouldReduceMotion ? 0 : 0.05 + iIdx * 0.035,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="dropdown-detail-link group"
                              onClick={() => handleNavClick(item.href)}
                            >
                              <span
                                className="dropdown-detail-dot"
                                style={{ backgroundColor: itemTheme.accentHex }}
                              />
                              <span className="dropdown-detail-text">{item.label}</span>
                              {item.badge && (
                                <span
                                  className="dropdown-badge"
                                  style={{
                                    color: itemTheme.accentDarkHex,
                                    backgroundColor: itemTheme.softBgHex,
                                    borderColor: itemTheme.softBorderRgba,
                                  }}
                                >
                                  {item.badge}
                                </span>
                              )}
                              <ArrowUpRight size={14} className="dropdown-item-arrow ml-auto" />
                            </motion.button>
                          );
                        })}
                      </motion.div>
                    </div>
                  ) : (
                    <div className="dropdown-inner">
                      <div className="dropdown-left">
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-heading"
                        >
                          {menu.statement}
                        </motion.div>
                        <motion.p
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-description"
                        >
                          {menu.description}
                        </motion.p>
                        <motion.button
                          type="button"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                          className="dropdown-overview-btn"
                          onClick={() => handleNavClick(menu.ctaHref)}
                        >
                          <span>{menu.ctaLabel}</span>
                          <ArrowUpRight size={14} />
                        </motion.button>
                      </div>

                      <div className="dropdown-columns">
                        {(menu.columns ?? []).map((col, colIdx) => (
                          <div key={col.heading} className="dropdown-column">
                            <motion.div
                              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: shouldReduceMotion ? 0 : 0.05 + colIdx * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="dropdown-col-heading"
                            >
                              {col.heading}
                            </motion.div>
                            <div className="dropdown-col-list">
                              {col.items.map((item, itemIdx) => {
                                const itemTheme = getDomainTheme(item.themeKey);
                                return (
                                  <motion.button
                                    key={item.href + item.label}
                                    type="button"
                                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      duration: 0.25,
                                      delay: shouldReduceMotion ? 0 : 0.07 + itemIdx * 0.032 + colIdx * 0.04,
                                      ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="dropdown-link group"
                                    onClick={() => handleNavClick(item.href)}
                                  >
                                    <span
                                      className="link-icon-open"
                                      style={{ color: itemTheme.accentHex }}
                                    >
                                      {renderTaxonomyIcon(item.iconName)}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="flex items-center gap-2">
                                        <span className="dropdown-link-text truncate">{item.label}</span>
                                        {item.badge && (
                                          <span
                                            className="dropdown-badge"
                                            style={{
                                              color: itemTheme.accentDarkHex,
                                              backgroundColor: itemTheme.softBgHex,
                                              borderColor: itemTheme.softBorderRgba,
                                            }}
                                          >
                                            {item.badge}
                                          </span>
                                        )}
                                      </span>
                                      {item.desc && (
                                        <span className="dropdown-link-desc">{item.desc}</span>
                                      )}
                                    </span>
                                    <ArrowUpRight size={14} className="dropdown-item-arrow shrink-0 mt-0.5" />
                                  </motion.button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}
      </header>

      {/* Desktop Mega-Menu Backdrop Overlay */}
      <div
        className={`nav-overlay ${activeDropdown ? "visible" : ""}`}
        onClick={() => setActiveDropdown(null)}
      />

      {/* Fullscreen Portal Mobile Navigation Drawer */}
      {mobilePortal}
    </>
  );
}
