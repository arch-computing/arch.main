import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Play, ArrowDown, X } from "lucide-react";
import { OrbitalDock } from "./video-showcase/OrbitalDock";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

interface StageScene {
  label: string;
  code: string;
  accent: string;
  spec: string;
}

const SCENES: StageScene[] = [
  {
    label: "Software Systems",
    code: "01",
    accent: "#CD5E33",
    spec: "Role-scoped dashboards · Offline IndexedDB sync",
  },
  {
    label: "Database Architecture",
    code: "02",
    accent: "#3B82F6",
    spec: "Normalized PostgreSQL schemas · Row-Level Security",
  },
  {
    label: "Web & E-Commerce",
    code: "03",
    accent: "#14B8A6",
    spec: "390px mobile-first storefronts · MTN MoMo & Card",
  },
  {
    label: "Aura AI Automation",
    code: "04",
    accent: "#8B5CF6",
    spec: "Read-only SQL views · Human-in-the-loop gate (Beta)",
  },
  {
    label: "Product & UI Design",
    code: "05",
    accent: "#EC4899",
    spec: "Tokenized systems · 100% Editable Design Files",
  },
];

const SERVICE_INTERVAL_MS = 2800;

function ArchitecturalSceneSvg({
  sceneIndex,
  accent,
  reduceMotion,
}: {
  sceneIndex: number;
  accent: string;
  reduceMotion: boolean | null;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.svg
        key={sceneIndex}
        viewBox="0 0 960 440"
        className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none opacity-65"
        fill="none"
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 0.65, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Subtle structural coordinate ring */}
        <circle cx="480" cy="220" r="168" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="6 8" />
        <circle cx="480" cy="220" r="244" stroke={accent} strokeOpacity="0.2" strokeDasharray="3 9" />

        {sceneIndex === 0 && (
          <>
            <rect x="76" y="132" width="164" height="84" rx="14" stroke="#ffffff" strokeOpacity="0.22" fill="rgba(255,255,255,0.02)" />
            <text x="96" y="168" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="monospace">PORTAL CLIENT</text>
            <text x="96" y="190" fill={accent} fontSize="10" fontFamily="monospace">IndexedDB Cache</text>
            <rect x="720" y="132" width="164" height="84" rx="14" stroke={accent} strokeOpacity="0.52" fill="rgba(205,94,51,0.06)" />
            <text x="740" y="168" fill="#ffffff" fontSize="11" fontFamily="monospace">API CLUSTER</text>
            <text x="740" y="190" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">Role-Scoped Sync</text>
            <motion.path
              d="M240 174 H378 M582 174 H720"
              stroke={accent}
              strokeOpacity="0.6"
              strokeWidth="1.6"
              strokeDasharray="6 6"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="240" cy="174" r="4" fill="#ffffff" fillOpacity="0.7" />
            <circle cx="720" cy="174" r="5" fill={accent} />
          </>
        )}

        {sceneIndex === 1 && (
          <>
            <rect x="76" y="106" width="168" height="68" rx="12" stroke="#ffffff" strokeOpacity="0.22" fill="rgba(255,255,255,0.02)" />
            <text x="96" y="136" fill="#ffffff" fontSize="11" fontFamily="monospace">learners (PK uuid)</text>
            <text x="96" y="156" fill={accent} fontSize="10" fontFamily="monospace">RLS Enabled</text>
            <rect x="76" y="254" width="168" height="68" rx="12" stroke="#ffffff" strokeOpacity="0.22" fill="rgba(255,255,255,0.02)" />
            <text x="96" y="284" fill="#ffffff" fontSize="11" fontFamily="monospace">marks_ledger (FK)</text>
            <text x="96" y="304" fill="#34D399" fontSize="10" fontFamily="monospace">0 Duplicates</text>
            <rect x="716" y="180" width="168" height="72" rx="12" stroke={accent} strokeOpacity="0.58" fill="rgba(59,130,246,0.08)" />
            <text x="736" y="210" fill="#ffffff" fontSize="11" fontFamily="monospace">PostgreSQL 16</text>
            <text x="736" y="232" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">BTREE + Snapshot</text>
            <motion.path
              d="M244 140 C 330 140, 330 216, 400 216 M244 288 C 330 288, 330 216, 400 216 M560 216 H716"
              stroke={accent}
              strokeOpacity="0.55"
              strokeWidth="1.6"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        )}

        {sceneIndex === 2 && (
          <>
            <rect x="84" y="114" width="136" height="206" rx="18" stroke="#ffffff" strokeOpacity="0.24" fill="rgba(255,255,255,0.02)" />
            <text x="108" y="152" fill={accent} fontSize="10" fontFamily="monospace">390px MOBILE</text>
            <rect x="108" y="264" width="88" height="24" rx="12" fill={accent} fillOpacity="0.3" />
            <rect x="716" y="132" width="168" height="106" rx="14" stroke={accent} strokeOpacity="0.55" fill="rgba(20,184,166,0.07)" />
            <text x="736" y="172" fill="#ffffff" fontSize="11" fontFamily="monospace">MoMo → Verified</text>
            <text x="736" y="196" fill={accent} fontSize="10" fontFamily="monospace">MTN · Airtel · Card</text>
            <line x1="108" y1="184" x2="188" y2="184" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" />
          </>
        )}

        {sceneIndex === 3 && (
          <>
            <path
              d="M480 56 L552 88 V144 C552 188 520 214 480 228 C440 214 408 188 408 144 V88 L480 56 Z"
              stroke={accent}
              strokeOpacity="0.42"
              strokeWidth="1.5"
              fill="rgba(139,92,246,0.06)"
            />
            <text x="443" y="106" fill={accent} fontSize="10" fontFamily="monospace">HUMAN GATE</text>
            <rect x="78" y="186" width="144" height="60" rx="12" stroke="#ffffff" strokeOpacity="0.22" />
            <text x="98" y="220" fill="rgba(255,255,255,0.65)" fontSize="11" fontFamily="monospace">WhatsApp Trigger</text>
            <rect x="738" y="186" width="144" height="60" rx="12" stroke={accent} strokeOpacity="0.52" />
            <text x="758" y="220" fill="#ffffff" fontSize="11" fontFamily="monospace">Read-Only SQL</text>
            <line x1="222" y1="216" x2="408" y2="216" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="4 6" />
            <line x1="552" y1="216" x2="738" y2="216" stroke={accent} strokeOpacity="0.55" strokeDasharray="4 6" />
          </>
        )}

        {sceneIndex === 4 && (
          <>
            <rect x="84" y="112" width="152" height="106" rx="16" stroke={accent} strokeOpacity="0.52" fill="rgba(236,72,153,0.06)" />
            <text x="108" y="168" fill="#ffffff" fontSize="28" fontWeight="600" fontFamily="sans-serif">Aa</text>
            <rect x="136" y="166" width="152" height="106" rx="16" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="4 4" />
            <path
              d="M668 256 C 724 146, 796 292, 868 158"
              stroke={accent}
              strokeOpacity="0.6"
              strokeWidth="1.8"
            />
            <circle cx="724" cy="186" r="4.5" fill={accent} />
            <circle cx="796" cy="242" r="4.5" fill="#ffffff" fillOpacity="0.7" />
          </>
        )}
      </motion.svg>
    </AnimatePresence>
  );
}

export const VideoShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  const motionMouseX = useMotionValue(0);
  const motionMouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 24, mass: 0.4 };
  const cursorX = useSpring(motionMouseX, springConfig);
  const cursorY = useSpring(motionMouseY, springConfig);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isModalOpen) return;
    const interval = window.setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % SCENES.length);
    }, SERVICE_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [isInView, isModalOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    motionMouseX.set(e.clientX);
    motionMouseY.set(e.clientY);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const shouldReduceMotion = useReducedMotion();
  const rawScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0.93, 1]);
  const scale = useSpring(rawScale, { stiffness: 80, damping: 24 });

  const activeScene = SCENES[currentServiceIndex];
  const showPlayCursor = isHovering && !isModalOpen;

  return (
    <section className="video-showcase-section" ref={sectionRef}>
      <div className="video-showcase-inner">
        <motion.div
          ref={containerRef}
          className="video-player-outer"
          style={{ scale }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onClick={() => setIsModalOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Inspect live production architecture"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsModalOpen(true);
            }
          }}
        >
          <div
            className="cinematic-stage"
            style={{
              background: `radial-gradient(circle at 50% 34%, ${activeScene.accent}24, transparent 58%), #121317`,
            }}
          >
            <div className="particle-starfield" aria-hidden="true" />
            <ArchitecturalSceneSvg
              sceneIndex={currentServiceIndex}
              accent={activeScene.accent}
              reduceMotion={shouldReduceMotion}
            />

            <div className="services-loop-container">
              <span
                className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.18em] mb-4 transition-colors duration-300"
                style={{ color: activeScene.accent }}
              >
                {activeScene.code} · WHAT WE ENGINEER
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentServiceIndex}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <p className="services-text">{activeScene.label}</p>
                  <p className="mt-3 text-xs sm:text-sm font-['JetBrains_Mono'] text-[#A1A6B3] tracking-wide">
                    {activeScene.spec}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom bar: interactive scene selector pills + staging CTA */}
            <div className="stage-branding pointer-events-auto">
              <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                {SCENES.map((sc, idx) => {
                  const active = idx === currentServiceIndex;
                  return (
                    <button
                      key={sc.code}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentServiceIndex(idx);
                      }}
                      aria-label={`Preview scene ${sc.label}`}
                      aria-pressed={active}
                      className={`h-7 px-2.5 rounded-full font-['JetBrains_Mono'] text-[10.5px] border transition-all cursor-pointer ${
                        active
                          ? "bg-white text-[#121317] border-white font-semibold"
                          : "bg-white/5 text-[#A1A6B3] border-white/10 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      {sc.code}
                    </button>
                  );
                })}
              </div>
              <span className="hidden sm:inline stage-subtitle" style={{ color: activeScene.accent }}>
                CLICK STAGE TO INSPECT LIVE SYSTEM
              </span>
            </div>

            <div className="absolute bottom-5 right-5 md:bottom-6 md:right-6 z-40">
              <button
                type="button"
                className="play-circle cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                aria-label="Inspect live production system"
              >
                <Play size={18} fill="currentColor" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showPlayCursor && (
              <motion.div
                className="play-intro-button"
                style={{ left: cursorX, top: cursorY }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16 }}
              >
                <Play size={12} fill="currentColor" aria-hidden="true" />
                <span>Inspect Live System</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="w-full">
          <OrbitalDock />
        </div>
      </div>

      {/* Live System Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#121317]/80 backdrop-blur-sm p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className="relative w-full max-w-4xl bg-[#121317] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.165, 0.84, 0.44, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="font-['JetBrains_Mono'] text-xs text-[#A1A6B3]">
                  ARCH // VERIFIED PRODUCTION DEPLOYMENT
                </span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33]"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="p-6 md:p-8 text-white">
                <div className="rounded-2xl overflow-hidden border border-white/10 mb-6 aspect-video bg-black">
                  <img
                    src="/images/showcase/control-room.jpg"
                    alt="Smart Report Engine Control Room"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium text-white">
                      Smart Report Engine &amp; Academic Control Room
                    </h3>
                    <p className="text-sm text-[#A1A6B3] mt-1">
                      207 enrolled learners · 19 active staff · 20+ teachers · 1,600+ live marks records
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      document.getElementById("proof")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Explore all 5 screens</span>
                    <ArrowDown size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
