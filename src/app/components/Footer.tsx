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
      <footer className="arch-footer bg-[#0B0D12] text-[#C8CDD8] pt-10 sm:pt-14 md:pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] lg:pb-[max(3rem,env(safe-area-inset-bottom))] px-4 sm:px-6 md:px-12 border-t border-white/10 overflow-x-clip">
        <div className="max-w-7xl mx-auto">
          {/* Top Navigation & Brand Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7 md:gap-10 pb-8 md:pb-14 border-b border-white/10">
            {/* Brand & Uganda HQ Column */}
            <div className="md:col-span-2 lg:col-span-2 space-y-4 md:space-y-5 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center min-h-[44px] md:min-h-0 space-x-3 text-white hover:opacity-85 font-semibold text-base sm:text-lg tracking-tight transition-opacity"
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
                <span>ARCH COMPUTING</span>
              </Link>

              <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-sm text-[#C8CDD8]">
                Founder-led software engineering, databases, storefronts, brand design, and Aura AI workflows in Uganda — delivered cleanly with 100% Source Code &amp; Design ownership.
              </p>

              <div className="space-y-2.5 md:space-y-2 text-[13px] text-[#E2E8F0] min-w-0">
                <div className="flex items-start sm:items-center gap-2 text-[#C8CDD8] text-[12.5px] sm:text-[13px]">
                  <MapPin size={14} className="text-[#CD5E33] shrink-0 mt-0.5 sm:mt-0" />
                  <span>Mukono &amp; Kampala, Republic of Uganda (EAT · UTC+3)</span>
                </div>

                {/* Direct Contact Actions: tactile 44px+ pills on <768px, editorial inline links on >=768px */}
                <div className="min-w-0">
                  <a
                    href={mailtoHref}
                    aria-label={`Email Arch Computing about ${contextTopic}`}
                    className="flex md:inline-flex items-center gap-2 min-h-[44px] md:min-h-0 px-3.5 py-2 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 text-white hover:text-[#F4A282] active:bg-white/[0.08] transition-colors w-full md:w-auto min-w-0"
                  >
                    <Mail size={14} className="text-[#CD5E33] shrink-0" />
                    <span className="truncate">{BRAND.contactEmail}</span>
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:items-center md:gap-x-5 md:gap-y-2 min-w-0">
                  <a
                    href={phoneHref}
                    aria-label={`Call Arch Computing at ${phoneDisplay}`}
                    className="flex md:inline-flex items-center justify-center md:justify-start gap-1.5 sm:gap-2 min-h-[44px] md:min-h-0 px-2.5 sm:px-3 py-2 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 text-[12px] sm:text-[13px] text-white hover:text-[#F4A282] active:bg-white/[0.08] transition-colors min-w-0"
                  >
                    <Phone size={14} className="text-[#CD5E33] shrink-0" />
                    <span className="truncate">{phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Arch Computing about ${contextTopic}`}
                    className="flex md:inline-flex items-center justify-center md:justify-start gap-1.5 sm:gap-2 min-h-[44px] md:min-h-0 px-2.5 sm:px-3 py-2 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 text-[12px] sm:text-[13px] text-white hover:text-emerald-400 active:bg-white/[0.08] transition-colors min-w-0"
                  >
                    <WhatsAppIcon size={15} />
                    <span className="truncate">WhatsApp Inbox</span>
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 max-w-full bg-white/[0.06] border border-white/12 rounded-2xl sm:rounded-full px-3 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs text-emerald-300 leading-snug">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Accepting client scopes · MTN MoMo, Airtel &amp; Card</span>
              </div>
            </div>

            {/* Mobile (<768px): Compact Collapsible Sitemap Groups + 2-Col Quick Actions */}
            <div className="md:hidden space-y-3 min-w-0">
              <div className="divide-y divide-white/10 border-y border-white/10">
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
                        className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left text-white active:opacity-80"
                      >
                        <span className="font-['JetBrains_Mono'] text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white">
                          {col.title}
                        </span>
                        <span className="inline-flex items-center gap-2 shrink-0 text-[#9AA3B0]">
                          <span className="font-['JetBrains_Mono'] text-[10.5px]">
                            {col.links.length}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#F4A282]" : ""
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        data-open={isOpen ? "true" : "false"}
                        inert={!isOpen || undefined}
                        className="arch-footer-accordion-grid"
                      >
                        <div className="arch-footer-accordion-inner">
                          <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5 pb-3.5 pt-0.5 text-[13px]">
                            {col.links.map((link) => (
                              <li key={link.label + link.href} className="min-w-0">
                                <Link
                                  to={link.href}
                                  className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-1.5 leading-snug transition-colors ${
                                    link.highlight
                                      ? "bg-[#CD5E33]/15 border border-[#CD5E33]/35 text-[#F4A282] font-medium"
                                      : "bg-white/[0.03] border border-white/[0.06] text-[#D7DCE5] active:bg-white/[0.08]"
                                  }`}
                                >
                                  <span className="min-w-0 break-words">{link.label}</span>
                                  {link.highlight && (
                                    <ArrowUpRight size={14} className="shrink-0 text-[#F4A282]" />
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

              {/* 1-Tap High-Intent Mobile Shortcut Strip */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/demos"
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-white/[0.05] border border-white/12 text-white text-[12.5px] font-medium flex items-center justify-center text-center active:bg-white/[0.1]"
                >
                  All 7 Prototypes
                </Link>
                <Link
                  to="/contact"
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#CD5E33]/18 border border-[#CD5E33]/40 text-[#F4A282] text-[12.5px] font-medium flex items-center justify-center gap-1 text-center active:bg-[#CD5E33]/28"
                >
                  <span>Scope a Build</span>
                  <ArrowUpRight size={14} className="shrink-0" />
                </Link>
              </div>
            </div>

            {/* Desktop/Tablet (>=768px): 4 Taxonomy Sitemap Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="hidden md:block space-y-3.5">
                <h4 className="font-['JetBrains_Mono'] text-xs font-semibold text-white uppercase tracking-[0.14em]">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label + link.href}>
                      <Link
                        to={link.href}
                        className={`arch-footer-desktop-link relative inline-block w-fit transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-0 after:transition-all after:duration-300 ${
                          link.highlight
                            ? "text-[#F4A282] hover:text-white font-medium after:bg-[#CD5E33]"
                            : "text-[#C8CDD8] hover:text-white after:bg-white"
                        }`}
                      >
                        {link.label}
                        {link.highlight ? " →" : ""}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Monumental Architectural Wordmark Signature (Antigravity Proportion, 320px-Safe) */}
          <div
            className="w-full py-5 sm:py-7 md:py-12 select-none overflow-hidden flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="arch-footer-wordmark font-['Space_Grotesk'] font-semibold uppercase text-center bg-gradient-to-b from-white via-white/85 to-white/20 bg-clip-text text-transparent">
              ARCH COMPUTING
            </span>
          </div>

          {/* Bottom Legal & Jurisdiction Bar */}
          <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 text-[12.5px] sm:text-[13px] text-[#C8CDD8] lg:pr-36">
            <span className="leading-relaxed">
              &copy; {new Date().getFullYear()} Arch Computing · Mukono &amp; Kampala, Republic of Uganda. Governed by Ugandan Law.
            </span>
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-0.5 font-medium">
              <button
                type="button"
                onClick={() => setActiveModal("privacy")}
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("terms")}
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("cookies")}
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Cookie Policy
              </button>
              <button
                type="button"
                onClick={openCookieSettings}
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <Link
                to="/site-map"
                className="min-h-[44px] md:min-h-0 inline-flex items-center text-[#E2E8F0] hover:text-[#F4A282] transition-colors"
              >
                Site Map
              </Link>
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
