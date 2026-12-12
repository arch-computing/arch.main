import { lazy, Suspense } from "react";
import { Outlet, useRouteError, useSearchParams } from "react-router";
import { AnimatePresence } from "motion/react";
import { RotateCw, ArrowLeft } from "lucide-react";
import { BRAND_LOGO } from "../brand";
import { Navbar } from "./Navbar";
import { ScrollToTop } from "./ScrollToTop";
import { RouteMeta } from "./shared/RouteMeta";

const Footer = lazy(() => import("./Footer").then((m) => ({ default: m.Footer })));
const FloatingScrollButton = lazy(() =>
  import("./FloatingScrollButton").then((m) => ({ default: m.FloatingScrollButton }))
);
const FloatingWhatsAppButton = lazy(() =>
  import("./shared/FloatingWhatsAppButton").then((m) => ({ default: m.FloatingWhatsAppButton }))
);

const ContactSection = lazy(() =>
  import("./ContactSection").then((m) => ({ default: m.ContactSection }))
);

export function Root() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isContactOpen = searchParams.get("contact") === "true";

  const closeContact = () => {
    setSearchParams((prev) => {
      prev.delete("contact");
      return prev;
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-[#121317]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <RouteMeta />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Suspense fallback={null}>
        <Footer />
        <FloatingScrollButton />
        <FloatingWhatsAppButton />
      </Suspense>

      <AnimatePresence>
        {isContactOpen && (
          <Suspense fallback={null}>
            <ContactSection onClose={closeContact} />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}

export function RouteErrorBoundary() {
  const error = useRouteError();
  const detail =
    error instanceof Error
      ? error.message
      : "A module update or temporary connection hiccup occurred.";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-[#FFF8F3] text-[#14110F] text-center"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-md w-full rounded-3xl bg-white border border-[rgba(20,17,15,0.08)] shadow-[0_24px_64px_rgba(20,17,15,0.08)] p-8 space-y-5">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] mx-auto">
          <img src={BRAND_LOGO} alt="" width={28} height={28} className="w-7 h-7 object-contain" />
        </div>
        <div className="space-y-2">
          <p className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25]">
            ARCH COMPUTING
          </p>
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#14110F]">
            Let&apos;s refresh this view
          </h1>
          <p className="text-sm text-[#4B5563] leading-relaxed">
            A new build or interrupted network request prevented this view from loading cleanly.
          </p>
          <p className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280] bg-[#F8F9FC] rounded-xl px-3 py-2 break-words">
            {detail}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14110F] hover:bg-[#B54D25] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCw size={15} />
            <span>Reload Page</span>
          </button>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFECE8] border border-[rgba(20,17,15,0.1)] text-[#14110F] text-sm font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Return Home</span>
          </a>
        </div>
      </div>
    </div>
  );
}
