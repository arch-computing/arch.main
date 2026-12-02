import { Link } from "react-router";
import { ChevronRight, Printer, ShieldCheck } from "lucide-react";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import { LEGAL_DOCUMENTS, openCookieSettings, type PolicyType } from "../../components/policies";
import { BRAND } from "../../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../../utils/contactLinks";
import { WhatsAppIcon } from "../../components/shared/ChannelBrandIcons";

function LegalDocumentPage({ docType }: { docType: PolicyType }) {
  const doc = LEGAL_DOCUMENTS[docType];

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 border-b border-[rgba(18,19,23,0.08)]">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] font-['JetBrains_Mono'] mb-6">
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
                <ShieldCheck size={13} className="text-[#CD5E33]" />
                <span className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                  {doc.eyebrow}
                </span>
              </div>
              <h1 className="arch-display-xl text-[#121317] mb-4">{doc.title}</h1>
              <p className="text-base md:text-lg text-[#45474D] leading-relaxed">
                {doc.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
              <span className="px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                {doc.updatedLabel}
              </span>
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)] text-xs font-medium text-[#121317] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print Copy</span>
              </button>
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
                      : "bg-white hover:bg-[#FAF7F2] text-[#45474D] border-[rgba(18,19,23,0.1)]"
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
                className="px-4 py-2 rounded-full text-xs font-medium bg-[#FFF3EE] hover:bg-[#FDE5DA] border border-[rgba(205,94,51,0.28)] text-[#9A3E1B] transition-colors cursor-pointer"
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
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7280]">
                ON THIS PAGE
              </div>
              <nav aria-label="Legal document sections" className="space-y-2.5 text-sm">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-[#45474D] hover:text-[#CD5E33] transition-colors leading-snug"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-[rgba(18,19,23,0.08)] space-y-2">
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                  DIRECT COMPLIANCE CONTACT
                </div>
                <a
                  href={getMailtoHref(doc.title, `${doc.title} Inquiry`)}
                  className="block text-xs font-medium text-[#121317] hover:text-[#CD5E33] transition-colors"
                >
                  {BRAND.contactEmail}
                </a>
                <a
                  href={getPhoneHref()}
                  className="block text-xs text-[#45474D] hover:text-[#121317] transition-colors"
                >
                  {BRAND.phoneDisplay}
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
                <div className="space-y-4 text-[15.5px] text-[#45474D] leading-[1.72]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-2 text-[#45474D]">
                      {section.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {/* Direct Resolution Callout */}
            <div className="rounded-2xl bg-[#FAF7F2] border border-[rgba(18,19,23,0.09)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div>
                <div className="text-sm font-semibold text-[#121317]">
                  Need clarification on data handling or contract terms?
                </div>
                <p className="text-xs text-[#45474D] mt-1">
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
