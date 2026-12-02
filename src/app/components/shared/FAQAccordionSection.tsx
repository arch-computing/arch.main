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
      className={`py-20 md:py-28 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
            <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317] mb-3">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="divide-y divide-[rgba(18,19,23,0.09)] border-y border-[rgba(18,19,23,0.09)]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5 md:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-6 text-left group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] focus-visible:ring-offset-4 cursor-pointer"
                >
                  <span className="text-[17px] md:text-[19px] font-[450] tracking-[-0.015em] text-[#121317] group-hover:text-[#CD5E33] transition-colors leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? "bg-[#121317] border-[#121317] text-white"
                        : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)] text-[#121317] group-hover:border-[rgba(18,19,23,0.2)]"
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-10 text-[15px] md:text-base text-[#45474D] leading-[1.65]">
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
