import { BRAND } from "../brand";

/**
 * Zero-data enquiry helpers.
 * Nothing here talks to a server: it only builds text and links that the
 * visitor chooses to open (WhatsApp / email / phone).
 */

/** Hard cap for the message text placed in a WhatsApp link. */
export const ENQUIRY_MAX_CHARS = 1500;

/** Brief field cap so the whole message stays comfortably under the limit. */
export const BRIEF_MAX_CHARS = 900;

export const NEED_OPTIONS = [
  "Arch Agent SaaS ($15–$115+/mo)",
  "Arch Agent Custom AI Sprint",
  "Smart Report Engine (School Platform)",
  "Software & Data Systems",
  "Web & E-Commerce",
  "Database Architecture",
  "Brand & Product Design",
  "Digital Ads, Motion & Content",
  "Not sure yet — need advice",
] as const;

export const BUSINESS_TYPES = [
  "School or training institution",
  "Shop, retail or growing business",
  "Clinic or health practice",
  "NGO or non-profit",
  "Professional services (law, consulting, agency)",
  "Startup or individual founder",
  "Other",
] as const;

export const TIMELINE_CHOICES = [
  "As soon as possible",
  "Within a month",
  "In 1–3 months",
  "Just exploring for now",
] as const;

export interface EnquiryFields {
  need: string;
  businessType: string;
  timeline: string;
  brief: string;
  name?: string;
}

/**
 * Normalises line endings, removes control characters (keeps newline),
 * trims, and caps the length. Safe to call on any user text.
 */
export function sanitizeText(input: string, max: number = ENQUIRY_MAX_CHARS): string {
  const normalised = String(input ?? "").replace(/\r\n?/g, "\n");
  // Strip C0/C1 control characters except LF (\u000A).
  const stripped = normalised.replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, "");
  const collapsed = stripped.replace(/\n{3,}/g, "\n\n").trim();
  return collapsed.length > max ? collapsed.slice(0, max).trimEnd() : collapsed;
}

export function buildEnquiryMessage(fields: EnquiryFields): string {
  const name = sanitizeText(fields.name ?? "", 80);
  const lines = [
    name
      ? `Hello Arch Computing, my name is ${name}. I'd like to discuss a project.`
      : "Hello Arch Computing, I'd like to discuss a project.",
    "",
    `What I need: ${sanitizeText(fields.need, 120)}`,
    `Business type: ${sanitizeText(fields.businessType, 120)}`,
    `Timeline: ${sanitizeText(fields.timeline, 120)}`,
    "",
    `Short brief: ${sanitizeText(fields.brief, BRIEF_MAX_CHARS)}`,
  ];
  return sanitizeText(lines.join("\n"), ENQUIRY_MAX_CHARS);
}

export function buildWhatsAppUrl(message: string): string {
  const text = sanitizeText(message, ENQUIRY_MAX_CHARS);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(subject: string, message: string): string {
  const s = sanitizeText(subject, 150).replace(/\n/g, " ");
  const body = sanitizeText(message, ENQUIRY_MAX_CHARS);
  return `mailto:${BRAND.contactEmail}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(body)}`;
}

export const TEL_HREF = BRAND.phoneHref;
