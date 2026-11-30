import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { OrbitalDock } from "./video-showcase/OrbitalDock";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

const SERVICES = [
  "Web Engineering",
  "AI Integration",
  "Design",
  "Automation",
  "E-Commerce",
  "App Development",
  "software Development",
  "Database",
];

const SERVICE_INTERVAL_MS = 2500;
const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

const ParticleStarfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: false });
    if (!ctx) return;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
    }> = [];

    let animationId = 0;
    let width = 0;
    let height = 0;

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.25,
        });
      }
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const animate = () => {
      // Use clearRect with a slight semi-transparent overlay for motion blur trail
      ctx.fillStyle = "rgba(5, 5, 5, 0.04)";
      ctx.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-starfield" aria-hidden="true" />;
};

export const VideoShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  const motionMouseX = useMotionValue(0);
  const motionMouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const cursorX = useSpring(motionMouseX, springConfig);
  const cursorY = useSpring(motionMouseY, springConfig);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isPlayingVideo) return;

    const interval = window.setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % SERVICES.length);
    }, SERVICE_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [isInView, isPlayingVideo]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    motionMouseX.set(e.clientX);
    motionMouseY.set(e.clientY);
  };

  const handleContainerClick = () => {
    if (!isPlayingVideo) {
      setIsPlayingVideo(true);
    }
  };

  const closeVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlayingVideo(false);
  };

  const showPlayCursor = isHovering && !isPlayingVideo;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"]
  });

  const shouldReduceMotion = useReducedMotion();
  const rawScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0.5, 1]);
  const scale = useSpring(rawScale, { stiffness: 50, damping: 20, restDelta: 0.001 });

  return (
    <section className="video-showcase-section" ref={sectionRef}>
      {/* Decorative artboard blobs (Digitall-style accents) */}
      <div className="bg-blob-left" aria-hidden="true" />
      <div className="bg-blob-right" aria-hidden="true" />
      <div className="video-showcase-inner">
        <div className="t396 t396__artboard" data-record-type="396" aria-hidden="true">
          {/* artboard container to mirror Digitall structure */}
          <motion.div
          ref={containerRef}
          className="video-player-outer"
          style={{ scale, willChange: "transform" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onClick={handleContainerClick}
          role="button"
          tabIndex={0}
          aria-label={isPlayingVideo ? "Playing intro video" : "Play intro video"}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleContainerClick();
            }
          }}
        >
          <div className="cinematic-stage">
            <ParticleStarfield />

            <div className="services-loop-container">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentServiceIndex}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="services-text"
                >
                  {SERVICES[currentServiceIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="stage-branding">
              <h2 className="stage-title">arch</h2>
              <p className="stage-subtitle">Cinematic Excellence in Motion</p>
            </div>
          </div>

          {!isPlayingVideo && (
            <div className="absolute bottom-8 right-8 z-40">
              <button
                className="play-circle"
                onClick={(e) => {
                  e.stopPropagation();
                  handleContainerClick();
                }}
                aria-label="Play Intro Video"
              >
                <Play size={28} fill="currentColor" />
              </button>
            </div>
          )}

          <AnimatePresence>
            {showPlayCursor && (
              <motion.div
                className="play-intro-button"
                style={{ left: cursorX, top: cursorY }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2 }}
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                <span>Play Intro</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
          <div className="mt-16 w-full">
            <OrbitalDock />
          </div>
        </div>{/* end .t396__artboard */}
      </div>

      {/* Video / Showcase Modal Overlay */}
      <AnimatePresence>
        {isPlayingVideo && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideo}
          >
            <motion.div
              className="relative w-full max-w-5xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    arch // Architecture & Production Systems
                  </span>
                </div>
                <button
                  className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors text-sm"
                  onClick={closeVideo}
                  aria-label="Close Modal"
                >
                  ✕
                </button>
              </div>

              {/* Showcase Body */}
              <div className="p-6 md:p-10 text-white">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 mb-8 aspect-video bg-slate-950">
                  <img
                    src="/images/showcase/control-room.jpg"
                    alt="Production System Telemetry"
                    className="w-full h-full object-cover object-top opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-mono mb-3 w-fit">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live Academic Telemetry Engine
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                      Architected for mission-critical reliability.
                    </h3>
                    <p className="text-sm md:text-base text-slate-300 max-w-2xl">
                      Live in active daily use managing 207 enrolled learners, 19 staff, and over 1,600+ assessment records with offline sync and automated bilingual PDF generation.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10">React 18</span>
                    <span className="font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10">Supabase</span>
                    <span className="font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10">IndexedDB</span>
                    <span className="font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10">PDF Engine</span>
                  </div>

                  <button
                    onClick={() => {
                      closeVideo();
                      document.getElementById("proof")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-600/30"
                  >
                    Explore Verified Production Proof ↓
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
