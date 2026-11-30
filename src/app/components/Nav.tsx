import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Services", to: "/capabilities" },
  { label: "Automation & AI", to: "/services/automation" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/**
 * Primary navigation bar synchronized across desktop, tablet, and mobile viewports.
 * Built with Prototype D dark-first tokens and 48px minimum touch targets.
 */
export function Nav() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I would like to request a quote for my business."
  )}`;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-bg-dark md:bg-bg-dark/95 md:backdrop-blur-md border-b border-border-dark font-sans-app">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-accent-keystone focus:text-text-ink focus:px-5 focus:py-3 focus:rounded-full focus:font-bold focus:text-sm focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-18 py-3 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 min-h-12 pr-2 rounded-[var(--radius-sm)] text-text-white focus-visible:outline-2 focus-visible:outline-accent-keystone focus-visible:outline-offset-2"
        >
          <span className="w-10 h-10 rounded-[var(--radius-sm)] border border-border-dark bg-bg-dark-surface p-1.5 inline-flex items-center justify-center shrink-0">
            <img
              src={BRAND_LOGO}
              alt=""
              width={28}
              height={28}
              className="w-full h-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-extrabold text-base tracking-tight text-text-white">
              {BRAND.name}
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-accent-text-dark">
              {BRAND.location}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`min-h-12 px-4 inline-flex items-center rounded-[var(--radius-sm)] text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-bg-dark-surface text-text-white border border-border-dark"
                    : "text-text-muted hover:text-text-white hover:bg-bg-dark-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm transition-colors"
          >
            <span>Get a quote</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden min-h-12 min-w-12 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-border-dark bg-bg-dark-surface text-text-white hover:bg-bg-dark-elevated transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-border-dark bg-bg-dark-surface px-4 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                  className={`min-h-12 px-4 rounded-[var(--radius-sm)] flex items-center justify-between text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-bg-dark text-text-white border border-accent-keystone"
                      : "text-text-white bg-bg-dark/60 border border-border-dark hover:bg-bg-dark"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-accent-text-dark"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-border-dark-subtle flex flex-col gap-2">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-5 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Get a quote on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={`tel:${BRAND.phone}`}
              className="min-h-12 px-5 rounded-full bg-bg-dark border border-border-dark text-text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-text-dark" strokeWidth={2} aria-hidden="true" />
              <span>Call {BRAND.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
