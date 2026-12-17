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
    eyebrow: "ZERO-DATA WEBSITE · PRIVACY NOTICE",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "This site does not collect or store personal information itself. If you choose to contact us, you initiate that message directly via WhatsApp, email, or phone.",
    sections: [
      {
        id: "no-website-collection",
        heading: "1. What this website collects",
        paragraphs: [
          "This site does not collect or store personal information itself. It has no user accounts, no server-side enquiry database, no newsletter sign-up, and no analytics or advertising trackers.",
          "When you use a scoping or support helper on this site, your inputs stay in your browser tab only long enough to format a message for you. Nothing is sent from this page unless you choose to open WhatsApp, your email app, or your phone dialer.",
        ],
      },
      {
        id: "hosting-logs",
        heading: "2. Hosting & connection logs",
        paragraphs: [
          "Our hosting provider (Cloudflare) processes standard connection logs (such as IP address, request timestamp, and user-agent headers) to deliver and protect the site against abuse and denial-of-service traffic.",
        ],
        references: [
          {
            label: "Cloudflare Privacy Policy",
            href: "https://www.cloudflare.com/privacypolicy/",
            external: true,
            note: "Edge delivery and network security",
          },
        ],
      },
      {
        id: "direct-enquiries",
        heading: "3. Direct enquiries (WhatsApp, email, and phone)",
        paragraphs: [
          "If you contact us by WhatsApp, email, or phone, we receive what you send and use it only to reply and scope work.",
          "Please don't send ID numbers, passwords, or payment details in your first message.",
          "WhatsApp and your email provider have their own privacy terms and process messages according to their respective policies.",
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
        heading: "4. Retention & lawful handling",
        paragraphs: [
          "Retention of enquiry messages: [NEEDS-FOUNDER].",
          "We aim to handle personal information lawfully under Uganda's Data Protection and Privacy Act, 2019.",
        ],
      },
      {
        id: "your-requests",
        heading: "5. Viewing, correcting, or deleting your information",
        paragraphs: [
          `To ask to see, correct, or delete your information, email ${BRAND.contactEmail}.`,
        ],
        references: [
          { label: "Cookie Policy", href: "/legal/cookies" },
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
    eyebrow: "WEBSITE & PROJECT TERMS",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "Plain-language terms for using this website. Real terms for any paid engagement are set out in each project's written agreement.",
    sections: [
      {
        id: "website-purpose",
        heading: "1. Website information & interactive demos",
        paragraphs: [
          "This website describes Arch Computing's services and includes interactive product demos running on sample data in your browser. Content on this site is for general information and scoping only.",
          "Real terms, deliverables, pricing, and schedules for any engagement are set out in each project's written agreement.",
        ],
      },
      {
        id: "delivery-and-milestones",
        heading: "2. Project delivery, milestones & ownership",
        paragraphs: [
          "Once scope and milestones are agreed in writing, standard builds are scoped for 2–4 weeks, Aura AI (Beta) workflow sprints for 1–2 weeks, and brand or UI/UX design sprints for 1–3 weeks.",
          "Payments are milestone-based via MTN MoMo, Airtel Money, or Card as agreed in the project's written agreement.",
          "Upon full payment, 100% of the Source Code and Design Files for custom deliverables are handed over to the client.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "3. Acceptable use",
        paragraphs: [
          "Please use this site normally and do not attempt automated scraping, disruption, or unauthorized access.",
        ],
      },
      {
        id: "contact-and-law",
        heading: "4. Governing law & contact",
        paragraphs: [
          `Arch Computing operates from Mukono and Kampala, Uganda. Questions about these terms can be sent to ${BRAND.contactEmail} or ${BRAND.phoneDisplay}.`,
        ],
        references: [
          { label: "Privacy Policy", href: "/legal/privacy" },
          { label: "Cookie Policy", href: "/legal/cookies" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
  cookies: {
    type: "cookies",
    slug: "cookies",
    routePath: "/legal/cookies",
    title: "Cookie Policy",
    eyebrow: "NO TRACKING COOKIES",
    updatedLabel: "Updated December 2026",
    jurisdictionLabel: "Republic of Uganda",
    summary:
      "This site does not use cookies for tracking or advertising.",
    sections: [
      {
        id: "no-cookies",
        heading: "1. Zero tracking or advertising cookies",
        paragraphs: [
          "This site does not use cookies for tracking or advertising.",
          "We do not run analytics scripts, advertising pixels, or cross-site trackers, and this site does not set cookies or persistent browser storage.",
        ],
      },
      {
        id: "contact",
        heading: "2. Questions",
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
