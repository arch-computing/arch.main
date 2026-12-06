import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export function FloatingScrollButton() {
  const [pastThreshold, setPastThreshold] = useState(false);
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
        setPastThreshold(y > 420);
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
    setPastThreshold(window.scrollY > 420);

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isHidden =
    !pastThreshold || hiddenByScroll || mobileNavOpen || (isMobileViewport && cookieBannerOpen);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      aria-hidden={isHidden || undefined}
      tabIndex={isHidden ? -1 : 0}
      data-floating-hidden={isHidden ? "true" : "false"}
      style={{
        bottom: "calc(4.125rem + env(safe-area-inset-bottom, 0px))",
        transform: isHidden ? "translate3d(0, 120%, 0)" : "translate3d(0, 0, 0)",
        opacity: isHidden ? 0 : 1,
        pointerEvents: isHidden ? "none" : "auto",
      }}
      className="fixed right-3.5 sm:right-5 lg:right-7 z-[87] w-11 h-11 min-w-[44px] min-h-[44px] bg-white supports-[backdrop-filter:blur(1px)]:bg-white/92 supports-[backdrop-filter:blur(1px)]:backdrop-blur-md text-[#121317] border border-[rgba(18,19,23,0.12)] rounded-full flex items-center justify-center hover:bg-[#F8F9FC] active:scale-[0.95] shadow-[0_8px_22px_rgba(18,19,23,0.12)] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <ChevronUp size={19} />
    </button>
  );
}
