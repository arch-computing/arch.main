import { useId } from "react";
import { Mail, Phone } from "lucide-react";
import { BRAND } from "../../brand";
import { useContextualContactLinks } from "../../utils/contactLinks";

/**
 * Authentic MTN MoMo vector mark:
 * Deep MTN Navy rounded tile (#004F71) with golden-yellow (#FFCB05) bottom accent strip,
 * signature angular golden pointer triangle with circular core cutout, and sweeping golden arc.
 */
export function MtnMomoIcon({ size = 20 }: { size?: number; dark?: boolean }) {
  const clipId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="32" height="32" rx="7.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="32" height="32" fill="#004F71" />
        {/* Bottom golden yellow ribbon */}
        <rect x="0" y="28.2" width="32" height="3.8" fill="#FFCB05" />
        {/* Inner crescent sweep on the right */}
        <path
          d="M16.9 6.6C20.2 9.4 22.3 13.7 22.4 18.6C22.4 20.6 21.8 22.9 20.9 24.4C20.3 21.8 19.6 18.2 18.3 14.3C17.4 11.7 16.4 9.5 15.6 8.1L16.9 6.6Z"
          fill="#FFCB05"
        />
        {/* Iconic angular golden pointer shape */}
        <path
          d="M7.2 17.1L14.5 9.6C16.2 12.8 17.6 17.3 17.9 22.8C13.7 20.4 10.1 18.5 7.2 17.1Z"
          fill="#FFCB05"
        />
        {/* Deep navy circular pupil inside the golden wing */}
        <circle cx="13.5" cy="16.2" r="2.15" fill="#004F71" />
      </g>
    </svg>
  );
}

/**
 * Authentic Airtel Money vector mark:
 * Vibrant Airtel crimson red (#E40000) rounded badge featuring the signature
 * sweeping crisp white Airtel ribbon wave.
 */
export function AirtelMoneyIcon({ size = 20 }: { size?: number; dark?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="7.5" fill="#E40000" />
      {/* Iconic Airtel dynamic looping white wave */}
      <path
        d="M18.9 7.8C13.2 7.8 8.3 12.2 7.5 17.7C7 21.1 9.1 24.1 12.6 24.3C16.2 24.5 21 21.4 23.6 17.3C25.5 14.3 25 10.6 22.5 8.8C21.4 8.1 20.1 7.8 18.9 7.8ZM16.8 19.3C14.7 20.3 12.4 19.5 12.1 17.6C11.8 15.3 14.3 12.7 17.2 12.3C19.3 12 20.6 13.4 20 15.5C19.5 17.1 18.4 18.5 16.8 19.3Z"
        fill="#FFFFFF"
      />
      {/* Characteristic soft inner hook tail accent */}
      <path
        d="M10.4 22.8C8.3 21.5 7.6 18.9 8.7 16.3"
        stroke="#E40000"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.22"
      />
    </svg>
  );
}

export function CardRailIcon({ size = 20, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="24"
        height="24"
        rx="6"
        fill={dark ? "#1F2128" : "#F3F4F6"}
        stroke={dark ? "rgba(255,255,255,0.16)" : "rgba(18,19,23,0.12)"}
      />
      <circle cx="9.6" cy="12" r="4.4" fill="#EB001B" />
      <circle cx="14.4" cy="12" r="4.4" fill="#F79E1B" fillOpacity="0.92" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="10.5" fill="#25D366" />
      <path
        d="M8.8 7.9C9.1 7.9 9.4 7.9 9.7 8.4C10 9.1 10.4 10 10.5 10.2C10.6 10.4 10.6 10.6 10.4 10.9C10.2 11.1 9.9 11.4 9.7 11.6C9.5 11.8 9.4 12 9.6 12.3C10.1 13.1 10.9 13.9 11.8 14.3C12.1 14.4 12.4 14.4 12.6 14.1C12.9 13.8 13.2 13.4 13.4 13.1C13.6 12.9 13.9 12.9 14.1 13C14.4 13.1 15.5 13.6 15.8 13.8C16 13.9 16.1 14 16.1 14.3C16.1 14.9 15.6 15.8 14.8 16.1C14 16.4 12.8 16.4 11.4 15.8C9.6 15 8.1 13.3 7.5 11.8C7 10.6 7.1 9.4 7.8 8.4C8.1 8 8.4 7.9 8.8 7.9Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PaymentRailsStrip({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  const pillCls = compact
    ? `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium ring-1 ring-inset ${
        dark
          ? "bg-white/[0.06] ring-white/15 text-[#F8F9FC]"
          : "bg-white ring-[rgba(18,19,23,0.1)] text-[#121317] shadow-2xs"
      }`
    : `inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ring-1 ring-inset ${
        dark
          ? "bg-white/[0.06] ring-white/15 text-[#F8F9FC]"
          : "bg-white ring-[rgba(18,19,23,0.1)] text-[#121317] shadow-2xs"
      }`;

  const iconSize = compact ? 16 : 19;

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
      <span className={pillCls}>
        <MtnMomoIcon size={iconSize} />
        <span>MTN MoMo</span>
      </span>
      <span className={pillCls}>
        <AirtelMoneyIcon size={iconSize} />
        <span>Airtel Money</span>
      </span>
      <span className={pillCls}>
        <CardRailIcon size={iconSize} dark={dark} />
        <span>Card</span>
      </span>
    </div>
  );
}

export function DirectChannelPills({
  dark = false,
  topicOverride,
}: {
  dark?: boolean;
  topicOverride?: string;
}) {
  const { whatsappHref, mailtoHref, phoneHref, phoneDisplay, contextTopic } =
    useContextualContactLinks(topicOverride);

  const baseCls = `inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ring-1 ring-inset transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
    dark
      ? "bg-white/[0.07] hover:bg-white/[0.14] ring-white/15 text-[#F8F9FC]"
      : "bg-white hover:bg-[#FAF6F3] ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.38)] text-[#121317] shadow-2xs"
  }`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={mailtoHref}
        className={baseCls}
        aria-label={`Email Arch Computing about ${contextTopic} (${BRAND.contactEmail})`}
        title={`Open email app with ${contextTopic} template`}
      >
        <Mail size={14} className="text-[#CD5E33] shrink-0" aria-hidden="true" />
        <span>{BRAND.contactEmail}</span>
      </a>
      <a
        href={phoneHref}
        className={baseCls}
        aria-label={`Call Arch Computing directly at ${phoneDisplay}`}
        title={`Call ${phoneDisplay}`}
      >
        <Phone
          size={14}
          className={dark ? "text-[#F8F9FC] shrink-0" : "text-[#121317] shrink-0"}
          aria-hidden="true"
        />
        <span>{phoneDisplay}</span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={baseCls}
        aria-label={`Message Arch Computing on WhatsApp about ${contextTopic}`}
        title="Open WhatsApp chat with prefilled project context"
      >
        <WhatsAppIcon size={15} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
