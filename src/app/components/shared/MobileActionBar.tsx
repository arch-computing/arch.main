import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { BRAND } from "../../brand";

export function MobileActionBar() {
  const navigate = useNavigate();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[85] lg:hidden bg-white/95 backdrop-blur-md border-t border-[rgba(18,19,23,0.1)] shadow-[0_-4px_20px_rgba(18,19,23,0.06)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="grid grid-cols-3 h-14 text-xs font-medium">
        <a
          href={`tel:${BRAND.phone}`}
          className="flex items-center justify-center gap-1.5 text-[#121317] border-r border-[rgba(18,19,23,0.08)] active:bg-[#F8F9FC]"
        >
          <Phone size={15} />
          <span>Call</span>
        </a>

        <a
          href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
            "Hello Arch Computing, I would like to discuss a software project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[#0F766E] border-r border-[rgba(18,19,23,0.08)] active:bg-[#F8F9FC]"
        >
          <MessageCircle size={15} />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => navigate("/contact")}
          className="flex items-center justify-center gap-1.5 bg-[#CD5E33] text-white font-semibold active:bg-[#B54D25]"
        >
          <span>Get Quote</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
