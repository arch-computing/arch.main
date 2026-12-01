import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { DomainThemeKey, getDomainTheme } from "../../data/domainThemes";

export interface SandboxSpotlightConfig {
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  highlights: string[];
}

export function SandboxSpotlightSection({
  config,
  themeKey = "brand",
  surface = "whisper",
}: {
  config: SandboxSpotlightConfig;
  themeKey?: DomainThemeKey;
  surface?: "white" | "whisper";
}) {
  const theme = getDomainTheme(themeKey);

  return (
    <section
      className={`py-20 md:py-24 border-t border-[rgba(18,19,23,0.08)] ${
        surface === "whisper" ? "bg-[#F8F9FC]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          className="rounded-3xl border p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{
            backgroundColor: theme.softBgHex,
            borderColor: theme.softBorderRgba,
          }}
        >
          <div className="lg:col-span-7 space-y-4">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.accentDarkHex, borderColor: theme.softBorderRgba }}
            >
              <Play size={11} style={{ color: theme.accentHex }} />
              {config.badge}
            </span>

            <h2 className="text-3xl md:text-[38px] font-[450] tracking-[-0.025em] leading-[1.12] text-[#121317]">
              {config.title}
            </h2>

            <p className="text-[15.5px] text-[#45474D] leading-relaxed max-w-xl">
              {config.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={config.href}
                style={{ backgroundColor: theme.accentHex }}
                className="px-6 py-3.5 rounded-full text-white text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>Open Interactive Sandbox</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/demos"
                className="px-5 py-3.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-[#121317] text-sm font-medium transition-colors"
              >
                View all demos
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-6 space-y-3">
            <div
              className="font-['JetBrains_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.accentDarkHex }}
            >
              WHAT YOU CAN TEST LIVE
            </div>
            <ul className="space-y-2.5">
              {config.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#121317]">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: theme.accentHex }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
