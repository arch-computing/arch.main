import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BRAND, BRAND_MARK_ON_DARK } from "../brand";
import PolicyModal from "./PolicyModal";
import {
  OPEN_POLICY_MODAL_EVENT,
  PrivacyPolicyContent,
  CookiePolicyContent,
  TermsContent,
  type PolicyType,
} from "./policies";

const CAPABILITY_LINKS = [
  { label: "Software Development", href: "/services/software-development" },
  { label: "Web & E-Commerce", href: "/services/web" },
  { label: "Database Architecture", href: "/services/database" },
  { label: "Arch AI (Beta)", href: "/services/aura-ai" },
  { label: "Brand & Product Design", href: "/services/design" },
];

const RESOURCE_LINKS = [
  { label: "Case Studies & Proof", href: "/resources/case-studies" },
  { label: "Use Cases by Sector", href: "/use-cases" },
  { label: "Implementation Guides", href: "/resources/guides" },
  { label: "Engineering Insights", href: "/resources/insights" },
  { label: "FAQs", href: "/resources/faqs" },
];

const COMPANY_LINKS = [
  { label: "About Arch Computing", href: "/about" },
  { label: "All Capabilities", href: "/capabilities" },
  { label: "Client Support", href: "/support" },
  { label: "Book a Consultation", href: "/contact", highlight: true },
];

export function Footer() {
  const [activeModal, setActiveModal] = useState<PolicyType | null>(null);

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
        return { title: "Privacy Policy", content: <PrivacyPolicyContent /> };
      case "cookies":
        return { title: "Cookie Policy", content: <CookiePolicyContent /> };
      case "terms":
        return { title: "Terms & Conditions", content: <TermsContent /> };
      default:
        return { title: "", content: null };
    }
  };

  const currentModal = getModalContent();

  return (
    <>
      <footer className="bg-[#121317] text-[#A1A6B3] pt-16 pb-24 lg:pb-14 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <Link to="/" className="inline-flex items-center space-x-3 text-white font-semibold text-lg tracking-tight">
                <img src={BRAND_MARK_ON_DARK} alt="" width={28} height={28} className="w-7 h-7 object-contain" />
                <span>ARCH COMPUTING</span>
              </Link>

              <p className="text-sm leading-relaxed max-w-sm text-[#A1A6B3]">
                Software engineering practice based in Uganda (Mukono & Kampala). We design and build reliable software, databases, web systems, and practical AI workflows — with full source code and design ownership upon completion.
              </p>

              <div className="space-y-1 text-xs text-[#A1A6B3]">
                <div>
                  Email:{" "}
                  <a href={`mailto:${BRAND.contactEmail}`} className="text-white hover:text-[#CD5E33]">
                    {BRAND.contactEmail}
                  </a>
                </div>
                <div>
                  Phone / WhatsApp:{" "}
                  <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#CD5E33]">
                    +256 762 336 559
                  </a>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Accepting new client scopes</span>
              </div>
            </div>

            {/* Capabilities */}
            <div className="space-y-3.5">
              <h4 className="font-['JetBrains_Mono'] text-[11px] font-medium text-white uppercase tracking-[0.14em]">
                Capabilities
              </h4>
              <ul className="space-y-2.5 text-sm">
                {CAPABILITY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proof & Resources */}
            <div className="space-y-3.5">
              <h4 className="font-['JetBrains_Mono'] text-[11px] font-medium text-white uppercase tracking-[0.14em]">
                Proof & Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                {RESOURCE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-3.5">
              <h4 className="font-['JetBrains_Mono'] text-[11px] font-medium text-white uppercase tracking-[0.14em]">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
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
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#6B7280] lg:pr-36">
            <span>&copy; 2026 Arch Computing. Built in Uganda. All rights reserved.</span>
            <div className="flex flex-wrap gap-5">
              <button type="button" onClick={() => setActiveModal("privacy")} className="hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button type="button" onClick={() => setActiveModal("terms")} className="hover:text-white transition-colors">
                Terms of Service
              </button>
              <button type="button" onClick={() => setActiveModal("cookies")} className="hover:text-white transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      <PolicyModal
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        title={currentModal.title}
        content={currentModal.content}
      />
    </>
  );
}
