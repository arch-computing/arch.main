import { ArrowDown, ArrowRight, Pause, Play, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { HeroAtmosphere } from "./shared/HeroAtmosphere";
import { HeroCanvas } from "./shared/HeroCanvas";
import "./AntigravityHero.css";

const serviceLinks = [
  { label: "Software Development", href: "/services/software-development" },
  { label: "Aura AI (Beta)", href: "/services/aura-ai" },
  { label: "Database Architecture", href: "/services/database" },
  { label: "Product Design", href: "/services/design" },
  { label: "Web & E-Commerce", href: "/services/web" },
];

const fullHeadline = "Architecting intelligent digital ecosystems.";

const HERO_TYPEWRITER_LINES = [
  "From tangled to handled. We build systems around your workflows — delivered in 2–4 weeks with full source code and design handover.",
  "Multi-tenant school report engines, Kasra luxury couture commerce, and AI mechanic dispatch — engineered from Mukono & Kampala.",
  "Native MTN MoMo, Airtel Money & Card settlement on PostgreSQL Row-Level Security — transparent milestones with zero lock-in.",
  "Bespoke brand identities, 60fps product launch reels, and human-gated Aura AI workflows crafted by one accountable studio.",
];

const INITIAL_VISIBLE_PREFIX =
  "From tangled to handled. We build systems around your workflows — ";

export const AntigravityHero = () => {
  const navigate = useNavigate();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [paused, setPaused] = useState(false);

  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(INITIAL_VISIBLE_PREFIX.length);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");

  useEffect(() => {
    if (paused) return;

    const currentLine = HERO_TYPEWRITER_LINES[lineIndex];
    let delay = 28;

    if (phase === "typing") {
      if (charCount >= currentLine.length) {
        delay = 2600;
        const t = window.setTimeout(() => setPhase("deleting"), delay);
        return () => window.clearTimeout(t);
      }
      delay = 24;
      const t = window.setTimeout(() => setCharCount((c) => c + 1), delay);
      return () => window.clearTimeout(t);
    }

    if (phase === "deleting") {
      if (charCount <= 0) {
        const t = window.setTimeout(() => {
          setLineIndex((i) => (i + 1) % HERO_TYPEWRITER_LINES.length);
          setPhase("typing");
        }, 220);
        return () => window.clearTimeout(t);
      }
      delay = 12;
      const t = window.setTimeout(() => setCharCount((c) => Math.max(0, c - 2)), delay);
      return () => window.clearTimeout(t);
    }
  }, [paused, phase, charCount, lineIndex]);

  const currentSentence = HERO_TYPEWRITER_LINES[lineIndex];
  const displayedText = paused ? currentSentence : currentSentence.slice(0, charCount);

  return (
    <section className="antigravity-hero">
      <HeroAtmosphere variant="home" />
      <HeroCanvas paused={paused} />

      <div className="hero-content">
        {/* Announcement Pill */}
        {showAnnouncement && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 max-w-full inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-[rgba(18,19,23,0.09)] shadow-[0_4px_16px_rgba(18,19,23,0.04)] px-3 py-1.5 text-xs text-[#45474D]"
          >
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10px] font-medium tracking-wider uppercase whitespace-nowrap shrink-0">
              LIVE PROOF
            </span>
            <Link
              to="/products/smart-report-engine"
              className="hover:text-[#121317] inline-flex items-center gap-1.5 font-medium text-left leading-snug"
            >
              <span>Smart Report Engine · 207 learners &amp; 1,600+ records</span>
              <ArrowRight size={12} className="text-[#CD5E33] shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="ml-0.5 text-[#6B7280] hover:text-[#121317] shrink-0 cursor-pointer"
            >
              <X size={13} />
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

        {/* Display Headline */}
        <h1 className="hero-headline">{fullHeadline}</h1>

        {/* Typewriter Narrative Canvas with Blinking Terracotta Cursor */}
        <div className="hero-typewriter-box" aria-live="off">
          <p className="hero-subtitle hero-typewriter-text" data-testid="hero-typewriter-line">
            <span>{displayedText}</span>
            <span
              className={`hero-cursor ${paused ? "paused" : ""}`}
              aria-hidden="true"
            />
          </p>
        </div>

        <div className="hero-actions">
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="group hero-cta primary arch-cta-primary"
          >
            <span>Talk to our team</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a href="#prototypes" className="group hero-cta secondary arch-cta-secondary">
            <span>Explore Live Prototypes</span>
            <ArrowDown size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume hero motion" : "Pause hero motion"}
            title={paused ? "Resume canvas & typewriter" : "Pause canvas & typewriter"}
            className="h-12 w-12 rounded-full bg-white/85 hover:bg-white border border-[rgba(18,19,23,0.1)] text-[#45474D] hover:text-[#121317] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {paused ? <Play size={14} className="text-[#CD5E33] fill-current" /> : <Pause size={14} />}
          </button>
        </div>

        {/* Architectural Telemetry Strip (Zero WebGL) */}
        <div className="w-full max-w-4xl mt-11 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          {/* Card 1 */}
          <Link
            to="/products/smart-report-engine"
            className="group rounded-2xl bg-white/88 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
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
              Smart Report Engine v2
            </div>
            <div className="text-xs text-[#6B7280] mt-0.5">
              207 learners · 1,600+ marks · Offline sync
            </div>
          </Link>

          {/* Card 2 */}
          <Link
            to="/demos/eddy-motors"
            className="group rounded-2xl bg-white/88 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#2563EB]/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                02 · PIPELINE PRODUCTS
              </span>
              <svg width="48" height="16" viewBox="0 0 48 16" fill="none" aria-hidden="true">
                <line x1="6" y1="8" x2="42" y2="8" stroke="rgba(37,99,235,0.3)" strokeWidth="1.4" strokeDasharray="3 3" />
                <circle cx="6" cy="8" r="2.5" fill="#CD5E33" />
                <circle cx="24" cy="8" r="2.5" fill="#121317" />
                <circle cx="42" cy="8" r="2.5" fill="#2563EB" />
              </svg>
            </div>
            <div className="text-[14.5px] font-medium text-[#121317] group-hover:text-[#2563EB] transition-colors">
              Kasra · Eddy Motors · Dining
            </div>
            <div className="text-xs text-[#6B7280] mt-0.5">
              Interactive commerce &amp; field platforms
            </div>
          </Link>

          {/* Card 3 */}
          <Link
            to="/about"
            className="group rounded-2xl bg-white/88 backdrop-blur-md border border-[rgba(18,19,23,0.08)] hover:border-[#CD5E33]/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,19,23,0.06)] active:scale-[0.99]"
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
              MTN MoMo · Airtel Money · Card milestones
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
