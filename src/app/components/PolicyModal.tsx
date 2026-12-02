import React, { useEffect } from "react";
import { Link } from "react-router";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import "./PolicyModal.css";

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: React.ReactNode;
  standaloneHref?: string;
}

export default function PolicyModal({
  isOpen,
  onClose,
  title,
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
            className="policy-panel custom-scrollbar"
            initial={{ y: 20, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="policy-modal-title"
                  className="arch-display-md text-[#121317]"
                >
                  {title}
                </h2>
                {standaloneHref && (
                  <Link
                    to={standaloneHref}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-[#CD5E33] hover:text-[#A94922] transition-colors"
                  >
                    <span>Open standalone legal page</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="policy-close-button shrink-0"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Readable Light-Mode Content */}
            <div className="max-w-none">{content}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
