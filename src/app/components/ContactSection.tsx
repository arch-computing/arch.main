import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { EnquiryComposer } from "./shared/EnquiryComposer";

type Props = {
  onClose: () => void;
};

export function ContactSection({ onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[120] bg-[#121317]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.165, 0.84, 0.44, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-3xl border border-[rgba(18,19,23,0.1)] shadow-2xl overflow-hidden my-auto"
        >
          <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-[rgba(18,19,23,0.08)] bg-[#F8F9FC]">
            <div>
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-0.5">
                START A CONVERSATION
              </div>
              <h2 id="contact-modal-title" className="text-xl font-medium tracking-tight text-[#121317]">
                Tell us what you are building
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="w-11 h-11 rounded-full bg-white border border-[rgba(18,19,23,0.1)] flex items-center justify-center text-[#121317] hover:bg-[#EFF2F7] transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-6 md:p-8 max-h-[82vh] overflow-y-auto">
            <EnquiryComposer compact />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
