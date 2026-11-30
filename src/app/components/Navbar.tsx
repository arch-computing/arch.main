import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ChevronDown,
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
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";
// @ts-ignore - allow side-effect CSS import in TS
import "./Navbar.css";

interface NavDropdownItem {
  icon?: React.ReactNode;
  label: string;
  href: string;
}

interface NavSection {
  statement: string;
  description: string;
  link: string;
  linkHref: string;
  items: NavDropdownItem[];
}

const desktopDropdownContent: Record<string, NavSection> = {
  archAi: {
    statement: "Arch AI (Beta)",
    description: "Practical AI workflows anchored to your live business data and WhatsApp channels.",
    link: "Explore Arch AI",
    linkHref: "/services/aura-ai",
    items: [
      { icon: <Bot size={16} />, label: "Arch AI Overview (Beta)", href: "/services/aura-ai" },
      { icon: <BookOpen size={16} />, label: "Engineering Insights", href: "/resources/insights" },
    ],
  },
  capabilities: {
    statement: "Engineering capabilities",
    description: "Custom software, web platforms, databases, UI/UX, and practical automation shipped in weeks.",
    link: "All capabilities",
    linkHref: "/capabilities",
    items: [
      { icon: <Sparkles size={16} />, label: "Software Development", href: "/services/software-development" },
      { icon: <Globe size={16} />, label: "Web & E-Commerce", href: "/services/web" },
      { icon: <Server size={16} />, label: "Database Architecture", href: "/services/database" },
      { icon: <Bot size={16} />, label: "Arch AI & Automation (Beta)", href: "/services/aura-ai" },
      { icon: <Palette size={16} />, label: "Brand & Product Design", href: "/services/design" },
      { icon: <Layers size={16} />, label: "Capabilities Overview", href: "/capabilities" },
    ],
  },
  work: {
    statement: "Verified work & sectors",
    description: "Inspect live production engineering — including our school operations platform — and sector solutions.",
    link: "View case studies",
    linkHref: "/resources/case-studies",
    items: [
      { icon: <FileCheck2 size={16} />, label: "Case Studies & Proof", href: "/resources/case-studies" },
      { icon: <Building2 size={16} />, label: "Use Cases by Sector", href: "/use-cases" },
      { icon: <Building2 size={16} />, label: "Schools & Education", href: "/use-cases?filter=education" },
      { icon: <Building2 size={16} />, label: "Clinics & Healthcare", href: "/use-cases?filter=healthcare" },
    ],
  },
  resources: {
    statement: "Guides, answers & support",
    description: "Everything you need to evaluate scope, timelines, code ownership, and post-launch support.",
    link: "Browse FAQs",
    linkHref: "/resources/faqs",
    items: [
      { icon: <HelpCircle size={16} />, label: "Frequently Asked Questions", href: "/resources/faqs" },
      { icon: <BookOpen size={16} />, label: "Implementation Guides", href: "/resources/guides" },
      { icon: <BookOpen size={16} />, label: "Insights", href: "/resources/insights" },
      { icon: <LifeBuoy size={16} />, label: "Client Support", href: "/support" },
    ],
  },
  company: {
    statement: "Built in Uganda",
    description: "3 years of focused software engineering delivering honest systems with full client ownership.",
    link: "About Arch Computing",
    linkHref: "/about",
    items: [
      { label: "About Arch Computing", href: "/about" },
      { label: "Book a Consultation", href: "/contact" },
      { label: "Client Support", href: "/support" },
    ],
  },
};

const desktopNavItems: { key: keyof typeof desktopDropdownContent; label: string }[] = [
  { key: "capabilities", label: "Capabilities" },
  { key: "work", label: "Work" },
  { key: "archAi", label: "Arch AI" },
  { key: "resources", label: "Resources" },
  { key: "company", label: "Company" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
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
  }, [location.pathname, location.search]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (isMobileMenuOpen && !shouldReduceMotion) {
      root?.classList.add("nav-open-scale");
    } else {
      root?.classList.remove("nav-open-scale");
    }
    return () => root?.classList.remove("nav-open-scale");
  }, [isMobileMenuOpen, shouldReduceMotion]);

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 140);
  };

  const handleNavClick = (href: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      if (!isHome) {
        navigate("/");
        setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }), 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(href);
      window.scrollTo(0, 0);
    }
  };

  const toggleMobileDropdown = (key: string) => {
    setMobileDropdown((cur) => (cur === key ? null : key));
  };

  const renderDropdown = (key: keyof typeof desktopDropdownContent) => {
    const content = desktopDropdownContent[key];
    const isOpen = activeDropdown === key;

    return (
      <AnimatePresence key={key}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.165, 0.84, 0.44, 1] }}
            className="dropdown-panel"
            onMouseEnter={() => handleMouseEnter(key)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="dropdown-inner">
              <div className="dropdown-left">
                <div className="dropdown-heading">{content.statement}</div>
                <p className="dropdown-description">{content.description}</p>
                <button
                  type="button"
                  className="dropdown-overview-btn"
                  onClick={() => handleNavClick(content.linkHref)}
                >
                  <span>{content.link}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="dropdown-right">
                {content.items.map((item) => (
                  <button
                    key={item.href + item.label}
                    type="button"
                    className="dropdown-link"
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.icon && <span className="link-icon">{item.icon}</span>}
                    <span className="dropdown-link-text">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <Dialog.Root open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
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
              className="navbar-brand-mobile flex lg:hidden items-center gap-2 flex-shrink-0"
              aria-label={`${BRAND.name} home`}
            >
              <img src={BRAND_LOGO} alt="" width={28} height={28} className="w-7 h-7 object-contain" />
              <span className="navbar-brand-name font-semibold text-[16px] tracking-[-0.02em] text-[#121317] whitespace-nowrap">
                Arch Computing
              </span>
            </button>
          </div>

          {/* Center Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 h-full">
            {desktopNavItems.map(({ key, label }) => (
              <div
                key={key}
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter(key)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick(desktopDropdownContent[key].linkHref)}
                  className={`nav-link-btn flex items-center gap-1 ${
                    activeDropdown === key ? "nav-link-active" : ""
                  }`}
                  aria-expanded={activeDropdown === key}
                >
                  <span>{label}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      activeDropdown === key ? "rotate-180 text-[#CD5E33]" : "opacity-60"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick("/contact")}
              className="navbar-mobile-contact lg:hidden"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("/contact")}
              className="navbar-desktop-contact hidden lg:inline-flex"
            >
              <span>Talk to our team</span>
            </button>
          </div>
        </nav>

        {/* Desktop Mega Dropdown */}
        {Object.keys(desktopDropdownContent).map((key) => renderDropdown(key))}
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
                transition={{ duration: 0.2 }}
                className="mobile-menu-overlay"
              >
                <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Primary navigation menu for Arch Computing
                </Dialog.Description>
                <Dialog.Content className="flex flex-col gap-1 outline-none">
                  {desktopNavItems.map(({ key, label }) => {
                    const sec = desktopDropdownContent[key];
                    const isOpen = mobileDropdown === key;
                    return (
                      <div key={key} className="border-b border-[rgba(18,19,23,0.08)] py-2">
                        <button
                          type="button"
                          onClick={() => toggleMobileDropdown(key)}
                          className="w-full flex items-center justify-between py-3 text-left text-lg font-medium text-[#121317]"
                        >
                          <span>{label}</span>
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${isOpen ? "rotate-180 text-[#CD5E33]" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-3 pl-2 space-y-1">
                            {sec.items.map((item) => (
                              <button
                                key={item.href + item.label}
                                type="button"
                                onClick={() => handleNavClick(item.href)}
                                className="w-full text-left py-2 px-3 rounded-lg text-[15px] text-[#45474D] hover:bg-[#F8F9FC] hover:text-[#121317]"
                              >
                                {item.label}
                              </button>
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
                      className="w-full py-3.5 rounded-full bg-[#121317] text-white font-medium text-sm flex items-center justify-center gap-2"
                    >
                      <span>Book a Consultation</span>
                      <ArrowUpRight size={16} />
                    </button>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-full bg-[#EFF2F7] text-[#121317] font-medium text-sm flex items-center justify-center gap-2"
                    >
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
