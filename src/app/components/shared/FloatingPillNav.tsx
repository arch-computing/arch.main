import { useEffect, useState } from "react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

export interface FloatingNavItem {
  id: string;
  label: string;
  href?: string;
}

interface FloatingPillNavProps {
  items: FloatingNavItem[];
  mode?: "filter" | "anchors";
  activeId?: string;
  onSelect?: (id: string) => void;
  themeKey?: DomainThemeKey;
  rightMeta?: string;
}

/**
 * Aristek-inspired floating pill capsule navigation dock.
 * - `filter` mode: switches active filter tabs without full-width bar clutter.
 * - `anchors` mode: highlights active section via IntersectionObserver and smooth-scrolls on click.
 */
export function FloatingPillNav({
  items,
  mode = "anchors",
  activeId: controlledActiveId,
  onSelect,
  themeKey = "brand",
  rightMeta,
}: FloatingPillNavProps) {
  const theme = getDomainTheme(themeKey);
  const [observedId, setObservedId] = useState<string>(items[0]?.id ?? "");

  const currentActive = mode === "filter" ? controlledActiveId ?? items[0]?.id : observedId;

  useEffect(() => {
    if (mode !== "anchors" || items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setObservedId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, mode]);

  const handleItemClick = (item: FloatingNavItem) => {
    if (mode === "filter") {
      onSelect?.(item.id);
      return;
    }
    setObservedId(item.id);
    const el = document.getElementById(item.id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 148;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-[74px] sm:top-[80px] z-30 pointer-events-none w-full max-w-full min-w-0 px-2.5 sm:px-6 my-2 flex justify-center">
      <nav
        aria-label={mode === "filter" ? "Category filter navigation" : "Section navigation"}
        className="pointer-events-auto min-w-0 max-w-[calc(100vw-20px)] sm:max-w-[calc(100vw-48px)] inline-flex items-center gap-1 sm:gap-1.5 p-1 sm:px-2.5 sm:py-1.5 rounded-full bg-white supports-[backdrop-filter:blur(1px)]:bg-white/68 supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl supports-[backdrop-filter:blur(1px)]:backdrop-saturate-150 border border-black/[0.07] shadow-[0_8px_30px_rgba(18,19,23,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] overflow-x-auto overscroll-x-contain snap-x hide-scrollbar"
      >
        <div
          role={mode === "filter" ? "tablist" : undefined}
          className="flex items-center gap-1 sm:gap-1.5 shrink-0"
        >
          {items.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role={mode === "filter" ? "tab" : undefined}
                aria-selected={mode === "filter" ? isActive : undefined}
                aria-current={mode === "anchors" && isActive ? "true" : undefined}
                onClick={() => handleItemClick(item)}
                style={
                  isActive
                    ? {
                        color: theme.accentDarkHex,
                        backgroundColor: theme.softBgHex,
                      }
                    : undefined
                }
                className={`min-h-[44px] inline-flex items-center justify-center px-3.5 sm:px-4 py-2 rounded-full text-[13px] sm:text-sm font-medium whitespace-nowrap shrink-0 snap-start active:scale-[0.97] transition-all ${
                  isActive
                    ? "font-semibold"
                    : "text-[#45474D] hover:text-[#121317] hover:bg-black/[0.04]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {rightMeta && (
          <span className="hidden md:inline-block pl-3 ml-1 border-l border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[11px] text-[#6B7280] whitespace-nowrap shrink-0">
            {rightMeta}
          </span>
        )}
      </nav>
    </div>
  );
}
