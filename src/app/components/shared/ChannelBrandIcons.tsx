import { Mail, Phone } from "lucide-react";
import { BRAND } from "../../brand";

export function MtnMomoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="24" height="24" rx="6" fill="#FFCC00" />
      <ellipse cx="12" cy="12" rx="8.5" ry="5.5" stroke="#121317" strokeWidth="1.6" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fill="#121317"
        fontSize="7.5"
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
        letterSpacing="-0.4"
      >
        Mo
      </text>
    </svg>
  );
}

export function AirtelMoneyIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="24" height="24" rx="6" fill="#E40000" />
      <path
        d="M6.5 16.5C8.2 10.2 13.6 6.2 17.6 8.2C19.2 9 19 11.7 16.8 13.4C14.8 15 11.4 14.9 10.6 13.4C10 12.2 11.2 10.8 12.7 10.9C13.8 11 14.2 11.8 13.9 12.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CardRailIcon({ size = 18, dark = false }: { size?: number; dark?: boolean }) {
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

  const iconSize = compact ? 15 : 17;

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
}: {
  dark?: boolean;
}) {
  const baseCls = `inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ring-1 ring-inset transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CD5E33] ${
    dark
      ? "bg-white/[0.06] hover:bg-white/[0.12] ring-white/15 text-[#F8F9FC]"
      : "bg-white hover:bg-[#FAF6F3] ring-[rgba(18,19,23,0.1)] hover:ring-[rgba(205,94,51,0.35)] text-[#121317] shadow-2xs"
  }`;

  const formattedPhone = "+256 762 336 559";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`mailto:${BRAND.contactEmail}`}
        className={baseCls}
        aria-label={`Email Arch Computing at ${BRAND.contactEmail}`}
      >
        <Mail size={14} className="text-[#CD5E33] shrink-0" aria-hidden="true" />
        <span>{BRAND.contactEmail}</span>
      </a>
      <a
        href={BRAND.phoneHref}
        className={baseCls}
        aria-label={`Call Arch Computing at ${formattedPhone}`}
      >
        <Phone size={14} className="text-[#121317] dark:text-white shrink-0" aria-hidden="true" />
        <span>{formattedPhone}</span>
      </a>
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={baseCls}
        aria-label="Chat with Arch Computing on WhatsApp"
      >
        <WhatsAppIcon size={15} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
