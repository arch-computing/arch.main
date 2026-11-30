import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Globe, ShoppingCart, Palette, Bot, Sparkles, ArrowUpRight, Menu, X, Server } from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";
// @ts-ignore - allow side-effect CSS import in TS
import "./Navbar.css";

const dropdownContent = {
  capabilities: {
    statement: "Our service capabilities",
    description: "End-to-end digital solutions engineered for outcomes.",
    link: "See overview",
    linkHref: "/capabilities",
    items: [
      { icon: <Palette size={18} />, label: "Design", href: "/services/design" },
      { icon: <Globe size={18} />, label: "Web Engineering", href: "/services/web" },
      { icon: <Sparkles size={18} />, label: "Software Development", href: "/services/software-development" },
      { icon: <Bot size={18} />, label: "Arch AI", href: "/services/aura-ai" },
      { icon: <Server size={18} />, label: "Database", href: "/services/database" }
    ],
  },
  useCases: {
    statement: "Built for every sector",
    description: "Tailored digital solutions for diverse industries.",
    link: "See overview",
    linkHref: "/use-cases",
    items: [
      { label: "Education", href: "/use-cases?filter=education" },
      { label: "Healthcare", href: "/use-cases?filter=healthcare" },
      { label: "NGOs", href: "/use-cases?filter=ngos" },
      { label: "Professional Services", href: "/use-cases?filter=professional" },
      { label: "E-Commerce", href: "/use-cases?filter=e-com" }
    ],
  },
  resources: {
    statement: "Everything you need to stay up-to-date and get help",
    description: null,
    link: null,
    linkHref: null,
    items: [
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Guides", href: "/resources/guides" },
      { label: "Insights", href: "/resources/insights" },
      { label: "FAQs", href: "/resources/faqs" },
      { label: "Support", href: "/support" }
    ],
  },
};

const desktopDropdownContent = {
  dataAi: {
    statement: "Arch AI",
    description: "Practical AI, and data foundations for growing teams.",
    link: "Explore AI solutions",
    linkHref: "/services/aura-ai",
    items: [
      { label: "Arch AI", href: "/services/aura-ai" },
      { label: "Insights", href: "/resources/insights" },
    ],
  },
  capabilities: dropdownContent.capabilities,
  portfolio: {
    statement: "Selected work",
    description: "Explore projects and solutions delivered across industries.",
    link: "View case studies",
    linkHref: "/resources/case-studies",
    items: [
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Use Cases", href: "/use-cases" },
      { label: "Insights", href: "/resources/insights" },
    ],
  },
  pricing: {
    statement: "Plan your next project",
    description: "Tell us what you are building and get a tailored estimate.",
    link: "Request an estimate",
    linkHref: "/contact",
    items: [
      { label: "Request an Estimate", href: "/contact" },
      { label: "FAQs", href: "/resources/faqs" },
    ],
  },
  company: {
    statement: "Meet the team",
    description: "Learn about our approach and find the latest from arch.",
    link: "About arch",
    linkHref: "/about",
    items: [
      { label: "About", href: "/about" },
      { label: "Insights", href: "/resources/insights" },
      { label: "Support", href: "/support" },
    ],
  },
};

const desktopNavItems: { key: keyof typeof desktopDropdownContent; label: string }[] = [
  { key: "dataAi", label: "ARCH AI" },
  { key: "capabilities", label: "Capabilities" },
  { key: "portfolio", label: "Portfolio" },
  { key: "pricing", label: "Pricing" },
  { key: "company", label: "Company" },
];

function MobileBrandMark() {
  return <img src={BRAND_LOGO} alt="" className="h-7 w-7 object-contain" />;
}

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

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
      
      // Update scrolled state
      setScrolled(currentScrollY > 10);

      // Update hidden state
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleNavClick = (href: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      if (!isHome) {
        navigate("/");
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(href);
      window.scrollTo(0, 0);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setMobileDropdown(null);
  };

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isMobileMenuOpen) {
      if (!shouldReduceMotion) {
        document.getElementById('root')?.classList.add('nav-open-scale');
      }
    } else {
      document.getElementById('root')?.classList.remove('nav-open-scale');
    }
    return () => {
      document.getElementById('root')?.classList.remove('nav-open-scale');
    };
  }, [isMobileMenuOpen, shouldReduceMotion]);

  const toggleMobileDropdown = (key: string) => {
    if (mobileDropdown === key) {
      setMobileDropdown(null);
    } else {
      setMobileDropdown(key);
    }
  };

  const containerVariants: any = {
    hidden: { opacity: 0, y: -10 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.25, 
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.04,
        delayChildren: 0.05
      }
    },
    exit: { 
      opacity: 0, 
      y: -10, 
      transition: { duration: 0.15 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const renderDropdown = (key: keyof typeof desktopDropdownContent) => {
    const content = desktopDropdownContent[key];
    const isOpen = activeDropdown === key;

    return (
      <AnimatePresence key={key}>
        {isOpen && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className={`dropdown-panel ${isOpen ? 'open' : ''}`}
            onMouseEnter={() => handleMouseEnter(key)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="dropdown-inner" style={{ display: "grid", gridTemplateColumns: "280px 400px" }}>
              {/* Left Column */}
              <div className="dropdown-left">
                <motion.div variants={itemVariants} className="dropdown-heading">{content.statement}</motion.div>
                {content.description && <motion.div variants={itemVariants} className="dropdown-description">{content.description}</motion.div>}
                {content.link && (
                  <motion.button 
                    variants={itemVariants}
                    className="dropdown-overview-btn group"
                    onClick={() => handleNavClick(content.linkHref!)}
                  >
                    <span className="gradient-glow-hover">{content.link}</span>
                    <ArrowUpRight size={16} className="ml-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 icon-glow-hover" />
                  </motion.button>
                )}
              </div>

              {/* Right Column */}
              <div className="dropdown-right">
                {content.items.map((item, idx) => (
                  <motion.button
                    key={idx}
                    variants={itemVariants}
                    className="dropdown-link"
                    onClick={() => handleNavClick(item.href || "#")}
                  >
                    {(item as any).icon && <span className="link-icon">{(item as any).icon}</span>}
                    <span className="dropdown-link-text">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <Dialog.Root open={isMobileMenuOpen} onOpenChange={(open) => {
      setIsMobileMenuOpen(open);
      if (!open) setMobileDropdown(null);
    }}>
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9CA3AF" />
            <stop offset="100%" stopColor="#A1A1AA" />
          </linearGradient>
        </defs>
      </svg>
      <div className={`navbar ${navHidden ? 'hidden' : ''} ${scrolled ? 'scrolled' : ''}`}>
        <nav
          className="flex items-center w-full relative h-full"
          style={{ padding: "0 5vw" }}
        >
          <Dialog.Trigger asChild>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="mobile-nav-toggle lg:hidden"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isMobileMenuOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={32} strokeWidth={2.5} />}
            </motion.button>
          </Dialog.Trigger>

          {/* Logo */}
          <button
            onClick={() => handleNavClick("/")}
            className="navbar-brand hidden lg:flex items-center flex-shrink-0 transition-opacity hover:opacity-80 mr-8 gap-3"
            aria-label={`${BRAND.name} home`}
          >
            <img
              src={BRAND_LOGO}
              alt=""
              className="object-contain"
              style={{ height: "36px", width: "36px" }}
            />
            <span className="navbar-brand-name font-['Inter'] font-bold text-xl tracking-tight text-slate-900 whitespace-nowrap">
              Arch Computing
            </span>
          </button>

          <button
            onClick={() => handleNavClick("/")}
            className="navbar-brand-mobile flex lg:hidden items-center flex-shrink-0 transition-opacity hover:opacity-80 gap-2.5"
            aria-label={`${BRAND.name} home`}
          >
            <MobileBrandMark/>
            <span className="navbar-brand-name font-['Inter'] font-bold text-lg tracking-tight text-slate-900 whitespace-nowrap">
              Arch Computing
            </span>
          </button>

          {/* Navigation Links */}
          <div className="navbar-links hidden lg:flex items-center gap-8 flex-1 h-full">
            {desktopNavItems.map(({ key, label }) => (
              <div
                key={key}
                className="h-full flex items-center relative"
                onMouseEnter={() => handleMouseEnter(key)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`nav-link-btn flex items-center gap-1 ${activeDropdown === key ? "nav-link-active" : "text-[#4B5563]"}`}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                  aria-expanded={activeDropdown === key}
                >
                  <span className="nav-link-label">{label}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${activeDropdown === key ? "rotate-180" : ""}`} color={activeDropdown === key ? "#A1A1AA" : "currentColor"} />
                </button>
              </div>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="navbar-actions flex items-center ml-auto gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick("/contact")}
              className="navbar-mobile-contact lg:hidden"
            >
              Contact Us
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick("/contact")}
              className="navbar-desktop-contact hidden lg:flex items-center"
            >
              Contact Us
            </motion.button>
          </div>
        </nav>

        {/* Render Dropdowns */}
        {desktopNavItems.map(({ key }) => renderDropdown(key))}
      </div>

      {/* Backdrop overlay for dropdowns */}
      <div className={`nav-overlay ${activeDropdown && !isMobileMenuOpen ? 'visible' : ''}`} />

      {/* Mobile Menu Full Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mobile-menu-overlay lg:hidden"
              >
                <Dialog.Content asChild>
                  <motion.div 
                    className="mobile-menu-content outline-none"
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.08, delayChildren: 0.1 }
                      }
                    }}
                    initial="hidden"
                    animate="show"
                  >
                    <Dialog.Title className="sr-only">Mobile Navigation</Dialog.Title>
                    <Dialog.Description className="sr-only">Main site navigation</Dialog.Description>
              
              {/* Capabilities Mobile Dropdown */}
              <motion.div className="mobile-menu-item" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <button 
                  className="mobile-menu-btn group" 
                  onClick={() => toggleMobileDropdown("capabilities")}
                >
                  <span className="mobile-menu-label">Capabilities</span>
                  <ChevronDown size={24} className={`transition-transform duration-300 ${mobileDropdown === "capabilities" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileDropdown === "capabilities" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                      className="mobile-sub-menu overflow-hidden"
                    >
                      {dropdownContent.capabilities.items.map((item, idx) => (
                        <button
                          key={idx}
                          className="mobile-sub-link group"
                          onClick={() => handleNavClick(item.href || "#")}
                        >
                          <div className="flex items-center gap-3 w-full group-hover:bg-[#EFF2F7] rounded-lg px-3 py-2 transition-colors">
                            <span className="text-[#A1A1AA] transition-colors group-hover:text-[#9CA3AF] icon-glow-hover">{item.icon}</span>
                            <span className="group-hover:text-[#333333] gradient-glow-hover">{item.label}</span>
                          </div>
                        </button>
                      ))}
                      {dropdownContent.capabilities.link && (
                        <button 
                          className="mobile-sub-link-pill mt-4 group"
                          onClick={() => handleNavClick(dropdownContent.capabilities.linkHref!)}
                        >
                          <span className="gradient-glow-hover">{dropdownContent.capabilities.link}</span>
                          <ArrowUpRight size={18} className="ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 icon-glow-hover" />
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Use Cases Mobile Dropdown */}
              <motion.div className="mobile-menu-item" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <button 
                  className="mobile-menu-btn group" 
                  onClick={() => toggleMobileDropdown("useCases")}
                >
                  <span className="mobile-menu-label">Use Cases</span>
                  <ChevronDown size={24} className={`transition-transform duration-300 ${mobileDropdown === "useCases" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileDropdown === "useCases" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                      className="mobile-sub-menu overflow-hidden"
                    >
                      {dropdownContent.useCases.items.map((item, idx) => (
                        <button
                          key={idx}
                          className="mobile-sub-link group"
                          onClick={() => handleNavClick(item.href || "/")}
                        >
                          <div className="flex items-center w-full group-hover:bg-[#EFF2F7] rounded-lg px-3 py-2 transition-colors">
                            <span className="group-hover:text-[#333333] gradient-glow-hover">{item.label}</span>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* About Mobile */}
              <motion.div className="mobile-menu-item" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <button 
                  className="mobile-menu-btn group" 
                  onClick={() => handleNavClick("/about")}
                >
                  <span className="mobile-menu-label">About</span>
                </button>
              </motion.div>

              {/* Blog Mobile */}
              <motion.div className="mobile-menu-item" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <button 
                  className="mobile-menu-btn group" 
                  onClick={() => handleNavClick("/blog")}
                >
                  <span className="mobile-menu-label">Blog</span>
                </button>
              </motion.div>

              {/* Resources Mobile Dropdown */}
              <motion.div className="mobile-menu-item" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <button 
                  className="mobile-menu-btn group" 
                  onClick={() => toggleMobileDropdown("resources")}
                >
                  <span className="mobile-menu-label">Resources</span>
                  <ChevronDown size={24} className={`transition-transform duration-300 ${mobileDropdown === "resources" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileDropdown === "resources" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                      className="mobile-sub-menu overflow-hidden"
                    >
                      {dropdownContent.resources.items.map((item, idx) => (
                        <button
                          key={idx}
                          className="mobile-sub-link group"
                          onClick={() => handleNavClick(item.href || "/")}
                        >
                          <div className="flex items-center w-full group-hover:bg-[#EFF2F7] rounded-lg px-3 py-2 transition-colors">
                            <span className="group-hover:text-[#333333] gradient-glow-hover">{item.label}</span>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Mobile Start Project CTA */}
              <motion.div className="mt-8 pt-8 border-t border-slate-100" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } } }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavClick("/contact")}
                  className="w-full py-5 text-lg btn-primary flex justify-center items-center gap-2 group"
                  style={{ borderRadius: "12px", width: "100%" }}
                >
                  <span className="gradient-glow-hover">Start Project</span>
                  <ArrowUpRight size={22} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 icon-glow-hover" />
                </motion.button>
              </motion.div>

            </motion.div>
                </Dialog.Content>
              </motion.div>
            </Dialog.Overlay>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
