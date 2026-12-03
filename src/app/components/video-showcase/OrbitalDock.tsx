import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  motion,
  MotionValue,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  FileText,
  Film,
  GitBranch,
  Globe,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  TerminalSquare,
  Utensils,
  Workflow,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const DOCK_ICONS: Array<{
  Icon: LucideIcon;
  label: string;
  accent: string;
  href: string;
}> = [
  { Icon: PenTool, label: "Design Systems", accent: "#BE3B6E", href: "/services/design/design-systems" },
  { Icon: Layers, label: "Product UI / UX", accent: "#BE3B6E", href: "/services/design/product-ui-ux" },
  { Icon: Box, label: "Custom Software", accent: "#CD5E33", href: "/services/software-development/custom-saas" },
  { Icon: Code2, label: "Web Platforms", accent: "#0F766E", href: "/services/web" },
  { Icon: Database, label: "PostgreSQL & RLS", accent: "#1D63DC", href: "/services/database/postgresql-supabase-architecture" },
  { Icon: TerminalSquare, label: "Internal Tools & ERP", accent: "#CD5E33", href: "/services/software-development/internal-tools-erp" },
  { Icon: Sparkles, label: "Aura AI (Beta)", accent: "#5B4CE6", href: "/services/aura-ai" },
  { Icon: ShieldCheck, label: "AI Governance", accent: "#5B4CE6", href: "/services/aura-ai/ai-governance-security" },
  { Icon: Workflow, label: "Agentic Workflows", accent: "#5B4CE6", href: "/services/aura-ai/agentic-workflows" },
  { Icon: Cpu, label: "RAG Knowledge", accent: "#5B4CE6", href: "/services/aura-ai/rag-knowledge-systems" },
  { Icon: Globe, label: "High-Speed Sites", accent: "#0F766E", href: "/services/web/high-conversion-sites" },
  { Icon: ShoppingBag, label: "MoMo Commerce", accent: "#CD5E33", href: "/demos/commerce-pos-momo" },
  { Icon: Smartphone, label: "WhatsApp Automation", accent: "#059669", href: "/services/aura-ai/whatsapp-automation" },
  { Icon: FileText, label: "Smart Report Engine", accent: "#0F9D76", href: "/products/smart-report-engine" },
  { Icon: Film, label: "Ads & Motion Studio", accent: "#D95B26", href: "/services/design/ads-motion-content" },
  { Icon: Wrench, label: "Eddy Motors Auto", accent: "#CD5E33", href: "/demos/eddy-motors" },
  { Icon: Utensils, label: "Savannah Table KDS", accent: "#D97706", href: "/demos/restaurant-food-ops" },
  { Icon: Stethoscope, label: "Clinic Patient Ops", accent: "#0F766E", href: "/demos/clinic-patient-ops" },
  { Icon: GitBranch, label: "100% Code Handover", accent: "#059669", href: "/about" },
  { Icon: Braces, label: "Design Tokens", accent: "#BE3B6E", href: "/services/design" },
];

const CENTER_INDEX = (DOCK_ICONS.length - 1) / 2;

const DockIcon = ({
  Icon,
  label,
  accent,
  href,
  index,
  isInViewRef,
  scrollYProgress,
}: {
  Icon: LucideIcon;
  label: string;
  accent: string;
  href: string;
  index: number;
  isInViewRef: React.MutableRefObject<boolean>;
  scrollYProgress: MotionValue<number>;
}) => {
  const navigate = useNavigate();
  const y = useMotionValue(Math.round(Math.sin(index * 0.56) * 20));
  const xShift = useMotionValue(0);
  const rotate = useMotionValue(Math.cos(index * 0.56) * 2.5);
  const [hovered, setHovered] = useState(false);

  // Subtle calm fade & scale at left/right edges matching Antigravity's ribbon rhythm
  const distNorm = Math.min(1, Math.abs(index - CENTER_INDEX) / CENTER_INDEX);
  const minEdgeOpacity = Math.max(0.32, 1 - distNorm * 0.68);
  const minEdgeScale = Math.max(0.84, 1 - distNorm * 0.16);

  const edgeOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.24, 0.76, 0.98],
    [minEdgeOpacity, 1, 1, minEdgeOpacity]
  );

  const edgeScale = useTransform(
    scrollYProgress,
    [0.02, 0.24, 0.76, 0.98],
    [minEdgeScale, 1, 1, minEdgeScale]
  );

  // Calmed, unhurried wave frequency (0.00105) strictly gated to viewport visibility
  useAnimationFrame((t) => {
    if (!isInViewRef.current) return;
    if (hovered) {
      y.set(-6);
      xShift.set(0);
      rotate.set(0);
      return;
    }
    const scrollPhase = scrollYProgress.get() * Math.PI * 1.4;
    const phase = t * 0.00105 - index * 0.56 + scrollPhase;
    y.set(Math.sin(phase) * 20);
    xShift.set(Math.cos(phase * 0.85) * 3);
    rotate.set(Math.cos(phase) * 2.6);
  });

  return (
    <motion.li
      data-orbital-card={index}
      style={{
        y,
        x: xShift,
        rotate,
        opacity: hovered ? 1 : edgeOpacity,
        scale: hovered ? 1.18 : edgeScale,
      }}
      className="relative flex items-center justify-center mx-1.5 sm:mx-2.5 shrink-0"
    >
      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => navigate(href)}
        aria-label={`Explore ${label}`}
        style={{
          borderColor: hovered ? `${accent}70` : "rgba(18, 19, 23, 0.08)",
          boxShadow: hovered
            ? `0 16px 34px ${accent}2E, 0 0 0 4px ${accent}18, inset 0 1px 0 rgba(255,255,255,0.95)`
            : "0 8px 22px rgba(18, 19, 23, 0.055), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
        }}
        className="group relative flex items-center justify-center rounded-full w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] bg-[#F8F9FB] hover:bg-white border backdrop-blur-sm transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33]"
      >
        <Icon
          size={20}
          strokeWidth={1.65}
          style={{ color: hovered ? accent : "#2B2E36" }}
          className="transition-[color,transform] duration-200 group-hover:scale-110"
          aria-hidden="true"
        />

        {/* Crisp tooltip below medallion — clearly visible & never hidden under sticky navbar */}
        <span
          className={`pointer-events-none transition-all duration-200 absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[#121317] text-white font-sans text-xs font-medium shadow-md z-30 ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
          }`}
        >
          {label}
        </span>
      </button>
    </motion.li>
  );
};

export const OrbitalDock = () => {
  const dockRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(true);

  useEffect(() => {
    const el = dockRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.02, rootMargin: "80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: dockRef,
    offset: ["start end", "end start"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [72, -72]);
  const driftX = useSpring(rawX, { stiffness: 45, damping: 22, mass: 0.9 });

  return (
    <section
      ref={dockRef}
      className="orbital-dock w-full overflow-x-clip overflow-y-visible py-12 md:py-16 bg-white relative flex items-center justify-center"
      aria-label="Engineering capabilities wave section"
    >
      {/* Whisper edge fades matching Antigravity ribbon */}
      <div className="hidden sm:block absolute inset-y-0 left-0 w-24 md:w-36 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute inset-y-0 right-0 w-24 md:w-36 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      <div className="w-full overflow-x-auto hide-scrollbar sm:overflow-visible flex justify-center py-14">
        <motion.ul
          aria-label="Engineering capabilities ribbon"
          style={{
            x: driftX,
            margin: 0,
            padding: 0,
            display: "flex",
            alignItems: "center",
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
              isInViewRef={isInViewRef}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
};
