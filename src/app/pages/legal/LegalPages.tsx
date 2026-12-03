import { Link } from "react-router";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import {
  LEGAL_DOCUMENTS,
  openCookieSettings,
  PolicySectionBlocks,
  type PolicyType,
} from "../../components/policies";
import { BRAND } from "../../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../../utils/contactLinks";
import { WhatsAppIcon } from "../../components/shared/ChannelBrandIcons";

function LegalDocumentPage({ docType }: { docType: PolicyType }) {
  const doc = LEGAL_DOCUMENTS[docType];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 border-b border-[rgba(18,19,23,0.08)]">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563] font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-[#121317] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <span>Legal</span>
            <ChevronRight size={13} />
            <span className="text-[#121317] font-medium">{doc.title}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.09)] mb-4">
                <ShieldCheck size={14} className="text-[#CD5E33]" />
                <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#121317]">
                  {doc.eyebrow}
                </span>
              </div>
              <h1 className="arch-display-xl text-[#121317] mb-4">{doc.title}</h1>
              <p className="text-base md:text-lg text-[#374151] leading-relaxed">
                {doc.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
              <span className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[rgba(18,19,23,0.09)] font-['JetBrains_Mono'] text-xs text-[#374151]">
                {doc.updatedLabel}
              </span>
            </div>
          </div>

          {/* Quick Legal Switcher */}
          <div className="mt-8 flex flex-wrap items-center gap-2 print:hidden">
            {(["privacy", "terms", "cookies"] as PolicyType[]).map((key) => {
              const target = LEGAL_DOCUMENTS[key];
              const isCurrent = key === docType;
              return (
                <Link
                  key={key}
                  to={target.routePath}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                    isCurrent
                      ? "bg-[#121317] text-white border-[#121317]"
                      : "bg-white hover:bg-[#FAF7F2] text-[#374151] border-[rgba(18,19,23,0.12)]"
                  }`}
                >
                  {target.title}
                </Link>
              );
            })}
            {docType === "cookies" && (
              <button
                type="button"
                onClick={openCookieSettings}
                className="px-4 py-2 rounded-full text-xs font-medium bg-[#FFF3EE] hover:bg-[#FDE5DA] border border-[rgba(205,94,51,0.32)] text-[#9A3E1B] transition-colors cursor-pointer"
              >
                Open Cookie Preference Drawer
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Body + Sticky TOC */}
      <section className="py-14 md:py-20 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sticky Desktop TOC */}
          <aside className="hidden lg:block lg:col-span-4 print:hidden">
            <div className="sticky top-28 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-6 space-y-4">
              <div className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                ON THIS PAGE
              </div>
              <nav aria-label="Legal document sections" className="space-y-2.5 text-sm">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-[#374151] hover:text-[#B54D25] transition-colors leading-snug"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-[rgba(18,19,23,0.08)] space-y-2">
                <div className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.12em] text-[#4B5563]">
                  DIRECT COMPLIANCE CONTACT
                </div>
                <a
                  href={getMailtoHref(doc.title, `${doc.title} Inquiry`)}
                  className="block text-xs font-semibold text-[#121317] hover:text-[#B54D25] transition-colors"
                >
                  {BRAND.contactEmail}
                </a>
                <a
                  href={getPhoneHref()}
                  className="block text-xs text-[#374151] hover:text-[#121317] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href="https://www.pdpo.go.ug"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs font-medium text-[#B54D25] hover:underline pt-1"
                >
                  PDPO Uganda Portal (pdpo.go.ug) ↗
                </a>
              </div>
            </div>
          </aside>

          {/* Main Clauses */}
          <article className="lg:col-span-8 space-y-10">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 pb-8 border-b border-[rgba(18,19,23,0.08)] last:border-none"
              >
                <h2 className="text-xl md:text-2xl font-[500] text-[#121317] tracking-[-0.02em] mb-4">
                  {section.heading}
                </h2>
                <PolicySectionBlocks section={section} />
              </section>
            ))}

            {/* Direct Resolution Callout */}
            <div className="rounded-2xl bg-[#FAF7F2] border border-[rgba(18,19,23,0.09)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div>
                <div className="text-sm font-semibold text-[#121317]">
                  Need clarification on data handling, copyright assignment, or SOW terms?
                </div>
                <p className="text-xs text-[#374151] mt-1">
                  Speak directly with Arch Computing engineering leadership in Mukono &amp; Kampala.
                </p>
              </div>
              <a
                href={getWhatsAppHref(
                  doc.title,
                  `Hello Arch Computing, I have a question regarding your ${doc.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium transition-colors"
              >
                <WhatsAppIcon size={15} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return <LegalDocumentPage docType="privacy" />;
}

export function TermsOfServicePage() {
  return <LegalDocumentPage docType="terms" />;
}

export function CookiePolicyPage() {
  return <LegalDocumentPage docType="cookies" />;
}
