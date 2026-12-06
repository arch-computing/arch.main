import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { BRAND, BRAND_MARK_ON_DARK } from "../brand";
import { FOOTER_COLUMNS } from "../data/siteTaxonomy";
import { useContextualContactLinks } from "../utils/contactLinks";
import { WhatsAppIcon } from "./shared/ChannelBrandIcons";
import PolicyModal from "./PolicyModal";
import {
  OPEN_POLICY_MODAL_EVENT,
  openCookieSettings,
  PrivacyPolicyContent,
  CookiePolicyContent,
  TermsContent,
  type PolicyType,
} from "./policies";
import "./Footer.css";

export function Footer() {
  const [activeModal, setActiveModal] = useState<PolicyType | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const { mailtoHref, phoneHref, whatsappHref, phoneDisplay, contextTopic } =
    useContextualContactLinks();

  useEffect(() => {
    const handleOpenPolicyModal = (event: Event) => {
      const customEvent = event as CustomEvent<{ type: PolicyType }>;
      const type = customEvent.detail?.type;
      if (type) setActiveModal(type);
    };
    window.addEventListener(OPEN_POLICY_MODAL_EVENT, handleOpenPolicyModal);
    return () => window.removeEventListener(OPEN_POLICY_MODAL_EVENT, handleOpenPolicyModal);
  }, []);

  const toggleMobileGroup = (title: string) => {
    setOpenMobileGroup((prev) => (prev === title ? null : title));
  };

  const getModalContent = () => {
    switch (activeModal) {
      case "privacy":
        return {
          title: "Privacy Policy",
          eyebrow: "UGANDA DPPA 2019 · PDPO REGULATED",
          standaloneHref: "/legal/privacy",
          content: <PrivacyPolicyContent />,
        };
      case "cookies":
        return {
          title: "Cookie & Local Storage Policy",
          eyebrow: "ZERO AD TRACKERS · LOCAL STORAGE",
          standaloneHref: "/legal/cookies",
          content: <CookiePolicyContent />,
        };
      case "terms":
        return {
          title: "Terms of Service",
          eyebrow: "UGANDA LAW · MILESTONE SOW & IP",
          standaloneHref: "/legal/terms",
          content: <TermsContent />,
        };
      default:
        return { title: "", eyebrow: undefined, standaloneHref: undefined, content: null };
    }
  };

  const currentModal = getModalContent();

  return (
    <>
      <footer className="arch-footer-wrap bg-white px-2.5 sm:px-4 md:px-6 pt-3 pb-4 sm:pb-6 overflow-x-clip">
        <div className="arch-footer-shell max-w-[1400px] mx-auto rounded-[24px] sm:rounded-[32px] relative overflow-hidden border border-[#FFF8F3]/[0.08] text-[#CFC7BE]">
          {/* Subtle Static Silk-Wave Horizon echo — 4b96ff5 lineage */}
          <svg
            viewBox="0 0 1400 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-10 w-full h-[180px] sm:h-[220px] opacity-45"
          >
            <defs>
              <linearGradient id="archFooterSilk" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(242,180,138,0.03)" />
                <stop offset="30%" stopColor="rgba(242,180,138,0.28)" />
                <stop offset="68%" stopColor="rgba(205,94,51,0.34)" />
                <stop offset="100%" stopColor="rgba(205,94,51,0.04)" />
              </linearGradient>
            </defs>
            <path
              d="M0,150 C260,92 480,196 760,134 C1020,76 1210,162 1400,118"
              fill="none"
              stroke="url(#archFooterSilk)"
              strokeWidth="1.25"
            />
            <path
              d="M0,172 C290,122 520,208 820,148 C1080,96 1240,174 1400,138"
              fill="none"
              stroke="url(#archFooterSilk)"
              strokeWidth="1.1"
              strokeDasharray="2 11"
            />
            <path
              d="M0,192 C340,148 600,214 910,164 C1140,126 1270,184 1400,158"
              fill="none"
              stroke="url(#archFooterSilk)"
              strokeWidth="1"
            />
            <path
              d="M0,126 C220,74 440,174 710,118 C980,62 1180,144 1400,98"
              fill="none"
              stroke="url(#archFooterSilk)"
              strokeWidth="0.95"
              strokeDasharray="1.8 13"
            />
            <path
              d="M0,208 C390,172 680,218 980,182 C1190,156 1300,196 1400,176"
              fill="none"
              stroke="url(#archFooterSilk)"
              strokeWidth="0.9"
            />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-9 sm:pt-12 md:pt-16">
            {/* Tier 1: Disciplined 12-Col Architectural Grid (4-Col Brand Anchor | 8-Col Symmetrical Sitemap) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
              {/* Left Brand & Direct Channels Column */}
              <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-[#FFF8F3]/[0.08] space-y-5 min-w-0">
                <Link
                  to="/"
                  className="inline-flex items-center min-h-[44px] sm:min-h-0 gap-3 text-[#FFF8F3] hover:opacity-85 transition-opacity w-fit"
                >
                  <img
                    src={BRAND_MARK_ON_DARK}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                    className="w-7 h-7 object-contain shrink-0"
                  />
                  <span className="text-lg font-medium tracking-[-0.02em] text-[#FFF8F3]">
                    Arch Computing
                  </span>
                </Link>

                <p className="text-sm text-[#B8AFA6] leading-relaxed max-w-xs">
                  Custom software, databases, storefronts, brand design, and Aura AI — engineered in Uganda with 100% source &amp; design ownership.
                </p>

                <div className="space-y-2.5 text-[13px] min-w-0">
                  <div className="flex items-start sm:items-center gap-2 text-xs text-[#9C938B]">
                    <MapPin size={13.5} className="text-[#CD5E33] shrink-0 mt-0.5 sm:mt-0" />
                    <span>Mukono &amp; Kampala, Uganda · EAT (UTC+3)</span>
                  </div>

                  {/* Direct Contact Links: Clean hairline rows on mobile (<768px), understated inline on desktop */}
                  <div className="flex flex-col divide-y divide-[#FFF8F3]/[0.07] border-y border-[#FFF8F3]/[0.07] md:divide-y-0 md:border-y-0 md:gap-1.5 min-w-0">
                    <a
                      href={mailtoHref}
                      aria-label={`Email Arch Computing about ${contextTopic}`}
                      className="flex items-center gap-2.5 min-h-[44px] md:min-h-0 md:py-0.5 text-[#EFE7DF] hover:text-[#F2B48A] transition-colors w-full md:w-fit min-w-0"
                    >
                      <Mail size={14} className="text-[#CD5E33] shrink-0" />
                      <span className="truncate">{BRAND.contactEmail}</span>
                    </a>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-3 md:flex md:flex-wrap md:items-center md:gap-x-5 md:gap-y-1 min-w-0 divide-y divide-[#FFF8F3]/[0.07] min-[360px]:divide-y-0">
                      <a
                        href={phoneHref}
                        aria-label={`Call Arch Computing at ${phoneDisplay}`}
                        className="flex items-center gap-2 min-h-[44px] md:min-h-0 md:py-0.5 text-[#EFE7DF] hover:text-[#F2B48A] transition-colors min-w-0"
                      >
                        <Phone size={14} className="text-[#CD5E33] shrink-0" />
                        <span className="truncate">{phoneDisplay}</span>
                      </a>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp Arch Computing about ${contextTopic}`}
                        className="flex items-center gap-2 min-h-[44px] md:min-h-0 md:py-0.5 text-[#EFE7DF] hover:text-emerald-300 transition-colors min-w-0"
                      >
                        <WhatsAppIcon size={14} />
                        <span className="truncate">WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Sitemap Column */}
              <div className="lg:col-span-8 lg:pl-10 min-w-0">
                {/* Mobile (<640px): Clean 4 Hairline Accordions with borderless editorial links */}
                <div className="sm:hidden divide-y divide-[#FFF8F3]/[0.08] border-y border-[#FFF8F3]/[0.08]">
                  {FOOTER_COLUMNS.map((col, idx) => {
                    const isOpen = openMobileGroup === col.title;
                    const panelId = `footer-mobile-group-${idx}`;
                    return (
                      <div key={col.title} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleMobileGroup(col.title)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left text-[#FFF8F3] active:opacity-80 cursor-pointer"
                        >
                          <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2B48A]/90">
                            {col.title}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`text-[#9C938B] transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#F2B48A]" : ""
                            }`}
                          />
                        </button>

                        <div
                          id={panelId}
                          data-open={isOpen ? "true" : "false"}
                          inert={!isOpen || undefined}
                          className="arch-footer-accordion-grid"
                        >
                          <div className="arch-footer-accordion-inner">
                            <ul className="pb-3 pt-0.5 space-y-0.5 text-[13.5px]">
                              {col.links.map((link) => (
                                <li key={link.label + link.href} className="min-w-0">
                                  <Link
                                    to={link.href}
                                    className={`min-h-[44px] flex items-center justify-between gap-2 transition-colors ${
                                      link.highlight
                                        ? "text-[#F2B48A] font-medium"
                                        : "text-[#CFC7BE] hover:text-[#FFF8F3]"
                                    }`}
                                  >
                                    <span>{link.label}</span>
                                    {link.highlight && (
                                      <ArrowUpRight size={14} className="shrink-0 text-[#F2B48A]" />
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Tablet & Desktop (>=640px): 4 Perfectly Symmetrical 5-Link Columns */}
                <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
                  {FOOTER_COLUMNS.map((col) => (
                    <nav key={col.title} aria-label={col.title} className="space-y-3.5 min-w-0">
                      <h4 className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2B48A]/90">
                        {col.title}
                      </h4>
                      <ul className="space-y-2.5 text-[13.5px]">
                        {col.links.map((link) => (
                          <li key={link.label + link.href} className="min-w-0">
                            <Link
                              to={link.href}
                              className={`arch-footer-desktop-link relative inline-flex items-center gap-1 w-fit md:whitespace-nowrap transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-0 after:transition-all after:duration-300 ${
                                link.highlight
                                  ? "text-[#F2B48A] hover:text-[#FFF8F3] font-medium after:bg-[#CD5E33]"
                                  : "text-[#CFC7BE] hover:text-[#FFF8F3] after:bg-[#F2B48A]"
                              }`}
                            >
                              <span>{link.label}</span>
                              {link.highlight && <ArrowUpRight size={13.5} className="shrink-0" />}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  ))}
                </div>
              </div>
            </div>

            {/* Tier 2: Edge-to-Edge Architectural Brand Signature (Zero Clipping Across All Viewports) */}
            <div className="pt-8 pb-5 sm:pt-12 sm:pb-7 select-none" aria-hidden="true">
              <svg
                viewBox="0 0 980 120"
                className="w-full h-auto block overflow-visible"
                role="presentation"
              >
                <defs>
                  <linearGradient id="archWordmarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFF8F3" stopOpacity="0.92" />
                    <stop offset="56%" stopColor="#F2E7DD" stopOpacity="0.54" />
                    <stop offset="100%" stopColor="#CD5E33" stopOpacity="0.22" />
                  </linearGradient>
                </defs>
                <text
                  x="490"
                  y="98"
                  textAnchor="middle"
                  fill="url(#archWordmarkGrad)"
                  fontFamily="'Space Grotesk', sans-serif"
                  fontWeight="600"
                  fontSize="116"
                  letterSpacing="-3"
                >
                  ARCH COMPUTING
                </text>
              </svg>
            </div>

            {/* Tier 3: Razor-Aligned Bottom Legal Bar (Flush Edge-to-Edge with Columns) */}
            <div className="border-t border-[#FFF8F3]/[0.09] pt-5 pb-6 sm:pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-[#9C938B]">
              <span className="leading-relaxed">
                &copy; {new Date().getFullYear()} Arch Computing &middot; Mukono &amp; Kampala, Uganda &middot; Governed by Ugandan Law
              </span>
              <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-0.5 font-medium">
                <button
                  type="button"
                  onClick={() => setActiveModal("privacy")}
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#CFC7BE] hover:text-[#F2B48A] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal("terms")}
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#CFC7BE] hover:text-[#F2B48A] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal("cookies")}
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#CFC7BE] hover:text-[#F2B48A] transition-colors cursor-pointer"
                >
                  Cookie Policy
                </button>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#CFC7BE] hover:text-[#F2B48A] transition-colors cursor-pointer"
                >
                  Cookie Settings
                </button>
                <Link
                  to="/site-map"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#CFC7BE] hover:text-[#F2B48A] transition-colors"
                >
                  Site Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <PolicyModal
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        title={currentModal.title}
        eyebrow={currentModal.eyebrow}
        standaloneHref={currentModal.standaloneHref}
        content={currentModal.content}
      />
    </>
  );
}
