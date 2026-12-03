import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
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
    eyebrow: "UGANDA DPPA 2019 (CAP. 97) · 2021 REGULATIONS · GDPR ALIGNED",
    updatedLabel: "Effective December 2026 · v2.1",
    jurisdictionLabel: "Republic of Uganda · PDPO Regulated",
    summary:
      "How Arch Computing collects, processes, safeguards, and governs personal data across website enquiries, client Statements of Work, and custom platforms — with clear statutory references, third-party processor links, and enforceable data subject rights.",
    sections: [
      {
        id: "controller-identity",
        heading: "1. Data Controller Identity & Statutory Scope",
        paragraphs: [
          "Arch Computing (\"Arch\", \"we\", \"our\", \"us\") is a founder-led software engineering, relational database, web commerce, digital product design, and Aura AI automation practice headquartered in Mukono and Kampala, Republic of Uganda.",
          "For all enquiries, project scoping records, direct communications, and website operations, Arch Computing acts as Data Controller under the Data Protection and Privacy Act, 2019 (Cap. 97) and the Data Protection and Privacy Regulations, 2021, overseen by the Personal Data Protection Office (PDPO Uganda) within NITA-U. For clients in the European Economic Area or United Kingdom, our data handling additionally respects equivalent safeguards under the EU General Data Protection Regulation (GDPR) and UK GDPR.",
        ],
        references: [
          {
            label: "Personal Data Protection Office (PDPO Uganda)",
            href: "https://www.pdpo.go.ug",
            external: true,
            note: "Official Ugandan regulatory authority for registration, complaints & Form 7 breach reporting",
          },
          {
            label: "National Information Technology Authority (NITA-U)",
            href: "https://www.nita.go.ug",
            external: true,
            note: "Supervisory body administering Uganda's digital & cyber legislation",
          },
          {
            label: "EU GDPR Official Regulation (EU) 2016/679",
            href: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
            external: true,
            note: "Cross-border international data protection baseline",
          },
          {
            label: "UK Information Commissioner's Office (ICO)",
            href: "https://ico.org.uk",
            external: true,
            note: "UK data protection & international transfer standards",
          },
        ],
      },
      {
        id: "information-collected",
        heading: "2. Categories of Personal Data We Collect",
        paragraphs: [
          "Following the principle of data minimization (Section 3 of the Uganda Data Protection and Privacy Act, 2019), we collect only information strictly necessary to evaluate technical briefs, coordinate client builds, or operate essential site functionality:",
        ],
        bullets: [
          "Identity & Organizational Coordinates: Full name, role or title, institution or business name (when submitted in scoping or contact forms).",
          "Communication Details: Business email address, Ugandan or international phone number, and WhatsApp number used to coordinate project deliverables.",
          "Project Scoping Records: Selected capabilities, timeline targets, architectural notes, and written feedback shared during discovery.",
          "First-Party Technical Storage: Strictly necessary consent flags (arch_cookie_consent_v1) and local demo sandbox state stored exclusively inside your own browser — never cross-site surveillance profiles.",
        ],
      },
      {
        id: "lawful-bases",
        heading: "3. Lawful Bases & Purpose Limitation",
        paragraphs: [
          "Under Part III of the Data Protection and Privacy Act, 2019 and Article 6 GDPR, Arch Computing processes personal data only under verified lawful bases:",
        ],
        bullets: [
          "Pre-Contractual Steps & Contractual Performance: Responding to technical scoping requests, preparing architectural proposals, and executing signed Statements of Work (SOWs).",
          "Legitimate Business Interests: Maintaining security telemetry against abuse, preserving signed client engineering correspondence, and improving technical documentation clarity.",
          "Legal & Tax Compliance: Retaining commercial invoices, MTN MoMo / Airtel Money / Card settlement records, and URA statutory tax accounting records as mandated under Ugandan law.",
          "Explicit Consent: Where you voluntarily choose to subscribe to engineering updates or enable optional UX sandbox preferences — consent which you may withdraw anytime.",
        ],
      },
      {
        id: "client-controller-boundaries",
        heading: "4. Institutional Client Systems (Data Controller vs. Processor)",
        paragraphs: [
          "When Arch Computing builds, deploys, or maintains software on behalf of client organizations — such as schools operating Smart Report Engine (learner rosters, marks ledgers, fee balances), outpatient clinics operating Patient Ops (visit logs, prescriptions), or workshops/boutiques operating commercial platforms — the client institution remains the sole Data Controller and legal owner of all institutional data.",
          "Arch Computing operates strictly as a technical Data Processor acting on documented written instructions under confidentiality and role-based access rules. We withhold real school, student, patient, and commercial client identities from public demos and marketing unless expressly authorized in writing.",
        ],
      },
      {
        id: "automated-decisions-aura-ai",
        heading: "5. Automated Processing & Aura AI (Beta) Guardrails",
        paragraphs: [
          "Pursuant to Section 27 of the Data Protection and Privacy Act, 2019 (and Article 22 GDPR) granting data subjects protection against solely automated decisions having significant legal or financial effects, Aura AI (Beta) modules engineered by Arch Computing enforce strict human-in-the-loop approval gates.",
          "Enquiry drafts, receipt matches, and reporting summaries generated via read-only PostgreSQL views remain pending until an authorized human operator reviews and approves them. We never feed confidential client databases into public consumer AI training pools.",
        ],
      },
      {
        id: "subprocessors-links",
        heading: "6. Third-Party Infrastructure Sub-Processors & Channel Links",
        paragraphs: [
          "To deliver fast web experiences, isolated PostgreSQL storage, encrypted hosting, and direct client communication channels, limited technical or inquiry records may pass through vetted infrastructure providers acting under HTTPS/TLS encryption and contractual confidentiality. Each third-party service is governed by its own published privacy policy:",
        ],
        references: [
          {
            label: "WhatsApp LLC / Meta Privacy Policy",
            href: "https://www.whatsapp.com/legal/privacy-policy",
            external: true,
            note: "Applies when you initiate messages to our official WhatsApp Business inbox",
          },
          {
            label: "Supabase Inc. Privacy Policy",
            href: "https://supabase.com/privacy",
            external: true,
            note: "PostgreSQL & Row-Level Security (RLS) managed database infrastructure",
          },
          {
            label: "Vercel Inc. Privacy Policy",
            href: "https://vercel.com/legal/privacy-policy",
            external: true,
            note: "Edge web hosting, TLS termination & deployment infrastructure",
          },
          {
            label: "Cloudflare Privacy Policy",
            href: "https://www.cloudflare.com/privacypolicy/",
            external: true,
            note: "DNS resolution, DDoS mitigation & network security",
          },
        ],
      },
      {
        id: "cross-border",
        heading: "7. Cross-Border International Data Transfers",
        paragraphs: [
          "Because managed cloud hosting nodes and international client teams may operate outside Uganda, personal contact data may transit or reside in jurisdictions outside Uganda only where comparable data protection safeguards apply or transfers are necessary for contractual delivery, in compliance with Section 19 of the Uganda Data Protection and Privacy Act, 2019 and European Standard Contractual Clauses where applicable.",
        ],
      },
      {
        id: "security-breach",
        heading: "8. Security Safeguards & Statutory Breach Notification",
        paragraphs: [
          "We protect project records using least-privilege credentials, HTTPS/TLS transport encryption, repository access locks, and PostgreSQL Row-Level Security (RLS). No internet transmission or digital storage system is completely secure, so clients should transmit sensitive production credentials only through agreed private onboarding vaults rather than public forms.",
          "In accordance with Section 23 of the Data Protection and Privacy Act, 2019 and Regulation 33 of the 2021 Regulations, should Arch Computing become aware of an unauthorized access or security breach affecting personal data, we will investigate immediately, notify the Personal Data Protection Office (PDPO Uganda) without undue delay, and communicate remedial steps to affected controllers or data subjects as directed.",
        ],
      },
      {
        id: "retention-schedule",
        heading: "9. Data Retention Schedule & Children's Privacy",
        paragraphs: [
          "We retain personal information only for as long as necessary to fulfill the lawful purpose for which it was collected, resolve technical support requests, or satisfy Ugandan tax and statutory recordkeeping requirements. Arch Computing services are intended for business, institutional, and adult representatives; learner records inside school deployments are collected solely under the direction of accredited school controllers and parental authority (DPPA Sec. 8).",
        ],
        table: {
          headers: ["Record Category", "Standard Retention Window", "Governing Basis"],
          rows: [
            ["Project scoping briefs (uncontracted)", "Up to 24 months after last contact", "Pre-contractual enquiry continuity"],
            ["Signed SOWs, MoMo/Card invoices & receipts", "7 years post-settlement", "Ugandan tax & commercial statutory law"],
            ["Project git & technical support logs", "Duration of maintenance / handover + 90 days", "Contractual continuity & SLA audit"],
            ["Browser consent & sandbox local state", "Until cleared in browser (Cookie Settings)", "First-party user preference"],
          ],
        },
      },
      {
        id: "data-subject-rights",
        heading: "10. Your Data Subject Rights & Exercising Requests",
        paragraphs: [
          `Under Part V of the Uganda Data Protection and Privacy Act, 2019 (and Part VIII of the 2021 Regulations), you hold enforceable rights over your personal data. You may exercise any right below free of charge by writing to ${BRAND.contactEmail} or calling ${BRAND.phoneDisplay} (we verify identity and respond within 14–30 days):`,
        ],
        bullets: [
          "Right of Access: Request confirmation and a clear copy of personal data Arch Computing holds about you.",
          "Right to Rectification, Blocking or Erasure: Require correction of inaccurate details or permanent deletion/destruction of outdated inquiry records.",
          "Right to Object or Withdraw Consent: Stop optional marketing or preference storage immediately without affecting prior lawful processing.",
          "Right to Prevent Automated Decisions: Request direct human review of any automated classification or summary.",
          "Right to Lodge a Regulatory Complaint: If you believe your privacy rights were infringed, you have the right to escalate directly to the Personal Data Protection Office (PDPO Uganda) via pdpo.go.ug.",
        ],
        references: [
          { label: "Review Cookie & Local Storage Policy", href: "/legal/cookies" },
          { label: "Review Commercial Terms of Service", href: "/legal/terms" },
          { label: "Direct Contact & Scoping Desk", href: "/contact" },
        ],
      },
    ],
  },
  terms: {
    type: "terms",
    slug: "terms",
    routePath: "/legal/terms",
    title: "Terms of Service",
    eyebrow: "UGANDA CONTRACTS ACT 2010 · ETA 2011 · COPYRIGHT ACT 2006",
    updatedLabel: "Effective December 2026 · v2.1",
    jurisdictionLabel: "Governing Law: Republic of Uganda",
    summary:
      "Binding legal terms governing website usage, electronic engagement formation, milestone billing via Mobile Money and Card, mandatory written Copyright & Source Code assignment upon full payment, Aura AI operational boundaries, and Ugandan commercial dispute resolution.",
    sections: [
      {
        id: "scope-delivery",
        heading: "1. Electronic Acceptance, Informational Disclaimer & SOW Precedence",
        paragraphs: [
          "By browsing this website, testing interactive product sandboxes, or submitting an engineering request, you agree to these Terms of Service. Under Section 14 of the Uganda Electronic Transactions Act, 2011 and the Contracts Act, 2010, electronic communications, approved proposals, and digital confirmations carry full legal validity.",
          "Content published across this website — including capability descriptions, interactive prototypes, and indicative timelines — is provided for informational scoping purposes only and does not constitute legal, tax, regulatory, or financial advice. Every paid engagement is governed strictly by an executed written Statement of Work (SOW) or formal Milestone Proposal, which takes legal precedence in the event of conflict with general website copy.",
        ],
        references: [
          {
            label: "NITA-U — Uganda Electronic Transactions & Cyber Legislation",
            href: "https://www.nita.go.ug",
            external: true,
            note: "Governs validity of electronic contracts (ETA 2011) and digital commerce disclosures",
          },
        ],
      },
      {
        id: "delivery-timelines",
        heading: "2. Delivery Sprints, Client Responsibilities & Acceptance Testing",
        paragraphs: [
          "Once an SOW and initial kick-off milestone clear, custom operational software, dashboards, or websites typically ship in 2–4 weeks, and focused Aura AI (Beta) workflow automations typically ship in 1–2 weeks. Larger multi-module engagements proceed across phased, mutually agreed sprints.",
          "Timely delivery relies on timely client inputs (brand assets, domain DNS verification, sample operational workflows, and prompt staging feedback). Clients inspect working builds at each milestone review window (typically 5 business days after staging delivery) before approving sign-off.",
        ],
      },
      {
        id: "milestones-payment",
        heading: "3. Milestone Billing, Mobile Money / Card Rails & Lawful Operations",
        paragraphs: [
          "Engagements are structured around transparent, inspection-gated milestones with zero hidden retainers. Invoices may be settled via verified MTN MoMo, Airtel Money, Card processing, or formal Ugandan Bank Transfer in UGX or USD as specified in the applicable SOW.",
          "Third-party recurring infrastructure (domains, cloud PostgreSQL tiers, SMS/WhatsApp Meta API credits, or payment gateway transaction fees) are owned directly in the client's name and billed pass-through by those providers unless stated otherwise. Clients remain solely responsible for ensuring their commercial offerings, published marketing copy, URA tax filings, and sector compliance satisfy applicable Ugandan law.",
        ],
      },
      {
        id: "ip-handover",
        heading: "4. Intellectual Property Assignment & 100% Source Code Handover",
        paragraphs: [
          "In strict accordance with Section 35 of the Uganda Copyright and Neighbouring Rights Act, 2006 — which requires assignments of software copyright to be executed in writing — Arch Computing provides clean written intellectual property transfer upon full settlement of all agreed milestone invoices:",
        ],
        bullets: [
          "Custom Client Deliverables (100% Client-Owned): All bespoke application source code, project-specific PostgreSQL schemas and migrations, and editable UI/Figma & SVG brand design files transfer cleanly to client repositories with zero vendor lock-in.",
          "Arch Pre-Existing Tooling & Open Source: Arch Computing retains rights to its public brand, generic engineering utilities created prior to your engagement, and illustrative sandboxes; standard MIT/Apache open-source libraries remain governed by their respective licenses.",
          "Turnkey Product Licensing (Smart Report Engine): Multi-tenant deployments of Smart Report Engine follow explicit institutional licensing terms inside the school onboarding contract rather than exclusive custom source transfer unless separately agreed in writing.",
        ],
      },
      {
        id: "confidentiality",
        heading: "5. Mutual Confidentiality & Non-Disclosure",
        paragraphs: [
          "Both parties undertake to treat operational metrics, customer databases, unreleased pricing structures, authentication keys, and business logic disclosed during discovery or engineering as strictly confidential. Arch Computing executes mutual Non-Disclosure Agreements (NDAs) prior to sensitive codebase or ledger audits on request.",
        ],
      },
      {
        id: "aura-ai-beta",
        heading: "6. Aura AI (Beta) Operational Boundaries & Client Oversight",
        paragraphs: [
          "Aura AI orchestration modules are expressly labeled as Beta capabilities. Automated message drafts, read-only SQL summaries, and receipt reconciliation suggestions are assistive engineering aids — never autonomous legal, medical, or financial authorities. Human-in-the-loop sign-off remains enforced on irreversible external dispatches or database mutations.",
        ],
      },
      {
        id: "interactive-sandboxes-acceptable-use",
        heading: "7. Working Prototypes (/demos), Synthetic Data & Acceptable Use (Computer Misuse Act, 2011)",
        paragraphs: [
          "Interactive product sandboxes hosted under /demos (Smart Report Engine v2, Kasra Luxury Atelier, Eddy Motors Wantoni, Savannah Table, Arch Commerce, Aura AI Control Tower, Clinic Patient Ops) run on synthetic sample datasets so visitors can test realistic multi-role workflows safely without exposing real client records.",
          "Unauthorized scraping, automated load flooding, reverse engineering for malicious exploitation, or interference with website availability violates the Uganda Computer Misuse Act, 2011 (Sections 12 and 14) and will result in immediate technical blocking and statutory remedies.",
        ],
      },
      {
        id: "warranties-third-party",
        heading: "8. Warranties, Third-Party Dependencies & Disclaimers",
        paragraphs: [
          "Arch Computing warrants that custom deliverables will substantially conform to specifications agreed in the signed SOW and includes an initial post-launch bug-fix stabilization window. To the extent permitted by law, Arch Computing is not liable for outages, rate changes, or policy disruptions caused independently by upstream telecommunications carriers (MTN/Airtel), Meta WhatsApp Cloud, cloud hosts, or unauthorized post-handover code edits by third parties.",
        ],
      },
      {
        id: "liability-indemnity",
        heading: "9. Limitation of Liability & Mutual Indemnification",
        paragraphs: [
          "To the maximum extent permitted under the laws of the Republic of Uganda, Arch Computing's total aggregate contractual and tortious liability arising out of an engagement shall not exceed the total fees actually paid by the client to Arch Computing under the specific SOW milestone giving rise to the claim.",
          "Neither party shall be liable for indirect, incidental, loss-of-profit, reputational, or consequential damages, save where liability cannot lawfully be excluded (including fraud or willful misconduct). Clients indemnify Arch Computing against third-party claims arising from infringing content or unlawful instructions supplied by the client.",
        ],
      },
      {
        id: "force-majeure-termination",
        heading: "10. Force Majeure, Milestone Termination & Survival",
        paragraphs: [
          "Neither party is in breach for delays caused by Force Majeure events beyond reasonable control (national grid/fiber outages, natural disasters, regulatory lockouts, or civil emergencies). Either party may terminate an active SOW upon material uncured breach after 14 days' written notice; completed, accepted milestones remain payable while unspent milestone advances are settled fairly. Confidentiality, IP ownership, and liability limits survive termination.",
        ],
      },
      {
        id: "governing-law-disputes",
        heading: "11. Governing Law, Dispute Resolution & Related Policies",
        paragraphs: [
          "These Terms of Service and any SOW executed with Arch Computing are governed by and construed strictly in accordance with the laws of the Republic of Uganda. In the event of any dispute, both parties agree first to conduct good-faith principal-to-principal resolution talks for 14 business days, followed by mediation through CADER Kampala or final adjudication before the competent courts of the Republic of Uganda (Commercial Division, Kampala).",
        ],
        references: [
          { label: "Privacy Policy (Uganda DPPA 2019 & Sub-Processors)", href: "/legal/privacy" },
          { label: "Cookie & Local Storage Policy", href: "/legal/cookies" },
          { label: "Full Site Map & Route Directory", href: "/site-map" },
          { label: "Start a Scoped Conversation", href: "/contact" },
        ],
      },
    ],
  },
  cookies: {
    type: "cookies",
    slug: "cookies",
    routePath: "/legal/cookies",
    title: "Cookie & Local Storage Policy",
    eyebrow: "ZERO AD TRACKERS · FIRST-PARTY STORAGE DISCLOSURE",
    updatedLabel: "Effective December 2026 · v2.1",
    jurisdictionLabel: "PDPO Uganda & ePrivacy Compliant",
    summary:
      "Arch Computing uses zero third-party advertising pixels, analytics cookies, or cross-site surveillance trackers — only minimal first-party DOM storage required for user consent state and interactive demo usability.",
    sections: [
      {
        id: "our-stance",
        heading: "1. Zero Third-Party Advertising & Tracking Cookies",
        paragraphs: [
          "We engineer websites to feel fast on both Kampala fiber and metered mobile connections. This site contains zero third-party ad-tech cookies, Meta Pixels, Google Analytics ad telemetry, LinkedIn Insight beacons, or behavioral retargeting scripts.",
          "Because no invasive surveillance cookies run on initial load, your browsing stays private by architecture rather than merely by banner wording.",
        ],
      },
      {
        id: "storage-inventory",
        heading: "2. Exact Browser Storage Keys & Purpose Inventory",
        paragraphs: [
          "The table below discloses every first-party browser storage item and font cache utilized while interacting with Arch Computing:",
        ],
        table: {
          headers: ["Key / Mechanism", "Category", "Duration", "Exact Purpose"],
          rows: [
            ["arch_cookie_consent_v1", "Strictly Necessary", "Persistent (Local)", "Stores your consent choice (essential / preferences) so prompts respect your decision."],
            ["Sandbox UI State (React Memory)", "Functional / Session", "Tab session only", "Temporarily holds POS cart items, Smart Report mockups, and Kasra boutique bag state inside /demos."],
            ["Google Fonts Static Stylesheet", "Network Delivery", "Browser cache", "Delivers readable typography families (Space Grotesk, Inter, JetBrains Mono) securely over HTTPS."],
          ],
        },
      },
      {
        id: "optional-preferences",
        heading: "3. Symmetrical Choice & Consent Preferences",
        paragraphs: [
          "In keeping with PDPO Uganda guidance and European EDPB consent symmetry standards, clicking Essential Only carries identical visual clarity and ease as Accept All. Choosing Essential Only keeps core navigation and consent memory active cleanly without optional convenience persistence.",
        ],
      },
      {
        id: "managing-browsers",
        heading: "4. Managing Storage in Your Browser or App Controls",
        paragraphs: [
          `You can reopen our Cookie Settings preference drawer anytime from the footer bar, clear DOM local storage inside your browser security settings, or write directly to ${BRAND.contactEmail} with any technical compliance inquiry.`,
        ],
        references: [
          {
            label: "Manage Cookies in Google Chrome",
            href: "https://support.google.com/chrome/answer/95647",
            external: true,
          },
          {
            label: "Manage Site Data in Mozilla Firefox",
            href: "https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox",
            external: true,
          },
          {
            label: "Manage Cookies in Apple Safari",
            href: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac",
            external: true,
          },
          {
            label: "Manage Cookies in Microsoft Edge",
            href: "https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
            external: true,
          },
          { label: "Full Privacy Policy (Uganda DPPA 2019)", href: "/legal/privacy" },
          { label: "Commercial Terms of Service", href: "/legal/terms" },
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
        <div className="rounded-xl border border-[rgba(18,19,23,0.1)] overflow-x-auto bg-white">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.1)] font-semibold text-[#121317]">
                {section.table.headers.map((h) => (
                  <th key={h} className="py-2.5 px-3.5 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(18,19,23,0.07)] text-[#374151]">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2.5 px-3.5 align-top ${cIdx === 0 ? "font-medium text-[#121317]" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.references && section.references.length > 0 && (
        <div className="rounded-xl bg-[#FAF7F2] border border-[rgba(205,94,51,0.2)] p-3.5 space-y-2">
          <div className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#B54D25]">
            OFFICIAL REFERENCES &amp; RELATED LINKS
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
          Compliance Contact:{" "}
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
