import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Film,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useAutoShowcase } from "../hooks/useAutoShowcase";
import {
  AirtelMoneyIcon,
  MtnMomoIcon,
  WhatsAppIcon,
} from "./shared/ChannelBrandIcons";
import { getWhatsAppHref } from "../utils/contactLinks";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

interface StageScene {
  label: string;
  shortLabel: string;
  code: string;
  accent: string;
  spec: string;
  routeHref: string;
  routeLabel: string;
  backdropImage: string;
  modalImage: string;
  modalHeadline: string;
  modalMetric: string;
}

const SCENES: StageScene[] = [
  {
    label: "Software Systems",
    shortLabel: "Software",
    code: "01",
    accent: "#CD5E33",
    spec: "Smart Report Engine · Offline WA-SQLite sync",
    routeHref: "/products/smart-report-engine",
    routeLabel: "Explore Smart Report Engine",
    backdropImage: "/assets/arch/media/software-stage.jpg",
    modalImage: "/images/showcase/control-room.jpg",
    modalHeadline: "Smart Report Engine & Academic Control Room",
    modalMetric: "207 learners · 19 staff · 20+ teachers · 1,600+ marks records",
  },
  {
    label: "Web & MoMo Commerce",
    shortLabel: "Commerce",
    code: "02",
    accent: "#14B8A6",
    spec: "390px mobile storefronts · MTN MoMo, Airtel Money & Card",
    routeHref: "/services/web",
    routeLabel: "Explore Web & Commerce",
    backdropImage: "/assets/arch/media/commerce-momo-editorial.png",
    modalImage: "/assets/arch/media/commerce-momo-editorial.png",
    modalHeadline: "High-Speed Websites, Client Portals & MoMo Checkout",
    modalMetric: "Instant webhook settlement · Zero manual screenshot checks",
  },
  {
    label: "Aura AI Automation",
    shortLabel: "Aura AI",
    code: "03",
    accent: "#8B5CF6",
    spec: "WhatsApp intake · Read-only SQL · Human-gated (Beta)",
    routeHref: "/services/aura-ai",
    routeLabel: "Explore Aura AI (Beta)",
    backdropImage: "/assets/arch/media/aura-ring-stage.jpg",
    modalImage: "/assets/arch/media/aura-ring-stage.jpg",
    modalHeadline: "Aura AI Orchestration with Human Sign-Off Guardrails",
    modalMetric: "1–2 week sprints · Zero autonomous destructive table writes",
  },
  {
    label: "Ads & Motion Studio",
    shortLabel: "Ads & Reels",
    code: "04",
    accent: "#F97316",
    spec: "Launch films · 9:16 Paid Social Reels · Managed Content",
    routeHref: "/services/design/ads-motion-content",
    routeLabel: "Explore Ads & Content Studio",
    backdropImage: "/assets/arch/media/ads-campaign-studio.png",
    modalImage: "/assets/arch/media/ads-campaign-studio.png",
    modalHeadline: "Digital Ads, 60fps Launch Films & Brand Content Studio",
    modalMetric: "Script to 16:9 / 9:16 campaign variants · 100% raw media yours",
  },
  {
    label: "Database Architecture",
    shortLabel: "Databases",
    code: "05",
    accent: "#3B82F6",
    spec: "Normalized PostgreSQL schemas · Row-Level Security",
    routeHref: "/services/database",
    routeLabel: "Explore Database Systems",
    backdropImage: "/assets/arch/media/database-stage.png",
    modalImage: "/assets/arch/media/database-stage.png",
    modalHeadline: "PostgreSQL Schemas, Spreadsheet Migrations & Cloud Backups",
    modalMetric: "Sub-15ms indexed reads · Point-in-time recovery armed",
  },
  {
    label: "Product & Brand Design",
    shortLabel: "Design",
    code: "06",
    accent: "#EC4899",
    spec: "Tokenized systems · 100% Editable Design Files",
    routeHref: "/services/design",
    routeLabel: "Explore Product Design",
    backdropImage: "/assets/arch/media/brand-identity-editorial.png",
    modalImage: "/assets/arch/media/brand-identity-editorial.png",
    modalHeadline: "Clarity-First UI/UX Prototypes & Tokenized Design Systems",
    modalMetric: "390px + 1440px parity · Complete Figma files handed over",
  },
];

const AD_REEL_VARIANTS = ["Launch Film", "Paid Social", "Brand Reel"] as const;

function ShowreelVisualStage({
  sceneIndex,
  accent,
  reduceMotion,
  adVariantIdx,
  onSelectAdVariant,
}: {
  sceneIndex: number;
  accent: string;
  reduceMotion: boolean | null;
  adVariantIdx: number;
  onSelectAdVariant: (idx: number) => void;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={sceneIndex}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center px-6 sm:px-12 md:px-16 pt-6 sm:pt-8 pb-4"
      >
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6 text-left space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.16em]" style={{ color: accent }}>
              {SCENES[sceneIndex].code} · ARCH COMPUTING STUDIO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.04] text-[#F8F9FC]">
            {SCENES[sceneIndex].label}
          </h2>

          <p className="text-xs sm:text-sm md:text-[15.5px] text-[#CBD5E1] leading-relaxed max-w-md font-['JetBrains_Mono']">
            {SCENES[sceneIndex].spec}
          </p>
        </div>

        {/* Right Live Product / Campaign Creative Visual */}
        <div className="lg:col-span-6 flex items-center justify-center">
          {sceneIndex === 0 && (
            <div className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                <span>ACADEMIC CONTROL ROOM</span>
                <span className="text-emerald-400 inline-flex items-center gap-1">
                  <CheckCircle2 size={11} /> INDEXEDDB SYNCED
                </span>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/10 aspect-[16/9] bg-black">
                <img
                  src="/images/showcase/marks-entry.jpg"
                  alt="Marks entry matrix live preview"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white/5 py-1.5 px-2">
                  <div className="text-sm font-semibold text-white">207</div>
                  <div className="text-[10px] text-[#A1A6B3]">Learners</div>
                </div>
                <div className="rounded-lg bg-white/5 py-1.5 px-2">
                  <div className="text-sm font-semibold text-white">19</div>
                  <div className="text-[10px] text-[#A1A6B3]">Cohorts</div>
                </div>
                <div className="rounded-lg bg-[#CD5E33]/20 border border-[#CD5E33]/35 py-1.5 px-2">
                  <div className="text-sm font-semibold text-[#F4A282]">1,600+</div>
                  <div className="text-[10px] text-[#F4A282]">Records</div>
                </div>
              </div>
            </div>
          )}

          {sceneIndex === 1 && (
            <div className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3.5">
              <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                <span>LIVE CHECKOUT RAILS</span>
                <span className="text-[#14B8A6]">HMAC VERIFIED</span>
              </div>
              <div className="rounded-xl bg-[#111318] border border-white/10 p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#A1A6B3]">Instant Storefront Settlement</div>
                  <div className="text-xl font-semibold text-white mt-0.5">UGX 135,000</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-['JetBrains_Mono'] text-[10px]">
                  WEBHOOK 200 OK
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 flex items-center gap-2.5">
                  <MtnMomoIcon size={24} />
                  <div>
                    <div className="text-xs font-medium text-white">MTN MoMo</div>
                    <div className="text-[10px] text-emerald-400">Auto-reconciled</div>
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 flex items-center gap-2.5">
                  <AirtelMoneyIcon size={24} />
                  <div>
                    <div className="text-xs font-medium text-white">Airtel Money</div>
                    <div className="text-[10px] text-emerald-400">Instant push</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {sceneIndex === 2 && (
            <div className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                <span className="inline-flex items-center gap-1.5 text-[#A78BFA]">
                  <Bot size={13} /> AURA AI ORCHESTRATION (BETA)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-white text-[9.5px]">HUMAN GATED</span>
              </div>
              <div className="space-y-2">
                <div className="rounded-xl bg-[#111318] border border-white/10 p-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs text-white">
                    <WhatsAppIcon size={16} /> Inbound Enquiry Extracted
                  </span>
                  <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400">PASS</span>
                </div>
                <div className="rounded-xl bg-[#111318] border border-white/10 p-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs text-white">
                    <ShieldCheck size={15} className="text-[#8B5CF6]" /> Read-Only SQL Grounding
                  </span>
                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#A78BFA]">RO_VIEW</span>
                </div>
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-emerald-200">Operator Sign-Off Ready</span>
                  <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-300">APPROVED</span>
                </div>
              </div>
            </div>
          )}

          {sceneIndex === 3 && (
            <div
              className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 shadow-2xl space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10.5px] text-[#F97316]">
                  <Film size={13} /> ADS &amp; CONTENT REEL STUDIO
                </span>
                <div className="flex items-center gap-1">
                  {AD_REEL_VARIANTS.map((v, idx) => (
                    <button
                      key={v}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAdVariant(idx);
                      }}
                      className={`px-2 py-0.5 rounded-full font-['JetBrains_Mono'] text-[9.5px] transition-colors cursor-pointer ${
                        adVariantIdx === idx
                          ? "bg-[#F97316] text-white"
                          : "bg-white/10 text-[#A1A6B3] hover:text-white"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 gap-2.5 items-stretch">
                <div className="col-span-5 rounded-xl overflow-hidden border border-white/15 bg-black relative">
                  <img
                    src="/assets/arch/media/ads-social-reels-mockup.png"
                    alt="Vertical 9:16 ad reel creative"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/75 font-['JetBrains_Mono'] text-[9px] text-white">
                    9:16 REEL
                  </span>
                </div>
                <div className="col-span-7 rounded-xl bg-[#111318] border border-white/10 p-3 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[9.5px] text-[#F97316]">
                      {AD_REEL_VARIANTS[adVariantIdx].toUpperCase()} MASTER
                    </div>
                    <div className="text-xs font-medium text-white mt-0.5 leading-snug">
                      Hook-first edits built to convert buyers to WhatsApp.
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-['JetBrains_Mono'] text-[9.5px] text-[#A1A6B3]">
                      <span>00:04:18</span>
                      <span>60FPS KEYFRAMES</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        key={`adbar-${adVariantIdx}`}
                        initial={{ scaleX: 0.25 }}
                        animate={{ scaleX: 0.4 + adVariantIdx * 0.25 }}
                        transition={{ duration: 0.45 }}
                        className="h-full origin-left rounded-full bg-gradient-to-r from-[#CD5E33] to-[#F97316]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {sceneIndex === 4 && (
            <div className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                <span className="inline-flex items-center gap-1.5 text-[#60A5FA]">
                  <Database size={13} /> POSTGRESQL RELATIONAL CLUSTER
                </span>
                <span className="text-emerald-400">14MS INDEXED</span>
              </div>
              <div className="space-y-2 font-['JetBrains_Mono'] text-[11px]">
                <div className="rounded-lg bg-[#111318] border border-white/10 px-3 py-2 flex justify-between">
                  <span className="text-white">public.learners (PK uuid)</span>
                  <span className="text-[#60A5FA]">RLS ACTIVE</span>
                </div>
                <div className="rounded-lg bg-[#111318] border border-white/10 px-3 py-2 flex justify-between">
                  <span className="text-white">public.marks_ledger (FK)</span>
                  <span className="text-emerald-400">0 DUPLICATES</span>
                </div>
                <div className="rounded-lg bg-[#111318] border border-white/10 px-3 py-2 flex justify-between">
                  <span className="text-white">daily_backups · PITR</span>
                  <span className="text-[#F4A282]">ARMED</span>
                </div>
              </div>
            </div>
          )}

          {sceneIndex === 5 && (
            <div className="w-full max-w-md rounded-2xl bg-[#1A1C24]/95 border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
                <span className="inline-flex items-center gap-1.5 text-[#F472B6]">
                  <Layers size={13} /> DESIGN TOKENS &amp; SYSTEM
                </span>
                <span className="text-white">100% EDITABLE FILES</span>
              </div>
              <div className="grid grid-cols-12 gap-2.5 items-stretch">
                <div className="col-span-5 rounded-xl bg-white text-[#121317] p-3 flex flex-col justify-between">
                  <div className="text-3xl font-semibold tracking-tight">Aa</div>
                  <div className="font-['JetBrains_Mono'] text-[9.5px] text-[#45474D]">
                    450 WEIGHT SCALE
                  </div>
                </div>
                <div className="col-span-7 rounded-xl bg-[#111318] border border-white/10 p-3 flex flex-col justify-between">
                  <div className="flex gap-1.5">
                    {["#FFFFFF", "#F8F9FC", "#121317", "#CD5E33", "#EC4899"].map((hex) => (
                      <span
                        key={hex}
                        className="w-6 h-6 rounded-md border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#F472B6] mt-3">
                    --radius-pill: 9999px; · 390px + 1440px
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export const VideoShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [adVariantIdx, setAdVariantIdx] = useState(0);

  useEffect(() => {
    SCENES.forEach((sc) => {
      const b = new Image();
      b.src = sc.backdropImage;
    });
  }, []);

  const motionMouseX = useMotionValue(0);
  const motionMouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 24, mass: 0.4 };
  const cursorX = useSpring(motionMouseX, springConfig);
  const cursorY = useSpring(motionMouseY, springConfig);

  const shouldReduceMotion = useReducedMotion();

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef: stageContainerRef,
    firstDelayMs: 2200,
    intervalMs: 5600,
    enabled: !isModalOpen,
    onTick: () => {
      setCurrentServiceIndex((prev) => (prev + 1) % SCENES.length);
    },
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    motionMouseX.set(e.clientX);
    motionMouseY.set(e.clientY);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.84, 1, 1, 0.88]
  );
  const scale = useSpring(rawScale, { stiffness: 75, damping: 22, mass: 0.9 });

  const rawRadius = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    shouldReduceMotion ? [28, 28, 28, 28] : [46, 26, 26, 44]
  );

  const activeScene = SCENES[currentServiceIndex];
  const showPlayCursor = isHoveringStage && !isModalOpen;

  const handleSelectScene = (idx: number) => {
    pause();
    setCurrentServiceIndex(idx);
  };

  return (
    <section className="video-showcase-section" ref={sectionRef}>
      <div className="video-showcase-inner">
        <motion.div
          ref={stageContainerRef}
          className="video-player-outer"
          style={{ scale, borderRadius: rawRadius }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => {
            setIsHoveringStage(true);
            hoverHandlers.onMouseEnter();
          }}
          onMouseLeave={() => {
            setIsHoveringStage(false);
            hoverHandlers.onMouseLeave();
          }}
          onClick={() => setIsModalOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Inspect live production showreel"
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
              background: `radial-gradient(circle at 68% 36%, ${activeScene.accent}33, transparent 58%), #121317`,
            }}
          >
            {/* Full-bleed Art-Directed Scene Backdrop + Editorial Scrim */}
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={`bg-${currentServiceIndex}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 0.44, scale: shouldReduceMotion ? 1.03 : 1.08 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 5.6, ease: "linear" },
                }}
                className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
                aria-hidden="true"
              >
                <img
                  src={activeScene.backdropImage}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
            <div
              className="pointer-events-none absolute inset-0 z-[2]"
              style={{
                background:
                  "linear-gradient(96deg, rgba(12,13,18,0.93) 0%, rgba(12,13,18,0.74) 50%, rgba(12,13,18,0.44) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="particle-starfield" aria-hidden="true" />

            {/* Main Animated Showreel Stage */}
            <div className="relative z-10 flex-1 flex items-center min-h-0">
              <ShowreelVisualStage
                sceneIndex={currentServiceIndex}
                accent={activeScene.accent}
                reduceMotion={shouldReduceMotion}
                adVariantIdx={adVariantIdx}
                onSelectAdVariant={(idx) => {
                  pause();
                  setAdVariantIdx(idx);
                }}
              />
            </div>

            {/* Bottom Glassmorphic Scene Controls Chrome */}
            <div className="stage-branding px-5 sm:px-8 pb-4 pt-2 border-t border-white/[0.08] bg-black/25 backdrop-blur-md">
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar" onClick={(e) => e.stopPropagation()}>
                {SCENES.map((sc, idx) => {
                  const active = idx === currentServiceIndex;
                  return (
                    <button
                      key={sc.code}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectScene(idx);
                      }}
                      aria-label={`Preview scene ${sc.label}`}
                      aria-pressed={active}
                      className={`relative overflow-hidden h-7 px-2.5 sm:px-3 rounded-full font-['JetBrains_Mono'] text-[10.5px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                        active
                          ? "bg-white text-[#121317] border-white font-semibold"
                          : "bg-white/5 text-[#A1A6B3] border-white/10 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      <span>{sc.code}</span>
                      <span className="hidden md:inline">{sc.shortLabel}</span>
                      {active && isAutoPlaying && (
                        <motion.span
                          key={`reel-prog-${sc.code}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 5.6, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#CD5E33]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleAutoPlay();
                  }}
                  aria-label={isAutoPlaying ? "Pause showreel" : "Play showreel"}
                  className="h-8 px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[10.5px] font-['JetBrains_Mono'] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause size={11} className="text-emerald-400" />
                      <span className="hidden sm:inline">REEL LIVE</span>
                    </>
                  ) : (
                    <>
                      <Play size={11} className="text-[#F4A282]" />
                      <span className="hidden sm:inline">PAUSED</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsModalOpen(true);
                  }}
                  aria-label="Inspect live production system"
                  className="h-8 px-3.5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles size={12} />
                  <span>Inspect</span>
                </button>
              </div>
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
                <span>Inspect {activeScene.shortLabel}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Live Showreel Deep-Inspect Modal */}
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
              role="dialog"
              aria-modal="true"
              aria-label={activeScene.modalHeadline}
              className="relative w-full max-w-4xl bg-[#121317] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.165, 0.84, 0.44, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="font-['JetBrains_Mono'] text-xs text-[#A1A6B3]">
                  ARCH // SCENE {activeScene.code} · {activeScene.label.toUpperCase()}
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
                    src={activeScene.modalImage}
                    alt={activeScene.modalHeadline}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium text-white">
                      {activeScene.modalHeadline}
                    </h3>
                    <p className="text-sm text-[#A1A6B3] mt-1">
                      {activeScene.modalMetric}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      to={activeScene.routeHref}
                      onClick={() => setIsModalOpen(false)}
                      className="px-5 py-2.5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center gap-2"
                    >
                      <span>{activeScene.routeLabel}</span>
                      <ArrowRight size={14} />
                    </Link>
                    <a
                      href={getWhatsAppHref(activeScene.label)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium inline-flex items-center gap-2"
                    >
                      <WhatsAppIcon size={15} />
                      <span>Ask Team</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(false);
                        document.getElementById("proof")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/15 text-[#A1A6B3] hover:text-white text-xs font-medium inline-flex items-center gap-1.5"
                    >
                      <span>Screen tour</span>
                      <ArrowDown size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
