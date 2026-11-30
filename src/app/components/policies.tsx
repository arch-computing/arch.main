import { Link } from "react-router";
import { BRAND } from "../brand";

export type PolicyType = "privacy" | "cookies" | "terms";
export const OPEN_POLICY_MODAL_EVENT = "arch:open-policy-modal";

export const openPolicyModal = (type: PolicyType) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(OPEN_POLICY_MODAL_EVENT, {
        detail: { type },
      })
    );
  }
};

const POLICY_WRAPPER_CLASS =
  "bg-bg-paper text-text-body border border-border-paper rounded-[var(--radius-md)] p-5 sm:p-8 space-y-6 text-sm md:text-base leading-relaxed font-sans-app";

const POLICY_EYEBROW_CLASS =
  "font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light";

const POLICY_HEADING_CLASS =
  "text-lg md:text-xl font-extrabold text-text-ink pt-2";

const POLICY_LINK_CLASS =
  "font-semibold text-accent-text-light underline hover:text-text-ink transition-colors";

export const PrivacyPolicyContent = () => (
  <div className={POLICY_WRAPPER_CLASS}>
    <p className={POLICY_EYEBROW_CLASS}>
      {BRAND.name} &bull; {BRAND.location}
    </p>

    <p>
      This privacy notice explains how {BRAND.name} handles information
      collected through this website.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>Information We Collect</h2>
    <p>
      When you contact us or request a consultation, we collect the details you
      choose to share:
    </p>
    <ul className="list-disc pl-5 space-y-2">
      <li>Name and business name</li>
      <li>Email address and phone or WhatsApp number</li>
      <li>Project requirements and message content</li>
    </ul>
    <p>
      We use this information solely to communicate with you about your inquiry
      and deliver our services.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>How We Use and Protect Information</h2>
    <p>
      We do not sell, trade, or rent your personal information to third parties.
      Access to inquiry details is restricted to team members handling project
      communication.
    </p>
    <p>
      We apply standard security controls to safeguard information submitted
      through our site.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>Managing Your Details</h2>
    <p>
      If you would like us to update or remove any contact details you
      previously provided, please reach out to us at{" "}
      <a href={`mailto:${BRAND.contactEmail}`} className={POLICY_LINK_CLASS}>
        {BRAND.contactEmail}
      </a>
      .
    </p>

    <h2 className={POLICY_HEADING_CLASS}>Contact</h2>
    <p>
      For questions regarding our privacy practices, you can email us at{" "}
      <a href={`mailto:${BRAND.contactEmail}`} className={POLICY_LINK_CLASS}>
        {BRAND.contactEmail}
      </a>{" "}
      or visit our{" "}
      <Link to="/contact" className={POLICY_LINK_CLASS}>
        contact page
      </Link>
      .
    </p>
  </div>
);

export const CookiePolicyContent = () => (
  <div className={POLICY_WRAPPER_CLASS}>
    <p className={POLICY_EYEBROW_CLASS}>
      {BRAND.name} &bull; {BRAND.location}
    </p>

    <h2 className={POLICY_HEADING_CLASS}>What Are Cookies</h2>
    <p>
      Cookies are small text files stored on your device that help web pages
      function properly and remember your preferences.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>How We Use Cookies</h2>
    <p>
      We use essential cookies required for the operation and navigation of
      this website, as well as basic technical analytics to understand overall
      site performance.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>Managing Cookies</h2>
    <p>
      You can adjust your browser settings at any time to delete existing
      cookies or decline new cookies. Please note that disabling cookies may
      affect certain interactive site features.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>Questions</h2>
    <p>
      If you have any questions regarding our use of cookies, contact us at{" "}
      <a href={`mailto:${BRAND.contactEmail}`} className={POLICY_LINK_CLASS}>
        {BRAND.contactEmail}
      </a>{" "}
      or visit our{" "}
      <Link to="/contact" className={POLICY_LINK_CLASS}>
        contact page
      </Link>
      .
    </p>
  </div>
);

export const TermsContent = () => (
  <div className={POLICY_WRAPPER_CLASS}>
    <p className={POLICY_EYEBROW_CLASS}>
      {BRAND.name} &bull; {BRAND.location}
    </p>

    <p>
      Please review these Terms of Use before using the {BRAND.name} website.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>1. Acceptance of Terms</h2>
    <p>
      By accessing or browsing this website, you agree to these Terms. If you do
      not agree, please discontinue use of the site.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>2. Intellectual Property</h2>
    <p>
      All content, branding, visual assets, and code on this site belong to{" "}
      {BRAND.name} or its licensors and may not be reproduced without prior
      written permission.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>3. Third-Party Links</h2>
    <p>
      This website may include links to external services or platforms.{" "}
      {BRAND.name} is not responsible for the content, privacy practices, or
      availability of third-party sites.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>4. Governing Law</h2>
    <p>
      These terms and any disputes arising from the use of this website shall be
      governed by the laws of {BRAND.location}.
    </p>

    <h2 className={POLICY_HEADING_CLASS}>5. Contact</h2>
    <p>
      For inquiries regarding these terms, contact us at{" "}
      <a href={`mailto:${BRAND.contactEmail}`} className={POLICY_LINK_CLASS}>
        {BRAND.contactEmail}
      </a>
      .
    </p>
  </div>
);
