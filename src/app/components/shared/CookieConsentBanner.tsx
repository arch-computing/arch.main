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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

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

  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    if (visible) {
      html.setAttribute("data-cookie-banner-open", "true");
      window.dispatchEvent(
        new CustomEvent("arch:cookie-banner-change", { detail: { open: true } })
      );
    } else {
      html.removeAttribute("data-cookie-banner-open");
      window.dispatchEvent(
        new CustomEvent("arch:cookie-banner-change", { detail: { open: false } })
      );
    }
    return () => {
      html.removeAttribute("data-cookie-banner-open");
      window.dispatchEvent(
        new CustomEvent("arch:cookie-banner-change", { detail: { open: false } })
      );
    };
  }, [visible]);

  useEffect(() => {
    const syncNav = () => {
      setMobileNavOpen(document.documentElement.getAttribute("data-mobile-nav-open") === "true");
    };
    const handleNavEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") {
        setMobileNavOpen(detail.open);
      } else {
        syncNav();
      }
    };
    syncNav();
    window.addEventListener("arch:mobile-nav-change", handleNavEvent);
    return () => window.removeEventListener("arch:mobile-nav-change", handleNavEvent);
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
      {visible && !mobileNavOpen && (
        <motion.aside
          role="region"
          aria-label="Cookie and local storage preferences"
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          style={{
            bottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
          }}
          className="fixed left-2.5 right-2.5 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:w-[min(680px,calc(100vw-32px))] max-w-[calc(100vw-20px)] max-h-[82dvh] overflow-y-auto overflow-x-hidden z-[85] rounded-2xl bg-white supports-[backdrop-filter:blur(1px)]:bg-white/95 supports-[backdrop-filter:blur(1px)]:backdrop-blur-2xl border border-[rgba(18,19,23,0.12)] shadow-[0_24px_64px_rgba(11,13,18,0.18)] p-3.5 sm:p-5 text-[#121317] print:hidden"
        >
          {/* Compact Top Row */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] flex items-center justify-center shrink-0">
                <ShieldCheck size={15} className="text-[#CD5E33]" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-[13.5px] sm:text-sm font-semibold text-[#121317] tracking-[-0.01em] leading-snug">
                    Your Privacy &amp; Zero-Tracker Storage
                  </span>
                  <span className="font-['JetBrains_Mono'] text-[10.5px] sm:text-xs uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 whitespace-nowrap">
                    0 Ad Pixels
                  </span>
                </div>
                <p className="text-[12.5px] sm:text-[13px] text-[#374151] leading-relaxed mt-1 break-words">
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
              className="w-11 h-11 min-w-[44px] min-h-[44px] -mt-1.5 -mr-1.5 rounded-full hover:bg-[#EFF2F7] active:scale-[0.95] flex items-center justify-center text-[#4B5563] hover:text-[#121317] transition-all cursor-pointer shrink-0"
            >
              <X size={16} />
            </button>
          </div>

          {/* Layer 2: Granular PDPO / GDPR Preference Drawer */}
          {showCustomize && (
            <div className="mt-3.5 pt-3.5 border-t border-[rgba(18,19,23,0.09)] space-y-2.5 text-[12.5px] sm:text-[13px]">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3 py-2.5">
                <div className="min-w-0">
                  <div className="font-medium text-[#121317] flex items-center gap-1.5">
                    <Lock size={13} className="text-emerald-700 shrink-0" />
                    <span>Strictly Necessary Storage</span>
                  </div>
                  <div className="text-xs text-[#4B5563] break-words">
                    Consent preference state (
                    <code className="font-['JetBrains_Mono'] text-[11px] bg-white px-1 py-0.5 rounded border border-[rgba(18,19,23,0.08)] break-all">
                      arch_cookie_consent_v1
                    </code>
                    ) &amp; core routing.
                  </div>
                </div>
                <span className="font-['JetBrains_Mono'] text-[11px] sm:text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                  Always Active
                </span>
              </div>

              <div className="flex items-center justify-between gap-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3 py-2">
                <div className="min-w-0">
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
                  className="min-h-[44px] min-w-[48px] inline-flex items-center justify-center shrink-0 cursor-pointer active:scale-[0.96] transition-transform"
                >
                  <span
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      prefsEnabled ? "bg-[#121317]" : "bg-[#CBD5E1]"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        prefsEnabled ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] px-3 py-2.5">
                <div className="min-w-0">
                  <div className="font-medium text-[#121317]">
                    Advertising, Retargeting &amp; Surveillance Scripts
                  </div>
                  <div className="text-xs text-[#4B5563]">
                    No Meta Pixel, ad networks, or cross-site tracking beacons exist on this site.
                  </div>
                </div>
                <span className="font-['JetBrains_Mono'] text-[11px] sm:text-xs px-2.5 py-1 rounded-full bg-white text-[#4B5563] border border-[rgba(18,19,23,0.1)] shrink-0">
                  Not Used
                </span>
              </div>
            </div>
          )}

          {/* Symmetrical Action Row (Zero Dark Patterns, 44px Touch Targets) */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {!showCustomize && (
                <button
                  type="button"
                  onClick={() => setShowCustomize(true)}
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3 sm:px-3.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.12)] text-[11.5px] sm:text-xs font-medium text-[#374151] hover:text-[#121317] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                >
                  <SlidersHorizontal size={12} />
                  <span>Customize</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 ml-auto">
              <button
                type="button"
                onClick={() => saveChoice(false)}
                className="min-h-[44px] px-3 sm:px-4 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.18)] text-[11.5px] sm:text-xs font-semibold text-[#121317] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => saveChoice(showCustomize ? prefsEnabled : true)}
                className="min-h-[44px] px-3.5 sm:px-4 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-[11.5px] sm:text-xs font-semibold active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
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
