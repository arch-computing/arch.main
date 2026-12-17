import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { useNavigate } from "react-router";
import { BRAND } from "../brand";
import { DomainThemeKey, getDomainTheme } from "../data/domainThemes";
import { MtnMomoIcon, AirtelMoneyIcon, CardRailIcon, WhatsAppIcon } from "./shared/ChannelBrandIcons";
import { ScrollReveal } from "./shared/ScrollMotion";
import { useContextualContactLinks } from "../utils/contactLinks";

export interface CTASectionProps {
  themeKey?: DomainThemeKey;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  themeKey = "brand",
  eyebrow = "READY TO BUILD",
  title = "Ready to build infrastructure around your workflows?",
  subtitle = "Share what your team needs — get a structured scope walkthrough, milestone timeline (2–4 weeks standard, 1–2 weeks automation), and a tailored proposal.",
  primaryLabel = "Book a Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Explore Capabilities",
  secondaryHref = "/capabilities",
}: CTASectionProps) {
  const navigate = useNavigate();
  const theme = getDomainTheme(themeKey);
  const { whatsappHref, mailtoHref, phoneHref } = useContextualContactLinks(title);

  return (
    <section className="py-8 md:py-16 bg-white border-t border-[rgba(18,19,23,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ScrollReveal>
          <div className="relative rounded-2xl sm:rounded-[28px] lg:rounded-[32px] bg-[#121317] text-white p-5 sm:p-8 md:p-10 lg:p-12 overflow-hidden border border-white/10 shadow-[0_20px_56px_rgba(18,19,23,0.16)]">
            {/* Subtle Domain-Tinted Horizon + Contour Texture */}
            <div
              className="hidden sm:block pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-[96px]"
              style={{ background: theme.accentHex }}
              aria-hidden="true"
            />
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.1]"
              viewBox="0 0 1200 420"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path d="M-40 310 Q 320 210, 640 280 T 1260 220" stroke={theme.accentHex} strokeWidth="1.4" />
              <path d="M-40 355 Q 360 265, 680 325 T 1260 270" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 10" />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1C22] border border-white/12 text-[11px] sm:text-xs font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#F8F9FC] mb-3.5 sm:mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{eyebrow}</span>
                </div>

                <h2 className="text-[clamp(1.6rem,5.2vw,3rem)] font-[450] tracking-[-0.025em] leading-[1.1] text-white mb-2.5 sm:mb-4">
                  {title}
                </h2>

                <p className="text-[14px] sm:text-base md:text-[17px] text-[#C8CDD8] leading-[1.55] max-w-xl mb-4 sm:mb-5">
                  {subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#1A1C22] hover:bg-[#23262F] active:scale-[0.97] border border-white/12 text-xs font-medium text-white transition-all"
                  >
                    <WhatsAppIcon size={14} />
                    <span>WhatsApp Engineering</span>
                  </a>
                  <a
                    href={phoneHref}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#1A1C22] hover:bg-[#23262F] active:scale-[0.97] border border-white/12 text-xs font-medium text-[#E5E7EB] hover:text-white transition-all"
                  >
                    <Phone size={13} style={{ color: theme.accentHex }} />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#1A1C22] hover:bg-[#23262F] active:scale-[0.97] border border-white/12 text-xs font-medium text-[#E5E7EB] hover:text-white transition-all"
                  >
                    <Mail size={13} style={{ color: theme.accentHex }} />
                    <span>Email Brief</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5 sm:gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate(primaryHref)}
                  style={{ backgroundColor: theme.accentHex }}
                  className="group arch-cta-accent min-h-[46px] sm:min-h-[48px] w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white text-[14.5px] sm:text-[15px] font-medium inline-flex items-center justify-center gap-2.5 text-center sm:whitespace-nowrap active:scale-[0.97]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate(secondaryHref)}
                  className="min-h-[46px] sm:min-h-[48px] w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-4 rounded-full bg-[#1A1C22] hover:bg-[#23262F] md:hover:-translate-y-0.5 active:scale-[0.97] border border-white/15 text-white text-[14.5px] sm:text-[15px] font-medium inline-flex items-center justify-center text-center sm:whitespace-nowrap transition-all duration-300"
                >
                  <span>{secondaryLabel}</span>
                </button>
              </div>
            </div>

            {/* Verified Founder Guarantees */}
            <div className="relative z-10 mt-6 sm:mt-10 pt-4 sm:pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 text-xs text-[#C8CDD8]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} style={{ color: theme.accentHex }} className="shrink-0" />
                <span>2–4 weeks standard · 1–2 weeks automation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                  <MtnMomoIcon size={15} />
                  <AirtelMoneyIcon size={15} />
                  <CardRailIcon size={15} dark />
                </span>
                <span>MTN MoMo, Airtel Money &amp; Card accepted</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} style={{ color: theme.accentHex }} className="shrink-0" />
                <span>Source Code &amp; Design Files handed over on full payment</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
