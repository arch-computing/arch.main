import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Lock, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { OPEN_COOKIE_SETTINGS_EVENT } from "../policies";

export const COOKIE_CONSENT_STORAGE_KEY = "arch_cookie_consent_v1";

interface ConsentPreferences {
  essential: true;
  preferences: boolean;
  updatedAt: string;
}

function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.preferences === "boolean") {
      return {
        essential: true,
        preferences: parsed.preferences,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function CookieConsentBanner() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefsEnabled, setPrefsEnabled] = useState(true);

  useEffect(() => {
    const existing = readStoredConsent();
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 650);
      return () => window.clearTimeout(timer);
    }
    setPrefsEnabled(existing.preferences);
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const existing = readStoredConsent();
      if (existing) setPrefsEnabled(existing.preferences);
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, []);

  const saveChoice = (preferences: boolean) => {
    const record: ConsentPreferences = {
      essential: true,
      preferences,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors cleanly
    }
    setPrefsEnabled(preferences);
    setVisible(false);
    setShowCustomize(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Cookie and local storage preferences"
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-20 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:w-[min(680px,calc(100vw-32px))] z-[85] rounded-2xl bg-white/96 backdrop-blur-2xl border border-[rgba(18,19,23,0.12)] shadow-[0_24px_64px_rgba(11,13,18,0.18)] p-4 sm:p-5 text-[#121317] print:hidden"
        >
          {/* Compact Top Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] flex items-center justify-center shrink-0">
                <ShieldCheck size={15} className="text-[#CD5E33]" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#121317] tracking-[-0.01em]">
                    Your Privacy &amp; Zero-Tracker Storage
                  </span>
                  <span className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    0 Ad Pixels
                  </span>
                </div>
                <p className="text-[13px] text-[#374151] leading-relaxed mt-1">
                  Arch Computing uses essential first-party browser storage and zero third-party ad trackers. Review our{" "}
                  <Link
                    to="/legal/cookies"
                    onClick={() => setVisible(false)}
                    className="text-[#B54D25] font-medium underline underline-offset-2 hover:text-[#121317]"
                  >
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/legal/privacy"
                    onClick={() => setVisible(false)}
                    className="text-[#B54D25] font-medium underline underline-offset-2 hover:text-[#121317]"
                  >
                    Privacy Notice
                  </Link>
                  .
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => saveChoice(false)}
              aria-label="Dismiss banner with essential storage only"
              className="w-7 h-7 rounded-full hover:bg-[#EFF2F7] flex items-center justify-center text-[#4B5563] hover:text-[#121317] transition-colors cursor-pointer shrink-0"
            >
              <X size={15} />
            </button>
          </div>

          {/* Layer 2: Granular PDPO / GDPR Preference Drawer */}
          {showCustomize && (
            <div className="mt-4 pt-4 border-t border-[rgba(18,19,23,0.09)] space-y-3 text-[13px]">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3.5 py-2.5">
                <div>
                  <div className="font-medium text-[#121317] flex items-center gap-1.5">
                    <Lock size={13} className="text-emerald-700" />
                    <span>Strictly Necessary Storage</span>
                  </div>
                  <div className="text-xs text-[#4B5563]">
                    Consent preference state (
                    <code className="font-['JetBrains_Mono'] text-[11px] bg-white px-1 py-0.5 rounded border border-[rgba(18,19,23,0.08)]">
                      arch_cookie_consent_v1
                    </code>
                    ) &amp; core routing.
                  </div>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                  Always Active
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3.5 py-2.5">
                <div>
                  <div className="font-medium text-[#121317]">
                    Interactive Sandbox &amp; UX Preferences
                  </div>
                  <div className="text-xs text-[#4B5563]">
                    Remembers currency/demo view filters locally on your device.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefsEnabled}
                  aria-label="Toggle interactive sandbox and UX preferences"
                  onClick={() => setPrefsEnabled((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all hover:opacity-90 cursor-pointer ${
                    prefsEnabled ? "bg-[#121317]" : "bg-[#CBD5E1]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      prefsEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3.5 py-2.5">
                <div>
                  <div className="font-medium text-[#121317]">
                    Advertising, Retargeting &amp; Surveillance Scripts
                  </div>
                  <div className="text-xs text-[#4B5563]">
                    No Meta Pixel, ad networks, or cross-site tracking beacons exist on this site.
                  </div>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs px-2.5 py-1 rounded-full bg-white text-[#4B5563] border border-[rgba(18,19,23,0.1)] shrink-0">
                  Not Used
                </span>
              </div>
            </div>
          )}

          {/* Symmetrical Action Row (Zero Dark Patterns) */}
          <div className="mt-4 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {!showCustomize && (
                <button
                  type="button"
                  onClick={() => setShowCustomize(true)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.12)] text-xs font-medium text-[#374151] hover:text-[#121317] transition-colors cursor-pointer"
                >
                  <SlidersHorizontal size={13} />
                  <span>Customize</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <button
                type="button"
                onClick={() => saveChoice(false)}
                className="min-h-[38px] px-4 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.18)] text-xs font-semibold text-[#121317] transition-colors cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => saveChoice(showCustomize ? prefsEnabled : true)}
                className="min-h-[38px] px-4 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {showCustomize ? "Save Preferences" : "Accept All"}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
