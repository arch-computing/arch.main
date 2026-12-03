import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Mail, MapPin, Phone } from "lucide-react";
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

export function Footer() {
  const [activeModal, setActiveModal] = useState<PolicyType | null>(null);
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
      <footer className="bg-[#0B0D12] text-[#C8CDD8] pt-16 md:pt-20 pb-20 lg:pb-12 px-6 md:px-12 border-t border-white/10 overflow-x-clip">
        <div className="max-w-7xl mx-auto">
          {/* Top Navigation & Brand Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-14 border-b border-white/10">
            {/* Brand & Uganda HQ Column */}
            <div className="md:col-span-2 lg:col-span-2 space-y-5">
              <Link
                to="/"
                className="inline-flex items-center space-x-3 text-white hover:opacity-85 font-semibold text-lg tracking-tight transition-opacity"
              >
                <img
                  src={BRAND_MARK_ON_DARK}
                  alt=""
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain"
                />
                <span>ARCH COMPUTING</span>
              </Link>

              <p className="text-[14.5px] leading-relaxed max-w-sm text-[#C8CDD8]">
                Founder-led software engineering, databases, storefronts, brand design, and Aura AI workflows in Uganda — delivered cleanly with 100% Source Code &amp; Design ownership.
              </p>

              <div className="space-y-2 text-[13px] text-[#E2E8F0]">
                <div className="flex items-center gap-2 text-[#C8CDD8]">
                  <MapPin size={14} className="text-[#CD5E33] shrink-0" />
                  <span>Mukono &amp; Kampala, Republic of Uganda (EAT · UTC+3)</span>
                </div>
                <div>
                  <a
                    href={mailtoHref}
                    aria-label={`Email Arch Computing about ${contextTopic}`}
                    className="inline-flex items-center gap-2 text-white hover:text-[#F4A282] transition-colors"
                  >
                    <Mail size={14} className="text-[#CD5E33] shrink-0" />
                    <span>{BRAND.contactEmail}</span>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={phoneHref}
                    aria-label={`Call Arch Computing at ${phoneDisplay}`}
                    className="inline-flex items-center gap-2 text-white hover:text-[#F4A282] transition-colors"
                  >
                    <Phone size={14} className="text-[#CD5E33] shrink-0" />
                    <span>{phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Arch Computing about ${contextTopic}`}
                    className="inline-flex items-center gap-2 text-white hover:text-emerald-400 transition-colors"
                  >
                    <WhatsAppIcon size={15} />
                    <span>WhatsApp Inbox</span>
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 bg-white/[0.06] border border-white/12 rounded-full px-3.5 py-1.5 text-xs text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Accepting client scopes · MTN MoMo, Airtel &amp; Card</span>
              </div>
            </div>

            {/* 4 Taxonomy Sitemap Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h4 className="font-['JetBrains_Mono'] text-xs font-semibold text-white uppercase tracking-[0.14em]">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label + link.href}>
                      <Link
                        to={link.href}
                        className={`relative inline-block w-fit transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-300 ${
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

          {/* Monumental Architectural Wordmark Signature (Antigravity Proportion) */}
          <div
            className="w-full py-8 md:py-12 select-none overflow-hidden flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="font-['Space_Grotesk'] font-semibold uppercase tracking-[-0.045em] leading-[0.88] text-center whitespace-nowrap text-[clamp(36px,9.6vw,144px)] bg-gradient-to-b from-white via-white/85 to-white/20 bg-clip-text text-transparent">
              ARCH COMPUTING
            </span>
          </div>

          {/* Bottom Legal & Jurisdiction Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-[13px] text-[#C8CDD8] lg:pr-36">
            <span>
              &copy; {new Date().getFullYear()} Arch Computing · Mukono &amp; Kampala, Republic of Uganda. Governed by Ugandan Law.
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium">
              <button
                type="button"
                onClick={() => setActiveModal("privacy")}
                className="text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("terms")}
                className="text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("cookies")}
                className="text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Cookie Policy
              </button>
              <button
                type="button"
                onClick={openCookieSettings}
                className="text-[#E2E8F0] hover:text-[#F4A282] transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <Link
                to="/site-map"
                className="text-[#E2E8F0] hover:text-[#F4A282] transition-colors"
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
