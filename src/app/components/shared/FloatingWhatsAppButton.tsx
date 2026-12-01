import { MessageCircle } from "lucide-react";
import { BRAND } from "../../brand";

export function FloatingWhatsAppButton() {
  return (
    <a
      href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
        "Hello Arch Computing, I would like to discuss a project."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Arch Computing on WhatsApp"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
      className="fixed bottom-5 right-4 lg:bottom-7 lg:right-7 z-[88] inline-flex items-center gap-2 px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-full bg-[#121317]/95 backdrop-blur-md hover:bg-[#2F3034] active:scale-95 text-white text-xs font-medium shadow-[0_10px_28px_rgba(18,19,23,0.22)] border border-white/10 transition-all group"
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
      <MessageCircle size={15} className="text-emerald-400 shrink-0" />
      <span className="sm:hidden">Chat</span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
