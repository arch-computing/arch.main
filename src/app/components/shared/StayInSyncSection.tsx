import { FormEvent, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  FileText,
  Film,
  Sparkles,
} from "lucide-react";
import { OPEN_POLICY_MODAL_EVENT } from "../policies";
import { WhatsAppIcon } from "./ChannelBrandIcons";
import { ScrollReveal } from "./ScrollMotion";
import { useContextualContactLinks } from "../../utils/contactLinks";

type TopicId = "all" | "cases" | "aura" | "engineering" | "ads";

interface TopicOption {
  id: TopicId;
  label: string;
  Icon: typeof Sparkles;
}

const TOPICS: TopicOption[] = [
  { id: "all", label: "All Updates", Icon: Sparkles },
  { id: "cases", label: "Shipped Case Studies", Icon: FileText },
  { id: "aura", label: "Aura AI Pilots", Icon: Bot },
  { id: "engineering", label: "Engineering Notes", Icon: Code2 },
  { id: "ads", label: "Ads & Creative Studio", Icon: Film },
];

export function StayInSyncSection({
  surface = "white",
}: {
  surface?: "white" | "whisper";
}) {
  const reduceMotion = useReducedMotion();
  const { whatsappHref } = useContextualContactLinks("Product Updates & Engineering Dispatches");

  const [selectedTopics, setSelectedTopics] = useState<TopicId[]>(["all"]);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (id: TopicId) => {
    setSubmitted(false);
    if (id === "all") {
      setSelectedTopics(["all"]);
      return;
    }
    setSelectedTopics((prev) => {
      const withoutAll = prev.filter((item) => item !== "all");
      const exists = withoutAll.includes(id);
      const next = exists ? withoutAll.filter((i) => i !== id) : [...withoutAll, id];
      return next.length === 0 ? ["all"] : next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setErrorMsg("Enter a valid email address so we know where to send dispatches.");
      return;
    }
    if (!agreed) {
      setErrorMsg("Accept the privacy note below to confirm your dispatch preferences.");
      return;
    }

    setErrorMsg(null);
    try {
      window.localStorage.setItem(
        "arch_sync_sub",
        JSON.stringify({
          email: cleaned,
          topics: selectedTopics,
          subscribedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore storage failure in restricted browsing modes
    }
    setSubmitted(true);
  };

  const selectedLabels = TOPICS.filter((t) => selectedTopics.includes(t.id)).map((t) => t.label);

  return (
    <section
      id="stay-in-sync"
      className={`py-12 md:py-24 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal>
          <div className="rounded-2xl sm:rounded-[36px] md:rounded-[40px] bg-[#F4F6FA] border border-[rgba(18,19,23,0.06)] px-4 sm:px-10 md:px-16 py-8 sm:py-16 md:py-20 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-[clamp(1.65rem,5.2vw,2.875rem)] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-3 sm:mb-3.5">
                Stay in sync with Arch Computing
              </h2>
              <p className="text-[14.5px] sm:text-[17px] text-[#45474D] leading-[1.6] mb-6 sm:mb-8">
                Get notified when we ship new system breakdowns, open Aura AI pilot slots, or release studio creative playbooks.
              </p>
            </div>

            {/* Multi-Select Topic Chips */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-3xl mx-auto mb-6 sm:mb-8"
              role="group"
              aria-label="Subscription topics"
            >
              {TOPICS.map(({ id, label, Icon }) => {
                const active = selectedTopics.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTopic(id)}
                    className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all active:scale-[0.97] cursor-pointer ${
                      active
                        ? "bg-[#121317] text-white border-[#121317] shadow-xs"
                        : "bg-white hover:bg-[#FAF6F3] text-[#45474D] hover:text-[#121317] border-[rgba(18,19,23,0.08)]"
                    }`}
                  >
                    {active ? (
                      <Check size={13} className="text-[#CD5E33] shrink-0" />
                    ) : (
                      <Icon size={13} className="text-[#6B7280] shrink-0" />
                    )}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Email Pill Form or Confirmation */}
            <div className="max-w-xl mx-auto">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmed"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl sm:rounded-3xl bg-white border border-emerald-200 p-4 sm:p-6 shadow-xs text-left"
                  >
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#121317] break-words">
                            Dispatch preferences saved for {email.trim()}
                          </div>
                          <p className="text-xs text-[#45474D] mt-1">
                            Active tracks: {selectedLabels.join(" · ")}. Unsubscribe anytime.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="min-h-[44px] px-2.5 inline-flex items-center text-xs font-medium text-[#CD5E33] hover:text-[#121317] active:scale-[0.97] shrink-0 underline cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={reduceMotion ? false : { opacity: 0.85 }}
                    animate={{ opacity: 1 }}
                    className="space-y-3"
                    noValidate
                  >
                    <div className="rounded-full bg-white border border-[rgba(18,19,23,0.14)] focus-within:border-[#121317] focus-within:ring-4 focus-within:ring-[#121317]/5 p-1 sm:p-1.5 pl-3.5 sm:pl-6 flex items-center gap-1.5 sm:gap-2 shadow-[0_4px_18px_rgba(18,19,23,0.03)] transition-all">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                        }}
                        placeholder="Enter your email address"
                        aria-label="Email address for product updates"
                        className="min-w-0 flex-1 min-h-[44px] bg-transparent text-base sm:text-[15px] text-[#121317] placeholder:text-[#6B7280] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#121317] hover:bg-[#CD5E33] active:scale-[0.97] text-white text-xs sm:text-sm font-medium transition-colors shrink-0 cursor-pointer"
                      >
                        Subscribe
                      </button>
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-[#B54D25]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-5 pt-1 text-xs text-[#45474D]">
                      <label className="min-h-[44px] inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreed}
                          onChange={(e) => {
                            setAgreed(e.target.checked);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          className="w-4 h-4 rounded accent-[#121317] shrink-0"
                        />
                        <span>
                          I accept Arch Computing’s{" "}
                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(
                                new CustomEvent(OPEN_POLICY_MODAL_EVENT, { detail: { type: "privacy" } })
                              )
                            }
                            className="underline hover:text-[#121317] py-1 cursor-pointer"
                          >
                            Privacy Policy
                          </button>
                          . Unsubscribe anytime.
                        </span>
                      </label>

                      <span className="hidden sm:inline text-[rgba(18,19,23,0.2)]">·</span>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-[#121317] hover:text-[#CD5E33] active:scale-[0.97] transition-all"
                      >
                        <WhatsAppIcon size={14} />
                        <span>Or message us on WhatsApp</span>
                        <ArrowRight size={12} />
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
