import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Film,
  Info,
  Layers,
  Monitor,
  MousePointerClick,
  Pause,
  Play,
  Sliders,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

type FidelityMode = "wireframe" | "production";
type ViewportMode = "mobile" | "desktop";

interface QueueRow {
  id: string;
  title: string;
  channel: string;
  assignee: string;
  amount: string;
  status: "Pending Review" | "Verified";
}

const INITIAL_QUEUE: QueueRow[] = [
  {
    id: "OP-408",
    title: "Kampala Depot Stock Dispatch",
    channel: "Staff Portal",
    assignee: "Ops Lead",
    amount: "18 cartons",
    status: "Pending Review",
  },
  {
    id: "OP-409",
    title: "Client Milestone Settlement",
    channel: "MTN MoMo",
    assignee: "Accounts",
    amount: "Verified ref",
    status: "Verified",
  },
  {
    id: "OP-410",
    title: "School Term Fee Reconciliation",
    channel: "Airtel Money",
    assignee: "Bursar Desk",
    amount: "Batch #14",
    status: "Pending Review",
  },
];

export function ProductUiUxWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fidelity, setFidelity] = useState<FidelityMode>("production");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [rows, setRows] = useState<QueueRow[]>(INITIAL_QUEUE);
  const [selectedId, setSelectedId] = useState<string>("OP-408");
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4100,
    onTick: () => {
      const s = (beatRef.current + 1) % 4;
      beatRef.current = s;
      if (s === 0) {
        setFidelity("wireframe");
        setViewport("desktop");
        setSelectedId("OP-408");
      } else if (s === 1) {
        setFidelity("production");
        setViewport("desktop");
        setSelectedId("OP-409");
      } else if (s === 2) {
        setFidelity("production");
        setViewport("mobile");
        setSelectedId("OP-410");
      } else {
        setFidelity("production");
        setViewport("desktop");
        setSelectedId("OP-408");
      }
    },
  });

  const isWireframe = fidelity === "wireframe";
  const isMobile = viewport === "mobile";

  const activeRow = rows.find((r) => r.id === selectedId) ?? rows[0];
  const pendingCount = rows.filter((r) => r.status === "Pending Review").length;

  const toggleRowStatus = (id: string) => {
    pause();
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: row.status === "Pending Review" ? "Verified" : "Pending Review",
            }
          : row
      )
    );
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Control Bar */}
      <div className="px-5 md:px-7 py-4 bg-[#FAF6F3] border-b border-[rgba(205,94,51,0.18)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              pause();
              setFidelity("wireframe");
            }}
            className={`px-3.5 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border transition-colors ${
              isWireframe
                ? "bg-[#121317] text-[#FFFFFF] border-[#121317]"
                : "bg-[#FFFFFF] text-[#45474D] border-[rgba(18,19,23,0.12)] hover:border-[#121317]"
            }`}
          >
            01 Low-Fi Wireframe
          </button>
          <button
            type="button"
            onClick={() => {
              pause();
              setFidelity("production");
            }}
            className={`px-3.5 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border transition-colors ${
              !isWireframe
                ? "bg-[#CD5E33] text-[#FFFFFF] border-[#CD5E33]"
                : "bg-[#FFFFFF] text-[#45474D] border-[rgba(18,19,23,0.12)] hover:border-[#CD5E33]"
            }`}
          >
            02 Production UI
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#FFFFFF] p-1 rounded-full border border-[rgba(18,19,23,0.1)]">
            <button
              type="button"
              onClick={() => {
                pause();
                setViewport("mobile");
              }}
              className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[11px] inline-flex items-center gap-1.5 transition-colors ${
                isMobile
                  ? "bg-[#121317] text-[#FFFFFF]"
                  : "text-[#45474D] hover:text-[#121317]"
              }`}
            >
              <Smartphone size={12} />
              <span>390px Mobile</span>
          </button>
            <button
              type="button"
              onClick={() => {
                pause();
                setViewport("desktop");
              }}
              className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[11px] inline-flex items-center gap-1.5 transition-colors ${
                !isMobile
                  ? "bg-[#121317] text-[#FFFFFF]"
                  : "text-[#45474D] hover:text-[#121317]"
              }`}
            >
              <Monitor size={12} />
              <span>1440px Desktop</span>
            </button>
          </div>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause prototype tour" : "Resume prototype tour"}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      {/* Preview Stage */}
      <div className="p-5 md:p-8 bg-[#F8F9FC]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#45474D]">
            STAFF OPERATIONS WORKSPACE ·{" "}
            {isWireframe ? "STRUCTURAL HIERARCHY" : "PRODUCTION INTERFACE"} ·{" "}
            {isMobile ? "390PX SINGLE-COLUMN" : "1440PX SPLIT DENSITY"}
          </span>
          <span className="font-['JetBrains_Mono'] text-[11px] text-[#CD5E33]">
            Click any item to test task-first status flow
          </span>
        </div>

        <div
          className={`mx-auto transition-all duration-300 ${
            isMobile ? "max-w-[390px]" : "w-full"
          }`}
        >
          <div
            className={`rounded-2xl overflow-hidden border transition-colors ${
              isWireframe
                ? "bg-[#FFFFFF] border-dashed border-[rgba(18,19,23,0.32)]"
                : "bg-[#FFFFFF] border-[rgba(18,19,23,0.1)] shadow-sm"
            }`}
          >
            {/* App Top Bar */}
            <div
              className={`px-4 py-3 border-b flex items-center justify-between gap-3 ${
                isWireframe
                  ? "bg-[#F8F9FC] border-dashed border-[rgba(18,19,23,0.22)]"
                  : "bg-[#121317] text-[#FFFFFF] border-[#121317]"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    isWireframe ? "border border-[#121317] bg-transparent" : "bg-[#CD5E33]"
                  }`}
                />
                <span
                  className={`text-xs font-medium truncate ${
                    isWireframe ? "font-['JetBrains_Mono'] text-[#121317]" : "text-[#FFFFFF]"
                  }`}
                >
                  {isWireframe ? "[HEADER: OPS_QUEUE_VIEW]" : "Operations Approval Desk"}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full font-['JetBrains_Mono'] text-[10px] shrink-0 ${
                  isWireframe
                    ? "border border-dashed border-[rgba(18,19,23,0.3)] text-[#45474D]"
                    : "bg-[#CD5E33] text-[#FFFFFF]"
                }`}
              >
                {pendingCount} pending
              </span>
            </div>

            {/* KPI Strip */}
            <div
              className={`p-4 border-b grid gap-3 ${
                isMobile ? "grid-cols-2" : "grid-cols-3"
              } ${
                isWireframe
                  ? "border-dashed border-[rgba(18,19,23,0.2)] bg-[#FFFFFF]"
                  : "border-[rgba(18,19,23,0.08)] bg-[#FAF6F3]"
              }`}
            >
              {[
                { label: isWireframe ? "KPI_01: OPEN" : "Open Tasks", value: `${pendingCount}` },
                {
                  label: isWireframe ? "KPI_02: VERIFIED" : "Verified Today",
                  value: `${rows.length - pendingCount}`,
                },
                {
                  label: isWireframe ? "KPI_03: TARGET" : "Tap Target Min",
                  value: isMobile ? "44px" : "36px",
                },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-xl p-3 ${
                    isMobile && idx === 2 ? "col-span-2" : ""
                  } ${
                    isWireframe
                      ? "border border-dashed border-[rgba(18,19,23,0.25)] bg-[#F8F9FC]"
                      : "bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)]"
                  }`}
                >
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#45474D] uppercase tracking-[0.08em]">
                    {stat.label}
                  </div>
                  <div className="text-lg font-[450] text-[#121317] mt-0.5">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Body Layout: Mobile Stacked vs Desktop Split */}
            <div
              className={`p-4 grid gap-4 ${
                isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              {/* Task List */}
              <div className={isMobile ? "space-y-2.5" : "lg:col-span-7 space-y-2.5"}>
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#45474D]">
                  {isWireframe ? "SLOT_LIST // TASK PRIORITY" : "Active Queue"}
                </div>

                {rows.map((row) => {
                  const selected = row.id === activeRow.id;
                  const verified = row.status === "Verified";
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setSelectedId(row.id)}
                      className={`w-full text-left rounded-xl p-3.5 transition-all border ${
                        isWireframe
                          ? selected
                            ? "border-[#121317] bg-[#F8F9FC]"
                            : "border-dashed border-[rgba(18,19,23,0.25)] bg-[#FFFFFF]"
                          : selected
                          ? "border-[#CD5E33] bg-[#FAF6F3]"
                          : "border-[rgba(18,19,23,0.09)] bg-[#FFFFFF] hover:bg-[#F8F9FC]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-['JetBrains_Mono'] text-[10.5px] text-[#45474D]">
                            {row.id} · {row.channel}
                          </div>
                          <div className="text-sm font-medium text-[#121317] mt-0.5 truncate">
                            {isWireframe ? `[ITEM: ${row.title}]` : row.title}
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] shrink-0 ${
                            isWireframe
                              ? "border border-dashed border-[rgba(18,19,23,0.3)] text-[#121317]"
                              : verified
                              ? "bg-[#121317] text-[#FFFFFF]"
                              : "bg-[rgba(205,94,51,0.14)] text-[#CD5E33]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action Detail Inspector */}
              <div
                className={`${isMobile ? "" : "lg:col-span-5"} rounded-xl p-4 flex flex-col justify-between gap-4 ${
                  isWireframe
                    ? "border border-dashed border-[rgba(18,19,23,0.28)] bg-[#F8F9FC]"
                    : "border border-[rgba(18,19,23,0.09)] bg-[#F8F9FC]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#CD5E33]">
                      {isWireframe ? "DETAIL_PANEL" : "Selected Task"}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[10px] text-[#45474D]">
                      {activeRow.id}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-[#121317]">{activeRow.title}</h4>
                    <p className="text-xs text-[#45474D] mt-1">
                      Owner: {activeRow.assignee} · Scope: {activeRow.amount}
                    </p>
                  </div>

                  <div
                    className={`rounded-lg p-2.5 text-xs ${
                      isWireframe
                        ? "border border-dashed border-[rgba(18,19,23,0.22)] bg-[#FFFFFF] text-[#45474D]"
                        : "bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] text-[#45474D]"
                    }`}
                  >
                    {isWireframe
                      ? "Annotation: Primary CTA pinned below summary so staff verify with one thumb tap on 390px screens."
                      : `Channel ${activeRow.channel} flagged with clear primary action and zero competing secondary clutter.`}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleRowStatus(activeRow.id)}
                  className={`w-full py-2.5 px-4 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                    isWireframe
                      ? "border border-[#121317] bg-[#FFFFFF] text-[#121317] hover:bg-[#FAF6F3]"
                      : activeRow.status === "Pending Review"
                      ? "bg-[#CD5E33] text-[#FFFFFF] hover:bg-[#121317]"
                      : "bg-[#121317] text-[#FFFFFF] hover:bg-[#CD5E33]"
                  }`}
                >
                  {activeRow.status === "Pending Review" ? (
                    <>
                      <CheckCircle2 size={14} className="shrink-0" />
                      <span>
                        {isWireframe ? "[CTA: MARK_VERIFIED]" : "Verify & Clear Task"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Clock size={14} className="shrink-0" />
                      <span>
                        {isWireframe ? "[CTA: REOPEN_TASK]" : "Reopen for Review"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type ComponentState = "Default" | "Hover" | "Focus Ring" | "Disabled";
type TokenTab = "spacing" | "typography";

const COMPONENT_STATES: ComponentState[] = ["Default", "Hover", "Focus Ring", "Disabled"];

export function DesignSystemsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeState, setActiveState] = useState<ComponentState>("Default");
  const [tokenTab, setTokenTab] = useState<TokenTab>("spacing");
  const [copied, setCopied] = useState(false);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4100,
    onTick: () => {
      setActiveState((prev) => {
        const nextIdx = (COMPONENT_STATES.indexOf(prev) + 1) % COMPONENT_STATES.length;
        if (nextIdx === 1 || nextIdx === 3) {
          setTokenTab((t) => (t === "spacing" ? "typography" : "spacing"));
        }
        return COMPONENT_STATES[nextIdx];
      });
    },
  });

  const isHover = activeState === "Hover";
  const isFocus = activeState === "Focus Ring";
  const isDisabled = activeState === "Disabled";

  const spacingTokens = `/* Arch Design System — Spacing & Radius */\n--space-1: 4px;\n--space-2: 8px;\n--space-4: 16px;\n--space-6: 24px;\n--space-8: 32px;\n--radius-pill: 9999px;\n--radius-card: 16px;\n--focus-ring: 0 0 0 3px rgba(205, 94, 51, 0.35);`;

  const typographyTokens = `/* Arch Design System — Type & Surface Scale */\n--font-sans: "Inter", system-ui, sans-serif;\n--font-mono: "JetBrains Mono", monospace;\n--text-h1: clamp(2.25rem, 4vw, 3.625rem);\n--text-body: 1rem;\n--text-label: 0.6875rem;\n--surface-primary: #FFFFFF;\n--surface-subtle: #F8F9FC;\n--surface-warm: #FAF6F3;\n--ink-primary: #121317;\n--accent-brand: #CD5E33;`;

  const activeSnippet = tokenTab === "spacing" ? spacingTokens : typographyTokens;

  const copyTokens = () => {
    pause();
    navigator.clipboard?.writeText(activeSnippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const stateDescription: Record<ComponentState, string> = {
    Default: "Resting visual contrast using #121317 ink, #FFFFFF / #F8F9FC surfaces, and #CD5E33 primary actions.",
    Hover: "Elevated contrast shift and subtle surface response so pointer users get immediate feedback.",
    "Focus Ring": "High-visibility 3px offset ring for keyboard navigation and accessibility compliance.",
    Disabled: "Muted 45% opacity with non-interactive pointer cue to prevent invalid staff submissions.",
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* State Playground Header */}
      <div className="px-5 md:px-7 py-4 bg-[#FAF6F3] border-b border-[rgba(205,94,51,0.18)] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-medium text-[#121317]">
          <MousePointerClick size={14} className="text-[#CD5E33]" />
          <span>COMPONENT STATE PLAYGROUND</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COMPONENT_STATES.map((state) => (
            <button
              key={state}
              type="button"
              onClick={() => {
                pause();
                setActiveState(state);
              }}
              className={`px-3.5 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border transition-colors ${
                activeState === state
                  ? "bg-[#121317] text-[#FFFFFF] border-[#121317]"
                  : "bg-[#FFFFFF] text-[#45474D] border-[rgba(18,19,23,0.12)] hover:border-[#121317]"
              }`}
            >
              {state}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause component state tour" : "Resume component state tour"}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(18,19,23,0.12)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Live Primitives + Copyable Tokens */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Live Component Primitives */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 flex items-start gap-3">
            <Layers size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
            <div>
              <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#CD5E33]">
                ACTIVE STATE: {activeState}
              </div>
              <p className="text-xs text-[#45474D] mt-1 leading-relaxed">
                {stateDescription[activeState]}
              </p>
            </div>
          </div>

          {/* 1. Buttons */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-5 space-y-3">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#45474D]">
              01 · BUTTONS
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isDisabled}
                className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all ${
                  isDisabled
                    ? "bg-[#CD5E33] text-[#FFFFFF] opacity-45 cursor-not-allowed"
                    : isHover
                    ? "bg-[#121317] text-[#FFFFFF] -translate-y-0.5 shadow-md"
                    : isFocus
                    ? "bg-[#CD5E33] text-[#FFFFFF] ring-3 ring-[#CD5E33]/35 ring-offset-2 ring-offset-[#FFFFFF]"
                    : "bg-[#CD5E33] text-[#FFFFFF]"
                }`}
              >
                Primary Action
              </button>

              <button
                type="button"
                disabled={isDisabled}
                className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all ${
                  isDisabled
                    ? "bg-[#121317] text-[#FFFFFF] opacity-45 cursor-not-allowed"
                    : isHover
                    ? "bg-[#CD5E33] text-[#FFFFFF] -translate-y-0.5 shadow-md"
                    : isFocus
                    ? "bg-[#121317] text-[#FFFFFF] ring-3 ring-[#121317]/30 ring-offset-2 ring-offset-[#FFFFFF]"
                    : "bg-[#121317] text-[#FFFFFF]"
                }`}
              >
                Secondary Obsidian
              </button>

              <button
                type="button"
                disabled={isDisabled}
                className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-all ${
                  isDisabled
                    ? "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.12)] opacity-45 cursor-not-allowed"
                    : isHover
                    ? "bg-[#FAF6F3] text-[#121317] border-[#CD5E33]"
                    : isFocus
                    ? "bg-[#FFFFFF] text-[#121317] border-[#CD5E33] ring-3 ring-[#CD5E33]/30 ring-offset-2 ring-offset-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#121317] border-[rgba(18,19,23,0.16)]"
                }`}
              >
                Outline Control
              </button>
            </div>
          </div>

          {/* 2. Pills & Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-5 space-y-3">
              <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#45474D]">
                02 · INTERACTIVE PILLS
              </div>
              <div className="flex flex-wrap gap-2">
                {["All Modules", "MTN MoMo", "390px Ready"].map((pill, i) => (
                  <span
                    key={pill}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      isDisabled
                        ? "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.1)] opacity-45"
                        : isHover
                        ? "bg-[#FAF6F3] text-[#CD5E33] border-[#CD5E33]"
                        : isFocus
                        ? "bg-[#FFFFFF] text-[#121317] border-[#121317] ring-2 ring-[#CD5E33]/40 ring-offset-2"
                        : i === 0
                        ? "bg-[#121317] text-[#FFFFFF] border-[#121317]"
                        : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.1)]"
                    }`}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-5 space-y-3">
              <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#45474D]">
                03 · STATUS BADGES
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10.5px] font-medium transition-all ${
                    isDisabled
                      ? "bg-[#F8F9FC] text-[#45474D] opacity-45"
                      : isFocus
                      ? "bg-[#FAF6F3] text-[#CD5E33] ring-2 ring-[#CD5E33]/40 ring-offset-2"
                      : isHover
                      ? "bg-[#CD5E33] text-[#FFFFFF]"
                      : "bg-[#FAF6F3] text-[#CD5E33] border border-[rgba(205,94,51,0.28)]"
                  }`}
                >
                  <Sparkles size={11} />
                  <span>DESIGN TOKENS</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10.5px] font-medium transition-all ${
                    isDisabled
                      ? "bg-[#F8F9FC] text-[#45474D] opacity-45"
                      : isFocus
                      ? "bg-[#121317] text-[#FFFFFF] ring-2 ring-[#121317]/35 ring-offset-2"
                      : isHover
                      ? "bg-[#2A2C33] text-[#FFFFFF]"
                      : "bg-[#121317] text-[#FFFFFF]"
                  }`}
                >
                  <CheckCircle2 size={11} className="text-[#CD5E33]" />
                  <span>SPEC LOCKED</span>
                </span>
              </div>
            </div>
          </div>

          {/* 3. Status Alerts */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(18,19,23,0.08)] p-5 space-y-3">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#45474D]">
              04 · STATUS ALERTS
            </div>
            <div className="space-y-2.5">
              <div
                className={`rounded-xl p-3.5 border flex items-start gap-3 transition-all ${
                  isDisabled
                    ? "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] opacity-45"
                    : isHover
                    ? "bg-[#FAF6F3] border-[#CD5E33]"
                    : isFocus
                    ? "bg-[#FAF6F3] border-[#CD5E33] ring-3 ring-[#CD5E33]/30"
                    : "bg-[#FAF6F3] border-[rgba(205,94,51,0.25)]"
                }`}
              >
                <AlertCircle size={16} className="text-[#CD5E33] shrink-0 mt-0.5" />
                <div className="text-xs text-[#121317] leading-relaxed">
                  <span className="font-medium">Action Notice:</span> Milestone review requires
                  stakeholder sign-off before engineering handoff.
                </div>
              </div>

              <div
                className={`rounded-xl p-3.5 border flex items-start gap-3 transition-all ${
                  isDisabled
                    ? "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] opacity-45"
                    : isHover
                    ? "bg-[#FFFFFF] border-[#121317]"
                    : isFocus
                    ? "bg-[#F8F9FC] border-[#121317] ring-3 ring-[#121317]/25"
                    : "bg-[#F8F9FC] border-[rgba(18,19,23,0.1)]"
                }`}
              >
                <Info size={16} className="text-[#121317] shrink-0 mt-0.5" />
                <div className="text-xs text-[#45474D] leading-relaxed">
                  <span className="font-medium text-[#121317]">System Handover:</span> Complete
                  editable Design Files and CSS token specs unlock upon full payment.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Copyable Spacing & Typography Tokens */}
        <div className="lg:col-span-5 rounded-2xl bg-[#121317] text-[#FFFFFF] p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTokenTab("spacing")}
                  className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[10.5px] transition-colors ${
                    tokenTab === "spacing"
                      ? "bg-[#CD5E33] text-[#FFFFFF]"
                      : "bg-white/10 text-[#E5E7EB] hover:bg-white/20"
                  }`}
                >
                  Spacing
                </button>
                <button
                  type="button"
                  onClick={() => setTokenTab("typography")}
                  className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[10.5px] transition-colors ${
                    tokenTab === "typography"
                      ? "bg-[#CD5E33] text-[#FFFFFF]"
                      : "bg-white/10 text-[#E5E7EB] hover:bg-white/20"
                  }`}
                >
                  Typography &amp; Color
                </button>
              </div>

              <button
                type="button"
                onClick={copyTokens}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10.5px] font-['JetBrains_Mono'] inline-flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check size={12} className="text-[#CD5E33]" /> : <Copy size={12} />}
                <span>{copied ? "Copied" : "Copy Tokens"}</span>
              </button>
            </div>

            <pre className="font-['JetBrains_Mono'] text-xs text-[#F8F9FC] leading-relaxed whitespace-pre-wrap overflow-x-auto">
              {activeSnippet}
            </pre>

            {/* Quick Scale Reference */}
            <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#CD5E33]">
                VERIFIED PALETTE SWATCHES
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { hex: "#FFFFFF", border: true },
                  { hex: "#F8F9FC", border: true },
                  { hex: "#FAF6F3", border: true },
                  { hex: "#121317", border: true },
                  { hex: "#CD5E33", border: false },
                ].map((swatch) => (
                  <div key={swatch.hex} className="space-y-1 text-center">
                    <div
                      className={`h-7 rounded-lg ${swatch.border ? "border border-white/20" : ""}`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="font-['JetBrains_Mono'] text-[9.5px] text-[#E5E7EB]">
                      {swatch.hex}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 font-['JetBrains_Mono'] text-[11px] text-[#FAF6F3]">
            100% EDITABLE DESIGN FILES &amp; TOKEN SPECS ON FULL PAYMENT
          </div>
        </div>
      </div>
    </div>
  );
}

type AdStudioFormat = "launch-film" | "paid-social" | "content-engine";

interface AdStudioSpec {
  id: AdStudioFormat;
  label: string;
  aspectBadge: string;
  fpsBadge: string;
  headline: string;
  hookCopy: string;
  stageImage: string;
  deliverables: string[];
  timeline: string;
  durationProgress: number;
  metrics: { label: string; val: string }[];
}

const AD_STUDIO_SPECS: AdStudioSpec[] = [
  {
    id: "launch-film",
    label: "Launch Film (16:9)",
    aspectBadge: "16:9 WIDESCREEN",
    fpsBadge: "60FPS · KINETIC UI",
    headline: "Product reveal reels engineered straight from live UI scenes.",
    hookCopy:
      "Turn real product workflows into high-contrast commercial launch films without generic stock footage.",
    stageImage: "/assets/arch/media/ads-campaign-studio.png",
    deliverables: [
      "Concept script & motion storyboard",
      "60fps UI & typography choreography",
      "Sound-sync rhythm cut & master export",
    ],
    timeline: "00:08 / 00:30",
    durationProgress: 0.34,
    metrics: [
      { label: "Master Ratio", val: "16:9 + 9:16 Cutdowns" },
      { label: "Turnaround", val: "1–2 weeks" },
    ],
  },
  {
    id: "paid-social",
    label: "Paid Social Ads (9:16)",
    aspectBadge: "9:16 VERTICAL AD",
    fpsBadge: "HOOK-FIRST · TEST VARIANTS",
    headline: "Scroll-stopping Reels & Meta ads tailored for buyer conversion.",
    hookCopy:
      "First-3-second visual hooks, punchy copy overlays, and direct WhatsApp CTA endings built to drive qualified leads.",
    stageImage: "/assets/arch/media/ads-social-reels-mockup.png",
    deliverables: [
      "3 opening hook variants for A/B spend",
      "Native captions & Mobile Money / CTA end-cards",
      "Meta, TikTok & YouTube Shorts ready masters",
    ],
    timeline: "00:15 / 00:30",
    durationProgress: 0.62,
    metrics: [
      { label: "Formats", val: "9:16, 4:5 & 1:1" },
      { label: "Goal", val: "Direct WhatsApp Leads" },
    ],
  },
  {
    id: "content-engine",
    label: "Managed Content Engine",
    aspectBadge: "MONTHLY STUDIO",
    fpsBadge: "CONSISTENT BRAND SYSTEM",
    headline: "Recurring campaign creative, motion templates & channel management.",
    hookCopy:
      "Lock one coherent visual identity across campaign posters, short-form edits, and seasonal promotions — with raw files owned by you.",
    stageImage: "/assets/arch/media/brand-identity-editorial.png",
    deliverables: [
      "Reusable Figma & motion templates",
      "Weekly ad batches & visual campaign refreshes",
      "100% raw editable project & asset files",
    ],
    timeline: "00:24 / 00:30",
    durationProgress: 0.9,
    metrics: [
      { label: "Handover", val: "100% Source Media" },
      { label: "Billing", val: "MoMo & Card Milestones" },
    ],
  },
];

export function AdsMotionContentWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formatIdx, setFormatIdx] = useState(0);

  useEffect(() => {
    AD_STUDIO_SPECS.forEach((s) => {
      const img = new Image();
      img.src = s.stageImage;
    });
  }, []);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1850,
    intervalMs: 4400,
    onTick: () => {
      setFormatIdx((prev) => (prev + 1) % AD_STUDIO_SPECS.length);
    },
  });

  const activeSpec = AD_STUDIO_SPECS[formatIdx] ?? AD_STUDIO_SPECS[0];

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-[#121317] text-white border border-white/10 shadow-xl overflow-hidden"
    >
      {/* Studio Top Bar */}
      <div className="px-5 md:px-7 py-4 bg-[#181A20] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-xs font-medium text-white">
          <Film size={15} className="text-[#CD5E33]" />
          <span>ARCH MOTION &amp; AD CREATIVE STUDIO · REEL SEQUENCER</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {AD_STUDIO_SPECS.map((spec, idx) => (
            <button
              key={spec.id}
              type="button"
              onClick={() => {
                pause();
                setFormatIdx(idx);
              }}
              className={`px-3 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border transition-colors ${
                formatIdx === idx
                  ? "bg-[#CD5E33] text-white border-[#CD5E33]"
                  : "bg-white/5 text-[#D1D5DB] border-white/10 hover:bg-white/15"
              }`}
            >
              {spec.label}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause ad studio reel" : "Resume ad studio reel"}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Live Kinetic Stage Monitor with Visual Production Preview */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B0D12] border border-white/10 p-5 md:p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-[#CD5E33]/20 border border-[#CD5E33]/40 font-['JetBrains_Mono'] text-[10px] text-[#F4A282]">
              {activeSpec.aspectBadge}
            </span>
            <span className="font-['JetBrains_Mono'] text-[10.5px] text-emerald-400 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {activeSpec.fpsBadge}
            </span>
          </div>

          <div className="min-h-[340px] flex flex-col justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSpec.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 my-auto"
              >
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-black">
                <img
                  src={activeSpec.stageImage}
                  alt={activeSpec.label}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl font-[450] tracking-[-0.025em] leading-[1.16] text-white mb-1.5">
                  {activeSpec.headline}
                </h4>
                <p className="text-xs sm:text-sm text-[#A1A6B3] leading-relaxed max-w-xl">
                  {activeSpec.hookCopy}
                </p>
              </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Animated Scrubber Track */}
          <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
            <div className="flex items-center justify-between font-['JetBrains_Mono'] text-[10.5px] text-[#A1A6B3]">
              <span className="inline-flex items-center gap-1.5">
                <Sliders size={12} className="text-[#CD5E33]" />
                <span>TIMELINE PLAYHEAD</span>
              </span>
              <span>{activeSpec.timeline}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#CD5E33] to-[#F4A282] transition-all duration-700 ease-out"
                style={{ width: `${Math.round(activeSpec.durationProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Deliverables & Conversion Spec */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-5 space-y-3">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33]">
              INCLUDED CREATIVE DELIVERABLES
            </div>
            <ul className="space-y-2.5">
              {activeSpec.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E5E7EB]">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {activeSpec.metrics.map((m) => (
              <div key={m.label} className="rounded-xl bg-[#1B1C22] border border-white/10 p-4">
                <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#A1A6B3]">
                  {m.label}
                </div>
                <div className="text-xs sm:text-sm font-medium text-white mt-1">{m.val}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#1B1C22] border border-white/10 px-4 py-3 font-['JetBrains_Mono'] text-[10.5px] text-[#F4A282]">
            100% EDITABLE SOURCE PROJECT &amp; MEDIA FILES HANDOVER
          </div>
        </div>
      </div>
    </div>
  );
}
