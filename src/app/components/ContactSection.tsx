import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { BRAND } from "../brand";
import { getMailtoHref, getPhoneHref, getWhatsAppHref } from "../utils/contactLinks";
import { openPolicyModal } from "./policies";

const SERVICES = [
  "Software & Data Systems",
  "Web & E-Commerce",
  "Database Architecture",
  "Automation & Aura AI (Beta)",
  "Brand & Product Design",
  "Not sure yet — need advice",
];

const BUDGET_RANGES = [
  "Starter / Rapid Automation (1–2 weeks)",
  "Standard Build (2–4 weeks)",
  "Full Custom Platform (Custom Milestones)",
  "Need a quote after scoping call",
];

type Props = {
  onClose: () => void;
};

export function ContactSection({ onClose }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+256 ");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [scope, setScope] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submittedVia, setSubmittedVia] = useState<"whatsapp" | "email" | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const buildSummary = () => {
    return [
      "Hello Arch Computing, I would like to discuss a project.",
      `Name: ${name || "Not provided"}`,
      `Company/Org: ${company || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Phone/WhatsApp: ${phone || "Not provided"}`,
      `Service: ${service}`,
      `Timeline/Scope: ${scope}`,
      `Brief: ${message || "Would like to schedule a discovery call."}`,
    ].join("\n");
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildSummary())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(`Project Enquiry — ${service} (${name || "New Client"})`);
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
    setSubmittedVia("email");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[120] bg-[#121317]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.165, 0.84, 0.44, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-3xl border border-[rgba(18,19,23,0.1)] shadow-2xl overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-[rgba(18,19,23,0.08)] bg-[#F8F9FC]">
            <div>
              <div className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#CD5E33] mb-0.5">
                START A CONVERSATION
              </div>
              <h2 className="text-xl font-medium tracking-tight text-[#121317]">
                Tell us what you are building
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="w-9 h-9 rounded-full bg-white border border-[rgba(18,19,23,0.1)] flex items-center justify-center text-[#121317] hover:bg-[#EFF2F7]"
            >
              <X size={16} />
            </button>
          </div>

          {submittedVia ? (
            <div className="p-8 md:p-12 text-center">
              <div className="w-12 h-12 rounded-[14px] bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[#CD5E33] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 size={24} strokeWidth={1.65} />
              </div>
              <h3 className="text-2xl font-[450] tracking-tight text-[#121317] mb-2">
                {submittedVia === "whatsapp" ? "WhatsApp draft opened" : "Email client opened"}
              </h3>
              <p className="text-sm text-[#45474D] max-w-md mx-auto leading-relaxed mb-7">
                Your structured project summary has been prepared. You can also reach Arch Computing directly on{" "}
                <a href={getPhoneHref()} className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors">
                  {BRAND.phoneDisplay}
                </a>
                ,{" "}
                <a
                  href={getWhatsAppHref(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors"
                >
                  WhatsApp
                </a>
                , or{" "}
                <a
                  href={getMailtoHref(service)}
                  className="font-medium text-[#121317] underline decoration-[#CD5E33]/50 hover:text-[#CD5E33] hover:decoration-[#CD5E33] transition-colors"
                >
                  {BRAND.contactEmail}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-3 rounded-full bg-[#121317] hover:bg-[#2F3034] hover:-translate-y-0.5 text-white text-sm font-medium transition-all"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppSend} className="p-6 md:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Namukasa"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+256 7XX XXX XXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Company / School / Org
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Service of Interest
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                    Timeline & Scope
                  </label>
                  <select
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#45474D] mb-1.5">
                  Brief Project Summary *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the workflow, problem, or platform you want to build..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] text-sm text-[#121317] focus:outline-none focus:border-[#CD5E33] resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#45474D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="mt-0.5 accent-[#CD5E33]"
                />
                <span>
                  I agree to share this enquiry in line with the{" "}
                  <button
                    type="button"
                    onClick={() => openPolicyModal("privacy")}
                    className="underline text-[#121317] hover:text-[#CD5E33]"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3.5 px-6 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-sm font-medium inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} className="text-emerald-400" />
                  <span>Send on WhatsApp</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleEmailSend}
                  className="py-3.5 px-6 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-2"
                >
                  <Mail size={16} />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
