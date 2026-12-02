import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

export interface InlineCTABannerProps {
  headline: string;
  subtext: string;
  buttonLabel: string;
  href: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  themeKey?: DomainThemeKey;
  surface?: "white" | "whisper";
}

/**
 * Aristek-inspired compact mid-page CTA strip to break up dense technical sections.
 */
export function InlineCTABanner({
  headline,
  subtext,
  buttonLabel,
  href,
  secondaryLabel,
  secondaryHref,
  themeKey = "brand",
  surface = "white",
}: InlineCTABannerProps) {
  const theme = getDomainTheme(themeKey);

  return (
    <section
      className={`py-12 md:py-16 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          className="rounded-3xl border px-7 py-8 md:px-12 md:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{
            backgroundColor: theme.softBgHex,
            borderColor: theme.softBorderRgba,
          }}
        >
          <div className="max-w-2xl">
            <h3
              className="text-2xl md:text-[30px] font-[450] tracking-[-0.02em] leading-[1.18] mb-2"
              style={{ color: theme.accentDarkHex }}
            >
              {headline}
            </h3>
            <p className="text-[15px] text-[#45474D] leading-relaxed">{subtext}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={href}
              style={{ backgroundColor: theme.accentHex }}
              className="group arch-cta-accent px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>{buttonLabel}</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                to={secondaryHref}
                className="arch-cta-secondary px-5 py-3.5 rounded-full text-[#121317] text-sm font-medium whitespace-nowrap"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
