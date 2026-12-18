import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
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

export interface PolicyReferenceLink {
  label: string;
  href: string;
  external?: boolean;
  note?: string;
}

export interface PolicyTable {
  headers: string[];
  rows: string[][];
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: PolicyTable;
  references?: PolicyReferenceLink[];
}

export interface LegalDocumentData {
  type: PolicyType;
  slug: string;
  routePath: string;
  title: string;
  eyebrow: string;
  updatedLabel: string;
  jurisdictionLabel: string;
  summary: string;
  sections: PolicySection[];
}

export const LEGAL_DOCUMENTS: Record<PolicyType, LegalDocumentData> = {
  privacy: {
    type: "privacy",
    slug: "privacy",
    routePath: "/legal/privacy",
    title: "Privacy Policy",
    eyebrow: "PRIVACY & AI DATA NOTICE",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "Browsing this website requires no account and uses zero advertising trackers. Data is processed only when you choose to chat with our Arch Agent AI assistant or contact us directly via WhatsApp, email, or phone.",
    sections: [
      {
        id: "browsing-and-forms",
        heading: "1. Browsing & contact scoping helpers",
        paragraphs: [
          "You can browse every page and interactive sandbox on this website without creating an account. We do not run advertising pixels, cross-site trackers, or third-party behavioral analytics.",
          "When you fill out the contact scoping helper or support triage helper, your inputs stay in your browser tab to format a message for you. Nothing is submitted from those forms unless you choose to open WhatsApp, your email app, or your phone dialer.",
        ],
      },
      {
        id: "arch-agent-assistant",
        heading: "2. Optional Arch Agent AI Assistant",
        paragraphs: [
          "This website includes an optional on-page Arch Agent assistant ('Ask Arch'). If you choose to send a question in the assistant drawer, your message and current page path are transmitted over HTTPS to our Arch Agent API (arch-ai-pied-psi.vercel.app) so it can return a grounded answer about Arch Computing's products and services.",
          "Assistant replies are AI-generated for general informational purposes only, may contain inaccuracies, and are not legal, financial, medical, or binding commercial advice. Because cloud hosting operates globally, messages sent through the assistant may be processed outside Uganda.",
          "Pattern-based pre-storage masking is configured to redact common sensitive patterns (such as phone numbers, email addresses, and recognized secret formats). Even so, please never enter national ID numbers, passwords, account credentials, or payment PINs into the chat assistant.",
        ],
        references: [
          {
            label: "Arch Agent Platform Overview",
            href: "/products/arch-agent",
            note: "4-zone security and schema-per-tenant architecture",
          },
        ],
      },
      {
        id: "hosting-logs",
        heading: "3. Hosting & network security logs",
        paragraphs: [
          "Our hosting providers (Cloudflare for the website and Vercel for the Arch Agent API) process standard connection metadata (such as IP address, request timestamp, and user-agent headers) to deliver the site and defend against abuse and denial-of-service traffic.",
        ],
        references: [
          {
            label: "Cloudflare Privacy Policy",
            href: "https://www.cloudflare.com/privacypolicy/",
            external: true,
            note: "Edge delivery and network security",
          },
          {
            label: "Vercel Privacy Policy",
            href: "https://vercel.com/legal/privacy-policy",
            external: true,
            note: "Arch Agent API edge hosting",
          },
        ],
      },
      {
        id: "direct-enquiries",
        heading: "4. Direct enquiries (WhatsApp, email, and phone)",
        paragraphs: [
          "If you contact us by WhatsApp, email, or phone, we receive what you send and use it only to reply, scope work, or onboard an Arch Agent workspace.",
          "Please don't send ID numbers, passwords, or payment details in your first message.",
          "WhatsApp and your email provider operate under their own privacy terms and process messages according to their respective policies.",
        ],
        references: [
          {
            label: "WhatsApp Privacy Policy",
            href: "https://www.whatsapp.com/legal/privacy-policy",
            external: true,
            note: "Applies when you message us on WhatsApp",
          },
        ],
      },
      {
        id: "retention-and-law",
        heading: "5. Retention & lawful handling",
        paragraphs: [
          `We retain direct enquiry correspondence and optional Arch Agent assistant messages only for as long as reasonably necessary to respond to your request, evaluate or perform an agreed engagement, maintain security and abuse-prevention logs, or satisfy applicable legal obligations. You may request earlier deletion at any time by emailing ${BRAND.contactEmail}.`,
          "We aim to handle personal information lawfully under Uganda's Data Protection and Privacy Act, 2019.",
        ],
      },
      {
        id: "your-requests",
        heading: "6. Viewing, correcting, or deleting your information",
        paragraphs: [
          `To ask to see, correct, or delete your information, email ${BRAND.contactEmail}.`,
        ],
        references: [
          { label: "Cookie & Storage Policy", href: "/legal/cookies" },
          { label: "Terms of Service", href: "/legal/terms" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
  terms: {
    type: "terms",
    slug: "terms",
    routePath: "/legal/terms",
    title: "Terms of Service",
    eyebrow: "WEBSITE, SAAS & PROJECT TERMS",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "Plain-language terms for using this website, exploring Arch Agent, and scoping projects. Real commercial terms for any paid subscription or custom build are set out in each plan's or project's written agreement.",
    sections: [
      {
        id: "website-purpose",
        heading: "1. Website information, AI assistant & interactive demos",
        paragraphs: [
          "This website describes Arch Computing's platforms and services, includes interactive demos running on synthetic sample data, and provides an optional Arch Agent assistant for quick scoping questions. Content and AI assistant replies on this site are for general information only and do not constitute a binding contract or final commercial quote.",
          "Real terms, deliverables, pricing, and schedules for any paid engagement are set out in each project's written agreement or active Arch Agent subscription terms.",
        ],
      },
      {
        id: "delivery-and-milestones",
        heading: "2. Custom engineering, Arch Agent plans & IP separation",
        paragraphs: [
          "For custom projects agreed in writing, typical timelines are 2–4 weeks for standard builds and 1–2 weeks for focused automation sprints (estimates agreed in writing per project). Upon full milestone payment, 100% of the custom Source Code and Design Files funded under that written project agreement are handed over to the client (excluding third-party open-source packages and Arch Computing's pre-existing proprietary platforms).",
          "For Arch Agent SaaS subscriptions (published starting tiers: Starter $15/mo, Pro $49/mo, Enterprise $115+/mo, with optional annual billing), subscriptions grant a non-exclusive right to use the hosted platform during an active billing period; Arch Computing retains all intellectual property rights in the Arch Agent platform.",
          "Payments are accepted via Card (USD) or MTN MoMo and Airtel Money (UGX) as agreed in writing or during checkout. Published USD figures exclude applicable taxes unless stated otherwise; UGX settlement rates, overages, cancellations, and renewals are confirmed at checkout or in your written order form.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "3. Acceptable use",
        paragraphs: [
          "Please use this site and the Arch Agent assistant normally and do not attempt automated scraping, prompt abuse, disruption, or unauthorized access.",
        ],
      },
      {
        id: "disclaimers-and-liability",
        heading: "4. Disclaimers & limitation of liability",
        paragraphs: [
          "This website, its interactive sandboxes, and the Ask Arch assistant are provided 'as is' and 'as available' without warranties of any kind. AI assistant replies are informational only and do not form a binding quote or contract.",
          "To the fullest extent permitted by Ugandan law, Arch Computing is not liable for indirect, incidental, or consequential losses arising from use of this website or reliance on informational content or AI assistant outputs.",
        ],
      },
      {
        id: "contact-and-law",
        heading: "5. Governing law & contact",
        paragraphs: [
          `These website terms are governed by and construed in accordance with the laws of the Republic of Uganda, and any disputes arising out of or relating to this website are subject to the jurisdiction of the courts of Uganda. Arch Computing operates from Mukono and Kampala, Uganda. Questions about these terms can be sent to ${BRAND.contactEmail} or ${BRAND.phoneDisplay}.`,
        ],
        references: [
          { label: "Privacy Policy", href: "/legal/privacy" },
          { label: "Cookie & Storage Policy", href: "/legal/cookies" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
  cookies: {
    type: "cookies",
    slug: "cookies",
    routePath: "/legal/cookies",
    title: "Cookie & Storage Policy",
    eyebrow: "NO TRACKING OR AD COOKIES",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "This site does not use cookies for tracking or advertising. Browser storage is used only if you actively start a conversation in the optional Arch Agent AI assistant.",
    sections: [
      {
        id: "no-cookies",
        heading: "1. Zero tracking or advertising cookies",
        paragraphs: [
          "This site does not use cookies for tracking or advertising. We do not load third-party ad networks, behavioral pixels, or cross-site tracking scripts.",
        ],
      },
      {
        id: "functional-session-storage",
        heading: "2. Optional session storage (Arch Agent Assistant)",
        paragraphs: [
          "When you simply browse this site, no cookies, localStorage, or sessionStorage keys are written by our application.",
          "Only if you actively open and send a message in the Arch Agent assistant ('Ask Arch'), the browser stores a temporary conversation identifier in sessionStorage so your chat thread stays intact while you navigate pages. Closing the browser tab clears it automatically.",
        ],
        table: {
          headers: ["Storage Key", "Scope", "Purpose", "When Set"],
          rows: [
            [
              "arch_agent_conv_id",
              "sessionStorage (tab only)",
              "Keeps your active Arch Agent Q&A conversation continuity across page navigation",
              "Only when you send a message in the Ask Arch assistant",
            ],
          ],
        },
      },
      {
        id: "contact",
        heading: "3. Questions",
        paragraphs: [
          `If you have any questions about this policy, email ${BRAND.contactEmail}.`,
        ],
        references: [
          { label: "Privacy Policy", href: "/legal/privacy" },
          { label: "Terms of Service", href: "/legal/terms" },
        ],
      },
    ],
  },
};

export function PolicySectionBlocks({
  section,
  compact = false,
}: {
  section: PolicySection;
  compact?: boolean;
}) {
  return (
    <div className="space-y-3.5">
      {section.paragraphs.map((p, idx) => (
        <p key={idx} className={compact ? "text-[14.5px] leading-[1.68] text-[#374151]" : "text-[15.5px] leading-[1.72] text-[#374151]"}>
          {p}
        </p>
      ))}

      {section.bullets && (
        <ul className="list-disc pl-5 space-y-1.5 text-[14.5px] leading-[1.68] text-[#374151]">
          {section.bullets.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
      )}

      {section.table && (
        <>
          {/* Mobile Stacked Rows (<640px) — Zero Cramped Table Overflow */}
          <div className="sm:hidden divide-y divide-[rgba(18,19,23,0.08)] rounded-xl border border-[rgba(18,19,23,0.08)] bg-white overflow-hidden">
            {section.table.rows.map((row, rIdx) => (
              <div key={rIdx} className="p-3.5 space-y-2">
                {row.map((cell, cIdx) => (
                  <div key={cIdx} className="flex flex-col gap-0.5">
                    <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#4B5563]">
                      {section.table!.headers[cIdx]}
                    </span>
                    <span className={`text-[13px] leading-snug ${cIdx === 0 ? "font-medium text-[#121317]" : "text-[#374151]"}`}>
                      {cell}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Tablet/Desktop Clean Hairline Table (sm:+) */}
          <div tabIndex={0} className="hidden sm:block rounded-xl border border-[rgba(18,19,23,0.08)] overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.1em] text-[#4B5563]">
                  {section.table.headers.map((h) => (
                    <th key={h} className="py-3 px-4 font-medium whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(18,19,23,0.06)] text-[#374151]">
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 align-top ${cIdx === 0 ? "font-medium text-[#121317]" : ""}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {section.references && section.references.length > 0 && (
        <div className="rounded-xl bg-[#FAF7F2] border border-[rgba(205,94,51,0.2)] p-3.5 space-y-2">
          <div className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#B54D25]">
            RELATED LINKS
          </div>
          <ul className="space-y-1.5">
            {section.references.map((ref) => (
              <li key={ref.label + ref.href} className="text-[13.5px] leading-snug">
                {ref.external ? (
                  <a
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#B54D25] hover:text-[#121317] underline underline-offset-2"
                  >
                    <span>{ref.label}</span>
                    <ArrowUpRight size={13} className="shrink-0" />
                  </a>
                ) : (
                  <Link
                    to={ref.href}
                    className="inline-flex items-center gap-1 font-semibold text-[#B54D25] hover:text-[#121317] underline underline-offset-2"
                  >
                    <span>{ref.label}</span>
                    <ArrowUpRight size={13} className="shrink-0" />
                  </Link>
                )}
                {ref.note && <span className="text-xs text-[#4B5563]"> — {ref.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function renderPolicyDocumentBody(type: PolicyType): React.ReactNode {
  const doc = LEGAL_DOCUMENTS[type];
  return (
    <div className="space-y-6 text-[#374151]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(18,19,23,0.08)]">
        <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#B54D25]">
          {doc.eyebrow}
        </span>
        <span className="font-['JetBrains_Mono'] text-xs text-[#4B5563]">
          {doc.updatedLabel} · {doc.jurisdictionLabel}
        </span>
      </div>

      <p className="text-[#121317] text-[15px] font-medium leading-relaxed">{doc.summary}</p>

      {doc.sections.map((section) => (
        <section key={section.id} className="space-y-2.5 pt-2">
          <h3 className="text-lg font-semibold text-[#121317] tracking-[-0.015em]">
            {section.heading}
          </h3>
          <PolicySectionBlocks section={section} compact />
        </section>
      ))}

      <div className="pt-5 border-t border-[rgba(18,19,23,0.08)] text-xs text-[#4B5563] flex flex-wrap items-center justify-between gap-3">
        <span>
          Contact:{" "}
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
