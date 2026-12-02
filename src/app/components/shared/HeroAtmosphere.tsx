import { useId, useMemo } from "react";
import { DomainThemeKey } from "../../data/domainThemes";
import "./HeroAtmosphere.css";

export type HeroAtmosphereVariant = DomainThemeKey | "home";

interface AtmospherePalette {
  strokeA: string;
  strokeB: string;
  strokeC: string;
  washRgbaA: string;
  washRgbaB: string;
  dotAccent: string;
  baseBg: string;
}

const PALETTES: Record<HeroAtmosphereVariant, AtmospherePalette> = {
  home: {
    strokeA: "rgba(205, 94, 51, 0.36)",
    strokeB: "rgba(232, 138, 88, 0.56)",
    strokeC: "rgba(244, 178, 132, 0.34)",
    washRgbaA: "rgba(255, 198, 148, 0.32)",
    washRgbaB: "rgba(205, 94, 51, 0.14)",
    dotAccent: "rgba(205, 94, 51, 0.45)",
    baseBg: "linear-gradient(180deg, #FFF9F4 0%, #FFFDFB 60%, #FFFFFF 100%)",
  },
  brand: {
    strokeA: "rgba(205, 94, 51, 0.28)",
    strokeB: "rgba(232, 138, 88, 0.44)",
    strokeC: "rgba(18, 19, 23, 0.12)",
    washRgbaA: "rgba(255, 206, 168, 0.24)",
    washRgbaB: "rgba(205, 94, 51, 0.10)",
    dotAccent: "rgba(205, 94, 51, 0.38)",
    baseBg: "linear-gradient(180deg, #FFFAF6 0%, #FFFFFF 78%)",
  },
  ai: {
    strokeA: "rgba(91, 76, 230, 0.28)",
    strokeB: "rgba(139, 92, 246, 0.44)",
    strokeC: "rgba(56, 189, 248, 0.22)",
    washRgbaA: "rgba(139, 92, 246, 0.16)",
    washRgbaB: "rgba(91, 76, 230, 0.10)",
    dotAccent: "rgba(91, 76, 230, 0.42)",
    baseBg: "linear-gradient(180deg, #F8F6FF 0%, #FFFFFF 78%)",
  },
  data: {
    strokeA: "rgba(29, 99, 220, 0.26)",
    strokeB: "rgba(59, 130, 246, 0.40)",
    strokeC: "rgba(15, 118, 110, 0.18)",
    washRgbaA: "rgba(59, 130, 246, 0.15)",
    washRgbaB: "rgba(29, 99, 220, 0.09)",
    dotAccent: "rgba(29, 99, 220, 0.4)",
    baseBg: "linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 78%)",
  },
  web: {
    strokeA: "rgba(15, 118, 110, 0.28)",
    strokeB: "rgba(20, 184, 166, 0.42)",
    strokeC: "rgba(205, 94, 51, 0.18)",
    washRgbaA: "rgba(20, 184, 166, 0.15)",
    washRgbaB: "rgba(15, 118, 110, 0.09)",
    dotAccent: "rgba(15, 118, 110, 0.42)",
    baseBg: "linear-gradient(180deg, #F3FCFA 0%, #FFFFFF 78%)",
  },
  design: {
    strokeA: "rgba(190, 59, 110, 0.30)",
    strokeB: "rgba(236, 72, 153, 0.38)",
    strokeC: "rgba(205, 94, 51, 0.28)",
    washRgbaA: "rgba(244, 114, 182, 0.18)",
    washRgbaB: "rgba(205, 94, 51, 0.11)",
    dotAccent: "rgba(190, 59, 110, 0.46)",
    baseBg: "linear-gradient(180deg, #FFF5F9 0%, #FFFFFF 80%)",
  },
  ads: {
    strokeA: "rgba(217, 91, 38, 0.34)",
    strokeB: "rgba(249, 115, 22, 0.48)",
    strokeC: "rgba(190, 59, 110, 0.28)",
    washRgbaA: "rgba(249, 115, 22, 0.19)",
    washRgbaB: "rgba(190, 59, 110, 0.11)",
    dotAccent: "rgba(217, 91, 38, 0.5)",
    baseBg: "linear-gradient(180deg, #FFF7F2 0%, #FFFFFF 80%)",
  },
  education: {
    strokeA: "rgba(37, 99, 235, 0.26)",
    strokeB: "rgba(96, 165, 250, 0.38)",
    strokeC: "rgba(15, 157, 118, 0.18)",
    washRgbaA: "rgba(37, 99, 235, 0.14)",
    washRgbaB: "rgba(14, 165, 233, 0.08)",
    dotAccent: "rgba(37, 99, 235, 0.4)",
    baseBg: "linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 78%)",
  },
  healthcare: {
    strokeA: "rgba(15, 157, 118, 0.28)",
    strokeB: "rgba(52, 211, 153, 0.38)",
    strokeC: "rgba(37, 99, 235, 0.15)",
    washRgbaA: "rgba(16, 185, 129, 0.15)",
    washRgbaB: "rgba(15, 157, 118, 0.08)",
    dotAccent: "rgba(15, 157, 118, 0.42)",
    baseBg: "linear-gradient(180deg, #F2FCF8 0%, #FFFFFF 78%)",
  },
  retail: {
    strokeA: "rgba(5, 150, 105, 0.28)",
    strokeB: "rgba(20, 184, 166, 0.36)",
    strokeC: "rgba(205, 94, 51, 0.20)",
    washRgbaA: "rgba(5, 150, 105, 0.14)",
    washRgbaB: "rgba(245, 158, 11, 0.08)",
    dotAccent: "rgba(5, 150, 105, 0.42)",
    baseBg: "linear-gradient(180deg, #F3FCF7 0%, #FFFFFF 78%)",
  },
  ngo: {
    strokeA: "rgba(21, 128, 61, 0.26)",
    strokeB: "rgba(74, 222, 128, 0.34)",
    strokeC: "rgba(14, 116, 144, 0.16)",
    washRgbaA: "rgba(21, 128, 61, 0.14)",
    washRgbaB: "rgba(20, 184, 166, 0.08)",
    dotAccent: "rgba(21, 128, 61, 0.4)",
    baseBg: "linear-gradient(180deg, #F3FBF5 0%, #FFFFFF 78%)",
  },
  professional: {
    strokeA: "rgba(51, 65, 85, 0.22)",
    strokeB: "rgba(100, 116, 139, 0.34)",
    strokeC: "rgba(205, 94, 51, 0.18)",
    washRgbaA: "rgba(148, 163, 184, 0.15)",
    washRgbaB: "rgba(205, 94, 51, 0.06)",
    dotAccent: "rgba(51, 65, 85, 0.35)",
    baseBg: "linear-gradient(180deg, #F6F8FB 0%, #FFFFFF 78%)",
  },
};

function buildContourPaths(lineCount: number, phaseShift: number): string[] {
  const paths: string[] = [];
  const stepX = 1600 / 32;
  for (let i = 0; i < lineCount; i++) {
    const baseY = 95 + i * 54;
    const ampA = 20 + (i % 5) * 10;
    const ampB = 18 + ((i + 2) % 4) * 7;
    const offset = i * 42 + phaseShift;
    let d = "";
    for (let xIdx = 0; xIdx <= 32; xIdx++) {
      const px = Math.round(xIdx * stepX);
      const py =
        Math.round(
          (baseY +
            Math.sin((px + offset) / 115) * ampA +
            Math.cos((px - offset * 0.6) / 210) * ampB) *
            10
        ) / 10;
      d += xIdx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
    }
    paths.push(d);
  }
  return paths;
}

/**
 * Featherweight Architectural Topographic Silk Contour Backdrop.
 * Adapts smoothly to homepage + all service, demo, solution, and company themes
 * using GPU-composited translate3d drift and crisp vector strokes (zero WebGL).
 */
export function HeroAtmosphere({
  variant = "brand",
  className = "",
}: {
  variant?: HeroAtmosphereVariant;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const palette = PALETTES[variant] ?? PALETTES.brand;

  const { layerA, layerB } = useMemo(
    () => ({
      layerA: buildContourPaths(variant === "home" ? 9 : 7, 0),
      layerB: buildContourPaths(variant === "home" ? 8 : 6, 95),
    }),
    [variant]
  );

  const gradA = `ha-grad-a-${uid}`;
  const gradB = `ha-grad-b-${uid}`;

  return (
    <div
      className={`hero-atmosphere ${className}`}
      style={{ background: palette.baseBg }}
      aria-hidden="true"
    >
      {/* Subtle Architectural Micro-Dot Matrix */}
      <div className="hero-atmosphere-grid" />

      {/* Warm / Domain Ambient Luminance */}
      <div
        className="hero-atmosphere-wash"
        style={{
          background: `
            radial-gradient(circle at 50% 24%, ${palette.washRgbaA} 0%, transparent 56%),
            radial-gradient(circle at 18% 58%, ${palette.washRgbaB} 0%, transparent 48%),
            radial-gradient(circle at 82% 48%, ${palette.washRgbaB} 0%, transparent 48%)
          `,
        }}
      />

      {/* Topographic Silk Contour Field (Legacy 4b96ff5d Soul, Elevated) */}
      <svg
        className="hero-atmosphere-svg"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.strokeA} stopOpacity="0.12" />
            <stop offset="28%" stopColor={palette.strokeB} stopOpacity="0.95" />
            <stop offset="68%" stopColor={palette.strokeA} stopOpacity="0.88" />
            <stop offset="100%" stopColor={palette.strokeC} stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={gradB} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.strokeC} stopOpacity="0.1" />
            <stop offset="35%" stopColor={palette.strokeA} stopOpacity="0.72" />
            <stop offset="72%" stopColor={palette.strokeB} stopOpacity="0.65" />
            <stop offset="100%" stopColor={palette.strokeA} stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <g className="hero-contour-layer-a">
          {layerA.map((d, idx) => (
            <path
              key={`a-${idx}`}
              d={d}
              stroke={`url(#${gradA})`}
              strokeWidth={variant === "home" ? "1.6" : "1.35"}
              strokeLinecap="round"
              strokeDasharray={idx % 3 === 1 ? "2 9" : undefined}
              opacity={variant === "home" ? 0.72 : 0.62}
            />
          ))}
        </g>

        <g className="hero-contour-layer-b">
          {layerB.map((d, idx) => (
            <path
              key={`b-${idx}`}
              d={d}
              stroke={`url(#${gradB})`}
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity={variant === "home" ? 0.52 : 0.45}
            />
          ))}
        </g>

        {/* Subtle Domain Accent Geometry */}
        {(variant === "design" || variant === "ads") && (
          <g opacity="0.48">
            <path
              d="M96 96 L96 72 L120 72 M1504 96 L1504 72 L1480 72 M96 804 L96 828 L120 828 M1504 804 L1504 828 L1480 828"
              stroke={palette.dotAccent}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {(variant === "home" || variant === "ai") && (
          <g opacity="0.65">
            <circle cx="320" cy="240" r="3" fill={palette.dotAccent} />
            <circle cx="1280" cy="310" r="3" fill={palette.dotAccent} />
            <circle cx="1120" cy="640" r="2.5" fill={palette.dotAccent} />
          </g>
        )}
      </svg>

      {/* Crisp bottom vignette blend into pure white section below */}
      <div className="hero-atmosphere-vignette" />
    </div>
  );
}
