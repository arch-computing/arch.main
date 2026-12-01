import { ArrowDown, ArrowRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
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

const waveLines = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  amplitude: 16 + index * 7,
  offset: index * 34,
  speed: 0.9 + index * 0.14,
  y: 140 + index * 42,
  delay: index * 0.18,
}));

export const AntigravityHero = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [typedText, setTypedText] = useState(reduceMotion ? fullHeadline : "");
  const [isTyping, setIsTyping] = useState(!reduceMotion);
  const [subtitleTermIndex, setSubtitleTermIndex] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      setTypedText(fullHeadline);
      setIsTyping(false);
      return;
    }

    let intervalId: number | undefined;
    const startDelay = window.setTimeout(() => {
      let index = 0;
      intervalId = window.setInterval(() => {
        index += 1;
        setTypedText(fullHeadline.slice(0, index));
        if (index >= fullHeadline.length) {
          window.clearInterval(intervalId);
          setIsTyping(false);
        }
      }, 28);
    }, 180);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (isTyping || reduceMotion) return;
    const intervalId = window.setInterval(() => {
      setSubtitleTermIndex((cur) => (cur + 1) % subtitleTerms.length);
    }, 2400);
    return () => window.clearInterval(intervalId);
  }, [isTyping, reduceMotion]);

  return (
    <section className="antigravity-hero">
      {/* Subtle Antigravity Wave Field */}
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-glow" />
        <svg className="hero-wave-field" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="archWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(18, 19, 23, 0.03)" />
              <stop offset="35%" stopColor="rgba(205, 94, 51, 0.34)" />
              <stop offset="68%" stopColor="rgba(205, 94, 51, 0.24)" />
              <stop offset="100%" stopColor="rgba(18, 19, 23, 0.03)" />
            </linearGradient>
          </defs>

          {waveLines.map(({ id, amplitude, offset, speed, y, delay }) => {
            const path = Array.from({ length: 140 }, (_, x) => {
              const px = (x / 139) * 1600;
              const py = y + Math.sin((px + offset) / 76) * amplitude + Math.cos((px + offset) / 160) * 22;
              return `${x === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`;
            }).join(" ");

            return reduceMotion ? (
              <path
                key={id}
                d={path}
                fill="none"
                stroke="url(#archWaveStroke)"
                strokeWidth="1.6"
                strokeDasharray="2 14"
                opacity={0.45}
              />
            ) : (
              <motion.path
                key={id}
                d={path}
                fill="none"
                stroke="url(#archWaveStroke)"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="2 14"
                initial={{ opacity: 0.2 }}
                animate={{
                  opacity: [0.22, 0.7, 0.32],
                  y: [0, 8, -8],
                }}
                transition={{
                  duration: 10 + speed * 2,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </svg>
      </div>

      <div className="hero-content">
        {/* Antigravity Announcement Pill */}
        {showAnnouncement && (
          <div className="mb-6 max-w-full inline-flex items-center gap-2 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.09)] px-3 py-1.5 text-xs text-[#45474D]">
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
          </div>
        )}

        <nav className="hero-nav" aria-label="Core capability shortcuts">
          {serviceLinks.map(({ label, href }) => (
            <Link key={label} to={href} className="hero-nav-item">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hero-divider" aria-hidden="true" />

        <h1 className="hero-headline">
          <span className="sr-only">{fullHeadline}</span>
          <span aria-hidden="true">
            {typedText}
            {isTyping && <span className="typing-cursor" />}
          </span>
        </h1>

        <p className="hero-subtitle">
          From tangled to handled. We build{" "}
          <span key={subtitleTermIndex} className="hero-subtitle-term">
            {subtitleTerms[subtitleTermIndex]}
          </span>{" "}
          around your workflows — delivered in 2–4 weeks with full source code and design handover.
        </p>

        <div className="hero-actions">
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
        </div>
      </div>
    </section>
  );
};
