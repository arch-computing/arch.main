import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Palette,
  Bot,
  Sparkles,
  ArrowUpRight,
  Menu,
  X,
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

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  const [activeDropdown, setActiveDropdown] = useState<MegaMenuConfig["key"] | null>(null);
  const [hoveredNav, setHoveredNav] = useState<MegaMenuConfig["key"] | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<Record<string, string>>({
    platform: "aura-ai",
    capabilities: "software",
  });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 12);
      if (currentScrollY > lastScrollY && currentScrollY > 120 && !activeDropdown) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeDropdown]);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (isMobileMenuOpen && !shouldReduceMotion) {
      root?.classList.add("nav-open-scale");
    } else {
      root?.classList.remove("nav-open-scale");
    }
    return () => root?.classList.remove("nav-open-scale");
  }, [isMobileMenuOpen, shouldReduceMotion]);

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

  return (
    <Dialog.Root open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen} modal={false}>
      <header className={`navbar ${navHidden ? "hidden" : ""} ${scrolled ? "scrolled" : ""}`}>
        <nav className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-full">
          {/* Left: Mobile Trigger + Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="lg:hidden p-2 -ml-2 rounded-full text-[#121317] hover:bg-[rgba(18,19,23,0.05)]"
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </Dialog.Trigger>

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
              className="navbar-brand-mobile flex lg:hidden items-center gap-2 flex-shrink-0 hover:opacity-85 transition-opacity"
              aria-label={`${BRAND.name} home`}
            >
              <img src={BRAND_LOGO} alt="" width={28} height={28} className="w-7 h-7 object-contain" />
              <span className="navbar-brand-name font-semibold text-[16px] tracking-[-0.02em] text-[#121317] whitespace-nowrap">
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
                        activeDropdown === key ? "rotate-180 text-[#CD5E33]" : "opacity-60"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick("/contact")}
              className="navbar-mobile-contact lg:hidden hover:opacity-90 transition-opacity"
            >
              Contact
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

      {/* Backdrop Overlay */}
      <div
        className={`nav-overlay ${activeDropdown ? "visible" : ""}`}
        onClick={() => setActiveDropdown(null)}
      />

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="mobile-menu-overlay"
              >
                <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Primary navigation menu for Arch Computing
                </Dialog.Description>
                <Dialog.Content className="flex flex-col gap-1 outline-none">
                  {DESKTOP_MENU_KEYS.map((key) => {
                    const menu = MEGA_MENUS[key];
                    const isOpen = mobileDropdown === key;
                    const groups =
                      menu.layout === "master-detail" && menu.categories
                        ? menu.categories.map((c) => ({ heading: c.label, items: c.items }))
                        : (menu.columns ?? []).map((c) => ({ heading: c.heading, items: c.items }));

                    return (
                      <div key={key} className="border-b border-[rgba(18,19,23,0.08)] py-2">
                        <button
                          type="button"
                          onClick={() => toggleMobileDropdown(key)}
                          className="w-full flex items-center justify-between py-3 text-left text-lg font-medium text-[#121317] hover:text-[#CD5E33] transition-colors"
                        >
                          <span>{menu.label}</span>
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${isOpen ? "rotate-180 text-[#CD5E33]" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-3 pl-2 space-y-3">
                            {groups.map((grp) => (
                              <div key={grp.heading} className="space-y-1">
                                <div className="px-3 pt-1 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                                  {grp.heading}
                                </div>
                                {grp.items.map((item) => {
                                  const t = getDomainTheme(item.themeKey);
                                  return (
                                    <button
                                      key={item.href + item.label}
                                      type="button"
                                      onClick={() => handleNavClick(item.href)}
                                      className="w-full text-left py-2 px-3 rounded-lg text-[14.5px] text-[#121317] hover:bg-[#F8F9FC] flex items-center justify-between gap-2"
                                    >
                                      <span>{item.label}</span>
                                      {item.badge && (
                                        <span
                                          className="px-2 py-0.5 rounded-full text-[10px] font-['JetBrains_Mono']"
                                          style={{
                                            color: t.accentDarkHex,
                                            backgroundColor: t.softBgHex,
                                          }}
                                        >
                                          {item.badge}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="pt-6 space-y-3">
                    <button
                      type="button"
                      onClick={() => handleNavClick("/contact")}
                      className="w-full py-3.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Book a Consultation</span>
                      <ArrowUpRight size={16} />
                    </button>
                    <a
                      href={getWhatsAppHref(location.pathname)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-full bg-[#EFF2F7] hover:bg-[#E5E9F0] text-[#121317] font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <WhatsAppIcon size={16} />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </Dialog.Content>
              </motion.div>
            </Dialog.Overlay>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
