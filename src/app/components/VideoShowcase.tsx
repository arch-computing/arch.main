import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useAutoShowcase } from "../hooks/useAutoShowcase";
import {
  AirtelMoneyIcon,
  MtnMomoIcon,
  WhatsAppIcon,
} from "./shared/ChannelBrandIcons";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

interface StageScene {
  id: string;
  label: string;
  code: string;
  accent: string;
}

const SCENES: StageScene[] = [
  {
    id: "arch-emblem",
    label: "Arch Computing",
    code: "01",
    accent: "#CD5E33",
  },
  {
    id: "smart-report-engine",
    label: "Smart Report Engine v2",
    code: "02",
    accent: "#10B981",
  },
  {
    id: "commerce-momo",
    label: "Web & MoMo Commerce",
    code: "03",
    accent: "#14B8A6",
  },
  {
    id: "bespoke-platforms",
    label: "Kasra Atelier & Eddy Motors",
    code: "04",
    accent: "#CD5E33",
  },
  {
    id: "aura-ai-governance",
    label: "Aura AI & Data Integrity",
    code: "05",
    accent: "#6366F1",
  },
];

const PRELOAD_IMAGES = [
  "/images/showcase/control-room.jpg",
  "/assets/arch/demos/commerce-hero.jpg",
  "/assets/arch/demos/kasra-hero.jpg",
  "/assets/arch/demos/eddy-hero.jpg",
  "/assets/arch/media/aura-ring-stage.jpg",
];

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  r: number;
  phase: number;
  kind: "terracotta" | "indigo" | "white";
}

/**
 * Viewport-gated 2D particle stage inspired by antigravity.google:
 * - On Scene 0, particles stream along calm trajectories into the Arch geometric emblem & wordmark.
 * - On Scenes 1-4, settles into a subtle low-density ambient starfield behind product frames.
 * - Cancels requestAnimationFrame whenever scrolled out of view.
 */
function ArchParticleStageCanvas({
  isLogoScene,
  isInView,
  reduceMotion,
}: {
  isLogoScene: boolean;
  isInView: boolean;
  reduceMotion: boolean | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoModeRef = useRef(isLogoScene);
  const inViewRef = useRef(isInView);

  logoModeRef.current = isLogoScene;
  inViewRef.current = isInView;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const buildTargets = () => {
      const off = document.createElement("canvas");
      off.width = Math.max(320, width);
      off.height = Math.max(240, height);
      const octx = off.getContext("2d");
      if (!octx) return [];

      const cx = off.width * 0.5;
      const cy = off.height * 0.44;
      const emblemScale = Math.min(off.width / 820, off.height / 520, 1.15);

      // Draw crisp geometric Arch 'A' mark + wordmark onto offscreen bitmap
      octx.save();
      octx.translate(cx, cy - 28 * emblemScale);
      octx.scale(emblemScale, emblemScale);

      // Left primary Arch strut
      octx.fillStyle = "#FFFFFF";
      octx.beginPath();
      octx.moveTo(0, -68);
      octx.lineTo(-54, 48);
      octx.lineTo(-22, 48);
      octx.lineTo(0, -4);
      octx.lineTo(22, 48);
      octx.lineTo(54, 48);
      octx.closePath();
      octx.fill();

      // Inner terracotta apex core
      octx.fillStyle = "#CD5E33";
      octx.beginPath();
      octx.moveTo(0, -14);
      octx.lineTo(-14, 24);
      octx.lineTo(14, 24);
      octx.closePath();
      octx.fill();
      octx.restore();

      // ARCH COMPUTING wordmark below emblem
      octx.fillStyle = "#FFFFFF";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      const fontSize = Math.max(20, Math.round(34 * emblemScale));
      octx.font = `600 ${fontSize}px 'Space Grotesk', Inter, system-ui, sans-serif`;
      octx.fillText("ARCH COMPUTING", cx, cy + 56 * emblemScale);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const pts: Array<{ x: number; y: number; kind: Particle["kind"] }> = [];
      const step = width < 640 ? 5 : 4;

      for (let py = 0; py < off.height; py += step) {
        for (let px = 0; px < off.width; px += step) {
          const i = (py * off.width + px) * 4;
          const alpha = img[i + 3];
          if (alpha > 120) {
            const red = img[i];
            const blue = img[i + 2];
            const kind: Particle["kind"] =
              red > 180 && blue < 90
                ? "terracotta"
                : Math.random() < 0.24
                ? "indigo"
                : "white";
            pts.push({ x: px, y: py, kind });
          }
        }
      }

      // Cap total particles for silk-smooth 60fps across mobile & desktop
      const maxParticles = width < 640 ? 280 : 480;
      if (pts.length > maxParticles) {
        const stride = pts.length / maxParticles;
        const sampled: typeof pts = [];
        for (let k = 0; k < maxParticles; k++) {
          sampled.push(pts[Math.floor(k * stride)]);
        }
        return sampled;
      }
      return pts;
    };

    const rebuild = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(300, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targets = buildTargets();
      particles = targets.map((t, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        tx: t.x,
        ty: t.y,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        ox: ((idx * 137.508) % 100) / 100 * width,
        oy: (((idx * 73.13 + 19) % 100) / 100) * height,
        r: t.kind === "terracotta" ? 2.25 : 1.75,
        phase: idx * 0.37,
        kind: t.kind,
      }));
    };

    rebuild();

    const draw = (now: number) => {
      if (!inViewRef.current) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(draw);

      ctx.clearRect(0, 0, width, height);
      const isLogo = logoModeRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // When showing product frames, only draw subtle 1-in-6 ambient particles
        if (!isLogo && i % 6 !== 0) continue;

        const targetX = isLogo
          ? p.tx + (reduceMotion ? 0 : Math.sin(now * 0.0014 + p.phase) * 1.4)
          : p.ox + (reduceMotion ? 0 : Math.sin(now * 0.0005 + p.phase) * 28);
        const targetY = isLogo
          ? p.ty + (reduceMotion ? 0 : Math.cos(now * 0.0012 + p.phase) * 1.4)
          : p.oy + (reduceMotion ? 0 : Math.cos(now * 0.00045 + p.phase) * 22);

        const ease = reduceMotion ? 0.35 : isLogo ? 0.085 : 0.028;
        p.x += (targetX - p.x) * ease;
        p.y += (targetY - p.y) * ease;

        const alpha = isLogo ? 0.92 : 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isLogo ? p.r : 1.5, 0, Math.PI * 2);
        if (p.kind === "terracotta") {
          ctx.fillStyle = `rgba(205, 94, 51, ${alpha})`;
        } else if (p.kind === "indigo") {
          ctx.fillStyle = `rgba(129, 140, 248, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(248, 249, 252, ${alpha})`;
        }
        ctx.fill();
      }
    };

    const startIfVisible = () => {
      if (inViewRef.current && rafId === 0) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (isInView) {
      startIfVisible();
    }

    const onResize = () => rebuild();
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [isInView, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[3]"
    />
  );
}

export const VideoShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const { isInView, isAutoPlaying, pause } = useAutoShowcase({
    containerRef: stageContainerRef,
    firstDelayMs: 4200,
    intervalMs: 5600,
    onTick: () => {
      setCurrentServiceIndex((prev) => (prev + 1) % SCENES.length);
    },
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.87, 1, 1, 0.9]
  );
  const scale = useSpring(rawScale, { stiffness: 65, damping: 24, mass: 0.95 });

  const rawRadius = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    shouldReduceMotion ? [28, 28, 28, 28] : [42, 26, 26, 40]
  );

  const handleSelectScene = (idx: number) => {
    pause();
    setCurrentServiceIndex(idx);
  };

  return (
    <section
      className="video-showcase-section"
      ref={sectionRef}
      aria-label="Arch Computing live engineering reel"
    >
      <div className="video-showcase-inner">
        <motion.div
          ref={stageContainerRef}
          className="video-player-outer"
          style={{ scale, borderRadius: rawRadius }}
        >
          <div className="cinematic-stage">
            <div className="particle-starfield" aria-hidden="true" />
            <ArchParticleStageCanvas
              isLogoScene={currentServiceIndex === 0}
              isInView={isInView}
              reduceMotion={shouldReduceMotion}
            />

            {/* Pure Frameless Scene Area */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 sm:px-12 pb-12 pt-8">
              <AnimatePresence mode="wait" initial={false}>
                {currentServiceIndex === 0 && (
                  <motion.div
                    key="scene-emblem"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-auto mb-10 text-center space-y-2 pointer-events-none select-none"
                  >
                    <p className="text-sm sm:text-base text-[#E2E8F0] font-normal tracking-[-0.01em]">
                      Systems, databases, storefronts, and Aura AI engineered to hand over clean.
                    </p>
                    <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.16em] text-[#C8CDD8]">
                      MUKONO &amp; KAMPALA · 100% SOURCE &amp; DESIGN OWNERSHIP
                    </p>
                  </motion.div>
                )}

                {currentServiceIndex === 1 && (
                  <motion.div
                    key="scene-report-engine"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-4xl flex flex-col items-center gap-4"
                  >
                    <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-[#12151E] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                      <div className="px-4 py-2.5 bg-[#171B26] border-b border-white/10 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#CD5E33]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                          <span className="ml-2 font-['JetBrains_Mono'] text-xs text-[#C8CDD8] truncate">
                            smart-report-engine // 207 learners · 19 cohorts synced
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs text-emerald-400 shrink-0">
                          <CheckCircle2 size={13} /> WA-SQLite Active
                        </span>
                      </div>
                      <div className="aspect-[16/9] max-h-[390px] w-full bg-black overflow-hidden">
                        <img
                          src="/images/showcase/control-room.jpg"
                          alt="Smart Report Engine Control Room interface"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <p className="text-sm text-[#E2E8F0] text-center">
                      <strong className="font-medium text-white">Smart Report Engine v2</strong> — Bilingual English/Arabic A4 printing &amp; offline marks entry.
                    </p>
                  </motion.div>
                )}

                {currentServiceIndex === 2 && (
                  <motion.div
                    key="scene-commerce"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-4xl flex flex-col items-center gap-4"
                  >
                    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch rounded-2xl overflow-hidden border border-white/15 bg-[#12151E] p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                      <div className="md:col-span-7 rounded-xl overflow-hidden aspect-[16/10] bg-black">
                        <img
                          src="/assets/arch/demos/commerce-hero.jpg"
                          alt="Arch Commerce showroom and checkout terminal"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:col-span-5 rounded-xl bg-[#0D1017] border border-white/10 p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-1.5">
                          <span className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.14em] text-[#14B8A6]">
                            MTN MOMO · AIRTEL · CARD
                          </span>
                          <h3 className="text-xl font-medium text-white">
                            Escrowed Storefront Checkout
                          </h3>
                          <p className="text-sm text-[#C8CDD8] leading-relaxed">
                            Instant payment webhooks, stock locks, and 48-hour buyer escrow protection.
                          </p>
                        </div>
                        <div className="space-y-2.5">
                          <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center justify-between">
                            <div>
                              <div className="text-xs text-[#C8CDD8]">Settled Ledger Event</div>
                              <div className="text-lg font-semibold text-white">UGX 135,000</div>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-['JetBrains_Mono'] text-xs">
                              200 OK
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 flex items-center gap-2 text-xs text-white">
                              <MtnMomoIcon size={20} />
                              <span>MTN MoMo</span>
                            </div>
                            <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 flex items-center gap-2 text-xs text-white">
                              <AirtelMoneyIcon size={20} />
                              <span>Airtel Money</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[#E2E8F0] text-center">
                      <strong className="font-medium text-white">Web &amp; MoMo Commerce</strong> — 390px mobile storefronts built cleanly for East African payment rails.
                    </p>
                  </motion.div>
                )}

                {currentServiceIndex === 3 && (
                  <motion.div
                    key="scene-bespoke"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-4xl flex flex-col items-center gap-4"
                  >
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#12151E] shadow-2xl">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src="/assets/arch/demos/kasra-hero.jpg"
                            alt="Kasra modest couture boutique experience"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-[#E6B882]">
                            LUXURY ATELIER COMMERCE
                          </div>
                          <div className="text-base font-medium text-white mt-0.5">
                            Kasra Couture &amp; Men&apos;s Shirts
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#12151E] shadow-2xl">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src="/assets/arch/demos/eddy-hero.jpg"
                            alt="Eddy Motors Wantoni workshop and AI OBD2 platform"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-[#F4A282]">
                            WANTONI, MUKONO + NATIONWIDE RESCUE
                          </div>
                          <div className="text-base font-medium text-white mt-0.5">
                            Eddy Motors Workshop &amp; AI OBD2
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[#E2E8F0] text-center">
                      <strong className="font-medium text-white">Industry-Tailored Platforms</strong> — Full customer storefronts synced live to staff operations.
                    </p>
                  </motion.div>
                )}

                {currentServiceIndex === 4 && (
                  <motion.div
                    key="scene-aura-ai"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-4xl flex flex-col items-center gap-4"
                  >
                    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch rounded-2xl overflow-hidden border border-white/15 bg-[#12151E] p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                      <div className="md:col-span-6 rounded-xl overflow-hidden aspect-[16/10] bg-black">
                        <img
                          src="/assets/arch/media/aura-ring-stage.jpg"
                          alt="Aura AI orchestration architectural visual"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:col-span-6 rounded-xl bg-[#0D1017] border border-white/10 p-5 flex flex-col justify-between gap-3">
                        <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.14em] text-[#A5B4FC]">
                          AURA AI (BETA) · GUARDRAIL PIPELINE
                        </div>
                        <div className="space-y-2.5">
                          <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-center justify-between text-xs text-white">
                            <span className="inline-flex items-center gap-2">
                              <WhatsAppIcon size={16} /> Inbound WhatsApp Intake
                            </span>
                            <span className="font-['JetBrains_Mono'] text-emerald-400">VERIFIED</span>
                          </div>
                          <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-center justify-between text-xs text-white">
                            <span className="inline-flex items-center gap-2">
                              <ShieldCheck size={15} className="text-[#818CF8]" /> PostgreSQL RO_VIEW Grounding
                            </span>
                            <span className="font-['JetBrains_Mono'] text-[#A5B4FC]">READ ONLY</span>
                          </div>
                          <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-2.5 flex items-center justify-between text-xs text-emerald-200">
                            <span>Operator Sign-Off Before Send</span>
                            <span className="font-['JetBrains_Mono'] text-emerald-300">REQUIRED</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[#E2E8F0] text-center">
                      <strong className="font-medium text-white">Aura AI &amp; Database Governance</strong> — PostgreSQL Row-Level Security with human-in-the-loop oversight.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Minimalist Bottom-Center Scene Ticks (Click pauses auto-advance; zero bottom dock chrome) */}
            <div
              className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/10"
              role="tablist"
              aria-label="Showreel scene selector"
            >
              {SCENES.map((sc, idx) => {
                const active = idx === currentServiceIndex;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Preview scene ${sc.label}`}
                    onClick={() => handleSelectScene(idx)}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      active ? "w-10 bg-white/30" : "w-2.5 bg-white/30 hover:bg-white/60"
                    }`}
                  >
                    {active && isAutoPlaying && isInView && (
                      <motion.span
                        key={`tick-prog-${sc.id}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.6, ease: "linear" }}
                        className="absolute inset-0 origin-left bg-[#CD5E33]"
                        aria-hidden="true"
                      />
                    )}
                    {active && (!isAutoPlaying || !isInView) && (
                      <span className="absolute inset-0 bg-[#CD5E33]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
