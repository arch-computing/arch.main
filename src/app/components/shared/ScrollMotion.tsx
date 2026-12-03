import { ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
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

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_OUT },
        },
      }}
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
}: {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  aspectClass?: string;
  dark?: boolean;
  framed?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const outerScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.97, 1, 0.99]);
  const innerY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <motion.div
      ref={containerRef}
      style={reduceMotion || framed ? undefined : { scale: outerScale }}
      className={`relative w-full max-w-full overflow-hidden ${
        framed
          ? ""
          : `rounded-[28px] md:rounded-[32px] border ${
              dark
                ? "border-white/10 shadow-[0_24px_60px_rgba(6,10,22,0.45)]"
                : "border-[rgba(18,19,23,0.08)] shadow-[0_18px_48px_rgba(18,19,23,0.07)]"
            }`
      } ${dark ? "bg-[#0B0D14]" : "bg-[#F8F9FC]"} ${aspectClass} ${className}`}
    >
      <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] will-change-transform">
        <motion.img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          style={reduceMotion ? undefined : { y: innerY, scale: 1.04 }}
          className="w-full h-full object-cover object-center will-change-transform"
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
  const inView = useInView(ref, { once: true, amount: 0.45 });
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
      className={`py-20 md:py-28 bg-white border-t border-[rgba(18,19,23,0.06)] ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {eyebrow && (
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-5 h-px" style={{ backgroundColor: accentHex }} aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
        )}
        <h2
          className="arch-display-lg text-[#121317] max-w-4xl min-h-[2.4em]"
          aria-label={text}
        >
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
        </h2>
      </div>
    </section>
  );
}
