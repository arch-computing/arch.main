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
              className="px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>{buttonLabel}</span>
              <ArrowRight size={15} />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                to={secondaryHref}
                className="px-5 py-3.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium whitespace-nowrap transition-colors"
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
