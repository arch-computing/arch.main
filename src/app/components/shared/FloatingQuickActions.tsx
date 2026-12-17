import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, MessageSquareText, Phone, Plus } from "lucide-react";
import { BRAND } from "../../brand";
import { useContextualContactLinks } from "../../utils/contactLinks";
import { WhatsAppIcon } from "./ChannelBrandIcons";

export function FloatingQuickActions() {
  const { whatsappHref, phoneHref, contextTopic } = useContextualContactLinks();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [pastThreshold, setPastThreshold] = useState(false);
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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
        } else if (delta > 8) {
          setHiddenByScroll(true);
          setOpen(false);
        } else if (delta < -8) {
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

  const isHidden = mobileNavOpen || (hiddenByScroll && !open);

  const handleScrollTop = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <div
      ref={containerRef}
      data-floating-hidden={isHidden ? "true" : "false"}
      style={{
        bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
        transform: isHidden ? "translate3d(0, 140%, 0)" : "translate3d(0, 0, 0)",
        opacity: isHidden ? 0 : 1,
        pointerEvents: isHidden ? "none" : "auto",
      }}
      className="fixed right-4 sm:right-5 lg:right-7 z-[88] flex flex-col items-end transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="arch-quick-actions-menu"
            role="menu"
            aria-label="Quick contact and navigation actions"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.92, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 6 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-2.5 w-[236px] rounded-[20px] bg-[#1A1C22]/96 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl text-white border border-white/12 shadow-[0_20px_50px_rgba(18,19,23,0.32)] p-2 space-y-1"
          >
            <a
              role="menuitem"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="w-full min-h-[44px] px-3 py-2 rounded-[12px] bg-[#242730] hover:bg-[#2E323D] text-white text-[13.5px] font-medium flex items-center gap-2.5 active:scale-[0.98] transition-all"
            >
              <span className="w-7 h-7 rounded-full bg-emerald-500/15 text-emerald-400 inline-flex items-center justify-center shrink-0">
                <WhatsAppIcon size={15} />
              </span>
              <span className="min-w-0 flex-1 truncate">WhatsApp Team</span>
            </a>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                navigate("/contact");
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-[12px] hover:bg-white/[0.07] text-[#F3F4F6] text-[13.5px] font-medium flex items-center gap-2.5 text-left active:scale-[0.98] transition-all"
            >
              <span className="w-7 h-7 rounded-full bg-[#CD5E33]/20 text-[#F2A684] inline-flex items-center justify-center shrink-0">
                <MessageSquareText size={14} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1 truncate">Start a Project Brief</span>
            </button>

            <a
              role="menuitem"
              href={phoneHref}
              onClick={() => setOpen(false)}
              className="w-full min-h-[44px] px-3 py-2 rounded-[12px] hover:bg-white/[0.07] text-[#F3F4F6] text-[13.5px] font-medium flex items-center gap-2.5 active:scale-[0.98] transition-all"
            >
              <span className="w-7 h-7 rounded-full bg-white/10 text-white/85 inline-flex items-center justify-center shrink-0">
                <Phone size={14} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1 truncate">{BRAND.phoneDisplay}</span>
            </a>

            {pastThreshold && (
              <div className="pt-1 mt-1 border-t border-white/10">
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleScrollTop}
                  className="w-full min-h-[44px] px-3 py-2 rounded-[12px] hover:bg-white/[0.07] text-[#C8CDD8] hover:text-white text-[13px] font-medium flex items-center gap-2.5 text-left active:scale-[0.98] transition-all"
                >
                  <span className="w-7 h-7 rounded-full bg-white/[0.07] text-white/80 inline-flex items-center justify-center shrink-0">
                    <ArrowUp size={14} strokeWidth={1.75} />
                  </span>
                  <span>Back to top</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single Unified Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="arch-quick-actions-menu"
        aria-label={
          open
            ? "Close quick actions"
            : `Quick contact actions for ${contextTopic}`
        }
        aria-hidden={isHidden || undefined}
        tabIndex={isHidden ? -1 : 0}
        className="inline-flex items-center justify-center gap-2 h-12 min-w-[48px] min-h-[48px] px-3 sm:px-4 rounded-full bg-[#181A20] supports-[backdrop-filter:blur(1px)]:bg-[#181A20]/94 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl hover:bg-[#262933] active:scale-[0.96] text-white text-[13px] font-medium shadow-[0_12px_32px_rgba(18,19,23,0.22)] border border-white/14 transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        <span className="relative inline-flex items-center justify-center w-5 h-5">
          {open ? (
            <Plus
              size={18}
              strokeWidth={2}
              className="rotate-45 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              aria-hidden="true"
            />
          ) : (
            <>
              <WhatsAppIcon size={17} />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#181A20]"
              />
            </>
          )}
        </span>
        <span className="hidden sm:inline whitespace-nowrap">
          {open ? "Close" : "Quick actions"}
        </span>
      </button>
    </div>
  );
}
