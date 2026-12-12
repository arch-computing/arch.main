import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import "./InteractiveFeatureCards.css";

export function useMobileSnapCarousel(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || count <= 1) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < children.length; i++) {
      const childCenter = children[i].offsetLeft + children[i].offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setActiveIndex(closest);
  }, [count]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(el.children.length - 1, idx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (!child) return;
    const targetLeft = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    setActiveIndex(clamped);
  }, []);

  return { trackRef, activeIndex, onScroll, scrollToIndex };
}

export function MobileSnapDots({
  count,
  activeIndex,
  onSelect,
  accentHex = "#B54D25",
  label = "Carousel navigation",
  breakpointClass = "md:hidden",
  dark = false,
}: {
  count: number;
  activeIndex: number;
  onSelect: (idx: number) => void;
  accentHex?: string;
  label?: string;
  breakpointClass?: string;
  dark?: boolean;
}) {
  if (count <= 1) return null;

  if (count > 5) {
    const progressPct = ((activeIndex + 1) / count) * 100;
    return (
      <div
        className={`mt-2.5 flex items-center justify-between gap-2.5 ${breakpointClass}`}
        role="group"
        aria-label={label}
      >
        <button
          type="button"
          aria-label="Previous item"
          disabled={activeIndex <= 0}
          onClick={() => onSelect(Math.max(0, activeIndex - 1))}
          className={`min-w-[44px] min-h-[44px] rounded-full border inline-flex items-center justify-center active:scale-[0.95] disabled:opacity-35 transition-all ${
            dark
              ? "bg-white/10 border-white/15 text-white"
              : "bg-white border-[rgba(18,19,23,0.12)] text-[#121317]"
          }`}
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex-1 flex items-center gap-3 min-w-0">
          <div
            className={`flex-1 h-1.5 rounded-full overflow-hidden ${
              dark ? "bg-white/15" : "bg-[rgba(18,19,23,0.1)]"
            }`}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: accentHex }}
            />
          </div>
          <span
            className={`font-['JetBrains_Mono'] text-[11px] tabular-nums shrink-0 ${
              dark ? "text-white/70" : "text-[#6B7280]"
            }`}
          >
            {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          aria-label="Next item"
          disabled={activeIndex >= count - 1}
          onClick={() => onSelect(Math.min(count - 1, activeIndex + 1))}
          className={`min-w-[44px] min-h-[44px] rounded-full border inline-flex items-center justify-center active:scale-[0.95] disabled:opacity-35 transition-all ${
            dark
              ? "bg-white/10 border-white/15 text-white"
              : "bg-white border-[rgba(18,19,23,0.12)] text-[#121317]"
          }`}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`mt-1.5 flex items-center justify-between gap-2 ${breakpointClass}`}
      role="group"
      aria-label={label}
    >
      <div className="flex items-center -ml-2">
        {Array.from({ length: count }).map((_, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Show card ${idx + 1} of ${count}`}
              aria-current={active ? "true" : undefined}
              onClick={() => onSelect(idx)}
              className="min-w-[44px] min-h-[44px] px-1 inline-flex items-center justify-center active:scale-[0.95] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] rounded-full"
            >
              <span
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: active ? "22px" : "6px",
                  backgroundColor: active
                    ? accentHex
                    : dark
                      ? "rgba(255,255,255,0.25)"
                      : "rgba(18,19,23,0.18)",
                }}
              />
            </button>
          );
        })}
      </div>
      <span
        className={`font-['JetBrains_Mono'] text-[10.5px] tabular-nums shrink-0 ${
          dark ? "text-white/65" : "text-[#6B7280]"
        }`}
      >
        {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}

export type FeatureArtworkPattern =
  | "viewport-grid"
  | "token-prism"
  | "motion-wave"
  | "node-mesh";

export interface InteractiveFeatureCardItem {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentHex: string;
  spotlightRgba?: string;
  bgStart?: string;
  bgEnd?: string;
  pattern?: FeatureArtworkPattern;
  metaLabel?: string;
}

function CardPatternBackdrop({
  pattern = "viewport-grid",
  accentHex,
}: {
  pattern?: FeatureArtworkPattern;
  accentHex: string;
}) {
  if (pattern === "token-prism") {
    return (
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full object-cover opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <rect x="28" y="24" width="144" height="96" rx="14" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        <rect x="110" y="54" width="148" height="98" rx="14" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.2" />
        <rect x="190" y="84" width="136" height="92" rx="14" stroke="#ffffff" strokeOpacity="0.18" strokeDasharray="4 4" strokeWidth="1" />
        <circle cx="132" cy="76" r="5" fill={accentHex} fillOpacity="0.8" />
        <circle cx="150" cy="76" r="5" fill="#ffffff" fillOpacity="0.45" />
      </svg>
    );
  }

  if (pattern === "motion-wave") {
    return (
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full object-cover opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-20 140 C 60 60, 140 190, 220 96 C 275 34, 330 110, 380 72"
          stroke={accentHex}
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path
          d="M-20 170 C 80 96, 160 210, 250 124 C 300 74, 345 130, 380 100"
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="220" cy="96" r="5" fill={accentHex} />
        <circle cx="220" cy="96" r="14" stroke={accentHex} strokeOpacity="0.32" />
      </svg>
    );
  }

  if (pattern === "node-mesh") {
    return (
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full object-cover opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="80" cy="110" r="24" stroke="#ffffff" strokeOpacity="0.16" />
        <circle cx="185" cy="54" r="22" stroke={accentHex} strokeOpacity="0.45" />
        <circle cx="285" cy="112" r="26" stroke="#ffffff" strokeOpacity="0.2" />
        <path
          d="M102 98 L164 62 M206 62 L262 98 M102 122 L260 122"
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeDasharray="4 4"
        />
        <circle cx="185" cy="54" r="4" fill={accentHex} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-full object-cover opacity-50"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="archDarkGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="360" height="220" fill="url(#archDarkGrid)" />
      <rect x="44" y="34" width="122" height="72" rx="12" stroke="#ffffff" strokeOpacity="0.2" />
      <rect x="184" y="54" width="132" height="86" rx="12" stroke={accentHex} strokeOpacity="0.5" />
    </svg>
  );
}

export function InteractiveFeatureCards({
  eyebrow,
  title,
  subtitle,
  cards,
  surface = "white",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  cards: InteractiveFeatureCardItem[];
  surface?: "white" | "whisper";
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [autoActiveIdx, setAutoActiveIdx] = useState(0);
  const [pointerInside, setPointerInside] = useState(false);
  const { trackRef, activeIndex, onScroll, scrollToIndex } = useMobileSnapCarousel(cards.length);

  const { hoverHandlers } = useAutoShowcase({
    containerRef: sectionRef,
    firstDelayMs: 1800,
    intervalMs: 4400,
    enabled: cards.length > 1,
    onTick: () => {
      setAutoActiveIdx((prev) => (prev + 1) % cards.length);
    },
  });

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    el.style.setProperty("--mouse-x", `${xPct.toFixed(2)}%`);
    el.style.setProperty("--mouse-y", `${yPct.toFixed(2)}%`);
    el.style.setProperty("--dx", dx.toFixed(3));
    el.style.setProperty("--dy", dy.toFixed(3));
    el.style.setProperty("--rx", `${(-dy * 4.2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(dx * 4.2).toFixed(2)}deg`);
    el.style.setProperty("--hover-alpha", "1");
  };

  const handlePointerLeave = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--dx", "0");
    el.style.setProperty("--dy", "0");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--hover-alpha", "0");
  };

  return (
    <section
      ref={sectionRef}
      className={`py-12 md:py-24 overflow-x-clip border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl mb-7 md:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-2.5 md:mb-3">
            <span className="w-5 h-px bg-[#B54D25]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-[clamp(1.6rem,5.8vw,2.625rem)] md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-2.5 md:mb-3 break-words">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[15px] md:text-[17px] text-[#45474D] leading-[1.6]">{subtitle}</p>
          )}
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          className="arch-feature-cards-grid"
          onMouseEnter={() => {
            setPointerInside(true);
            hoverHandlers.onMouseEnter();
          }}
          onMouseLeave={() => {
            setPointerInside(false);
            hoverHandlers.onMouseLeave();
          }}
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const isAutoActive = !pointerInside && autoActiveIdx === idx;
            const customVars = {
              "--card-accent": card.accentHex,
              "--card-spotlight-color": card.spotlightRgba ?? `${card.accentHex}38`,
              "--card-bg-start": card.bgStart ?? "#0D101B",
              "--card-bg-end": card.bgEnd ?? "#171C2E",
              "--card-border-base": `${card.accentHex}38`,
              "--card-badge-bg": "rgba(18, 22, 36, 0.78)",
              "--card-badge-border": `${card.accentHex}55`,
              "--card-icon-color": "#F8FAFC",
            } as CSSProperties;

            return (
              <motion.article
                key={card.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.06, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-auto-active={isAutoActive ? "true" : undefined}
                style={customVars}
                onMouseMove={handlePointerMove}
                onMouseLeave={handlePointerLeave}
                className="arch-interactive-card active:scale-[0.98]"
              >
                {/* Layered Architectural Geometry Backdrop */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <CardPatternBackdrop pattern={card.pattern} accentHex={card.accentHex} />
                </div>

                {/* Specular Pointer Spotlight & Scrim */}
                <div className="arch-interactive-card__spotlight" />
                <div className="arch-interactive-card__scrim" />
                <div className="arch-interactive-card__border-glow" />

                {/* Counter-Parallax Icon Stage */}
                <div className="arch-interactive-card__icon-stage">
                  <div className="arch-interactive-card__icon-badge">
                    <span className="arch-interactive-card__icon-ring" aria-hidden="true" />
                    <Icon size={26} strokeWidth={1.65} aria-hidden="true" />
                  </div>

                  {card.metaLabel && (
                    <span className="font-['JetBrains_Mono'] text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/85">
                      {card.metaLabel}
                    </span>
                  )}

                  <div className="arch-interactive-card__watermark" aria-hidden="true">
                    <Icon size={112} strokeWidth={1} />
                  </div>
                </div>

                {/* Typography Body */}
                <div className="relative z-[5] mt-auto pt-4 sm:pt-6">
                  <div
                    className="font-['JetBrains_Mono'] text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.15em] mb-1.5 sm:mb-2"
                    style={{ color: card.accentHex }}
                  >
                    {card.eyebrow}
                  </div>
                  <h3 className="text-[19px] sm:text-[22px] font-medium tracking-[-0.015em] leading-[1.26] text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] sm:text-[14.5px] leading-[1.58] text-slate-300/90">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <MobileSnapDots
          count={cards.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          accentHex={cards[0]?.accentHex ?? "#B54D25"}
          label="Feature pillars carousel"
        />
      </div>
    </section>
  );
}
