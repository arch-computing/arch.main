import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Mail, Phone } from "lucide-react";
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
        return { title: "Privacy Policy", standaloneHref: "/legal/privacy", content: <PrivacyPolicyContent /> };
      case "cookies":
        return { title: "Cookie Policy", standaloneHref: "/legal/cookies", content: <CookiePolicyContent /> };
      case "terms":
        return { title: "Terms of Service", standaloneHref: "/legal/terms", content: <TermsContent /> };
      default:
        return { title: "", standaloneHref: undefined, content: null };
    }
  };

  const currentModal = getModalContent();

  return (
    <>
      <footer className="bg-[#121317] text-[#A1A6B3] pt-16 pb-20 lg:pb-14 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-2 lg:col-span-2 space-y-4">
              <Link to="/" className="inline-flex items-center space-x-3 text-white font-semibold text-lg tracking-tight">
                <img src={BRAND_MARK_ON_DARK} alt="" width={28} height={28} className="w-7 h-7 object-contain" />
                <span>ARCH COMPUTING</span>
              </Link>

              <p className="text-sm leading-relaxed max-w-sm text-[#A1A6B3]">
                Software engineering practice based in Uganda (Mukono &amp; Kampala) with 3 years of engineering experience. We build reliable systems, databases, web platforms, and Aura AI workflows — with 100% Source Code &amp; Design ownership upon completion.
              </p>

              <div className="space-y-1.5 text-xs text-[#A1A6B3]">
                <div>
                  <a
                    href={mailtoHref}
                    aria-label={`Email Arch Computing about ${contextTopic}`}
                    className="inline-flex items-center gap-2 text-white hover:text-[#CD5E33] transition-colors"
                  >
                    <Mail size={13} className="text-[#CD5E33] shrink-0" />
                    <span>{BRAND.contactEmail}</span>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <a
                    href={phoneHref}
                    aria-label={`Call Arch Computing at ${phoneDisplay}`}
                    className="inline-flex items-center gap-2 text-white hover:text-[#CD5E33] transition-colors"
                  >
                    <Phone size={13} className="text-[#CD5E33] shrink-0" />
                    <span>Call {phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Arch Computing about ${contextTopic}`}
                    className="inline-flex items-center gap-1.5 text-white hover:text-emerald-400 transition-colors"
                  >
                    <WhatsAppIcon size={14} />
                    <span>WhatsApp Inbox</span>
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Accepting new client scopes · MoMo &amp; Card milestones</span>
              </div>
            </div>

            {/* 4 Taxonomy Sitemap Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h4 className="font-['JetBrains_Mono'] text-[11px] font-medium text-white uppercase tracking-[0.14em]">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label + link.href}>
                      <Link
                        to={link.href}
                        className={
                          link.highlight
                            ? "text-[#CD5E33] hover:text-white font-medium transition-colors"
                            : "hover:text-white transition-colors"
                        }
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

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#6B7280] lg:pr-36">
            <span>&copy; 2026 Arch Computing. Built in Uganda. All rights reserved.</span>
            <div className="flex flex-wrap gap-5">
              <button type="button" onClick={() => setActiveModal("privacy")} className="hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </button>
              <button type="button" onClick={() => setActiveModal("terms")} className="hover:text-white transition-colors cursor-pointer">
                Terms of Service
              </button>
              <button type="button" onClick={() => setActiveModal("cookies")} className="hover:text-white transition-colors cursor-pointer">
                Cookie Policy
              </button>
              <button type="button" onClick={openCookieSettings} className="hover:text-white transition-colors cursor-pointer">
                Cookie Settings
              </button>
              <Link to="/site-map" className="hover:text-white transition-colors">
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
        standaloneHref={currentModal.standaloneHref}
        content={currentModal.content}
      />
    </>
  );
}
