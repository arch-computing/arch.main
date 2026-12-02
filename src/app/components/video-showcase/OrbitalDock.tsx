import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  motion,
  MotionValue,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRightToLine,
  Box,
  Braces,
  CheckCircle2,
  Code2,
  Copy,
  Film,
  GitBranch,
  GitCommit,
  Grip,
  PenTool,
  RotateCcw,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const DOCK_ICONS: Array<{
  Icon: LucideIcon;
  label: string;
  accent: string;
  href: string;
}> = [
  { Icon: PenTool, label: "Design Systems", accent: "#BE3B6E", href: "/services/design/design-systems" },
  { Icon: CheckCircle2, label: "QA Verification", accent: "#0F9D76", href: "/demos/academic-control-room" },
  { Icon: Box, label: "Software Modules", accent: "#CD5E33", href: "/services/software-development" },
  { Icon: RotateCcw, label: "Offline Sync", accent: "#1D63DC", href: "/services/software-development/custom-saas" },
  { Icon: Grip, label: "Relational Schemas", accent: "#0F766E", href: "/services/database" },
  { Icon: ArrowRightToLine, label: "MoMo & API Rails", accent: "#14B8A6", href: "/demos/commerce-pos-momo" },
  { Icon: Sparkles, label: "Aura AI (Beta)", accent: "#5B4CE6", href: "/services/aura-ai" },
  { Icon: Film, label: "Ads & Motion Studio", accent: "#D95B26", href: "/services/design/ads-motion-content" },
  { Icon: GitCommit, label: "Milestones", accent: "#CD5E33", href: "/resources/guides" },
  { Icon: Code2, label: "React & TypeScript", accent: "#0F766E", href: "/services/web" },
  { Icon: TerminalSquare, label: "Automation", accent: "#5B4CE6", href: "/services/aura-ai/agentic-workflows" },
  { Icon: Copy, label: "PDF Engine", accent: "#2563EB", href: "/resources/case-studies" },
  { Icon: GitBranch, label: "Source Handover", accent: "#059669", href: "/about" },
  { Icon: Braces, label: "Design Tokens", accent: "#BE3B6E", href: "/services/design" },
];

const CENTER_INDEX = (DOCK_ICONS.length - 1) / 2;

const DockIcon = ({
  Icon,
  label,
  accent,
  href,
  index,
  isHighlight,
  reduceMotion,
  scrollYProgress,
}: {
  Icon: LucideIcon;
  label: string;
  accent: string;
  href: string;
  index: number;
  isHighlight: boolean;
  reduceMotion: boolean | null;
  scrollYProgress: MotionValue<number>;
}) => {
  const navigate = useNavigate();
  const staticWaveY = Math.round(Math.sin(index * 0.58) * 26);
  const y = useMotionValue(staticWaveY);
  const xShift = useMotionValue(0);
  const rotate = useMotionValue(Math.cos(index * 0.58) * 3);
  const [hovered, setHovered] = useState(false);

  // Normalized distance from ribbon center (0 at center, 1 at far left/right edges)
  const distNorm = Math.min(1, Math.abs(index - CENTER_INDEX) / CENTER_INDEX);

  // Bilateral scroll-reactive reveal/hide: outer medallions on BOTH left & right
  // smoothly expand into view toward viewport center and gently fold away toward scroll edges.
  const minEdgeOpacity = Math.max(0.18, 1 - distNorm * 0.82);
  const minEdgeScale = Math.max(0.66, 1 - distNorm * 0.34);

  const edgeOpacity = useTransform(
    scrollYProgress,
    [0.04, 0.28, 0.72, 0.96],
    reduceMotion ? [1, 1, 1, 1] : [minEdgeOpacity, 1, 1, minEdgeOpacity]
  );

  const edgeScale = useTransform(
    scrollYProgress,
    [0.04, 0.28, 0.72, 0.96],
    reduceMotion ? [1, 1, 1, 1] : [minEdgeScale, 1, 1, minEdgeScale]
  );

  // Gentle caterpillar wave motion with scroll phase continuity
  useAnimationFrame((t) => {
    if (reduceMotion) {
      y.set(staticWaveY);
      xShift.set(0);
      rotate.set(0);
      return;
    }
    const scrollPhase = scrollYProgress.get() * Math.PI * 2.4;
    const phase = t * 0.00135 + index * 0.58 + scrollPhase;
    y.set(Math.sin(phase) * 30);
    xShift.set(Math.cos(phase * 0.9) * 3.5);
    rotate.set(Math.cos(phase * 0.85) * 3.5);
  });

  return (
    <motion.li
      style={{
        y,
        x: xShift,
        rotate,
        opacity: edgeOpacity,
        scale: edgeScale,
        borderColor: hovered && !isHighlight ? accent : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(href)}
      whileHover={
        reduceMotion
          ? { scale: 1.06 }
          : {
              scale: 1.15,
              rotate: [-3, 3, 0],
              transition: { type: "spring", stiffness: 280, damping: 18 },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
      className={`group relative flex items-center justify-center rounded-full mx-2 sm:mx-3 border min-w-[68px] min-h-[68px] w-[68px] h-[68px] sm:min-w-[84px] sm:min-h-[84px] sm:w-[84px] sm:h-[84px] backdrop-blur-sm transition-colors duration-300 cursor-pointer ${
        isHighlight
          ? "bg-[#121317] text-white border-[#121317] shadow-[0_18px_40px_rgba(18,19,23,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "bg-white/95 border-[rgba(18,19,23,0.09)] text-[#45474D] shadow-[0_10px_30px_rgba(18,19,23,0.07),inset_0_1px_0_rgba(255,255,255,0.95)]"
      }`}
      title={label}
    >
      <Icon
        size={isHighlight ? 28 : 26}
        strokeWidth={1.55}
        style={{ color: isHighlight ? "#FFFFFF" : hovered ? accent : undefined }}
        className="transition-colors duration-200"
        aria-hidden="true"
      />
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10px] shadow-sm z-20">
        {label}
      </span>
    </motion.li>
  );
};

export const OrbitalDock = () => {
  const dockRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: dockRef,
    offset: ["start end", "end start"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const driftX = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.8 });

  return (
    <section
      ref={dockRef}
      className="orbital-dock w-full overflow-hidden py-12 md:py-20 bg-white relative flex flex-col items-center justify-center"
      aria-label="Engineering capabilities wave section"
    >
      <div className="hidden sm:block absolute inset-y-0 left-0 w-24 md:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute inset-y-0 right-0 w-24 md:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      <div className="w-full overflow-x-auto hide-scrollbar sm:overflow-visible flex justify-center py-6">
        <motion.ul
          aria-label="Engineering capabilities ribbon"
          style={{
            x: reduceMotion ? 0 : driftX,
            margin: 0,
            padding: 0,
            display: "flex",
            listStyle: "none",
            width: "max-content",
          }}
        >
          {DOCK_ICONS.map(({ Icon, label, accent, href }, idx) => (
            <DockIcon
              key={label}
              Icon={Icon}
              label={label}
              accent={accent}
              href={href}
              index={idx}
              isHighlight={label === "Ads & Motion Studio" || label === "Software Modules"}
              reduceMotion={reduceMotion}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
};
