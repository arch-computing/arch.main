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
  sceneIdx: number;
}> = [
  { Icon: PenTool, label: "Design Systems", accent: "#EC4899", sceneIdx: 5 },
  { Icon: CheckCircle2, label: "QA Verification", accent: "#0F9D76", sceneIdx: 0 },
  { Icon: Box, label: "Software Modules", accent: "#CD5E33", sceneIdx: 0 },
  { Icon: RotateCcw, label: "Offline Sync", accent: "#3B82F6", sceneIdx: 0 },
  { Icon: Grip, label: "Relational Schemas", accent: "#0F766E", sceneIdx: 4 },
  { Icon: ArrowRightToLine, label: "MoMo & API Rails", accent: "#14B8A6", sceneIdx: 1 },
  { Icon: Sparkles, label: "Aura AI (Beta)", accent: "#8B5CF6", sceneIdx: 2 },
  { Icon: Film, label: "Ads & Motion Studio", accent: "#F97316", sceneIdx: 3 },
  { Icon: GitCommit, label: "Milestones", accent: "#CD5E33", sceneIdx: 0 },
  { Icon: Code2, label: "React & TypeScript", accent: "#0F766E", sceneIdx: 1 },
  { Icon: TerminalSquare, label: "Automation", accent: "#8B5CF6", sceneIdx: 2 },
  { Icon: Copy, label: "PDF Engine", accent: "#3B82F6", sceneIdx: 0 },
  { Icon: GitBranch, label: "Source Handover", accent: "#059669", sceneIdx: 5 },
  { Icon: Braces, label: "Design Tokens", accent: "#EC4899", sceneIdx: 5 },
];

const DockIcon = ({
  Icon,
  label,
  accent,
  index,
  sceneIdx,
  isActive,
  reduceMotion,
  scrollYProgress,
  onSelectScene,
}: {
  Icon: LucideIcon;
  label: string;
  accent: string;
  index: number;
  sceneIdx: number;
  isActive: boolean;
  reduceMotion: boolean | null;
  scrollYProgress: MotionValue<number>;
  onSelectScene?: (idx: number) => void;
}) => {
  const staticWaveY = Math.round(Math.sin(index * 0.65) * 24);
  const y = useMotionValue(staticWaveY);
  const rotate = useMotionValue(Math.cos(index * 0.65) * 3);
  const [hovered, setHovered] = useState(false);

  // Continuous sinusoidal curve combined with scroll phase (kept visible statically under reducedMotion)
  useAnimationFrame((t) => {
    if (reduceMotion) {
      y.set(staticWaveY);
      rotate.set(0);
      return;
    }
    const scrollPhase = scrollYProgress.get() * Math.PI * 2.2;
    const phase = t * 0.001 + index * 0.65 + scrollPhase;
    y.set(Math.sin(phase) * 28);
    rotate.set(Math.cos(phase * 0.85) * 4.5);
  });

  return (
    <motion.li
      style={{
        y,
        rotate,
        borderColor: hovered && !isActive ? accent : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelectScene?.(sceneIdx)}
      whileHover={
        reduceMotion
          ? { scale: 1.06 }
          : {
              scale: 1.15,
              rotate: [-3.5, 3.5, 0],
              transition: { type: "spring", stiffness: 320, damping: 18 },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
      className={`group relative flex items-center justify-center rounded-full mx-2 sm:mx-2.5 border min-w-[58px] min-h-[58px] w-[58px] h-[58px] sm:min-w-[72px] sm:min-h-[72px] sm:w-[72px] sm:h-[72px] backdrop-blur-sm transition-colors duration-300 cursor-pointer ${
        isActive
          ? "bg-[#121317] text-white border-[#121317] shadow-[0_14px_34px_rgba(18,19,23,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "bg-white/95 border-[rgba(18,19,23,0.09)] text-[#45474D] shadow-[0_8px_26px_rgba(18,19,23,0.06),inset_0_1px_0_rgba(255,255,255,0.95)]"
      }`}
      title={label}
    >
      <Icon
        size={isActive ? 24 : 21}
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

export const OrbitalDock = ({
  activeSceneIndex,
  onSelectScene,
}: {
  activeSceneIndex?: number;
  onSelectScene?: (idx: number) => void;
}) => {
  const dockRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: dockRef,
    offset: ["start end", "end start"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const driftX = useSpring(rawX, { stiffness: 65, damping: 20, mass: 0.8 });

  return (
    <div
      className="orbital-dock w-full overflow-hidden py-14 md:py-16 relative flex justify-center"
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
        {DOCK_ICONS.map(({ Icon, label, accent, sceneIdx }, idx) => (
          <DockIcon
            key={label}
            Icon={Icon}
            label={label}
            accent={accent}
            index={idx}
            sceneIdx={sceneIdx}
            isActive={
              activeSceneIndex !== undefined
                ? (label === "Aura AI (Beta)" && activeSceneIndex === 2) ||
                  (label === "Ads & Motion Studio" && activeSceneIndex === 3) ||
                  (label === "Software Modules" && activeSceneIndex === 0) ||
                  (label === "MoMo & API Rails" && activeSceneIndex === 1) ||
                  (label === "Relational Schemas" && activeSceneIndex === 4) ||
                  (label === "Design Systems" && activeSceneIndex === 5)
                : label === "Ads & Motion Studio"
            }
            reduceMotion={reduceMotion}
            scrollYProgress={scrollYProgress}
            onSelectScene={onSelectScene}
          />
        ))}
      </motion.ul>
    </div>
  );
};
