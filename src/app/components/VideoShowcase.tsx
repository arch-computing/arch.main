import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Play, ArrowDown } from "lucide-react";
import { OrbitalDock } from "./video-showcase/OrbitalDock";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

const SERVICES = [
  "Software Systems",
  "Database Architecture",
  "Web & E-Commerce",
  "Arch AI Automation",
  "Product & UI Design",
];

const SERVICE_INTERVAL_MS = 2400;

const ParticleStarfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; opacity: number }> = [];
    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 36; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.4 + 0.5,
          opacity: Math.random() * 0.4 + 0.15,
        });
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const animate = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          ctx.fillStyle = `rgba(248, 249, 252, ${p.opacity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      animationId = requestAnimationFrame(animate);
    };

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(canvas);

    resizeCanvas();
    animate();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      visObserver.disconnect();
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className="particle-starfield" aria-hidden="true" />;
};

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
      setCurrentServiceIndex((prev) => (prev + 1) % SERVICES.length);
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
          <div className="cinematic-stage">
            <ParticleStarfield />

            <div className="services-loop-container">
              <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.18em] text-[#CD5E33] mb-4">
                WHAT WE ENGINEER
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentServiceIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
                  className="services-text"
                >
                  {SERVICES[currentServiceIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="stage-branding">
              <span className="stage-title">ARCH COMPUTING · UGANDA</span>
              <span className="stage-subtitle">CLICK TO INSPECT LIVE SYSTEM</span>
            </div>

            <div className="absolute bottom-6 right-6 z-40">
              <button
                type="button"
                className="play-circle"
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
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm flex items-center justify-center"
                >
                  ✕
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
