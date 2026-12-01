import { ArrowDown, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "./AntigravityHero.css";

const serviceLinks = [
  { label: "Software Development", href: "/services/software-development" },
  { label: "Aura AI (Beta)", href: "/services/aura-ai" },
  { label: "Database Architecture", href: "/services/database" },
  { label: "Product Design", href: "/services/design" },
  { label: "Web & E-Commerce", href: "/services/web" },
];

const fullHeadline = "Architecting intelligent digital ecosystems.";
const subtitleTerms = ["systems", "platforms", "databases", "infrastructure", "automations"];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const AntigravityHero = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [subtitleTermIndex, setSubtitleTermIndex] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const intervalId = window.setInterval(() => {
      setSubtitleTermIndex((cur) => (cur + 1) % subtitleTerms.length);
    }, 2400);
    return () => window.clearInterval(intervalId);
  }, [reduceMotion]);

  const reveal = (delay: number, y = 16) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.65, delay, ease: EASE_OUT },
        };

  return (
    <section className="antigravity-hero">
      {/* Lightweight Architectural Backdrop (Pure CSS + Precision SVG, zero WebGL overhead) */}
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-dot-grid" />
        <div className="hero-glow" />
        <svg className="hero-orbit-rings" viewBox="0 0 1000 1000" fill="none">
          <circle cx="500" cy="500" r="240" stroke="rgba(18, 19, 23, 0.05)" strokeWidth="1" />
          <circle
            cx="500"
            cy="500"
            r="345"
            stroke="rgba(205, 94, 51, 0.18)"
            strokeWidth="1.2"
            strokeDasharray="6 14"
            className="hero-orbit-slow"
          />
          <circle
            cx="500"
            cy="500"
            r="445"
            stroke="rgba(18, 19, 23, 0.06)"
            strokeWidth="1"
            strokeDasharray="2 12"
            className="hero-orbit-reverse"
          />
          <circle cx="845" cy="500" r="3.5" fill="rgba(205, 94, 51, 0.55)" className="hero-orbit-slow" />
          <circle cx="155" cy="500" r="3" fill="rgba(37, 99, 235, 0.4)" className="hero-orbit-slow" />
        </svg>
      </div>

      <div className="hero-content">
        {/* Announcement Pill */}
        {showAnnouncement && (
          <motion.div
            {...reveal(0.02, 10)}
            className="mb-5 max-w-full inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-[rgba(18,19,23,0.09)] shadow-[0_4px_16px_rgba(18,19,23,0.04)] px-3 py-1.5 text-xs text-[#45474D]"
          >
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10px] font-medium tracking-wider uppercase whitespace-nowrap shrink-0">
              LIVE PROOF
            </span>
            <a
              href="#proof"
              className="hover:text-[#121317] inline-flex items-center gap-1.5 font-medium text-left leading-snug"
            >
              <span>Smart Report Engine · 207 learners &amp; 1,600+ records</span>
              <ArrowRight size={12} className="text-[#CD5E33] shrink-0" />
            </a>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="ml-0.5 text-[#6B7280] hover:text-[#121317] shrink-0"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}

        {/* Capability Shortcut Ribbon (single horizontal scroll row on mobile) */}
        <motion.nav {...reveal(0.08, 12)} className="hero-nav" aria-label="Core capability shortcuts">
          {serviceLinks.map(({ label, href }) => (
            <Link key={label} to={href} className="hero-nav-item">
              {label}
            </Link>
          ))}
        </motion.nav>

        <div className="hero-divider" aria-hidden="true" />

        {/* Staggered Blur-to-Sharp Headline */}
        <motion.h1 {...reveal(0.14, 18)} className="hero-headline">
          {fullHeadline}
        </motion.h1>

        <motion.p {...reveal(0.22, 16)} className="hero-subtitle">
          From tangled to handled. We build{" "}
          <span className="inline-block relative align-baseline">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={subtitleTermIndex}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="hero-subtitle-term"
              >
                {subtitleTerms[subtitleTermIndex]}
              </motion.span>
            </AnimatePresence>
          </span>{" "}
          around your workflows — delivered in 2–4 weeks with full source code and design handover.
        </motion.p>

        <motion.div {...reveal(0.3, 14)} className="hero-actions">
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="hero-cta primary"
          >
            <span>Talk to our team</span>
            <ArrowRight size={16} />
          </button>

          <a href="#proof" className="hero-cta secondary">
            <span>See Live Proof</span>
            <ArrowDown size={15} />
          </a>
        </motion.div>

        {/* Lightweight Architectural Focal Telemetry Strip (Zero WebGL) */}
        <motion.div
          {...reveal(0.38, 20)}
          className="w-full max-w-4xl mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left"
        >
          {/* Card 1: Live Production Telemetry */}
          <a
            href="#proof"
            className="group rounded-2xl bg-white/85 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/35 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#059669] inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                01 · LIVE PRODUCTION
              </span>
              <svg width="48" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true">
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
            <div className="text-[14.5px] font-medium text-[#121317] group-hover:text-[#CD5E33] transition-colors">
              Smart Report Engine
            </div>
            <div className="text-xs text-[#6B7280] mt-0.5">
              207 learners · 1,600+ marks · Offline sync
            </div>
          </a>

          {/* Card 2: Local & Global Rails */}
          <Link
            to="/services/web"
            className="group rounded-2xl bg-white/85 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#2563EB]/35 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                02 · PAYMENT RAILS
              </span>
              <svg width="48" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true">
                <line x1="6" y1="8" x2="42" y2="8" stroke="rgba(37,99,235,0.3)" strokeWidth="1.4" strokeDasharray="3 3" />
                <circle cx="6" cy="8" r="2.5" fill="#F59E0B" />
                <circle cx="24" cy="8" r="2.5" fill="#EF4444" />
                <circle cx="42" cy="8" r="2.5" fill="#2563EB" />
              </svg>
            </div>
            <div className="text-[14.5px] font-medium text-[#121317] group-hover:text-[#2563EB] transition-colors">
              MTN MoMo · Airtel · Card
            </div>
            <div className="text-xs text-[#6B7280] mt-0.5">
              Milestone sign-off · 2–4 weeks standard
            </div>
          </Link>

          {/* Card 3: Zero Lock-In IP Handover */}
          <Link
            to="/about"
            className="group rounded-2xl bg-white/85 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/35 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#CD5E33]">
                03 · ZERO LOCK-IN
              </span>
              <svg width="48" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true">
                <path d="M8 12 H24 C29 12, 29 4, 34 4 H42" stroke="#CD5E33" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="12" r="2.2" fill="#121317" />
                <circle cx="42" cy="4" r="2.2" fill="#CD5E33" />
              </svg>
            </div>
            <div className="text-[14.5px] font-medium text-[#121317] group-hover:text-[#CD5E33] transition-colors">
              100% Source &amp; Design IP
            </div>
            <div className="text-xs text-[#6B7280] mt-0.5">
              Git repository &amp; editable Figma tokens
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
