import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, BRAND_LOGO } from "../brand";

const SERVICE_OPTIONS = [
  "Website or E-Commerce Store",
  "Automation & AI (Arch AI — Beta)",
  "Software and Data Systems",
  "Product & UX Design",
  "Not sure yet — advise me",
] as const;

type SubmitState = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  contact?: string;
  message?: string;
}

function upsertMeta(
  attrName: "name" | "property",
  attrValue: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

/**
 * Contact & Quote Request page implementing the shortest dual-path quote flow
 * from Research Decision #2 & #3: instant prefilled WhatsApp + single-column
 * top-labeled no-backend email form routing to archcomputing3@gmail.com.
 */
export function Contact() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const title = "Contact & Get a Quote — Arch Computing (Uganda)";
    const description =
      "Request a custom project quote from Arch Computing via WhatsApp (+256 762 336 559) or email (archcomputing3@gmail.com).";

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");

    const ogImageUrl =
      typeof window !== "undefined"
        ? new URL(BRAND_LOGO, window.location.origin).toString()
        : BRAND_LOGO;
    upsertMeta("property", "og:image", ogImageUrl);
  }, []);

  const buildWhatsappHref = () => {
    const parts = [
      `Hello Arch Computing, I would like a quote for: ${service}.`,
      name.trim() ? `Name: ${name.trim()}.` : "",
      message.trim() ? `Summary: ${message.trim()}` : "",
    ].filter(Boolean);

    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(parts.join(" "))}`;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Quote Request (${service}) — Arch Computing`);
    const body = encodeURIComponent(
      `Name: ${name.trim() || "-"}\nContact: ${contact.trim() || "-"}\nService: ${service}\n\nSummary:\n${message.trim() || "-"}`
    );
    return `mailto:${BRAND.contactEmail}?subject=${subject}&body=${body}`;
  };

  const validateFields = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (contact.trim().length < 5) {
      nextErrors.contact =
        "Please enter a valid email address or WhatsApp phone number.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please add a short summary (at least 10 characters) so we can scope your quote.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot.trim().length > 0) {
      setSubmitState("success");
      setStatusMessage("Thank you. Your inquiry has been noted.");
      return;
    }

    const validation = validateFields();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");
    setStatusMessage("");

    try {
      const web3Key = (
        import.meta as unknown as { env?: Record<string, string | undefined> }
      ).env?.VITE_WEB3FORMS_ACCESS_KEY;

      const endpoint = web3Key
        ? "https://api.web3forms.com/submit"
        : `https://formsubmit.co/ajax/${BRAND.contactEmail}`;

      const payload = web3Key
        ? {
            access_key: web3Key,
            subject: `New Quote Request (${service}) — ${BRAND.name}`,
            from_name: name.trim(),
            replyto: contact.trim(),
            service,
            message: message.trim(),
          }
        : {
            _subject: `New Quote Request (${service}) — ${BRAND.name}`,
            _template: "table",
            name: name.trim(),
            contact: contact.trim(),
            service,
            message: message.trim(),
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitState("success");
      setStatusMessage(
        `Your quote inquiry for "${service}" has been sent to ${BRAND.contactEmail}. You can also follow up directly on WhatsApp below.`
      );
    } catch {
      setSubmitState("error");
      setStatusMessage(
        `We could not send through the web form right now. Please tap below to send directly via email (${BRAND.contactEmail}) or WhatsApp with your details prefilled.`
      );
    }
  };

  return (
    <div
      id="main-content"
      className="flex flex-col bg-bg-dark text-text-white font-sans-app overflow-x-clip"
    >
      {/* Header Band */}
      <section
        aria-labelledby="contact-hero-heading"
        className="bg-bg-dark border-b border-border-dark py-12 md:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-dark-surface border border-border-dark font-mono-tech text-xs font-bold uppercase tracking-wider text-text-white mb-4">
              <span
                className="w-2 h-2 rounded-full bg-accent-keystone shrink-0"
                aria-hidden="true"
              />
              <span>{BRAND.location} • Custom Project Quote</span>
            </p>

            <h1
              id="contact-hero-heading"
              className="text-[length:var(--text-display)] leading-[1.08] font-extrabold tracking-tight text-text-white"
            >
              Start with a{" "}
              <em className="font-editorial italic font-normal text-accent-text-dark">
                clear quotation.
              </em>
            </h1>

            <p className="mt-4 text-[length:var(--text-lead)] text-text-muted leading-relaxed max-w-[56ch]">
              Message us directly on WhatsApp for quick questions or fill out
              the short quote form below. We agree written scope before work
              starts.
            </p>
          </div>
        </div>
      </section>

      {/* Main Dual-Path Quote Section (Warm Paper Surface) */}
      <section
        aria-label="Quote request form and direct contact channels"
        className="bg-bg-paper text-text-ink border-b border-border-paper py-12 md:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Single-Column, Top-Labeled 4-Field No-Backend Form */}
          <div className="lg:col-span-7 bg-bg-paper-card border border-border-paper rounded-[var(--radius-lg)] p-6 sm:p-8">
            <div className="mb-6">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-light mb-1">
                Option 01 // Email Quote Form
              </p>
              <h2 className="text-[length:var(--text-h2)] leading-[1.15] font-extrabold text-text-ink">
                Send your project summary
              </h2>
              <p className="mt-2 text-sm text-text-body">
                Delivered directly to{" "}
                <strong className="text-text-ink">{BRAND.contactEmail}</strong>{" "}
                with zero middle steps.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
              aria-describedby="quote-form-note"
            >
              {/* Anti-bot honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="quote-honey">Leave blank</label>
                <input
                  id="quote-honey"
                  name="_honey"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-bold text-text-ink mb-1.5"
                >
                  Your name <span className="text-accent-text-light">*</span>
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-quote-name" : undefined}
                  className="w-full min-h-12 px-4 py-2.5 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper text-text-ink text-base focus-visible:outline-2 focus-visible:outline-accent-keystone focus:border-accent-keystone"
                />
                {errors.name && (
                  <p
                    id="err-quote-name"
                    role="alert"
                    className="mt-1.5 text-sm font-semibold text-accent-text-light"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-contact"
                  className="block text-sm font-bold text-text-ink mb-1.5"
                >
                  Email or WhatsApp number{" "}
                  <span className="text-accent-text-light">*</span>
                </label>
                <p
                  id="hint-quote-contact"
                  className="text-xs text-text-subtle-light mb-1.5"
                >
                  Example: name@business.com or +256 7XX XXX XXX
                </p>
                <input
                  id="quote-contact"
                  name="contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) {
                      setErrors((prev) => ({ ...prev, contact: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={
                    errors.contact
                      ? "hint-quote-contact err-quote-contact"
                      : "hint-quote-contact"
                  }
                  className="w-full min-h-12 px-4 py-2.5 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper text-text-ink text-base focus-visible:outline-2 focus-visible:outline-accent-keystone focus:border-accent-keystone"
                />
                {errors.contact && (
                  <p
                    id="err-quote-contact"
                    role="alert"
                    className="mt-1.5 text-sm font-semibold text-accent-text-light"
                  >
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-bold text-text-ink mb-1.5"
                >
                  What do you want to build?
                </label>
                <select
                  id="quote-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full min-h-12 px-4 py-2.5 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper text-text-ink text-base focus-visible:outline-2 focus-visible:outline-accent-keystone focus:border-accent-keystone"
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
                  htmlFor="quote-brief"
                  className="block text-sm font-bold text-text-ink mb-1.5"
                >
                  Short summary of your project{" "}
                  <span className="text-accent-text-light">*</span>
                </label>
                <p
                  id="hint-quote-brief"
                  className="text-xs text-text-subtle-light mb-1.5"
                >
                  Tell us what the website, online shop, or tool should help you
                  do.
                </p>
                <textarea
                  id="quote-brief"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? "hint-quote-brief err-quote-brief"
                      : "hint-quote-brief"
                  }
                  className="w-full px-4 py-3 rounded-[var(--radius-sm)] bg-bg-paper border border-border-paper text-text-ink text-base focus-visible:outline-2 focus-visible:outline-accent-keystone focus:border-accent-keystone"
                />
                {errors.message && (
                  <p
                    id="err-quote-brief"
                    role="alert"
                    className="mt-1.5 text-sm font-semibold text-accent-text-light"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState === "success" && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-[var(--radius-md)] bg-bg-paper border border-border-paper flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-accent-text-light shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div className="text-sm text-text-ink space-y-2">
                    <p className="font-bold">Quote inquiry sent</p>
                    <p className="text-text-body">{statusMessage}</p>
                  </div>
                </div>
              )}

              {submitState === "error" && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-[var(--radius-md)] bg-accent-tint-light border border-accent-border-light flex items-start gap-3"
                >
                  <AlertCircle
                    className="w-5 h-5 text-accent-text-light shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div className="text-sm text-text-ink space-y-3">
                    <p className="font-bold">Direct send options</p>
                    <p className="text-text-body">{statusMessage}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-12 px-4 py-2 rounded-full bg-accent-keystone text-text-ink font-bold text-xs inline-flex items-center gap-1.5"
                      >
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      </a>
                      <a
                        href={buildMailtoHref()}
                        className="min-h-12 px-4 py-2 rounded-full bg-bg-paper-card border border-border-paper text-text-ink font-semibold text-xs inline-flex items-center gap-1.5"
                      >
                        <span>Open Email App</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full sm:w-auto min-h-12 px-7 py-3 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>
                    {submitState === "submitting"
                      ? "Sending inquiry..."
                      : "Send quote request"}
                  </span>
                </button>
                <p
                  id="quote-form-note"
                  className="mt-3 text-xs text-text-subtle-light leading-relaxed"
                >
                  Custom quotation agreed in writing before work begins.
                  Confirmed Source Code and Design Files are handed over after
                  full payment.
                </p>
              </div>
            </form>
          </div>

          {/* Right: Fast Prefilled WhatsApp & Direct Contact Card */}
          <aside
            aria-label="Direct WhatsApp, phone, and email channels"
            className="lg:col-span-5 bg-bg-dark text-text-white border border-border-dark rounded-[var(--radius-lg)] p-6 sm:p-8 space-y-6"
          >
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-accent-text-dark mb-1">
                Option 02 // Instant Chat
              </p>
              <h2 className="text-xl md:text-2xl font-extrabold text-text-white">
                Prefer WhatsApp? Talk directly.
              </h2>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Tap below to open a prefilled WhatsApp message with{" "}
                <strong className="text-text-white">+256 762 336 559</strong>{" "}
                carrying your chosen service summary.
              </p>
            </div>

            <a
              href={buildWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-12 px-6 py-3.5 rounded-full bg-accent-keystone hover:bg-accent-keystone-hover text-text-ink font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Chat on WhatsApp (+256 762 336 559)</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </a>

            <div className="pt-4 border-t border-border-dark-subtle space-y-3">
              <a
                href={`tel:${BRAND.phone}`}
                className="w-full min-h-12 px-4 py-3 rounded-[var(--radius-md)] bg-bg-dark-surface hover:bg-bg-dark-elevated border border-border-dark text-text-white text-sm font-semibold flex items-center gap-3 transition-colors"
              >
                <Phone className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Call +256 762 336 559</span>
              </a>

              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="w-full min-h-12 px-4 py-3 rounded-[var(--radius-md)] bg-bg-dark-surface hover:bg-bg-dark-elevated border border-border-dark text-text-white text-sm font-semibold flex items-center gap-3 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-accent-text-dark shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{BRAND.contactEmail}</span>
              </a>
            </div>

            <div className="p-4 rounded-[var(--radius-md)] bg-bg-dark-surface border border-border-dark text-xs text-text-muted leading-relaxed">
              <p className="font-mono-tech font-bold uppercase tracking-wider text-text-white mb-1">
                Location &amp; Reach
              </p>
              <p>
                Based in <strong className="text-text-white">{BRAND.location}</strong>. Serving
                startups, growing businesses, and organisations across{" "}
                {BRAND.location} as well as remote clients worldwide.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
