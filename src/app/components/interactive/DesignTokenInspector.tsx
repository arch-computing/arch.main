import { useRef, useState } from "react";
import { Check, Copy, Pause, Play } from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

type SurfaceMode = "light" | "whisper" | "obsidian";

export function DesignTokenInspector() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [surface, setSurface] = useState<SurfaceMode>("light");
  const [pillRadius, setPillRadius] = useState(true);
  const [copied, setCopied] = useState(false);
  const tickRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4100,
    onTick: () => {
      const next = (tickRef.current + 1) % 4;
      tickRef.current = next;
      if (next === 0) {
        setSurface("light");
        setPillRadius(true);
      } else if (next === 1) {
        setSurface("whisper");
        setPillRadius(true);
      } else if (next === 2) {
        setSurface("obsidian");
        setPillRadius(true);
      } else {
        setSurface("obsidian");
        setPillRadius(false);
      }
    },
  });

  const surfaceStyles: Record<SurfaceMode, { bg: string; card: string; text: string; sub: string; hex: string }> = {
    light: { bg: "bg-white", card: "bg-[#F8F9FC]", text: "text-[#121317]", sub: "text-[#45474D]", hex: "#FFFFFF" },
    whisper: { bg: "bg-[#F8F9FC]", card: "bg-white", text: "text-[#121317]", sub: "text-[#45474D]", hex: "#F8F9FC" },
    obsidian: { bg: "bg-[#121317]", card: "bg-[#1B1C22]", text: "text-white", sub: "text-[#A1A6B3]", hex: "#121317" },
  };

  const s = surfaceStyles[surface];
  const cssSnippet = `--arch-surface: ${s.hex};\n--arch-accent: #CD5E33;\n--arch-radius-cta: ${pillRadius ? "9999px" : "12px"};\n--arch-display-weight: 450;`;

  const copyTokens = () => {
    pause();
    navigator.clipboard?.writeText(cssSnippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] ring-1 ring-inset ring-black/[0.04] shadow-[0_14px_38px_rgba(18,19,23,0.06)] overflow-hidden"
    >
      <div className="px-5 md:px-7 py-4 bg-[#FAF6F3] border-b border-[rgba(205,94,51,0.18)] flex flex-wrap items-center justify-between gap-3">
        <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#121317]">
          LIVE DESIGN TOKEN &amp; SURFACE INSPECTOR
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {(["light", "whisper", "obsidian"] as SurfaceMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                pause();
                setSurface(mode);
              }}
              className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[11px] capitalize border ${
                surface === mode
                  ? "bg-[#121317] text-white border-[#121317]"
                  : "bg-white text-[#45474D] border-[rgba(18,19,23,0.12)]"
              }`}
            >
              {mode}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              pause();
              setPillRadius((v) => !v);
            }}
            className="px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.12)] font-['JetBrains_Mono'] text-[11px] text-[#CD5E33]"
          >
            radius: {pillRadius ? "9999px" : "12px"}
          </button>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause token tour" : "Resume token tour"}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.12)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className={`lg:col-span-7 rounded-2xl border border-[rgba(18,19,23,0.1)] p-6 transition-colors ${s.bg}`}
        >
          <div className={`rounded-xl p-5 border border-[rgba(18,19,23,0.08)] ${s.card}`}>
            <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#CD5E33] mb-2">
              COMPONENT PREVIEW · SURFACE {s.hex}
            </div>
            <h4 className={`text-xl font-[450] tracking-[-0.02em] mb-2 ${s.text}`}>
              Clarity-first interface token
            </h4>
            <p className={`text-sm leading-relaxed mb-5 ${s.sub}`}>
              Consistent contrast ratios, tactile CTAs, and responsive hierarchy engineered for smooth developer handoff.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-5 py-2.5 bg-[#CD5E33] text-white text-xs font-medium inline-flex items-center ${
                  pillRadius ? "rounded-full" : "rounded-xl"
                }`}
              >
                Primary Action
              </span>
              <span
                className={`px-4 py-2.5 border text-xs font-medium ${
                  surface === "obsidian"
                    ? "border-white/20 text-white"
                    : "border-[rgba(18,19,23,0.12)] text-[#121317]"
                } ${pillRadius ? "rounded-full" : "rounded-xl"}`}
              >
                Secondary Control
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#121317] text-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#A1A6B3]">
                CSS CUSTOM PROPERTIES
              </span>
              <button
                type="button"
                onClick={copyTokens}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10.5px] font-['JetBrains_Mono'] inline-flex items-center gap-1"
              >
                {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="font-['JetBrains_Mono'] text-xs text-[#E5E7EB] leading-relaxed whitespace-pre-wrap">
              {cssSnippet}
            </pre>
          </div>
          <div className="pt-3 border-t border-white/10 text-[11px] font-['JetBrains_Mono'] text-[#F4A282]">
            100% DESIGN FILES &amp; TOKENS HANDOVER INCLUDED
          </div>
        </div>
      </div>
    </div>
  );
}
