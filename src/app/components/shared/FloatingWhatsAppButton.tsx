import { BRAND } from "../../brand";
import { useContextualContactLinks } from "../../utils/contactLinks";
import { WhatsAppIcon } from "./ChannelBrandIcons";

export function FloatingWhatsAppButton() {
  const { whatsappHref, contextTopic } = useContextualContactLinks();

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp about ${contextTopic}`}
      title={`WhatsApp ${BRAND.name} — ${contextTopic}`}
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
      className="fixed bottom-5 right-4 lg:bottom-7 lg:right-7 z-[88] inline-flex items-center gap-2 px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-full bg-[#121317]/92 backdrop-blur-xl hover:bg-[#2F3034] active:scale-95 text-white text-xs font-medium shadow-[0_10px_28px_rgba(18,19,23,0.24)] border border-white/15 transition-all group"
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
      <WhatsAppIcon size={16} />
      <span className="sm:hidden">Chat</span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
