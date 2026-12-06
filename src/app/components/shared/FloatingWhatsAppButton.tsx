import { useEffect, useState } from "react";
import { BRAND } from "../../brand";
import { useContextualContactLinks } from "../../utils/contactLinks";
import { WhatsAppIcon } from "./ChannelBrandIcons";

export function FloatingWhatsAppButton() {
  const { whatsappHref, contextTopic } = useContextualContactLinks();
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const syncOverlayFlags = () => {
      const root = document.documentElement;
      setMobileNavOpen(root.getAttribute("data-mobile-nav-open") === "true");
      setCookieBannerOpen(root.getAttribute("data-cookie-banner-open") === "true");
    };

    const handleNavEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") {
        setMobileNavOpen(detail.open);
      } else {
        syncOverlayFlags();
      }
    };

    const handleCookieEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") {
        setCookieBannerOpen(detail.open);
      } else {
        syncOverlayFlags();
      }
    };

    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 640);
    };

    let lastY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY;
        if (y <= 72) {
          setHiddenByScroll(false);
        } else if (delta > 6) {
          setHiddenByScroll(true);
        } else if (delta < -6) {
          setHiddenByScroll(false);
        }
        lastY = y;
        ticking = false;
      });
    };

    syncOverlayFlags();
    handleResize();

    const observer = new MutationObserver(syncOverlayFlags);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mobile-nav-open", "data-cookie-banner-open"],
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("arch:mobile-nav-change", handleNavEvent);
    window.addEventListener("arch:cookie-banner-change", handleCookieEvent);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("arch:mobile-nav-change", handleNavEvent);
      window.removeEventListener("arch:cookie-banner-change", handleCookieEvent);
    };
  }, []);

  const isHidden = mobileNavOpen || hiddenByScroll || (isMobileViewport && cookieBannerOpen);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp about ${contextTopic}`}
      aria-hidden={isHidden || undefined}
      tabIndex={isHidden ? -1 : 0}
      title={`WhatsApp ${BRAND.name} — ${contextTopic}`}
      data-floating-hidden={isHidden ? "true" : "false"}
      style={{
        bottom: "calc(0.875rem + env(safe-area-inset-bottom, 0px))",
        transform: isHidden ? "translate3d(0, 120%, 0)" : "translate3d(0, 0, 0)",
        opacity: isHidden ? 0 : 1,
        pointerEvents: isHidden ? "none" : "auto",
      }}
      className="fixed right-3.5 sm:right-5 lg:right-7 z-[88] inline-flex items-center justify-center gap-2 w-11 h-11 min-w-[44px] min-h-[44px] sm:w-auto sm:h-11 sm:px-4 rounded-full bg-[#121317] supports-[backdrop-filter:blur(1px)]:bg-[#121317]/90 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl hover:bg-[#2F3034] active:scale-[0.95] text-white text-xs font-medium shadow-[0_10px_28px_rgba(18,19,23,0.24)] border border-white/15 transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group"
    >
      <span
        aria-hidden="true"
        className="absolute top-1.5 right-1.5 sm:static w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse"
      />
      <WhatsAppIcon size={17} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
