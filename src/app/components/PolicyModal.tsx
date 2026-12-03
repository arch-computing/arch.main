import React, { useEffect } from "react";
import { Link } from "react-router";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import "./PolicyModal.css";

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  content: React.ReactNode;
  standaloneHref?: string;
}

export default function PolicyModal({
  isOpen,
  onClose,
  title,
  eyebrow,
  content,
  standaloneHref,
}: PolicyModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="policy-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="policy-backdrop" onClick={onClose} />

          <motion.div
            className="policy-panel"
            initial={{ y: 18, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Header (Never Scrolls Away) */}
            <div className="policy-header">
              <div>
                {eyebrow && (
                  <div className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#B54D25] mb-1">
                    <ShieldCheck size={13} />
                    <span>{eyebrow}</span>
                  </div>
                )}
                <h2
                  id="policy-modal-title"
                  className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#121317]"
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="policy-close-button shrink-0"
                aria-label="Close modal"
              >
                <X size={17} />
              </button>
            </div>

            {/* Clipped Scrollable Body (Scrollbar Stays Inside Rounded Container) */}
            <div className="policy-body">
              <div className="max-w-none">{content}</div>
            </div>

            {/* Pinned Bottom Utility Bar */}
            <div className="policy-footer">
              {standaloneHref ? (
                <Link
                  to={standaloneHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B54D25] hover:text-[#121317] transition-colors"
                >
                  <span>Open standalone legal page</span>
                  <ArrowUpRight size={14} />
                </Link>
              ) : (
                <span className="text-xs text-[#4B5563]">Arch Computing · Republic of Uganda</span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
