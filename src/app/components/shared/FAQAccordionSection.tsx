import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQAccordionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: FAQItem[];
  surface?: "white" | "whisper";
}

export function FAQAccordionSection({
  eyebrow = "FAQ",
  title = "Frequently asked questions",
  subtitle = "Direct answers on timelines, payments, code ownership, and how we work.",
  items,
  surface = "white",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className={`py-10 md:py-16 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-12">
        <div className="mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2.5 mb-2.5">
            <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-[clamp(1.75rem,4.4vw,2.5rem)] font-[450] tracking-[-0.025em] leading-[1.1] text-[#121317] mb-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[14.5px] md:text-[16px] text-[#45474D] leading-[1.55]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="divide-y divide-[rgba(18,19,23,0.09)] border-y border-[rgba(18,19,23,0.09)]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-3.5 md:py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 sm:gap-6 text-left group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] focus-visible:ring-offset-4 cursor-pointer"
                >
                  <span className="text-[15.5px] md:text-[17.5px] font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#CD5E33] transition-colors leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? "bg-[#121317] border-[#121317] text-white"
                        : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] text-[#121317] group-hover:border-[rgba(18,19,23,0.2)]"
                    }`}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-2.5 pr-6 sm:pr-10 text-[14px] md:text-[15px] text-[#45474D] leading-[1.6]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
