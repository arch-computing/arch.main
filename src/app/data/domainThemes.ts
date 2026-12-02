export type DomainThemeKey =
  | "brand"
  | "ai"
  | "data"
  | "web"
  | "design"
  | "ads"
  | "education"
  | "healthcare"
  | "retail"
  | "ngo"
  | "professional";

export interface DomainTheme {
  key: DomainThemeKey;
  label: string;
  accentHex: string;
  accentDarkHex: string;
  softBgHex: string;
  softBorderRgba: string;
}

export const DOMAIN_THEMES: Record<DomainThemeKey, DomainTheme> = {
  brand: {
    key: "brand",
    label: "Software Engineering",
    accentHex: "#CD5E33",
    accentDarkHex: "#A84620",
    softBgHex: "#FAF6F3",
    softBorderRgba: "rgba(205, 94, 51, 0.24)",
  },
  ai: {
    key: "ai",
    label: "Aura AI & Automation",
    accentHex: "#5B4CE6",
    accentDarkHex: "#4335C7",
    softBgHex: "#F5F3FF",
    softBorderRgba: "rgba(91, 76, 230, 0.22)",
  },
  data: {
    key: "data",
    label: "Database & Cloud",
    accentHex: "#1D63DC",
    accentDarkHex: "#154BB0",
    softBgHex: "#F0F6FF",
    softBorderRgba: "rgba(29, 99, 220, 0.22)",
  },
  web: {
    key: "web",
    label: "Web & E-Commerce",
    accentHex: "#0F766E",
    accentDarkHex: "#0B5B55",
    softBgHex: "#F0FDFA",
    softBorderRgba: "rgba(15, 118, 110, 0.22)",
  },
  design: {
    key: "design",
    label: "Brand & Product Design",
    accentHex: "#BE3B6E",
    accentDarkHex: "#992B56",
    softBgHex: "#FDF2F7",
    softBorderRgba: "rgba(190, 59, 110, 0.22)",
  },
  ads: {
    key: "ads",
    label: "Digital Ads, Motion & Content",
    accentHex: "#D95B26",
    accentDarkHex: "#A83F14",
    softBgHex: "#FFF7F2",
    softBorderRgba: "rgba(217, 91, 38, 0.24)",
  },
  education: {
    key: "education",
    label: "Schools & Education",
    accentHex: "#2563EB",
    accentDarkHex: "#1D4ED8",
    softBgHex: "#EFF6FF",
    softBorderRgba: "rgba(37, 99, 235, 0.22)",
  },
  healthcare: {
    key: "healthcare",
    label: "Clinics & Healthcare",
    accentHex: "#0F9D76",
    accentDarkHex: "#0B7A5B",
    softBgHex: "#ECFDF5",
    softBorderRgba: "rgba(15, 157, 118, 0.24)",
  },
  retail: {
    key: "retail",
    label: "Retail, POS & SMEs",
    accentHex: "#059669",
    accentDarkHex: "#047857",
    softBgHex: "#ECFDF5",
    softBorderRgba: "rgba(5, 150, 105, 0.22)",
  },
  ngo: {
    key: "ngo",
    label: "NGOs & Field Ops",
    accentHex: "#15803D",
    accentDarkHex: "#166534",
    softBgHex: "#F0FDF4",
    softBorderRgba: "rgba(21, 128, 61, 0.22)",
  },
  professional: {
    key: "professional",
    label: "Professional Services",
    accentHex: "#334155",
    accentDarkHex: "#1E293B",
    softBgHex: "#F8FAFC",
    softBorderRgba: "rgba(51, 65, 85, 0.2)",
  },
};

export function getDomainTheme(key?: DomainThemeKey): DomainTheme {
  return DOMAIN_THEMES[key ?? "brand"] ?? DOMAIN_THEMES.brand;
}
