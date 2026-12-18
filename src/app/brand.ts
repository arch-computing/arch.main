// @ts-ignore - svg import declaration
import markOnDark from "../assets/mark-on-dark.svg";
// @ts-ignore - svg import declaration
import markOnLight from "../assets/mark-on-light.svg";

export const BRAND = {
  name: "Arch Computing",
  shortName: "Arch",
  longName: "Arch Computing",
  legalName: "Arch Computing",
  aiName: "Arch Agent",
  logo: markOnLight,
  logoDark: markOnDark,
  tagline: "Owned software systems & 24/7 AI support — engineered in Uganda.",
  contactEmail: "archcomputing3@gmail.com",
  emailHref: "mailto:archcomputing3@gmail.com",
  phone: "+256762336559",
  phoneDisplay: "+256 762 336 559",
  phoneHref: "tel:+256762336559",
  whatsappUrl: "https://wa.me/256762336559",
  location: "Uganda",
} as const;

export const BRAND_LOGO = markOnLight;
export const BRAND_MARK_ON_LIGHT = markOnLight;
export const BRAND_MARK_ON_DARK = markOnDark;
