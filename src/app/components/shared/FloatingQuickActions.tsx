import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  Headphones,
  Loader2,
  Maximize2,
  Minimize2,
  Phone,
  Plus,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { BRAND, BRAND_MARK_ON_DARK } from "../../brand";
import { getWhatsAppHref, useContextualContactLinks } from "../../utils/contactLinks";
import { sanitizeText } from "../../utils/enquiry";
import {
  queryArchAgentAssistant,
  type AssistantLink,
} from "../../utils/archAgentFallback";
import { WhatsAppIcon } from "./ChannelBrandIcons";
import "./FloatingDock.css";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  confidence?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

type ActivePopover = null | "ai" | "desk";

/** Custom geometric Arch AI Star/Spark mark — inspired by Alibaba Cloud's Qwen AI orb, never a toy robot */
function ArchAISparkMark({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M15.4 3.5L12.6 24.5M5.2 14.3L22.8 13.7M8.3 8.1L19.7 19.9M20.2 8.7L7.8 19.3"
        stroke="currentColor"
        strokeWidth="2.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Crisp minimal 3-dot speech bubble matching Alibaba Cloud's standalone consultation button */
function ConsultBubbleIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.4C4.5 7.45 7.86 4.5 12 4.5C16.14 4.5 19.5 7.45 19.5 11.4C19.5 15.35 16.14 18.3 12 18.3C10.95 18.3 9.95 18.1 9.04 17.75L5.2 19.2L6.28 15.95C5.15 14.72 4.5 13.13 4.5 11.4Z"
        fill="currentColor"
      />
      <circle cx="9.1" cy="11.4" r="1.15" fill="#5B4CE6" />
      <circle cx="12" cy="11.4" r="1.15" fill="#5B4CE6" />
      <circle cx="14.9" cy="11.4" r="1.15" fill="#5B4CE6" />
    </svg>
  );
}

const TOPIC_COLUMNS = [
  {
    title: "Arch Agent & AI",
    accent: "#5B4CE6",
    prompts: [
      "Compare $15 Starter, $49 Pro & $115+ plans",
      "Does Starter include WhatsApp, or Pro?",
      "Zero-training & Postgres 17 isolation",
    ],
  },
  {
    title: "Studio & Engineering",
    accent: "#B54D25",
    prompts: [
      "How much does a custom web or POS cost?",
      "Smart Report Engine live school proof",
      "Source code ownership & MoMo milestones",
    ],
  },
];

export function FloatingQuickActions() {
  const { whatsappHref, phoneHref, contextTopic } = useContextualContactLinks();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [channelsExpanded, setChannelsExpanded] = useState(false);
  const [wideAiView, setWideAiView] = useState(false);

  const [pastThreshold, setPastThreshold] = useState(false);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [deskDraft, setDeskDraft] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const aiInputRef = useRef<HTMLInputElement | null>(null);
  const deskInputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActivePopover(null);
    setChannelsExpanded(false);
  }, [location.pathname]);

  useEffect(() => {
    if (activePopover === "ai") {
      const t = window.setTimeout(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 60);
      return () => window.clearTimeout(t);
    }
  }, [activePopover, messages.length, sending]);

  useEffect(() => {
    const syncOverlayFlags = () => {
      const isNavOpen = document.documentElement.getAttribute("data-mobile-nav-open") === "true";
      setMobileNavOpen(isNavOpen);
      if (isNavOpen) {
        setActivePopover(null);
        setChannelsExpanded(false);
      }
    };

    const handleNavEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") {
        setMobileNavOpen(detail.open);
        if (detail.open) {
          setActivePopover(null);
          setChannelsExpanded(false);
        }
      } else {
        syncOverlayFlags();
      }
    };

    let lastY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY;
        setPastThreshold(y > 420);
        if (y <= 80) {
          setHiddenByScroll(false);
        } else if (delta > 12) {
          setHiddenByScroll(true);
          setChannelsExpanded(false);
        } else if (delta < -12) {
          setHiddenByScroll(false);
        }
        lastY = y;
        ticking = false;
      });
    };

    syncOverlayFlags();
    setPastThreshold(window.scrollY > 420);

    const observer = new MutationObserver(syncOverlayFlags);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mobile-nav-open"],
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("arch:mobile-nav-change", handleNavEvent);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("arch:mobile-nav-change", handleNavEvent);
    };
  }, []);

  useEffect(() => {
    if (!activePopover && !channelsExpanded) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActivePopover(null);
        setChannelsExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePopover(null);
        setChannelsExpanded(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePopover, channelsExpanded]);

  const handleScrollTop = () => {
    setChannelsExpanded(false);
    setActivePopover(null);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const handleSendAiMessage = async (text: string) => {
    const trimmed = sanitizeText(text, 400);
    if (!trimmed || sending) return;

    setMessages((prev) => [
      ...prev,
      { id: `u_${Date.now()}`, role: "user", text: trimmed },
    ]);
    setDraft("");
    setSending(true);

    const reply = await queryArchAgentAssistant(trimmed, location.pathname);

    setMessages((prev) => [
      ...prev,
      {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply.text,
        confidence: reply.confidence,
        links: reply.links,
        followUps: reply.followUps,
      },
    ]);
    setSending(false);
  };

  const handleAiSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSendAiMessage(draft);
  };

  const handleDeskSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeText(deskDraft, 600);
    if (!cleaned) return;
    const url = getWhatsAppHref(
      location.pathname,
      `Hello Arch Computing (${location.pathname}): ${cleaned}`
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setDeskDraft("");
    setActivePopover(null);
  };

  const toggleAiPopover = () => {
    setChannelsExpanded(false);
    setActivePopover((prev) => {
      const next = prev === "ai" ? null : "ai";
      if (next === "ai") {
        window.setTimeout(() => aiInputRef.current?.focus({ preventScroll: true }), 140);
      }
      return next;
    });
  };

  const openDeskPopover = () => {
    setChannelsExpanded(false);
    setActivePopover("desk");
    window.setTimeout(() => deskInputRef.current?.focus({ preventScroll: true }), 140);
  };

  const lastUserQuestion = [...messages].reverse().find((m) => m.role === "user")?.text;
  const escalationWhatsAppHref = lastUserQuestion
    ? getWhatsAppHref(
        location.pathname,
        `Hi Arch Computing — continuing from Arch Agent on ${location.pathname}. Question: "${sanitizeText(lastUserQuestion, 350)}"`
      )
    : whatsappHref;

  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant");
  const isHiddenOnMobile = mobileNavOpen || (hiddenByScroll && !activePopover && !channelsExpanded);

  return (
    <div ref={containerRef}>
      {/* =====================================================================
          1. SIDE-ANCHORED AI ASSISTANT POPOVER (Alibaba Cloud Light Luminous Pattern)
          Anchored TO THE LEFT of the standalone right-edge icons so it NEVER
          clips above 720p/768p laptop screens!
         ===================================================================== */}
      <AnimatePresence>
        {activePopover === "ai" && (
          <motion.section
            id="arch-assistant-dock-panel"
            aria-label="Arch Agent AI Assistant"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 14, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
              maxHeight: "min(610px, calc(100dvh - 88px))",
            }}
            className={`fixed inset-x-3 md:inset-x-auto md:right-[78px] z-[92] arch-ai-popover-surface text-[#121317] rounded-2xl border border-[rgba(18,19,23,0.1)] shadow-[0_24px_64px_rgba(18,19,23,0.18),0_4px_16px_rgba(91,76,230,0.08)] flex flex-col overflow-hidden transition-[width] duration-200 ${
              wideAiView ? "md:w-[540px]" : "md:w-[416px]"
            }`}
          >
            {/* Subtle Alibaba-inspired Top Spectrum Hairline */}
            <div
              aria-hidden="true"
              className="h-[2.5px] w-full shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, #E87A4F 0%, #5B4CE6 55%, #38BDF8 100%)",
              }}
            />

            {/* Minimal Clean Header */}
            <div className="h-12 px-4 flex items-center justify-between gap-2 border-b border-[rgba(18,19,23,0.06)] bg-white/80 backdrop-blur-sm shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[14px] font-semibold tracking-[-0.015em] text-[#121317] truncate">
                  Arch Agent
                </span>
                {messages.length > 0 && (
                  <span className="text-[11px] text-[#6B7280] font-normal truncate">
                    · AI Assistant
                  </span>
                )}
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMessages([])}
                    title="New conversation"
                    aria-label="Start a new Arch Agent conversation"
                    className="w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#121317] hover:bg-black/[0.05] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setWideAiView((v) => !v)}
                  title={wideAiView ? "Compact width" : "Expand width"}
                  aria-label={wideAiView ? "Switch to compact width" : "Expand assistant panel width"}
                  className="hidden md:inline-flex w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#121317] hover:bg-black/[0.05] items-center justify-center transition-colors cursor-pointer"
                >
                  {wideAiView ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePopover(null)}
                  aria-label="Close Arch Agent panel"
                  className="w-9 h-9 rounded-lg text-[#4B5563] hover:text-[#121317] hover:bg-black/[0.05] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body: Welcome Editorial Screen OR Active Conversation */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 min-h-[200px]">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  {/* Editorial Greeting Matching Alibaba Cloud Reference */}
                  <div className="pt-1">
                    <div
                      className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-[#5B4CE6] mb-3"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(232,122,79,0.14) 0%, rgba(91,76,230,0.14) 100%)",
                      }}
                    >
                      <ArchAISparkMark size={22} />
                    </div>
                    <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-tight text-[#121317]">
                      Hello, I am{" "}
                      <span
                        className="bg-clip-text text-transparent"
                        style={{
                          backgroundImage:
                            "linear-gradient(90deg, #5B4CE6 0%, #B54D25 100%)",
                        }}
                      >
                        Arch Agent
                      </span>
                    </h2>

                    <div className="flex flex-wrap items-center gap-2 mt-3.5">
                      <Link
                        to="/products/arch-agent"
                        onClick={() => setActivePopover(null)}
                        className="min-h-[38px] px-4 py-1.5 rounded-lg text-[13px] font-medium text-white inline-flex items-center justify-center transition-opacity hover:opacity-92"
                        style={{
                          background: "linear-gradient(90deg, #5B4CE6 0%, #3B82F6 100%)",
                        }}
                      >
                        Explore Arch Agent
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setActivePopover(null)}
                        className="min-h-[38px] px-4 py-1.5 rounded-lg bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] text-[13px] font-medium text-[#121317] inline-flex items-center justify-center transition-colors"
                      >
                        Start Scoping
                      </Link>
                    </div>
                  </div>

                  {/* 2-Column Topic Cards (Direct Alibaba Cloud Structural Translation) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {TOPIC_COLUMNS.map((col) => (
                      <div
                        key={col.title}
                        className="rounded-xl bg-white/95 border border-[rgba(18,19,23,0.08)] shadow-[0_2px_10px_rgba(18,19,23,0.03)] p-3.5"
                      >
                        <div
                          className="text-[12.5px] font-semibold mb-2.5"
                          style={{ color: col.accent }}
                        >
                          {col.title}
                        </div>
                        <ul className="space-y-1.5">
                          {col.prompts.map((prompt) => (
                            <li key={prompt}>
                              <button
                                type="button"
                                onClick={() => void handleSendAiMessage(prompt)}
                                className="w-full text-left text-[12.5px] text-[#374151] hover:text-[#121317] hover:underline underline-offset-2 leading-snug py-1 transition-colors cursor-pointer"
                              >
                                {prompt}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      {msg.role === "assistant" && msg.confidence && (
                        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.08em] text-[#5B4CE6] mb-1">
                          {msg.confidence}
                        </span>
                      )}
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[1.55] ${
                          msg.role === "user"
                            ? "bg-[#121317] text-white rounded-br-sm"
                            : "bg-white text-[#1F2937] border border-[rgba(18,19,23,0.09)] shadow-[0_2px_8px_rgba(18,19,23,0.04)] rounded-bl-sm"
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.links && msg.links.length > 0 && (
                          <div className="mt-2.5 pt-2 border-t border-[rgba(18,19,23,0.07)] flex flex-wrap gap-1.5">
                            {msg.links.map((link) =>
                              link.external ? (
                                <a
                                  key={link.href + link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[11.5px] font-medium text-[#121317] transition-colors"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight size={11} />
                                </a>
                              ) : (
                                <Link
                                  key={link.href + link.label}
                                  to={link.href}
                                  onClick={() => setActivePopover(null)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[11.5px] font-medium text-[#121317] transition-colors"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight size={11} />
                                </Link>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {sending && (
                    <div className="flex items-center gap-2 text-[12px] text-[#4B5563]">
                      <Loader2 size={13} className="animate-spin text-[#5B4CE6]" />
                      <span>Checking grounded answer…</span>
                    </div>
                  )}

                  {!sending && lastAssistantMsg?.followUps && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {lastAssistantMsg.followUps.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => void handleSendAiMessage(chip)}
                          className="text-left text-[12px] px-3 py-1.5 rounded-lg bg-white hover:bg-[#F3F4F6] border border-[rgba(18,19,23,0.1)] text-[#374151] transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}

                  <div ref={scrollEndRef} />
                </div>
              )}
            </div>

            {/* Bottom Sleek Light Composer (Alibaba Cloud Pattern) */}
            <div className="px-4 pt-2 pb-3 bg-white/90 border-t border-[rgba(18,19,23,0.06)] space-y-2 shrink-0">
              {messages.length > 0 && (
                <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#4B5563]">
                  <span>Want an engineer directly?</span>
                  <a
                    href={escalationWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActivePopover(null)}
                    className="inline-flex items-center gap-1 font-medium text-[#047857] hover:underline underline-offset-2"
                  >
                    <WhatsAppIcon size={12} />
                    <span>Continue on WhatsApp</span>
                  </a>
                </div>
              )}

              <form
                onSubmit={handleAiSubmit}
                className="arch-ai-composer flex items-center gap-2 rounded-xl bg-white border border-[rgba(91,76,230,0.3)] px-3 py-1.5 transition-all"
              >
                <label htmlFor="arch-agent-chat-input" className="sr-only">
                  Ask Arch Agent a question
                </label>
                <input
                  ref={aiInputRef}
                  id="arch-agent-chat-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Describe your question (pricing, demos, stack)..."
                  maxLength={400}
                  className="flex-1 min-w-0 h-9 bg-transparent text-[13.5px] text-[#121317] placeholder:text-[#6B7280] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || sending}
                  aria-label="Send message to Arch Agent"
                  className="w-8 h-8 rounded-lg bg-[#5B4CE6] hover:bg-[#4B3DD6] disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowUp size={15} strokeWidth={2.2} />
                </button>
              </form>

              <p className="text-center text-[10.5px] text-[#6B7280] leading-snug">
                AI-generated guide, for reference only · Avoid passwords or PINs ·{" "}
                <Link
                  to="/legal/privacy"
                  onClick={() => setActivePopover(null)}
                  className="underline hover:text-[#121317]"
                >
                  Privacy
                </Link>
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* =====================================================================
          2. SIDE-ANCHORED DIRECT CONSULTATION POPOVER (Alibaba Cloud Support Popover)
         ===================================================================== */}
      <AnimatePresence>
        {activePopover === "desk" && (
          <motion.section
            id="arch-direct-desk-panel"
            aria-label="Arch Computing Direct Studio Desk"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 14, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
              maxHeight: "min(520px, calc(100dvh - 88px))",
            }}
            className="fixed inset-x-3 md:inset-x-auto md:right-[78px] md:w-[372px] z-[92] bg-white text-[#121317] rounded-2xl border border-[rgba(18,19,23,0.1)] shadow-[0_24px_64px_rgba(18,19,23,0.18)] flex flex-col overflow-hidden"
          >
            {/* Warm Terracotta Header (Alibaba Cloud Consultation Header Pattern) */}
            <div className="px-4 py-3.5 bg-[#B54D25] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={BRAND_MARK_ON_DARK}
                  alt=""
                  width={22}
                  height={22}
                  className="w-5 h-5 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold leading-tight truncate">
                    Arch Computing Desk
                  </div>
                  <div className="text-[11px] text-white/80 truncate">
                    Mukono &amp; Kampala · Direct Engineering Team
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePopover(null)}
                aria-label="Close direct studio desk"
                className="w-9 h-9 rounded-lg hover:bg-white/15 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Clean Light Consultation Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAFBFD]">
              <div className="rounded-2xl rounded-tl-sm bg-white border border-[rgba(18,19,23,0.08)] p-3.5 text-[13.5px] text-[#1F2937] leading-[1.55] shadow-[0_2px_8px_rgba(18,19,23,0.03)]">
                Thanks for consulting Arch Computing. Choose a direct channel below or type a quick note to open WhatsApp with your message ready.
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActivePopover(null)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3F4F6] border border-[rgba(18,19,23,0.12)] text-[12.5px] font-medium text-[#121317] inline-flex items-center gap-1.5 transition-colors"
                >
                  <WhatsAppIcon size={14} />
                  <span>Chat via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActivePopover(null);
                    navigate("/contact");
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3F4F6] border border-[rgba(18,19,23,0.12)] text-[12.5px] font-medium text-[#121317] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Scope a Project</span>
                </button>
                <a
                  href={phoneHref}
                  onClick={() => setActivePopover(null)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3F4F6] border border-[rgba(18,19,23,0.12)] text-[12.5px] font-medium text-[#121317] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Phone size={13} />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Quick Handoff Composer */}
            <form
              onSubmit={handleDeskSubmit}
              className="p-3 bg-white border-t border-[rgba(18,19,23,0.08)] flex items-center gap-2 shrink-0"
            >
              <label htmlFor="arch-desk-msg-input" className="sr-only">
                Type a message to send via WhatsApp
              </label>
              <input
                ref={deskInputRef}
                id="arch-desk-msg-input"
                type="text"
                value={deskDraft}
                onChange={(e) => setDeskDraft(e.target.value)}
                placeholder="Type your message to open in WhatsApp..."
                maxLength={500}
                className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-[13px] text-[#121317] placeholder:text-[#6B7280] focus:outline-none focus:border-[#B54D25]"
              />
              <button
                type="submit"
                disabled={!deskDraft.trim()}
                aria-label="Open WhatsApp with this message"
                className="h-10 px-3.5 rounded-xl bg-[#121317] hover:bg-[#B54D25] disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              >
                <span>Send</span>
                <Send size={13} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* =====================================================================
          3. STANDALONE RIGHT-EDGE FLOATING ICONS (Zero Dark Container Box!)
          - Top circle: Message / Channels (expands to reveal sub-icons on tap)
          - Bottom circle: Animated Arch Agent AI Orb
          - Hides cleanly on mobile when a popover or mobile nav drawer is open
         ===================================================================== */}
      <div
        data-floating-hidden={isHiddenOnMobile ? "true" : "false"}
        style={{
          bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
        }}
        className={`fixed right-3.5 sm:right-5 z-[90] flex flex-col items-center gap-2.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHiddenOnMobile
            ? "translate-y-[140%] opacity-0 pointer-events-none md:translate-y-0 md:opacity-100 md:pointer-events-auto"
            : "translate-y-0 opacity-100 pointer-events-auto"
        } ${activePopover !== null ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto" : ""} ${
          mobileNavOpen ? "!opacity-0 !pointer-events-none" : ""
        }`}
      >
        {/* Expandable Sub-Icons (Only Revealed When User Clicks the Message Circle!) */}
        <AnimatePresence>
          {channelsExpanded && (
            <motion.div
              role="menu"
              aria-label="Direct contact channels"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-2 mb-0.5"
            >
              {pastThreshold && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleScrollTop}
                  title="Back to top"
                  aria-label="Back to top"
                  className="group relative w-10 h-10 rounded-full bg-white hover:bg-[#121317] text-[#374151] hover:text-white border border-[rgba(18,19,23,0.12)] shadow-[0_6px_18px_rgba(18,19,23,0.12)] inline-flex items-center justify-center transition-all active:scale-[0.94] cursor-pointer"
                >
                  <ArrowUp size={16} />
                  <span className="hidden md:block pointer-events-none absolute right-12 px-2.5 py-1 rounded-md bg-[#121317] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    Back to top
                  </span>
                </button>
              )}

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setChannelsExpanded(false);
                  setActivePopover(null);
                  navigate("/contact");
                }}
                title="Scope a project"
                aria-label="Scope a project"
                className="group relative w-10 h-10 rounded-full bg-white hover:bg-[#B54D25] text-[#121317] hover:text-white border border-[rgba(18,19,23,0.12)] shadow-[0_6px_18px_rgba(18,19,23,0.12)] inline-flex items-center justify-center transition-all active:scale-[0.94] cursor-pointer"
              >
                <FileText size={16} />
                <span className="hidden md:block pointer-events-none absolute right-12 px-2.5 py-1 rounded-md bg-[#121317] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  Project Brief
                </span>
              </button>

              <a
                role="menuitem"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setChannelsExpanded(false)}
                title="Chat on WhatsApp"
                aria-label={`Chat on WhatsApp about ${contextTopic}`}
                className="group relative w-10 h-10 rounded-full bg-white hover:bg-[#059669] text-[#059669] hover:text-white border border-[rgba(18,19,23,0.12)] shadow-[0_6px_18px_rgba(18,19,23,0.12)] inline-flex items-center justify-center transition-all active:scale-[0.94]"
              >
                <WhatsAppIcon size={17} />
                <span className="hidden md:block pointer-events-none absolute right-12 px-2.5 py-1 rounded-md bg-[#121317] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  WhatsApp
                </span>
              </a>

              <button
                type="button"
                role="menuitem"
                onClick={openDeskPopover}
                title="Direct Studio Desk"
                aria-label="Open Arch Computing direct consultation desk"
                className="group relative w-10 h-10 rounded-full bg-white hover:bg-[#B54D25] text-[#B54D25] hover:text-white border border-[rgba(18,19,23,0.12)] shadow-[0_6px_18px_rgba(18,19,23,0.12)] inline-flex items-center justify-center transition-all active:scale-[0.94] cursor-pointer"
              >
                <Headphones size={16} />
                <span className="hidden md:block pointer-events-none absolute right-12 px-2.5 py-1 rounded-md bg-[#121317] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  Direct Desk
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Standalone Icon 1 (Top): Message / Channels Expandable Trigger */}
        <button
          type="button"
          onClick={() => {
            if (activePopover === "desk") {
              setActivePopover(null);
            } else {
              setActivePopover(null);
              setChannelsExpanded((v) => !v);
            }
          }}
          aria-expanded={channelsExpanded || activePopover === "desk"}
          aria-label={
            channelsExpanded || activePopover === "desk"
              ? "Close contact channels"
              : "Expand contact channels"
          }
          className="w-11 h-11 sm:w-[46px] sm:h-[46px] rounded-full bg-[#5B4CE6] hover:bg-[#4B3DD6] text-white shadow-[0_8px_22px_rgba(91,76,230,0.34)] inline-flex items-center justify-center transition-transform duration-200 hover:scale-[1.05] active:scale-[0.94] cursor-pointer"
        >
          {channelsExpanded || activePopover === "desk" ? (
            <Plus size={20} className="rotate-45 transition-transform duration-200" />
          ) : (
            <ConsultBubbleIcon size={22} />
          )}
        </button>

        {/* Standalone Icon 2 (Bottom): Animated Arch Agent AI Orb */}
        <button
          type="button"
          onClick={toggleAiPopover}
          aria-expanded={activePopover === "ai"}
          aria-controls="arch-assistant-dock-panel"
          aria-label={
            activePopover === "ai"
              ? "Close Arch Agent AI assistant"
              : `Open Arch Agent AI assistant for ${contextTopic}`
          }
          className="arch-ai-orb w-11 h-11 sm:w-[46px] sm:h-[46px] rounded-full text-white inline-flex items-center justify-center transition-transform duration-200 hover:scale-[1.06] active:scale-[0.94] cursor-pointer"
        >
          {activePopover === "ai" ? (
            <X size={19} strokeWidth={2.2} />
          ) : (
            <ArchAISparkMark size={22} className="arch-ai-orb-mark" />
          )}
        </button>
      </div>
    </div>
  );
}
