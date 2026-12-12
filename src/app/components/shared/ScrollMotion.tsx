import { ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function useIsCompactMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

function gpuTranslateYTemplate({ y }: { y?: number | string }) {
  if (y === undefined || y === 0 || y === "0px" || y === "0%") {
    return "none";
  }
  const yVal = typeof y === "number" ? `${y}px` : y;
  return `translate3d(0, ${yVal}, 0)`;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsCompactMobile();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const effectiveY = isMobile ? Math.min(y, 16) : y;
  const effectiveDuration = isMobile ? 0.45 : 0.62;
  const effectiveDelay = isMobile ? Math.min(delay, 0.12) : delay;

  return (
    <motion.div
      initial={{ opacity: 0, y: effectiveY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: isMobile ? 0.06 : 0.12,
        margin: isMobile ? "0px 0px -20px 0px" : "0px 0px -36px 0px",
      }}
      transition={{ duration: effectiveDuration, delay: effectiveDelay, ease: EASE_OUT }}
      transformTemplate={gpuTranslateYTemplate}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollStaggerGroup({
  children,
  className = "",
  stagger = 0.075,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsCompactMobile();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const effectiveStagger = isMobile ? Math.min(stagger * 0.65, 0.05) : stagger;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: isMobile ? 0.05 : 0.12,
        margin: isMobile ? "0px 0px -16px 0px" : "0px 0px -32px 0px",
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: effectiveStagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollStaggerItem({
  children,
  className = "",
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsCompactMobile();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const effectiveY = isMobile ? Math.min(y, 14) : y;
  const effectiveDuration = isMobile ? 0.42 : 0.55;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: effectiveY },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: effectiveDuration, ease: EASE_OUT },
        },
      }}
      transformTemplate={gpuTranslateYTemplate}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxMediaStage({
  src,
  alt,
  className = "",
  children,
  aspectClass = "aspect-[4/3] sm:aspect-[16/10]",
  dark = false,
  framed = false,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  aspectClass?: string;
  dark?: boolean;
  framed?: boolean;
  priority?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsCompactMobile();
  const [isLoaded, setIsLoaded] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const resolvedSrc =
    retryCount === 0
      ? src
      : `${src}${src.includes("?") ? "&" : "?"}r=${retryCount}`;

  useEffect(() => {
    setHasError(false);
    setRetryCount(0);
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  // Ensure cached/preloaded images never stay stuck at opacity-0 when parent switches from display:none -> visible
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0 && !isLoaded) {
      setIsLoaded(true);
      setHasError(false);
    }
  });

  // Auto-recover if the user's connection drops and comes back online
  useEffect(() => {
    if (!hasError) return;
    const onOnline = () => {
      setHasError(false);
      setRetryCount((c) => c + 1);
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [hasError]);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleImgRef = (node: HTMLImageElement | null) => {
    imgRef.current = node;
    if (node && node.complete && node.naturalWidth > 0) {
      setIsLoaded(true);
      setHasError(false);
    }
  };

  const handleImgError = () => {
    if (retryCount < 3) {
      const delay = retryCount === 0 ? 500 : retryCount === 1 ? 1400 : 2800;
      retryTimerRef.current = window.setTimeout(() => {
        setRetryCount((c) => c + 1);
      }, delay);
      return;
    }
    setHasError(true);
    setIsLoaded(false);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const outerScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.97, 1, 0.99]);
  const innerY = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? [-5, 5] : [-10, 10]
  );

  return (
    <motion.div
      ref={containerRef}
      style={reduceMotion || framed || isMobile ? undefined : { scale: outerScale }}
      className={`relative w-full max-w-full overflow-hidden ${
        framed
          ? ""
          : `rounded-[22px] sm:rounded-[28px] md:rounded-[32px] border ${
              dark
                ? "border-white/10 shadow-[0_24px_60px_rgba(6,10,22,0.45)]"
                : "border-[rgba(18,19,23,0.08)] shadow-[0_18px_48px_rgba(18,19,23,0.07)]"
            }`
      } ${dark ? "bg-[#0B0D14]" : "bg-[#FAF6F3]"} ${aspectClass} ${className}`}
    >
      {/* Warm studio skeleton shimmer until image finishes decoding (0.00 CLS) */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className={`arch-media-shimmer z-[1] ${
            dark
              ? "arch-media-shimmer-dark bg-gradient-to-br from-[#0B0D14] via-[#131722] to-[#0B0D14]"
              : "bg-gradient-to-br from-[#FAF6F3] via-[#F3ECE6] to-[#EAE2DA]"
          }`}
        />
      )}

      {/* Subtle architectural fallback surface only if offline after 3 automatic retries */}
      {hasError && (
        <div
          className={`absolute inset-0 z-[2] flex flex-col items-center justify-center gap-2 px-4 text-center ${
            dark ? "bg-[#0B0D14] text-white/60" : "bg-[#FAF6F3] text-[#121317]/60"
          }`}
        >
          <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.16em]">
            {alt}
          </span>
        </div>
      )}

      <div className="w-full h-full arch-media-zoom">
        <motion.img
          ref={handleImgRef}
          src={resolvedSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onLoad={() => {
            setIsLoaded(true);
            setHasError(false);
          }}
          onError={handleImgError}
          style={reduceMotion ? undefined : { y: innerY, scale: 1.04 }}
          className={`w-full h-full object-cover object-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isLoaded && !hasError ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
      <span className="arch-bento-sheen" aria-hidden="true" />
      {children}
    </motion.div>
  );
}

export function ScrollTypedStatement({
  text,
  eyebrow,
  accentHex = "#CD5E33",
  className = "",
}: {
  text: string;
  eyebrow?: string;
  accentHex?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(reduceMotion ? text.length : 0);
  const [done, setDone] = useState(Boolean(reduceMotion));

  useEffect(() => {
    if (reduceMotion) {
      setCount(text.length);
      setDone(true);
      return;
    }
    if (!inView || count >= text.length) return;

    const timer = window.setInterval(() => {
      setCount((c) => {
        if (c + 1 >= text.length) {
          window.clearInterval(timer);
          setDone(true);
          return text.length;
        }
        return c + 1;
      });
    }, 20);

    return () => window.clearInterval(timer);
  }, [inView, reduceMotion, text, count]);

  return (
    <section
      ref={ref}
      className={`py-14 sm:py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.06)] ${className}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {eyebrow && (
          <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
            <span className="w-5 h-px" style={{ backgroundColor: accentHex }} aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
        )}
        {/* Grid overlay sizer locks exact multi-line height on 320px-1440px from frame 0 (0.00 CLS) */}
        <h2
          className="arch-display-lg text-[#121317] max-w-4xl grid"
          aria-label={text}
        >
          <span
            aria-hidden="true"
            className="invisible pointer-events-none select-none [grid-area:1/1]"
          >
            {text}
          </span>
          <span className="[grid-area:1/1]">
            <span>{text.slice(0, count)}</span>
            {!reduceMotion && (
              <span
                className="inline-block w-[3px] h-[0.86em] ml-1.5 align-[-0.08em] rounded-full transition-opacity duration-500"
                style={{
                  background: `linear-gradient(180deg, ${accentHex}, #2563EB)`,
                  opacity: done ? 0 : 1,
                }}
                aria-hidden="true"
              />
            )}
          </span>
        </h2>
      </div>
    </section>
  );
}
