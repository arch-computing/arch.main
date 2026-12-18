import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Bot,
  Loader2,
  MessageSquareText,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { BRAND } from "../../brand";
import { getWhatsAppHref, useContextualContactLinks } from "../../utils/contactLinks";
import { sanitizeText } from "../../utils/enquiry";
import {
  getRoutePromptChips,
  queryArchAgentAssistant,
  type AssistantLink,
} from "../../utils/archAgentFallback";
import { WhatsAppIcon } from "./ChannelBrandIcons";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  confidence?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

type DockTab = "assistant" | "channels";

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  confidence: "Arch Agent · Ready",
  text: "Hi — I’m Arch Agent. Ask about our $15/$49/$115+ AI support plans, custom 2–4 week software quotes, source code ownership, or MTN MoMo milestones.",
  links: [
    { label: "Arch Agent Hub", href: "/products/arch-agent" },
    { label: "7 Live Demos", href: "/demos" },
  ],
};

export function FloatingQuickActions() {
  const { whatsappHref, phoneHref, contextTopic } = useContextualContactLinks();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DockTab>("assistant");
  const [pastThreshold, setPastThreshold] = useState(false);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const promptChips = getRoutePromptChips(location.pathname);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open && activeTab === "assistant") {
      const timer = window.setTimeout(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [open, activeTab, messages.length, sending]);

  useEffect(() => {
    const syncOverlayFlags = () => {
      const root = document.documentElement;
      const isNavOpen = root.getAttribute("data-mobile-nav-open") === "true";
      setMobileNavOpen(isNavOpen);
      if (isNavOpen) setOpen(false);
    };

    const handleNavEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") {
        setMobileNavOpen(detail.open);
        if (detail.open) setOpen(false);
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
        setPastThreshold(y > 380);
        if (y <= 80) {
          setHiddenByScroll(false);
        } else if (delta > 10) {
          setHiddenByScroll(true);
        } else if (delta < -10) {
          setHiddenByScroll(false);
        }
        lastY = y;
        ticking = false;
      });
    };

    syncOverlayFlags();
    setPastThreshold(window.scrollY > 380);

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
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isHiddenMobile = mobileNavOpen || (hiddenByScroll && !open);

  const handleScrollTop = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const handleSendMessage = async (text: string) => {
    const trimmed = sanitizeText(text, 400);
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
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

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSendMessage(draft);
  };

  const lastUserQuestion = [...messages].reverse().find((m) => m.role === "user")?.text;
  const escalationWhatsAppHref = lastUserQuestion
    ? getWhatsAppHref(
        location.pathname,
        `Hi Arch Computing — continuing from Ask Arch on ${location.pathname}. Question: "${sanitizeText(lastUserQuestion, 350)}"`
      )
    : whatsappHref;

  const openPanel = (tab: DockTab) => {
    setActiveTab(tab);
    setOpen(true);
    if (tab === "assistant") {
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 140);
    }
  };

  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant");

  return (
    <div
      ref={containerRef}
      data-floating-hidden={isHiddenMobile ? "true" : "false"}
      style={{
        bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
      }}
      className={`fixed right-3 sm:right-5 lg:right-6 z-[88] flex flex-col items-end transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHiddenMobile
          ? "translate-y-[140%] opacity-0 pointer-events-none md:translate-y-0 md:opacity-100 md:pointer-events-auto"
          : "translate-y-0 opacity-100 pointer-events-auto"
      } ${mobileNavOpen ? "!opacity-0 !pointer-events-none" : ""}`}
    >
      {/* Expandable 2-Mode Enterprise Drawer (Ask Arch Agent + Direct Channels) */}
      <AnimatePresence>
        {open && (
          <motion.section
            id="arch-assistant-dock-panel"
            aria-label="Arch Agent AI Assistant and Direct Channels"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-0 md:mb-3 w-[min(372px,calc(100vw-24px))] max-h-[min(560px,80dvh)] rounded-[22px] bg-[#16181E] text-white border border-white/14 shadow-[0_24px_64px_rgba(10,11,15,0.48)] flex flex-col overflow-hidden"
          >
            {/* Panel Header */}
            <div className="px-4 py-3 bg-[#1E212B] border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#5B4CE6]/25 border border-[#A5B4FC]/30 text-[#C7D2FE] inline-flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-semibold text-white truncate">
                      Arch Agent
                    </span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-['JetBrains_Mono'] text-[9.5px] uppercase tracking-[0.08em]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Online
                    </span>
                  </div>
                  <p className="text-[11px] text-[#C8CDD8] truncate">
                    Grounded AI guide · Human handoff ready
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Arch Agent panel"
                className="min-w-[44px] min-h-[44px] -mr-1.5 rounded-xl text-[#C8CDD8] hover:text-white hover:bg-white/10 inline-flex items-center justify-center active:scale-[0.95] transition-all shrink-0 cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            {/* 2-Tab Mode Switcher */}
            <div
              role="tablist"
              aria-label="Assistant mode"
              className="px-3 pt-2.5 pb-2 bg-[#16181E] border-b border-white/10 grid grid-cols-2 gap-1.5 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "assistant"}
                onClick={() => setActiveTab("assistant")}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "assistant"
                    ? "bg-white text-[#121317] shadow-xs"
                    : "text-[#CBD5E1] hover:bg-white/[0.07]"
                }`}
              >
                <Sparkles size={13} />
                <span>Ask Arch Agent</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "channels"}
                onClick={() => setActiveTab("channels")}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "channels"
                    ? "bg-white text-[#121317] shadow-xs"
                    : "text-[#CBD5E1] hover:bg-white/[0.07]"
                }`}
              >
                <WhatsAppIcon size={13} />
                <span>Direct Channels</span>
              </button>
            </div>

            {activeTab === "assistant" ? (
              <>
                {/* Message Feed */}
                <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 min-h-[190px]">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      {msg.role === "assistant" && msg.confidence && (
                        <span className="font-['JetBrains_Mono'] text-[9.5px] uppercase tracking-[0.09em] text-[#A5B4FC] mb-1 px-1">
                          {msg.confidence}
                        </span>
                      )}
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[1.52] ${
                          msg.role === "user"
                            ? "bg-[#B54D25] text-white rounded-br-md"
                            : "bg-[#222631] text-[#F1F5F9] border border-white/10 rounded-bl-md"
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.links && msg.links.length > 0 && (
                          <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                            {msg.links.map((link) =>
                              link.external ? (
                                <a
                                  key={link.href + link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/18 text-[11.5px] font-medium text-white transition-colors"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight size={11} />
                                </a>
                              ) : (
                                <Link
                                  key={link.href + link.label}
                                  to={link.href}
                                  onClick={() => setOpen(false)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/18 text-[11.5px] font-medium text-white transition-colors"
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
                    <div className="flex items-center gap-2 text-[12px] text-[#C8CDD8] px-1">
                      <Loader2 size={13} className="animate-spin text-[#A5B4FC]" />
                      <span>Verifying grounded answer…</span>
                    </div>
                  )}

                  {/* Contextual Follow-Up or Starter Prompt Chips */}
                  {!sending && (
                    <div className="pt-1 space-y-1.5">
                      <div className="font-['JetBrains_Mono'] text-[9.5px] uppercase tracking-[0.12em] text-[#9CA3AF] px-1">
                        {messages.length <= 1 ? "SUGGESTED QUESTIONS" : "ASK NEXT"}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(messages.length <= 1
                          ? promptChips
                          : lastAssistantMsg?.followUps ?? promptChips.slice(0, 2)
                        ).map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => void handleSendMessage(chip)}
                            className="text-left text-[12px] px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[#E5E7EB] active:scale-[0.98] transition-all cursor-pointer"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div ref={scrollEndRef} />
                </div>

                {/* Human Escalation Strip + Composer */}
                <div className="px-3.5 py-2.5 bg-[#1C1F28] border-t border-white/10 space-y-2 shrink-0">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#C8CDD8]">
                    <span className="truncate">Need an engineer directly?</span>
                    <a
                      href={escalationWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="shrink-0 inline-flex items-center gap-1 font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
                    >
                      <WhatsAppIcon size={12} />
                      <span>Handoff to WhatsApp</span>
                    </a>
                  </div>

                  <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                    <label htmlFor="arch-agent-chat-input" className="sr-only">
                      Ask Arch Agent a question
                    </label>
                    <input
                      ref={inputRef}
                      id="arch-agent-chat-input"
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Ask pricing, custom apps, or stack..."
                      maxLength={400}
                      className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-[#12141A] border border-white/14 text-[13.5px] text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#A5B4FC]"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim() || sending}
                      aria-label="Send message to Arch Agent"
                      className="w-11 h-11 rounded-xl bg-[#5B4CE6] hover:bg-[#4F40D4] disabled:opacity-45 text-white inline-flex items-center justify-center active:scale-[0.96] transition-all shrink-0 cursor-pointer"
                    >
                      <Send size={15} />
                    </button>
                  </form>

                  <p className="text-[10px] text-[#9CA3AF] leading-snug">
                    AI-generated guide (non-binding). Messages use our Arch Agent API &amp; tab sessionStorage. Don’t share passwords, IDs, or PINs.{" "}
                    <Link
                      to="/legal/privacy"
                      onClick={() => setOpen(false)}
                      className="underline text-[#CBD5E1] hover:text-white"
                    >
                      Privacy Notice
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              /* Direct Channels Tab */
              <div className="p-3 space-y-1.5 overflow-y-auto">
                <a
                  href={escalationWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#242730] hover:bg-[#2E323D] text-white text-[13.5px] font-medium flex items-center gap-3 active:scale-[0.98] transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-emerald-500/15 text-emerald-400 inline-flex items-center justify-center shrink-0">
                    <WhatsAppIcon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">WhatsApp Engineering Team</div>
                    <div className="text-[11px] text-[#C8CDD8] truncate">
                      Direct channel · {BRAND.phoneDisplay}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/contact");
                  }}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] text-[#F3F4F6] text-[13.5px] font-medium flex items-center gap-3 text-left active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-[#CD5E33]/20 text-[#F2A684] inline-flex items-center justify-center shrink-0">
                    <MessageSquareText size={15} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">Start a Project Brief</div>
                    <div className="text-[11px] text-[#C8CDD8] truncate">
                      2–4 wk software · 1–2 wk AI sprints
                    </div>
                  </div>
                </button>

                <a
                  href={phoneHref}
                  onClick={() => setOpen(false)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] text-[#F3F4F6] text-[13.5px] font-medium flex items-center gap-3 active:scale-[0.98] transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-white/10 text-white/90 inline-flex items-center justify-center shrink-0">
                    <Phone size={15} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">Call Studio Directly</div>
                    <div className="text-[11px] text-[#C8CDD8] truncate">
                      {BRAND.phoneDisplay} · Kampala &amp; Mukono
                    </div>
                  </div>
                </a>

                <a
                  href="https://arch-ai-pied-psi.vercel.app/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] text-[#F3F4F6] text-[13.5px] font-medium flex items-center gap-3 active:scale-[0.98] transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-[#5B4CE6]/25 text-[#C7D2FE] inline-flex items-center justify-center shrink-0">
                    <Bot size={15} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">Full Arch Agent Playground</div>
                    <div className="text-[11px] text-[#C8CDD8] truncate">
                      8 industry sandboxes · From $15/mo
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-[#9CA3AF] shrink-0" />
                </a>

                {pastThreshold && (
                  <div className="pt-1.5 mt-1 border-t border-white/10">
                    <button
                      type="button"
                      onClick={handleScrollTop}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl hover:bg-white/[0.07] text-[#C8CDD8] hover:text-white text-[13px] font-medium flex items-center gap-3 text-left active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-full bg-white/[0.07] text-white/85 inline-flex items-center justify-center shrink-0">
                        <ArrowUp size={14} strokeWidth={1.75} />
                      </span>
                      <span>Back to top</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Desktop Enterprise Right-Edge Dock (md:+) — Alibaba Cloud–inspired single capsule */}
      <div
        aria-label="Arch Computing quick dock"
        className="hidden md:flex flex-col items-center gap-1 p-1.5 rounded-2xl bg-[#16181E]/95 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl border border-white/14 shadow-[0_14px_38px_rgba(12,14,19,0.28)]"
      >
        <button
          type="button"
          onClick={() => (open && activeTab === "assistant" ? setOpen(false) : openPanel("assistant"))}
          aria-expanded={open && activeTab === "assistant"}
          aria-controls="arch-assistant-dock-panel"
          aria-label={open ? "Close Arch Agent assistant" : `Ask Arch Agent about ${contextTopic}`}
          className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-all active:scale-[0.95] cursor-pointer ${
            open && activeTab === "assistant"
              ? "bg-[#5B4CE6] text-white"
              : "bg-white/[0.08] hover:bg-[#5B4CE6] text-white"
          }`}
        >
          <span className="relative">
            {open && activeTab === "assistant" ? <X size={16} /> : <Bot size={16} />}
            {!(open && activeTab === "assistant") && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#16181E]"
              />
            )}
          </span>
          <span className="leading-none">AI</span>
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp about ${contextTopic}`}
          className="w-12 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#E5E7EB] hover:bg-emerald-500/20 hover:text-emerald-300 transition-all active:scale-[0.95]"
        >
          <WhatsAppIcon size={15} />
          <span className="leading-none">Chat</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setOpen(false);
            navigate("/contact");
          }}
          aria-label="Start a project brief"
          className="w-12 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#E5E7EB] hover:bg-white/10 hover:text-white transition-all active:scale-[0.95] cursor-pointer"
        >
          <MessageSquareText size={15} />
          <span className="leading-none">Brief</span>
        </button>

        {pastThreshold && (
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Back to top"
            className="w-12 h-10 rounded-xl border-t border-white/10 mt-0.5 pt-0.5 flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#C8CDD8] hover:bg-white/10 hover:text-white transition-all active:scale-[0.95] cursor-pointer"
          >
            <ArrowUp size={14} />
            <span className="leading-none">Top</span>
          </button>
        )}
      </div>

      {/* Mobile Compact Circular Trigger (<768px) — Hides While Drawer Is Open (Zero Redundant Close Button) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="arch-assistant-dock-panel"
          aria-label={`Open Arch Agent assistant and quick channels for ${contextTopic}`}
          aria-hidden={isHiddenMobile || undefined}
          tabIndex={isHiddenMobile ? -1 : 0}
          className="md:hidden inline-flex items-center justify-center w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-[#16181E]/95 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl hover:bg-[#232630] active:scale-[0.94] text-white shadow-[0_10px_28px_rgba(12,14,19,0.3)] border border-white/15 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
        >
          <span className="relative inline-flex items-center justify-center w-5 h-5">
            <Bot size={20} strokeWidth={1.85} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#16181E]"
            />
          </span>
        </button>
      )}
    </div>
  );
}
