import React from 'react';
import { Link } from 'react-router';

export type PolicyType = 'privacy' | 'cookies' | 'terms';
export const OPEN_POLICY_MODAL_EVENT = 'arch:open-policy-modal';

export const openPolicyModal = (type: PolicyType) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(OPEN_POLICY_MODAL_EVENT, {
        detail: { type },
      })
    );
  }
};

export const PrivacyPolicyContent = () => (
  <div className="space-y-6 text-[#E0E0E0] text-sm md:text-base leading-relaxed">
    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-8">Arch Computing &bull; Uganda</p>
    
    <p>This privacy notice explains how Arch Computing handles information collected through this website.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">Information We Collect</h2>
    <p>When you contact us or request a consultation, we collect the details you choose to share:</p>
    <ul className="list-disc pl-5 space-y-2 my-4">
      <li>Name and business name</li>
      <li>Email address and phone / WhatsApp number</li>
      <li>Project requirements and message content</li>
    </ul>
    <p>We use this information solely to communicate with you about your inquiry and deliver our services.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">How We Use and Protect Information</h2>
    <p>We do not sell, trade, or rent your personal information to third parties. Access to inquiry details is restricted to team members handling project communication.</p>
    <p>We apply standard security controls to safeguard information submitted through our site.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">Managing Your Details</h2>
    <p>If you would like us to update or remove any contact details you previously provided, please reach out to us at <strong className="policy-email-accent">archcomputing3@gmail.com</strong>.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">Contact</h2>
    <p>For questions regarding our privacy practices, you can email us at <strong className="policy-email-accent">archcomputing3@gmail.com</strong> or visit our <Link to="/contact" className="policy-link-accent">contact page</Link>.</p>
  </div>
);

export const CookiePolicyContent = () => (
  <div className="space-y-6 text-[#E0E0E0] text-sm md:text-base leading-relaxed">
    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-8">Arch Computing &bull; Uganda</p>
    
    <h2 className="text-xl font-bold text-black mt-8 mb-4">What Are Cookies</h2>
    <p>Cookies are small text files stored on your device that help web pages function properly and remember your preferences.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">How We Use Cookies</h2>
    <p>We use essential cookies required for the operation and navigation of this website, as well as basic technical analytics to understand overall site performance.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">Managing Cookies</h2>
    <p>You can adjust your browser settings at any time to delete existing cookies or decline new cookies. Please note that disabling cookies may affect certain interactive site features.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">Questions</h2>
    <p>If you have any questions regarding our use of cookies, contact us at <strong className="policy-email-accent">archcomputing3@gmail.com</strong> or visit our <Link to="/contact" className="policy-link-accent">contact page</Link>.</p>
  </div>
);

export const TermsContent = () => (
  <div className="space-y-6 text-[#E0E0E0] text-sm md:text-base leading-relaxed">
    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-8">Arch Computing &bull; Uganda</p>
    
    <p>Please review these Terms of Use before using the Arch Computing website.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">1. Acceptance of Terms</h2>
    <p>By accessing or browsing this website, you agree to these Terms. If you do not agree, please discontinue use of the site.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">2. Intellectual Property</h2>
    <p>All content, branding, visual assets, and code on this site are the property of Arch Computing or its licensors and may not be reproduced without prior written permission.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">3. Third-Party Links</h2>
    <p>This website may include links to external services or platforms. Arch Computing is not responsible for the content, privacy practices, or availability of third-party sites.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">4. Governing Law</h2>
    <p>These terms and any disputes arising from the use of this website shall be governed by the laws of Uganda.</p>

    <h2 className="text-xl font-bold text-black mt-8 mb-4">5. Contact</h2>
    <p>For inquiries regarding these terms, contact us at <strong className="policy-email-accent">archcomputing3@gmail.com</strong>.</p>
  </div>
);
