import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BRAND, BRAND_LOGO } from "../brand";
import PolicyModal from "./PolicyModal";
import { StickyMobileBar } from "./StickyMobileBar";
import {
  OPEN_POLICY_MODAL_EVENT,
  PrivacyPolicyContent,
  CookiePolicyContent,
  TermsContent,
  type PolicyType,
} from "./policies";

const SERVICE_LINKS = [
  { label: "Automation & AI (Arch AI — Beta)", href: "/services/aura-ai" },
  { label: "Web Engineering", href: "/services/web" },
  { label: "Software and Data Systems", href: "/services/software-development" },
  { label: "Product & UX Design", href: "/services/design" },
];

const COMPANY_LINKS = [
  { label: "Capabilities Overview", href: "/capabilities" },
  { label: "About Arch Computing", href: "/about" },
  { label: "Case Studies", href: "/resources/case-studies" },
  { label: "Get a quote", href: "/contact" },
];

/**
 * Canonical Footer built with Prototype D dark tokens, real Uganda contact coordinates,
 * and clean merged service links. Renders StickyMobileBar as a sibling outside footer landmark.
 */
export function Footer() {
  const [activeModal, setActiveModal] = useState<PolicyType | null>(null);

  useEffect(() => {
    const handleOpenPolicyModal = (event: Event) => {
      const customEvent = event as CustomEvent<{ type: PolicyType }>;
      const type = customEvent.detail?.type;
      if (type) {
        setActiveModal(type);
      }
    };

    window.addEventListener(OPEN_POLICY_MODAL_EVENT, handleOpenPolicyModal);
    return () => {
      window.removeEventListener(OPEN_POLICY_MODAL_EVENT, handleOpenPolicyModal);
    };
  }, []);

  const getModalContent = () => {
    switch (activeModal) {
      case "privacy":
        return { title: "Privacy Policy", content: <PrivacyPolicyContent /> };
      case "cookies":
        return { title: "Cookie Policy", content: <CookiePolicyContent /> };
      case "terms":
        return { title: "Terms and Conditions", content: <TermsContent /> };
      default:
        return { title: "", content: null };
    }
  };

  const currentModal = getModalContent();

  return (
    <>
      <footer className="bg-bg-dark-footer text-text-muted py-14 px-4 sm:px-6 lg:px-8 border-t border-border-dark font-sans-app">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-border-dark-subtle">
            <div className="space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-3 min-h-12 text-text-white font-extrabold text-lg tracking-tight"
              >
                <span className="w-9 h-9 rounded-[var(--radius-sm)] border border-border-dark bg-bg-dark-surface p-1.5 inline-flex items-center justify-center shrink-0">
                  <img
                    src={BRAND_LOGO}
                    alt=""
                    width={24}
                    height={24}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>{BRAND.name}</span>
              </Link>

              <p className="text-sm leading-relaxed text-text-muted max-w-[38ch]">
                Digital agency building web platforms, business software and data
                systems, e-commerce checkout flows, and practical AI automation
                for organisations in {BRAND.location} and remotely worldwide.
              </p>

              <p className="font-mono-tech text-xs uppercase tracking-wider text-text-white">
                Location: <span className="text-accent-text-dark">{BRAND.location}</span>
              </p>
            </div>

            <div>
              <h2 className="font-mono-tech text-xs font-bold text-text-white uppercase tracking-wider mb-3">
                Services
              </h2>
              <ul className="space-y-1 text-sm">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="min-h-12 inline-flex items-center text-text-muted hover:text-text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono-tech text-xs font-bold text-text-white uppercase tracking-wider mb-3">
                Explore
              </h2>
              <ul className="space-y-1 text-sm">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="min-h-12 inline-flex items-center text-text-muted hover:text-text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono-tech text-xs font-bold text-text-white uppercase tracking-wider mb-3">
                Direct Contact
              </h2>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center text-accent-text-dark hover:text-text-white font-semibold transition-colors"
                  >
                    WhatsApp ({BRAND.phone})
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${BRAND.phone}`}
                    className="min-h-12 inline-flex items-center text-text-muted hover:text-text-white transition-colors"
                  >
                    Call {BRAND.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.contactEmail}`}
                    className="min-h-12 inline-flex items-center text-text-muted hover:text-text-white transition-colors break-all"
                  >
                    {BRAND.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-text-muted">
            <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => setActiveModal("privacy")}
                className="min-h-12 px-2 text-text-muted hover:text-text-white transition-colors text-left"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("terms")}
                className="min-h-12 px-2 text-text-muted hover:text-text-white transition-colors text-left"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("cookies")}
                className="min-h-12 px-2 text-text-muted hover:text-text-white transition-colors text-left"
              >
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

      <StickyMobileBar />
    </>
  );
}
