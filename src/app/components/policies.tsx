import React from "react";
import { BRAND } from "../brand";

export type PolicyType = "privacy" | "cookies" | "terms";

export const OPEN_POLICY_MODAL_EVENT = "arch:open-policy-modal";
export const OPEN_COOKIE_SETTINGS_EVENT = "arch:open-cookie-settings";

export const openPolicyModal = (type: PolicyType) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(OPEN_POLICY_MODAL_EVENT, {
        detail: { type },
      })
    );
  }
};

export const openCookieSettings = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
  }
};

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentData {
  type: PolicyType;
  slug: string;
  routePath: string;
  title: string;
  eyebrow: string;
  updatedLabel: string;
  summary: string;
  sections: PolicySection[];
}

export const LEGAL_DOCUMENTS: Record<PolicyType, LegalDocumentData> = {
  privacy: {
    type: "privacy",
    slug: "privacy",
    routePath: "/legal/privacy",
    title: "Privacy Policy",
    eyebrow: "DATA GOVERNANCE · UGANDA PDPO 2019 & GDPR-ALIGNED",
    updatedLabel: "Effective December 2026",
    summary:
      "How Arch Computing collects, handles, and safeguards enquiry information, client project workspaces, and institutional records entrusted to systems we build.",
    sections: [
      {
        id: "who-we-are",
        heading: "1. Who we are & regulatory framework",
        paragraphs: [
          "Arch Computing is a founder-led software engineering, data systems, digital product design, and campaign studio operating from Mukono and Kampala, Uganda. We build bespoke web platforms, operational tools, databases, and controlled automation systems for organisations across East Africa and internationally.",
          "We handle personal data in accordance with the Uganda Data Protection and Privacy Act, 2019 (supervised by the Personal Data Protection Office — PDPO Uganda) alongside recognized international data protection principles including purpose limitation, data minimization, and role-based access control.",
        ],
      },
      {
        id: "information-collected",
        heading: "2. Information you share when contacting or scoping with us",
        paragraphs: [
          "When you fill out our project scoping tool, request a demo, subscribe to engineering updates, or contact us directly via WhatsApp, email, or telephone, we collect only the details reasonably needed to respond to your inquiry:",
        ],
        bullets: [
          "Your name, organization or institution name, and role (where provided)",
          "Contact coordinates such as your email address, telephone number, or WhatsApp number",
          "Project brief details including desired capability, target timeline, and workflow goals",
          "Browser-stored interface preferences (covered separately in our Cookie & Local Storage Policy)",
        ],
      },
      {
        id: "how-we-use",
        heading: "3. How we use inquiry, WhatsApp & email records",
        paragraphs: [
          "We use inquiry data strictly to evaluate your technical scope, prepare architectural proposals and milestone schedules, coordinate engineering sprints, deliver client deliverables, and provide ongoing technical support. We never sell, rent, or trade contact lists to third-party brokers or advertising networks.",
          "Messages you send to our WhatsApp Business inbox, telephone line, or direct email addresses may be routed to your assigned engineering contact and retained as part of your project communication record for scoping continuity and quality assurance.",
        ],
      },
      {
        id: "client-systems",
        heading: "4. Client systems, sub-processors & data boundaries",
        paragraphs: [
          "For production platforms Arch Computing builds or maintains on behalf of client organizations — such as school academic control rooms (e.g., Smart Report Engine deployments), retail POS ledgers, or clinic workflows — the client institution remains the sole Data Controller and owner of all operational records.",
          "Where we utilize infrastructure sub-processors (such as cloud edge hosting, PostgreSQL/Supabase managed hosts, DNS, or transactional email relays) to operate this website or agreed client environments, we configure isolated credentials and TLS encryption. We withhold real school, student, patient, or commercial names from public demos unless expressly authorized in writing.",
        ],
      },
      {
        id: "security-retention",
        heading: "5. Security safeguards, international transfers & retention",
        paragraphs: [
          "We protect project communications and hosted repositories through least-privilege access controls, encrypted transport (HTTPS/TLS), isolated environment secrets, and PostgreSQL Row-Level Security (RLS). No internet transmission or digital storage system is completely secure, so we encourage sharing sensitive production credentials only over agreed private channels after project onboarding.",
          "Because cloud infrastructure and remote engineering teams operate across regions, inquiry records may be processed on servers outside Uganda subject to contractual confidentiality and lawful safeguards. Correspondence is retained only as long as needed for active consultations, statutory accounting obligations under Ugandan law, or written deletion requests.",
        ],
      },
      {
        id: "your-rights",
        heading: "6. Your privacy rights & contact",
        paragraphs: [
          `Under the Uganda Data Protection and Privacy Act, 2019 (supervised by PDPO Uganda), you may request access to, correction of, export of, or deletion of personal contact information you have shared with Arch Computing at any time by writing to ${BRAND.contactEmail} or messaging our team via ${BRAND.phoneDisplay}.`,
        ],
      },
    ],
  },
  terms: {
    type: "terms",
    slug: "terms",
    routePath: "/legal/terms",
    title: "Terms of Service",
    eyebrow: "COMMERCIAL TERMS · MILESTONE ENGINEERING AGREEMENTS",
    updatedLabel: "Effective December 2026",
    summary:
      "Clear commercial terms governing scoped builds, Mobile Money and Card milestones, 100% Source Code & Design File handover, and responsible Aura AI (Beta) deployment.",
    sections: [
      {
        id: "scope-delivery",
        heading: "1. Website information, SOW precedence & delivery timelines",
        paragraphs: [
          "Material on this website — including service descriptions, timeline ranges, and cost notes — is informational only and does not constitute legal, tax, regulatory, or financial advice. Every paid client build is governed strictly by a signed Statement of Work (SOW) or written milestone proposal, which takes precedence over general website copy.",
          "Typical focused systems, dashboards, or web builds deliver in 2–4 weeks; rapid Aura AI (Beta) workflow automation sprints typically deliver in 1–2 weeks once written requirements are finalized. Larger multi-module engagements follow phased delivery milestones agreed upfront.",
        ],
      },
      {
        id: "milestones-payment",
        heading: "2. Transparent milestones, payment rails & lawful business responsibility",
        paragraphs: [
          "Projects are structured into clear, verifiable milestones with zero surprise retainers. Milestone invoices may be settled via verified MTN MoMo, Airtel Money, Card payments, or formal bank transfer as stated in your proposal.",
          "Clients remain solely responsible for ensuring that their business model, published copy, customer communications, and data processing activities comply with applicable Ugandan laws and any sector-specific regulations.",
        ],
      },
      {
        id: "ip-handover",
        heading: "3. Intellectual property split & 100% Client Source Code handover",
        paragraphs: [
          "Arch Computing retains ownership of this website, our public brand identity, generic open-source/reusable engineering scaffolding, and illustrative prototypes built prior to an engagement.",
          "Upon full settlement of agreed milestone invoices for custom client engagements, 100% of custom application source code, project-specific database schemas/migrations, and editable UI/brand design files transfer cleanly to the client's repositories with zero vendor lock-in. Turnkey products such as Smart Report Engine follow explicit per-institution terms in the signed onboarding agreement.",
        ],
      },
      {
        id: "aura-ai-beta",
        heading: "4. Aura AI (Beta) human-in-the-loop operational boundary",
        paragraphs: [
          "Aura AI modules are clearly designated as Beta orchestration workflows. Every production automation deployed by Arch Computing enforces read-only SQL grounding where configured, audit logging, and human approval gates before irreversible external messages or financial actions execute. Final operational review remains with designated staff.",
        ],
      },
      {
        id: "interactive-sandboxes",
        heading: "5. Working prototypes & sample-data disclosure",
        paragraphs: [
          "Interactive product sandboxes hosted under /demos and showcase visuals on this website — including Smart Report Engine v2, Kasra Atelier, Eddy Motors, and Savannah Table — use synthetic sample data (illustrative names, mock prices, and simulated MoMo events) so prospective clients can evaluate live behavior without exposing confidential client data.",
        ],
      },
      {
        id: "governing-law",
        heading: "6. Confidentiality, limitation of liability & governing law",
        paragraphs: [
          "Both parties maintain strict confidentiality around proprietary business rules, customer ledgers, and operational metrics shared during scoping or engineering (NDAs available on request). To the maximum extent permitted by law, Arch Computing's liability under an engagement is governed by the executed SOW and capped at fees paid for the disputed milestone. These Terms are governed by the laws of the Republic of Uganda.",
        ],
      },
    ],
  },
  cookies: {
    type: "cookies",
    slug: "cookies",
    routePath: "/legal/cookies",
    title: "Cookie & Local Storage Policy",
    eyebrow: "ZERO AD TRACKERS · TRANSPARENT STORAGE DISCLOSURE",
    updatedLabel: "Effective December 2026",
    summary:
      "Arch Computing uses zero third-party advertising cookies or behavioral surveillance trackers — only essential browser storage needed for your preferences and interactive sandboxes.",
    sections: [
      {
        id: "our-stance",
        heading: "1. Zero third-party advertising trackers",
        paragraphs: [
          "We respect visitors navigating from Uganda, East Africa, and globally on both fiber and metered mobile connections. This website contains zero third-party ad-tech pixels, cross-site retargeting beacons, or foreign telemetry scripts.",
        ],
      },
      {
        id: "essential-storage",
        heading: "2. Essential local storage keys we use",
        paragraphs: [
          "To keep interactive demos and preference controls responsive without unnecessary network round-trips, your browser stores lightweight local preferences under standard DOM storage:",
        ],
        bullets: [
          "arch_cookie_consent_v1 — Remembers your consent choice (essential-only vs. full UX preferences) so the consent prompt stays out of your way.",
          "Session UI state — Temporary client-side state inside interactive sandboxes (such as the Smart Report Engine offline SQLite queue simulation or Retail POS cart tester) that never tracks your identity across websites.",
        ],
      },
      {
        id: "optional-preferences",
        heading: "3. Optional UX & sandbox enhancement preferences",
        paragraphs: [
          "When you click Accept All or enable UX Preferences in the Cookie Settings drawer, the site can persist non-identifying convenience preferences (such as selected showcase tabs or scoping form drafts across page reloads).",
        ],
      },
      {
        id: "managing-cookies",
        heading: "4. Managing or clearing your storage anytime",
        paragraphs: [
          `You can adjust your preferences at any time via the Cookie Settings link in the website footer, clear site storage in your browser settings, or contact ${BRAND.contactEmail} with any technical privacy questions.`,
        ],
      },
    ],
  },
};

export function renderPolicyDocumentBody(type: PolicyType): React.ReactNode {
  const doc = LEGAL_DOCUMENTS[type];
  return (
    <div className="space-y-6 text-[#45474D] text-[15px] leading-[1.7]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(18,19,23,0.08)]">
        <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33]">
          {doc.eyebrow}
        </span>
        <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
          {doc.updatedLabel}
        </span>
      </div>

      <p className="text-[#121317] font-medium leading-relaxed">{doc.summary}</p>

      {doc.sections.map((section) => (
        <section key={section.id} className="space-y-2.5 pt-2">
          <h2 className="text-lg font-semibold text-[#121317] tracking-[-0.015em]">
            {section.heading}
          </h2>
          {section.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
          {section.bullets && (
            <ul className="list-disc pl-5 space-y-1.5 text-[#45474D]">
              {section.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <div className="pt-5 border-t border-[rgba(18,19,23,0.08)] text-xs text-[#6B7280] flex flex-wrap items-center justify-between gap-3">
        <span>
          Questions? Contact{" "}
          <a href={BRAND.emailHref} className="policy-email-accent">
            {BRAND.contactEmail}
          </a>{" "}
          · {BRAND.phoneDisplay}
        </span>
        <span>Mukono &amp; Kampala, Republic of Uganda</span>
      </div>
    </div>
  );
}

export const PrivacyPolicyContent = () => renderPolicyDocumentBody("privacy");
export const CookiePolicyContent = () => renderPolicyDocumentBody("cookies");
export const TermsContent = () => renderPolicyDocumentBody("terms");
