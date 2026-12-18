import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check } from "lucide-react";
import { useAutoShowcase } from "../hooks/useAutoShowcase";
import { BRAND_MARK_ON_DARK } from "../brand";
import { AirtelMoneyIcon, MtnMomoIcon } from "./shared/ChannelBrandIcons";
import { StageWaves } from "./video-showcase/StageWaves";
// @ts-ignore - allow side-effect CSS import in TS
import "./VideoShowcase.css";

const SCENE_MS = 7200;

interface LiveRow {
  text: string;
  meta?: string;
}

interface StageScene {
  id: string;
  label: string;
  /** "logo" = mark + waves; "video" = full-bleed footage; "window" = framed product screen */
  kind: "logo" | "video" | "window";
  eyebrow?: string;
  title?: string;
  body?: string;
  video?: string;
  poster?: string;
  image?: string;
  imageAlt?: string;
  card?: { title: string; rows: LiveRow[]; result: string };
  chip?: { text: string; delay: number };
  channelIcons?: boolean;
}

const SCENES: StageScene[] = [
  { id: "arch-emblem", label: "Arch Computing", kind: "logo" },
  {
    id: "smart-report-engine",
    label: "Smart Report Engine v2",
    kind: "window",
    eyebrow: "SMART REPORT ENGINE V2",
    title: "Report cards that print themselves.",
    body: "Offline marks entry, moderation and bilingual English / Arabic A4 report cards for 207 learners.",
    image: "/images/showcase/control-room.jpg",
    imageAlt: "Smart Report Engine control room interface",
    card: {
      title: "Term 3 · Report cards",
      rows: [
        { text: "Marks entered", meta: "19 cohorts" },
        { text: "Moderation signed off", meta: "Head of studies" },
        { text: "A4 bilingual PDFs", meta: "207 / 207" },
      ],
      result: "Ready to print",
    },
    chip: { text: "Synced · works offline", delay: 3.2 },
  },
  {
    id: "commerce-momo",
    label: "Web & MoMo Commerce",
    kind: "window",
    eyebrow: "WEB & MOMO COMMERCE",
    title: "Checkout built for how Uganda pays.",
    body: "Mobile storefronts with MTN MoMo, Airtel Money and card — webhook-verified, stock-locked, escrowed.",
    image: "/assets/arch/demos/commerce-hero.jpg",
    imageAlt: "Arch Commerce storefront and checkout terminal",
    card: {
      title: "Checkout · UGX 135,000",
      rows: [
        { text: "Basket locked", meta: "3 items" },
        { text: "MoMo prompt sent", meta: "Awaiting PIN" },
        { text: "Webhook verified", meta: "HMAC · 200 OK" },
      ],
      result: "Settled · receipt sent",
    },
    channelIcons: true,
    chip: { text: "UGX 135,000 settled", delay: 3.4 },
  },
  {
    id: "workshop",
    label: "Eddy Motors Workshop",
    kind: "video",
    eyebrow: "EDDY MOTORS · WANTONI, MUKONO",
    title: "From warning light to work order.",
    body: "OBD2 findings, driver approval, parts reservation and rescue dispatch — one connected workflow.",
    video: "/assets/arch/stage/stage-workshop.mp4",
    poster: "/assets/arch/stage/stage-workshop-poster.jpg",
    card: {
      title: "Job EM-2041 · Wantoni",
      rows: [
        { text: "OBD2 scan", meta: "P0300 misfire" },
        { text: "Driver approved estimate", meta: "UGX 480,000" },
        { text: "Parts reserved at workshop" },
      ],
      result: "Mechanic dispatched",
    },
  },
  {
    id: "ads-studio",
    label: "Ads & Content Studio",
    kind: "video",
    eyebrow: "ADS, MOTION & CONTENT",
    title: "Campaigns, cut and managed for you.",
    body: "Launch films, 9:16 reels and static sets — scripted, edited, branded and published by one studio.",
    video: "/assets/arch/stage/stage-ads-studio.mp4",
    poster: "/assets/arch/stage/stage-ads-studio-poster.jpg",
    card: {
      title: "Campaign · Launch week",
      rows: [
        { text: "Launch film 16:9", meta: "Storyboard locked" },
        { text: "Paid social 9:16", meta: "3 cuts" },
        { text: "Static set ×12", meta: "Brand-checked" },
      ],
      result: "Scheduled to publish",
    },
  },
  {
    id: "aura-ai",
    label: "Arch Agent & Data Integrity",
    kind: "video",
    eyebrow: "ARCH AGENT",
    title: "AI that asks before it acts.",
    body: "WhatsApp intake grounded in read-only PostgreSQL views, with an operator sign-off before anything is sent.",
    video: "/assets/arch/stage/stage-aura-ai.mp4",
    poster: "/assets/arch/stage/stage-aura-ai-poster.jpg",
    card: {
      title: "Inbound · WhatsApp",
      rows: [
        { text: "Message received", meta: "Verified sender" },
        { text: "Grounded on RO_VIEW", meta: "Read only" },
        { text: "Draft reply prepared" },
      ],
      result: "Awaiting operator sign-off",
    },
  },
];

/** Live "product in use" card — rows tick in one by one every time the scene starts. */
function LiveCard({
  card,
  reduceMotion,
  icons,
}: {
  card: NonNullable<StageScene["card"]>;
  reduceMotion: boolean | null;
  icons?: boolean;
}) {
  const stepGap = reduceMotion ? 0 : 0.85;
  const startAt = reduceMotion ? 0 : 0.7;
  const total = card.rows.length;

  return (
    <div className="stage-card w-full max-w-[400px] rounded-xl sm:rounded-2xl border border-white/12 bg-[#17120F]/70 backdrop-blur-md p-3 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between gap-2.5 sm:gap-3 mb-2 sm:mb-3">
        <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F2B48A] truncate">
          {card.title}
        </span>
        {icons && (
          <span className="flex items-center gap-1.5 shrink-0">
            <MtnMomoIcon size={17} />
            <AirtelMoneyIcon size={17} />
          </span>
        )}
      </div>

      <div className="h-[3px] rounded-full bg-white/10 overflow-hidden mb-2 sm:mb-3.5">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#F2B48A] to-[#CD5E33]"
          initial={{ scaleX: reduceMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: reduceMotion ? 0 : stepGap * total,
            delay: startAt,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>

      <ul className="space-y-1.5 sm:space-y-2">
        {card.rows.map((row, i) => (
          <motion.li
            key={row.text}
            initial={reduceMotion ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: startAt + i * stepGap, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 sm:gap-2.5 text-[12px] sm:text-[13px] text-white"
          >
            <motion.span
              initial={reduceMotion ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: startAt + i * stepGap + 0.15, type: "spring", stiffness: 420, damping: 18 }}
              className="flex h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 items-center justify-center rounded-full bg-[#B54D25]"
            >
              <Check size={10} strokeWidth={3} className="text-white" />
            </motion.span>
            <span className="min-w-0 flex-1 truncate">{row.text}</span>
            {row.meta && (
              <span className="shrink-0 font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] text-[#C9BDB3]">{row.meta}</span>
            )}
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: startAt + total * stepGap + 0.1, duration: 0.45 }}
        className="mt-2 sm:mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#CD5E33]/18 border border-[#CD5E33]/45 px-2.5 sm:px-3 py-0.5 sm:py-1 font-['JetBrains_Mono'] text-[10px] sm:text-[11px] text-[#FFD9BF]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#F2B48A]" />
        {card.result}
      </motion.div>
    </div>
  );
}

function SceneVideo({
  src,
  poster,
  playing,
  reduceMotion,
}: {
  src: string;
  poster: string;
  playing: boolean;
  reduceMotion: boolean | null;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduceMotion) return;
    if (playing) {
      const p = v.play();
      if (p) p.catch(() => undefined);
    } else {
      v.pause();
    }
  }, [playing, reduceMotion]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-center"
      src={reduceMotion ? undefined : src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}

export const VideoShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    SCENES.forEach((s) => {
      const src = s.poster || s.image;
      if (!src) return;
      const img = new Image();
      img.src = src;
    });
  }, []);

  const { isInView, isAutoPlaying, pause } = useAutoShowcase({
    containerRef: stageContainerRef,
    firstDelayMs: 4200,
    intervalMs: SCENE_MS,
    onTick: () => setIndex((p) => (p + 1) % SCENES.length),
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.26, 0.74, 1],
    reduceMotion ? [1, 1, 1, 1] : [0.9, 1, 1, 0.93]
  );
  const scale = useSpring(rawScale, { stiffness: 65, damping: 24, mass: 0.95 });

  const rawRadius = useTransform(
    scrollYProgress,
    [0, 0.26, 0.74, 1],
    reduceMotion ? [30, 30, 30, 30] : [44, 30, 30, 42]
  );

  const scene = SCENES[index];
  const isLogo = scene.kind === "logo";
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const select = (i: number) => {
    pause();
    setIndex(i);
  };

  return (
    <section
      className="video-showcase-section"
      ref={sectionRef}
      aria-label="Arch Computing showreel"
    >
      <div className="video-showcase-inner">
        <motion.div
          ref={stageContainerRef}
          className="video-player-outer"
          style={{ scale, borderRadius: rawRadius }}
        >
          <div
            className="cinematic-stage"
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              const t = e.changedTouches[0];
              if (!start || !t) return;
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                select((index + (dx < 0 ? 1 : SCENES.length - 1)) % SCENES.length);
              }
            }}
          >
            <StageWaves
              focus={isLogo ? 1 : 0}
              intensity={isLogo ? 1 : scene.kind === "video" ? 0.28 : 0.45}
              active={isInView}
              reduceMotion={reduceMotion}
            />

            <AnimatePresence mode="wait" initial={false}>
              {/* ── Logo scene ─────────────────────────────── */}
              {isLogo && (
                <motion.div
                  key="scene-emblem"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-5 pb-10 sm:pb-0 text-center pointer-events-none select-none"
                >
                  <div className="stage-mark-glow" aria-hidden="true" />
                  <motion.img
                    src={BRAND_MARK_ON_DARK}
                    alt=""
                    decoding="async"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-[76px] w-[76px] sm:h-[136px] sm:w-[136px] drop-shadow-[0_10px_40px_rgba(205,94,51,0.35)]"
                  />
                  <motion.h3
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-3.5 sm:mt-6 text-[clamp(1.5rem,6vw,1.875rem)] sm:text-[44px] font-[450] tracking-[-0.03em] text-white"
                  >
                    Arch Computing
                  </motion.h3>
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-2 sm:mt-3 max-w-xl text-[13px] sm:text-base text-[#E8DDD3]"
                  >
                    Systems, databases, storefronts and Arch Agent — engineered to hand over clean.
                  </motion.p>
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.9 }}
                    className="relative mt-2 sm:mt-3 font-['JetBrains_Mono'] text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[#F2B48A]"
                  >
                    Mukono &amp; Kampala · 100% source &amp; design ownership
                  </motion.p>
                </motion.div>
              )}

              {/* ── Product scenes ─────────────────────────── */}
              {!isLogo && (
                <motion.div
                  key={`scene-${scene.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 z-[4]"
                >
                  {scene.kind === "video" && scene.video && scene.poster && (
                    <SceneVideo
                      src={scene.video}
                      poster={scene.poster}
                      playing={isInView}
                      reduceMotion={reduceMotion}
                    />
                  )}

                  {scene.kind === "window" && scene.image && (
                    <img
                      src={scene.image}
                      alt=""
                      decoding="async"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover opacity-40 md:hidden"
                    />
                  )}

                  {/* legibility scrim — warm ink, never a flat black box */}
                  <div className="stage-scrim" aria-hidden="true" />

                  <div className="relative z-[2] flex h-full w-full items-end md:items-center justify-between gap-6 lg:gap-12 px-4 sm:px-12 lg:px-[6%] pb-14 sm:pb-20 md:pb-16 pt-5 sm:pt-10">
                    <div
                      className={
                        scene.kind === "window"
                          ? "w-full md:w-[42%] max-w-[450px] shrink-0 space-y-2.5 sm:space-y-5"
                          : "w-full max-w-[460px] space-y-2.5 sm:space-y-5"
                      }
                    >
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-1.5 sm:space-y-3"
                      >
                        <p className="font-['JetBrains_Mono'] text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[#F2B48A]">
                          {scene.eyebrow}
                        </p>
                        <h3 className="text-[clamp(1.35rem,5.4vw,1.75rem)] sm:text-[40px] leading-[1.08] font-[450] tracking-[-0.03em] text-white">
                          {scene.title}
                        </h3>
                        <p className="text-[12.5px] sm:text-[15px] leading-[1.42] sm:leading-relaxed text-[#E3D8CE] line-clamp-2 sm:line-clamp-none">
                          {scene.body}
                        </p>
                      </motion.div>

                      {scene.card && (
                        <LiveCard card={scene.card} reduceMotion={reduceMotion} icons={scene.channelIcons} />
                      )}
                    </div>

                    {scene.kind === "window" && scene.image && (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: 32 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="hidden md:flex flex-1 items-center justify-end min-w-0"
                      >
                        <div className="stage-window">
                          <div className="stage-window-bar" aria-hidden="true">
                            <span /> <span /> <span />
                          </div>
                          <img
                            src={scene.image}
                            alt={scene.imageAlt}
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                          />
                          {scene.chip && (
                            <motion.span
                              initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ delay: reduceMotion ? 0 : scene.chip.delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#14110F]/92 px-3.5 py-2 font-['JetBrains_Mono'] text-xs text-white shadow-[0_14px_34px_rgba(0,0,0,0.4)]"
                            >
                              <Check size={13} className="text-[#F2B48A]" strokeWidth={3} />
                              {scene.chip.text}
                            </motion.span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scene ticks — 44x44px accessible touch hit areas wrapping sleek visual ticks */}
            <div
              className="stage-tabs-pill absolute bottom-1.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0 px-1 rounded-full"
              role="tablist"
              aria-label="Showreel scene selector"
            >
              {SCENES.map((sc, i) => {
                const active = i === index;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Preview scene ${sc.label}`}
                    onClick={() => select(i)}
                    className="group relative z-10 min-w-[46px] min-h-[46px] h-[46px] px-1 flex items-center justify-center cursor-pointer active:scale-[0.94] focus-visible:outline-none"
                  >
                    <span
                      className={`relative block h-1.5 rounded-full overflow-hidden transition-[width,background-color] duration-300 ${
                        active ? "w-7 sm:w-10 bg-white/30" : "w-2.5 bg-white/30 group-hover:bg-white/60"
                      }`}
                    >
                      {active && isAutoPlaying && isInView && (
                        <motion.span
                          key={`tick-${sc.id}-${index}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SCENE_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 origin-left bg-[#B54D25]"
                          aria-hidden="true"
                        />
                      )}
                      {active && (!isAutoPlaying || !isInView) && (
                        <span className="absolute inset-0 bg-[#B54D25]" aria-hidden="true" />
                      )}
                    </span>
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
