import { useRef, useState } from "react";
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
  CheckCircle2,
  Box,
  RotateCcw,
  Grip,
  ArrowRightToLine,
  Sparkles,
  GitCommit,
  Code2,
  TerminalSquare,
  Copy,
  GitBranch,
  Braces,
  PenTool,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const DOCK_ICONS: Array<{ Icon: LucideIcon; label: string; accent: string }> = [
  { Icon: PenTool, label: "Design Systems", accent: "#BE185D" },
  { Icon: CheckCircle2, label: "QA Verification", accent: "#0F9D76" },
  { Icon: Box, label: "Modules", accent: "#CD5E33" },
  { Icon: RotateCcw, label: "Offline Sync", accent: "#2563EB" },
  { Icon: Grip, label: "Structured Data", accent: "#0F766E" },
  { Icon: ArrowRightToLine, label: "API Pipelines", accent: "#CD5E33" },
  { Icon: Sparkles, label: "Aura AI (Beta)", accent: "#5B4CE6" },
  { Icon: GitCommit, label: "Milestones", accent: "#CD5E33" },
  { Icon: Code2, label: "React & TypeScript", accent: "#0F766E" },
  { Icon: TerminalSquare, label: "Automation", accent: "#5B4CE6" },
  { Icon: Copy, label: "PDF Generation", accent: "#2563EB" },
  { Icon: GitBranch, label: "Source Handover", accent: "#059669" },
  { Icon: Braces, label: "Schemas", accent: "#334155" },
];

const DockIcon = ({
  Icon,
  label,
  accent,
  index,
  isActive,
  reduceMotion,
  scrollYProgress,
}: {
  Icon: LucideIcon;
  label: string;
  accent: string;
  index: number;
  isActive: boolean;
  reduceMotion: boolean | null;
  scrollYProgress: MotionValue<number>;
}) => {
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  // Combine smooth wave cycle + scroll-linked phase progression (pure GPU transform)
  useAnimationFrame((t) => {
    if (reduceMotion) return;
    const scrollPhase = scrollYProgress.get() * Math.PI * 2.2;
    const phase = t * 0.00085 + index * 0.62 + scrollPhase;
    y.set(Math.sin(phase) * 30);
    rotate.set(Math.cos(phase * 0.85) * 4.5);
  });

  return (
    <motion.li
      style={{
        y: reduceMotion ? 0 : y,
        rotate: reduceMotion ? 0 : rotate,
        borderColor: hovered && !isActive ? accent : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={
        reduceMotion
          ? undefined
          : {
              scale: 1.14,
              rotate: [-4, 4, 0],
              transition: { type: "spring", stiffness: 320, damping: 18 },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      className={`group relative flex items-center justify-center rounded-full mx-2 sm:mx-2.5 border min-w-[60px] min-h-[60px] w-[60px] h-[60px] sm:min-w-[74px] sm:min-h-[74px] sm:w-[74px] sm:h-[74px] backdrop-blur-sm transition-colors duration-300 cursor-pointer ${
        isActive
          ? "bg-[#121317] text-white border-[#121317] shadow-[0_14px_34px_rgba(18,19,23,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "bg-white/95 border-[rgba(18,19,23,0.09)] text-[#45474D] shadow-[0_8px_26px_rgba(18,19,23,0.06),inset_0_1px_0_rgba(255,255,255,0.95)]"
      }`}
      title={label}
    >
      <Icon
        size={isActive ? 25 : 22}
        strokeWidth={1.65}
        style={{ color: isActive ? "#FFFFFF" : hovered ? accent : undefined }}
        className="transition-colors duration-200"
        aria-hidden="true"
      />
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[10px] shadow-sm">
        {label}
      </span>
    </motion.li>
  );
};

export const OrbitalDock = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: dockRef,
    offset: ["start end", "end start"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const driftX = useSpring(rawX, { stiffness: 65, damping: 20, mass: 0.8 });

  return (
    <div
      className="orbital-dock w-full overflow-hidden py-16 md:py-20 relative flex justify-center"
      aria-label="Engineering capabilities ribbon"
      ref={dockRef}
    >
      <div className="hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <motion.ul
        style={{
          x: reduceMotion ? 0 : driftX,
          margin: 0,
          padding: 0,
          display: "flex",
          listStyle: "none",
          width: "max-content",
        }}
      >
        {DOCK_ICONS.map(({ Icon, label, accent }, idx) => (
          <DockIcon
            key={label}
            Icon={Icon}
            label={label}
            accent={accent}
            index={idx}
            isActive={label === "Aura AI (Beta)"}
            reduceMotion={reduceMotion}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </motion.ul>
    </div>
  );
};
