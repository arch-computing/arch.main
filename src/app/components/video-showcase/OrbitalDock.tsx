import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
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

const DOCK_ICONS: Array<{ Icon: LucideIcon; label: string }> = [
  { Icon: PenTool, label: "Design Systems" },
  { Icon: CheckCircle2, label: "QA Verification" },
  { Icon: Box, label: "Modules" },
  { Icon: RotateCcw, label: "Offline Sync" },
  { Icon: Grip, label: "Structured Data" },
  { Icon: ArrowRightToLine, label: "API Pipelines" },
  { Icon: Sparkles, label: "Aura AI Beta" },
  { Icon: GitCommit, label: "Milestones" },
  { Icon: Code2, label: "React & TypeScript" },
  { Icon: TerminalSquare, label: "Automation" },
  { Icon: Copy, label: "PDF Generation" },
  { Icon: GitBranch, label: "Source Handover" },
  { Icon: Braces, label: "Schemas" },
];

const DockIcon = ({
  Icon,
  label,
  index,
  isActive,
  reduceMotion,
}: {
  Icon: LucideIcon;
  label: string;
  index: number;
  isActive: boolean;
  reduceMotion: boolean | null;
}) => {
  const y = useMotionValue(0);

  useAnimationFrame((t) => {
    if (reduceMotion) return;
    y.set(Math.sin(t * 0.0006 + index * 0.6) * 28);
  });

  return (
    <motion.li
      style={{ y: reduceMotion ? 0 : y }}
      className={`flex items-center justify-center p-4 rounded-full mx-2.5 border min-w-[74px] min-h-[74px] w-[74px] h-[74px] transition-colors duration-300 ${
        isActive
          ? "bg-[#121317] text-white border-[#121317] shadow-[0_10px_28px_rgba(18,19,23,0.18)]"
          : "bg-white border-[rgba(18,19,23,0.09)] text-[#45474D] shadow-[0_4px_16px_rgba(18,19,23,0.04)] hover:border-[rgba(205,94,51,0.4)] hover:text-[#CD5E33]"
      }`}
      title={label}
    >
      <Icon size={isActive ? 26 : 22} strokeWidth={1.6} aria-hidden="true" />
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

  const rawX = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const driftX = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.8 });

  return (
    <div
      className="orbital-dock w-full overflow-hidden py-14 relative flex justify-center"
      aria-label="Engineering capabilities ribbon"
      ref={dockRef}
    >
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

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
        {DOCK_ICONS.map(({ Icon, label }, idx) => (
          <DockIcon
            key={label}
            Icon={Icon}
            label={label}
            index={idx}
            isActive={label === "Aura AI Beta"}
            reduceMotion={reduceMotion}
          />
        ))}
      </motion.ul>
    </div>
  );
};
