import { MessageSquare, Phone } from "lucide-react";
import { BRAND } from "../brand";

/**
 * Sticky mobile thumb-zone action bar rendered below 768px viewports.
 * Provides instant one-tap WhatsApp quote and voice call actions.
 */
export function StickyMobileBar() {
  const quoteHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    "Hello Arch Computing, I would like to request a quote for my business."
  )}`;

  return (
    <aside
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-bg-dark border-t border-border-dark px-4 py-2 font-sans-app"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <a
          href={quoteHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-12 px-4 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>

        <a
          href={`tel:${BRAND.phone}`}
          className="flex-1 min-h-12 px-4 rounded-full bg-bg-dark-surface hover:bg-bg-dark-elevated text-text-white border border-border-dark font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Phone className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Call Us</span>
        </a>
      </div>
    </aside>
  );
}
