import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { BRAND } from "../brand";
import { WhatHappensNextSection } from "../components/shared/WhatHappensNextSection";
import { FAQAccordionSection, FAQItem } from "../components/shared/FAQAccordionSection";

const SERVICE_OPTIONS = [
  "Software & Data Systems",
  "Web & E-Commerce",
  "Database Architecture",
  "Automation & Aura AI (Beta)",
  "Brand & Product Design",
  "Not sure yet — need advice",
];

const TIMELINE_OPTIONS = [
  "Automation Sprint (1–2 weeks)",
  "Standard Build (2–4 weeks)",
  "Custom Multi-Module System",
  "Need scoping advice first",
];

const GUARANTEES = [
  "2–4 weeks standard delivery · 1–2 weeks automation",
  "Mobile Money (MTN MoMo & Airtel Money) & Card on milestones",
  "Source Code & Design Files handed over upon full payment",
  "Weekly walkthroughs & milestone sign-off before next payment",
  "Direct founder-led engineering team — zero middlemen",
];

const CONTACT_FAQS: FAQItem[] = [
  {
    q: "What should I include in my first message?",
    a: "A few sentences explaining what your team does today, where manual work or spreadsheets are slowing you down, and any target date is plenty. We will help structure the technical scope during our discovery call.",
  },
  {
    q: "How quickly will Arch Computing respond?",
    a: "Enquiries sent via WhatsApp or email are answered directly by our engineering team—typically the same working day—so we can schedule a focused discovery walkthrough.",
  },
  {
    q: "How do milestone payments work with Mobile Money or Card?",
    a: "Before any engineering starts, we agree on written milestones. You can pay each milestone via MTN MoMo, Airtel Money, or Card after reviewing working progress from the stage.",
  },
  {
    q: "Do we keep the Source Code and Design Files?",
    a: "Yes. Upon full payment, 100% of the Source Code and Design Files are handed over directly to your organization so you can host, extend, and operate independently.",
  },
  {
    q: "Can we work together if we are outside Kampala or outside Uganda?",
    a: "Yes. While we are based in Mukono and Kampala, Uganda, we collaborate smoothly with teams across East Africa and remote international clients using live staging links and scheduled video check-ins.",
  },
];

export function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+256 ");
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [brief, setBrief] = useState("");
  const [submittedVia, setSubmittedVia] = useState<"whatsapp" | "email" | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const buildSummary = () => {
    return [
      "Hello Arch Computing, I would like to discuss a project.",
      `Name: ${name || "Not provided"}`,
      `Organization: ${organization || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Phone/WhatsApp: ${phone || "Not provided"}`,
      `Service of Interest: ${service}`,
      `Timeline / Scope: ${timeline}`,
      `Brief: ${brief || "Would like to schedule a discovery call."}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildSummary())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(
      `Project Consultation — ${service}${name ? ` (${name})` : ""}`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
    setSubmittedVia("email");
  };

  const copyToClipboard = (value: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Hero Header */}
      <section className="pt-28 md:pt-36 pb-10 md:pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-5 h-px bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#45474D]">
                CONSULTATION &amp; SCOPING
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-5">
              Let’s talk about what you’re building.
            </h1>

            <p className="text-base md:text-[18px] text-[#45474D] leading-[1.65] max-w-2xl">
              Share your operational bottleneck, product goal, or automation idea below. You’ll connect directly with our engineering team to map a realistic timeline and milestone plan.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Consultation Grid */}
      <section className="pb-20 md:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Full Inline Structured Enquiry Form */}
            <div className="lg:col-span-7 bg-[#F8F9FC] rounded-3xl border border-[rgba(18,19,23,0.08)] p-6 sm:p-8 md:p-10">
              {submittedVia ? (
                <div className="py-6">
                  <div className="w-12 h-12 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.25)] text-[#CD5E33] flex items-center justify-center mb-5">
                    <CheckCircle2 size={24} />
                  </div>

                  <h2 className="text-2xl md:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-2">
                    {submittedVia === "whatsapp"
                      ? "Your WhatsApp brief is ready"
                      : "Your email draft has been opened"}
                  </h2>
                  <p className="text-[15px] text-[#45474D] leading-relaxed mb-6">
                    We prepared your structured project summary for{" "}
                    <span className="font-medium text-[#121317]">{service}</span>. If the window didn’t open automatically, you can reach us directly at{" "}
                    <a
                      href={`mailto:${BRAND.contactEmail}`}
                      className="font-medium text-[#121317] underline decoration-[#CD5E33]/50"
                    >
                      {BRAND.contactEmail}
                    </a>{" "}
                    or{" "}
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#121317] underline decoration-[#CD5E33]/50"
                    >
                      +256 762 336 559
                    </a>
                    .
                  </p>

                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5 mb-6">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2.5">
                      PREPARED BRIEF SUMMARY
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-[#45474D] leading-relaxed">
                      {buildSummary()}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedVia(null)}
                      className="px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium inline-flex items-center gap-2"
                    >
                      <RotateCcw size={14} />
                      <span>Edit or send another enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                  <div className="pb-4 border-b border-[rgba(18,19,23,0.08)]">
                    <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-1">
                      PROJECT BRIEF
                    </div>
                    <h2 className="text-xl md:text-2xl font-[450] tracking-[-0.02em] text-[#121317]">
                      Tell us about your project
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organization.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+256 7XX XXX XXX"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Organization / Business
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="School, clinic, company, or NGO"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Service of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-xs font-medium text-[#45474D] mb-1.5"
                      >
                        Timeline / Scope
                      </label>
                      <select
                        id="contact-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-medium text-[#45474D] mb-1.5"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="contact-brief"
                      required
                      rows={5}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe the workflow you want to improve, key users, or what you are hoping to launch..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[rgba(18,19,23,0.12)] text-sm text-[#121317] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#CD5E33] resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3.5 rounded-full bg-[#121317] hover:bg-[#CD5E33] text-white text-sm font-medium inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={16} />
                      <span>Send on WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEmailSubmit}
                      className="flex-1 px-6 py-3.5 rounded-full bg-white hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.14)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-2"
                    >
                      <Mail size={16} className="text-[#CD5E33]" />
                      <span>Send via Email</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    Submitting opens a pre-filled WhatsApp message or email draft directly to our engineering team—no third-party lead brokers.
                  </p>
                </form>
              )}
            </div>

            {/* Right Column: Direct Channels + What You Can Count On */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Direct Channels Card */}
              <div className="rounded-3xl bg-[#121317] text-white p-7 md:p-8 border border-white/10">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-3">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-2xl font-[450] tracking-[-0.02em] text-white mb-2">
                  Speak with the engineering team directly
                </h2>
                <p className="text-sm text-[#A1A6B3] leading-relaxed mb-7">
                  Prefer a quick message or call instead of a form? Reach us directly on WhatsApp, phone, or email.
                </p>

                <div className="space-y-4">
                  {/* Phone / WhatsApp */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#CD5E33] shrink-0">
                        <Phone size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-[#A1A6B3] mb-0.5">
                          WhatsApp &amp; Phone
                        </div>
                        <a
                          href={BRAND.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                        >
                          +256 762 336 559
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard("+256 762 336 559", "phone")}
                      aria-label="Copy phone number"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-white shrink-0"
                    >
                      {copiedField === "phone" ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Email */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#CD5E33] shrink-0">
                        <Mail size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-[#A1A6B3] mb-0.5">Email</div>
                        <a
                          href={`mailto:${BRAND.contactEmail}`}
                          className="text-[15px] font-medium text-white hover:text-[#CD5E33] transition-colors block truncate"
                        >
                          {BRAND.contactEmail}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(BRAND.contactEmail, "email")}
                      aria-label="Copy email address"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-white shrink-0"
                    >
                      {copiedField === "email" ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="rounded-2xl bg-[#1B1C22] border border-white/10 p-4 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#CD5E33] shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-[#A1A6B3] mb-0.5">Location</div>
                      <div className="text-[15px] font-medium text-white">
                        Mukono &amp; Kampala, Uganda
                      </div>
                      <div className="text-xs text-[#A1A6B3] mt-0.5">
                        Serving Ugandan, East African &amp; remote teams
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* What You Can Count On Checklist */}
              <div className="rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-7 md:p-8">
                <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-2">
                  CLEAR TERMS
                </div>
                <h3 className="text-xl font-[450] tracking-[-0.02em] text-[#121317] mb-5">
                  What you can count on
                </h3>

                <ul className="space-y-3">
                  {GUARANTEES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#121317] leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#CD5E33] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatHappensNextSection surface="whisper" />

      <div className="pb-8 md:pb-12 bg-white">
        <FAQAccordionSection
          eyebrow="CONSULTATION FAQ"
          title="Before you reach out"
          subtitle="Straightforward answers on how discovery calls, milestone payments, and handover work."
          items={CONTACT_FAQS}
          surface="white"
        />
      </div>
    </div>
  );
}
