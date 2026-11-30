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
      className="hidden lg:inline-flex fixed bottom-7 right-7 z-[88] items-center gap-2 px-4 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium shadow-[0_12px_32px_rgba(18,19,23,0.22)] border border-white/10 group"
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400" />
      <MessageCircle size={16} className="text-emerald-400" />
      <span>WhatsApp</span>
    </a>
  );
}
