import { ArrowDown, ArrowRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { HeroCanvas } from "./shared/HeroCanvas";
import "./AntigravityHero.css";

const serviceLinks = [
  { label: "Arch Agent AI", href: "/products/arch-agent" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Database Architecture", href: "/services/database" },
  { label: "Product Design", href: "/services/design" },
  { label: "Web & E-Commerce", href: "/services/web" },
];

export const AntigravityHero = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <section className="antigravity-hero">
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-glow" />
      </div>
      <HeroCanvas />

      <div className="hero-content">
        {/* Announcement Pill */}
        {showAnnouncement && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 sm:mb-5 max-w-full inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-[rgba(18,19,23,0.09)] shadow-[0_4px_16px_rgba(18,19,23,0.04)] pl-2 pr-1 py-1 text-xs text-[#45474D]"
          >
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10px] font-medium tracking-wider uppercase whitespace-nowrap shrink-0">
              LIVE PROOF
            </span>
            <Link
              to="/products/smart-report-engine"
              className="hover:text-[#121317] inline-flex items-center gap-1.5 font-medium text-left leading-snug min-w-0 py-1 active:scale-[0.98] transition-transform"
            >
              <span className="truncate sm:whitespace-normal">Smart Report Engine · 207 learners</span>
              <span className="hidden sm:inline">&amp; 1,600+ marks in production</span>
              <ArrowRight size={12} className="text-[#B54D25] shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="w-11 h-11 min-w-[44px] min-h-[44px] -my-2.5 -mr-0.5 rounded-full inline-flex items-center justify-center text-[#6B7280] hover:text-[#121317] hover:bg-black/[0.04] active:scale-[0.95] shrink-0 cursor-pointer transition-all"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}

        {/* Capability Shortcut Ribbon */}
        <nav className="hero-nav" aria-label="Core capability shortcuts">
          {serviceLinks.map(({ label, href }) => (
            <Link key={label} to={href} className="hero-nav-item">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hero-divider" aria-hidden="true" />

        {/* Display Headline — Passes the 5-Second Enterprise Stranger Test */}
        <h1 className="hero-headline">
          Owned software systems &amp; 24/7 AI support — built to ship.
        </h1>

        {/* Crisp Static Enterprise Subheadline (Zero Self-Erasing Typewriter) */}
        <p className="hero-subtitle">
          Custom operational platforms, Mobile Money commerce, PostgreSQL architecture, and{" "}
          <strong className="font-medium text-[#121317]">Arch Agent</strong> ($15+/mo) — engineered in Mukono &amp; Kampala in 2–4 weeks with written milestones and 100% custom source code handover.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="group hero-cta primary arch-cta-primary active:scale-[0.97]"
          >
            <span className="sm:hidden">Scope Project</span>
            <span className="hidden sm:inline">Scope Your Project</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href="#prototypes"
            className="group hero-cta secondary arch-cta-secondary active:scale-[0.97] whitespace-nowrap"
          >
            <span className="sm:hidden">Live Sandboxes</span>
            <span className="hidden sm:inline">Explore 7 Live Sandboxes</span>
            <ArrowDown size={15} className="transition-transform duration-300 group-hover:translate-y-0.5 shrink-0" />
          </a>
        </div>

        {/* Architectural Telemetry Strip (Buyer-Legible Proof Cards) */}
        <div className="w-full max-w-4xl mt-6 sm:mt-10 lg:mt-11">
          <div
            tabIndex={0}
            className="flex sm:grid sm:grid-cols-3 gap-3 text-left overflow-x-auto sm:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1.5 sm:pb-0 scroll-pl-4"
          >
            {/* Card 1 */}
            <Link
              to="/products/smart-report-engine"
              className="group w-[78vw] max-w-[288px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl bg-white/95 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#047857]/40 p-3.5 sm:p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.97]"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.11em] text-[#047857] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  01 · LIVE PRODUCTION
                </span>
                <svg width="44" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true" className="shrink-0">
                  <path
                    d="M2 13 L12 10 L20 11.5 L30 5 L39 6.5 L46 2"
                    stroke="#10B981"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="46" cy="2" r="2" fill="#10B981" />
                </svg>
              </div>
              <div className="text-[14.5px] sm:text-[15px] font-medium text-[#121317] group-hover:text-[#047857] transition-colors line-clamp-1">
                Smart Report Engine v2
              </div>
              <div className="text-[12.5px] sm:text-[13px] text-[#4B5563] mt-0.5 line-clamp-1">
                207 learners · 1,600+ marks · Offline sync
              </div>
            </Link>

            {/* Card 2 — Flagship Arch Agent AI */}
            <Link
              to="/products/arch-agent"
              className="group w-[78vw] max-w-[288px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl bg-white/95 backdrop-blur-md border border-[rgba(18,19,23,0.09)] hover:border-[#5B4CE6]/45 p-3.5 sm:p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.97]"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.11em] text-[#5B4CE6]">
                  02 · FLAGSHIP AI SAAS
                </span>
                <svg width="44" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true" className="shrink-0">
                  <line x1="6" y1="8" x2="42" y2="8" stroke="rgba(91,76,230,0.3)" strokeWidth="1.4" strokeDasharray="3 3" />
                  <circle cx="6" cy="8" r="2.5" fill="#5B4CE6" />
                  <circle cx="24" cy="8" r="2.5" fill="#121317" />
                  <circle cx="42" cy="8" r="2.5" fill="#10B981" />
                </svg>
              </div>
              <div className="text-[14.5px] sm:text-[15px] font-medium text-[#121317] group-hover:text-[#5B4CE6] transition-colors line-clamp-1">
                Arch Agent · 24/7 AI Support
              </div>
              <div className="text-[12.5px] sm:text-[13px] text-[#4B5563] mt-0.5 line-clamp-1">
                From $15/mo · 6 channels · Postgres 17 RLS
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              to="/about"
              className="group w-[78vw] max-w-[288px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl bg-white/95 backdrop-blur-md border border-[rgba(18,19,23,0.09)] hover:border-[#CD5E33]/45 p-3.5 sm:p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.97]"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.11em] text-[#B54D25]">
                  03 · ZERO LOCK-IN
                </span>
                <svg width="44" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true" className="shrink-0">
                  <path d="M8 12 H24 C29 12, 29 4, 34 4 H42" stroke="#CD5E33" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="8" cy="12" r="2.2" fill="#121317" />
                  <circle cx="42" cy="4" r="2.2" fill="#CD5E33" />
                </svg>
              </div>
              <div className="text-[14.5px] sm:text-[15px] font-medium text-[#121317] group-hover:text-[#B54D25] transition-colors line-clamp-1">
                100% Custom Source &amp; IP
              </div>
              <div className="text-[12.5px] sm:text-[13px] text-[#4B5563] mt-0.5 line-clamp-1">
                MTN MoMo · Airtel Money · Card milestones
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
