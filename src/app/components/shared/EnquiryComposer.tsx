import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { BRAND } from "../../brand";
import { WhatsAppIcon } from "./ChannelBrandIcons";
import {
  BRIEF_MAX_CHARS,
  BUSINESS_TYPES,
  NEED_OPTIONS,
  TIMELINE_CHOICES,
  TEL_HREF,
  buildEnquiryMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  sanitizeText,
} from "../../utils/enquiry";

interface Props {
  /** Pre-selected "what you need" value (must match NEED_OPTIONS). */
  defaultNeed?: string;
  /** Optional pre-filled brief snippet (e.g. from selected plan tier). */
  defaultBrief?: string;
  /** Tighter spacing for use inside a dialog. */
  compact?: boolean;
}

const fieldClass =
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] text-[15px] text-[#121317] placeholder:text-[#6B7280] focus:outline-none focus:border-[#CD5E33] focus-visible:ring-2 focus-visible:ring-[#CD5E33]/30";

const actionBase =
  "min-h-[44px] px-5 py-3 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-all active:scale-[0.97] cursor-pointer";

/**
 * Zero-data enquiry form. Collects nothing server-side: it builds a message and
 * hands it to WhatsApp / email / phone, started by the visitor.
 */
export function EnquiryComposer({ defaultNeed, defaultBrief, compact = false }: Props) {
  const uid = useId();
  const needRef = useRef<HTMLSelectElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);

  const [need, setNeed] = useState<string>(
    defaultNeed && (NEED_OPTIONS as readonly string[]).includes(defaultNeed) ? defaultNeed : NEED_OPTIONS[0]
  );
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_CHOICES[0]);
  const [brief, setBrief] = useState(defaultBrief ? sanitizeText(defaultBrief, BRIEF_MAX_CHARS) : "");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const message = useMemo(
    () => buildEnquiryMessage({ need, businessType, timeline, brief, name }),
    [need, businessType, timeline, brief, name]
  );
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);
  const mailtoUrl = useMemo(() => buildMailtoUrl(`Project enquiry — ${need}`, message), [need, message]);

  const briefOk = sanitizeText(brief, BRIEF_MAX_CHARS).length >= 10;

  const guard = (e: { preventDefault: () => void }): boolean => {
    if (briefOk) {
      setError(null);
      return true;
    }
    e.preventDefault();
    setError("Please add a short brief (at least a sentence) so we know how to help.");
    briefRef.current?.focus();
    return false;
  };

  const handleCopy = async (e: { preventDefault: () => void }) => {
    if (!guard(e)) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Copy is not available in this browser. Select the message above and copy it manually.");
    }
  };

  const onSubmit = (e: FormEvent) => {
    // The form never submits anywhere; Enter simply validates.
    e.preventDefault();
    guard(e);
  };

  const gap = compact ? "space-y-3" : "space-y-4 sm:space-y-5";

  return (
    <form onSubmit={onSubmit} noValidate className={gap} aria-label="Start an enquiry">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-need`} className="block text-sm font-medium text-[#121317] mb-1.5">
            What do you need?
          </label>
          <select
            id={`${uid}-need`}
            ref={needRef}
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            className={fieldClass}
          >
            {NEED_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-biz`} className="block text-sm font-medium text-[#121317] mb-1.5">
            Business type
          </label>
          <select
            id={`${uid}-biz`}
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className={fieldClass}
          >
            {BUSINESS_TYPES.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-time`} className="block text-sm font-medium text-[#121317] mb-1.5">
            Timeline
          </label>
          <select
            id={`${uid}-time`}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={fieldClass}
          >
            {TIMELINE_CHOICES.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-name`} className="block text-sm font-medium text-[#121317] mb-1.5">
            Your name <span className="font-normal text-[#4B5563]">(optional)</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="off"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-brief`} className="block text-sm font-medium text-[#121317] mb-1.5">
          Short brief
        </label>
        <textarea
          id={`${uid}-brief`}
          ref={briefRef}
          rows={compact ? 3 : 4}
          maxLength={BRIEF_MAX_CHARS}
          value={brief}
          onChange={(e) => {
            setBrief(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-err` : `${uid}-hint`}
          placeholder="What is slowing your team down today, and what would a good result look like?"
          className={`${fieldClass} resize-y`}
        />
        <div id={`${uid}-hint`} className="mt-1 text-xs text-[#4B5563] flex justify-between gap-3">
          <span>Please don&apos;t send ID numbers, passwords or payment details in your first message.</span>
          <span aria-hidden="true">
            {brief.length}/{BRIEF_MAX_CHARS}
          </span>
        </div>
        {error && (
          <p id={`${uid}-err`} role="alert" className="mt-2 text-sm font-medium text-[#B54D25]">
            {error}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${uid}-preview`} className="block text-sm font-medium text-[#121317] mb-1.5">
          Your message (preview)
        </label>
        <textarea
          id={`${uid}-preview`}
          readOnly
          rows={compact ? 5 : 7}
          value={message}
          className={`${fieldClass} font-['JetBrains_Mono'] text-[12.5px] leading-relaxed bg-[#FAF7F2] resize-none`}
        />
      </div>

      <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] px-4 py-3 text-[13.5px] text-[#121317] leading-relaxed">
        Nothing entered in this scoping form is submitted to a server. Tapping a button opens WhatsApp, your email app, or copies the text locally so you choose whether to send it.
      </div>

      <div className="space-y-2.5 sm:space-y-0 sm:flex sm:flex-wrap sm:gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={guard}
          className={`${actionBase} w-full sm:w-auto bg-[#121317] hover:bg-[#2F3034] text-white`}
        >
          <WhatsAppIcon size={17} />
          <span>Open WhatsApp with this message</span>
        </a>
        <div className="grid grid-cols-3 sm:contents gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`${actionBase} px-3 sm:px-5 text-xs sm:text-sm bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.16)] text-[#121317]`}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span aria-live="polite" className="truncate">{copied ? "Copied" : "Copy"}</span>
          </button>
          <a
            href={mailtoUrl}
            onClick={guard}
            className={`${actionBase} px-3 sm:px-5 text-xs sm:text-sm bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.16)] text-[#121317]`}
          >
            <Mail size={15} />
            <span>Email</span>
          </a>
          <a
            href={TEL_HREF}
            className={`${actionBase} px-3 sm:px-5 text-xs sm:text-sm bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.16)] text-[#121317]`}
          >
            <Phone size={15} />
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">Call {BRAND.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
