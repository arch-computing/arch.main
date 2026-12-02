import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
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
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 left-4 right-4 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-[390px] z-[85] rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(18,19,23,0.12)] shadow-[0_20px_50px_rgba(18,19,23,0.14)] p-4 text-[#121317] print:hidden"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#CD5E33] shrink-0" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#121317]">
                Zero Ad Trackers
              </span>
            </div>
            <button
              type="button"
              onClick={() => saveChoice(false)}
              aria-label="Dismiss with essential storage only"
              className="w-6 h-6 rounded-full hover:bg-[#F2F4F8] flex items-center justify-center text-[#6B7280] hover:text-[#121317] transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>

          <p className="text-xs text-[#45474D] leading-relaxed mt-2">
            Arch Computing uses zero third-party ad cookies — only essential browser storage for site preferences and interactive sandboxes.{" "}
            <Link
              to="/legal/cookies"
              className="text-[#CD5E33] hover:underline font-medium"
            >
              Cookie Policy
            </Link>
          </p>

          {showCustomize && (
            <div className="mt-3 pt-3 border-t border-[rgba(18,19,23,0.08)] space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-medium text-[#121317]">Essential Storage</div>
                  <div className="text-[11px] text-[#6B7280]">Consent choice &amp; core navigation</div>
                </div>
                <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ALWAYS ON
                </span>
              </div>
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <div>
                  <div className="font-medium text-[#121317]">Sandbox &amp; UX Preferences</div>
                  <div className="text-[11px] text-[#6B7280]">Remembers interactive demo views</div>
                </div>
                <input
                  type="checkbox"
                  checked={prefsEnabled}
                  onChange={(e) => setPrefsEnabled(e.target.checked)}
                  className="accent-[#CD5E33] w-4 h-4 rounded cursor-pointer"
                />
              </label>
            </div>
          )}

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveChoice(showCustomize ? prefsEnabled : true)}
              className="px-3.5 py-1.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              {showCustomize ? "Save Preferences" : "Accept All"}
            </button>
            <button
              type="button"
              onClick={() => saveChoice(false)}
              className="px-3 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            {!showCustomize && (
              <button
                type="button"
                onClick={() => setShowCustomize(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs text-[#6B7280] hover:text-[#121317] transition-colors cursor-pointer"
              >
                <SlidersHorizontal size={12} />
                <span>Customize</span>
              </button>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
