import { Link } from "react-router";
import { ArrowRight, ChevronRight, Compass } from "lucide-react";
import { HeroAtmosphere } from "../components/shared/HeroAtmosphere";
import { CTASection } from "../components/CTASection";

interface SitemapGroup {
  title: string;
  tag: string;
  links: Array<{ label: string; href: string; note?: string }>;
}

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    title: "Core & Flagship",
    tag: "01 · PLATFORM",
    links: [
      { label: "Homepage", href: "/", note: "Arch Computing engineering studio overview" },
      { label: "Arch Agent — 24/7 Digital Employee", href: "/products/arch-agent", note: "Multi-tenant AI support SaaS from $15/mo" },
      { label: "Smart Report Engine v2", href: "/products/smart-report-engine", note: "Offline-first Ugandan school platform" },
      { label: "Capabilities & Unbundled Scope", href: "/capabilities", note: "All engineering practices" },
      { label: "Use Cases Explorer", href: "/use-cases", note: "Filterable modules across operations" },
    ],
  },
  {
    title: "Software & Web Engineering",
    tag: "02 · CORE SYSTEMS",
    links: [
      { label: "Software Development Overview", href: "/services/software-development" },
      { label: "Custom SaaS & Multi-Tenant Platforms", href: "/services/software-development/custom-saas" },
      { label: "Internal Dashboards, ERPs & Portals", href: "/services/software-development/internal-tools-erp" },
      { label: "POS, Inventory & Branch Ops", href: "/services/software-development/pos-inventory" },
      { label: "API Engineering & Mobile Money", href: "/services/software-development/api-payment-integrations" },
      { label: "Web & E-Commerce Overview", href: "/services/web" },
      { label: "E-Commerce Storefronts & MoMo Checkout", href: "/services/web/ecommerce-storefronts" },
      { label: "Client Portals & Self-Service Dashboards", href: "/services/web/client-portals" },
      { label: "High-Conversion Marketing Websites", href: "/services/web/high-conversion-sites" },
    ],
  },
  {
    title: "Databases, Design & Arch Agent AI",
    tag: "03 · DATA · DESIGN · AI",
    links: [
      { label: "Database Architecture Overview", href: "/services/database" },
      { label: "PostgreSQL & Supabase Architecture", href: "/services/database/postgresql-supabase-architecture" },
      { label: "Legacy Spreadsheet & Access Migration", href: "/services/database/legacy-data-migration" },
      { label: "Cloud Hosting, DevOps & Zero-Downtime Backups", href: "/services/database/cloud-devops-security" },
      { label: "Brand & Product Design Overview", href: "/services/design" },
      { label: "Product UI/UX & Interactive Prototypes", href: "/services/design/product-ui-ux" },
      { label: "Design Systems & Token Libraries", href: "/services/design/design-systems" },
      { label: "Digital Ads, Motion & Content Studio", href: "/services/design/ads-motion-content" },
      { label: "Arch Agent Custom AI Engineering", href: "/services/aura-ai" },
      { label: "Custom AI Agents & Orchestration", href: "/services/aura-ai/agentic-workflows" },
      { label: "Private RAG & Live DB Assistants", href: "/services/aura-ai/rag-knowledge-systems" },
      { label: "WhatsApp Business Triage & Automation", href: "/services/aura-ai/whatsapp-automation" },
      { label: "AI Governance, Audit & Safety Controls", href: "/services/aura-ai/ai-governance-security" },
    ],
  },
  {
    title: "Industry Solutions",
    tag: "04 · SECTORS",
    links: [
      { label: "Schools & Education Institutions", href: "/solutions/education" },
      { label: "SMEs, Retail Stores & Distributors", href: "/solutions/retail-smes" },
      { label: "Clinics & Healthcare Operations", href: "/solutions/healthcare" },
      { label: "NGOs & Field Coordination", href: "/solutions/ngos-field-ops" },
      { label: "Professional Services & Consultancies", href: "/solutions/professional-services" },
    ],
  },
  {
    title: "Live Working Prototypes",
    tag: "05 · INTERACTIVE DEMOS",
    links: [
      { label: "Interactive Sandboxes Hub (All 7)", href: "/demos" },
      { label: "Academic Control Room v2 (Multi-Tenant + AI)", href: "/demos/academic-control-room" },
      { label: "Kasra Luxury Atelier & Bespoke Shirts", href: "/demos/kasra-luxury-atelier" },
      { label: "Eddy Motors — Wantoni Auto Care & AI OBD2", href: "/demos/eddy-motors" },
      { label: "Savannah Table — Restaurant, KDS & Rider Ops", href: "/demos/restaurant-food-ops" },
      { label: "Retail POS, Inventory & MoMo Ledger", href: "/demos/commerce-pos-momo" },
      { label: "Arch Agent Control Tower & WhatsApp Triage", href: "/demos/aura-ai-control-tower" },
      { label: "Clinic Patient Ops & Pharmacy Billing", href: "/demos/clinic-patient-ops" },
    ],
  },
  {
    title: "Proof, Company & Governance",
    tag: "06 · TRUST & LEGAL",
    links: [
      { label: "Case Studies & Verified Production Proof", href: "/resources/case-studies" },
      { label: "Implementation Guides", href: "/resources/guides" },
      { label: "Engineering Insights", href: "/resources/insights" },
      { label: "Frequently Asked Questions", href: "/resources/faqs" },
      { label: "About Arch Computing", href: "/about" },
      { label: "Client Support Desk", href: "/support" },
      { label: "Start a Project / Scoping Flow", href: "/contact" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Cookie & Storage Policy", href: "/legal/cookies" },
      { label: "Site Map", href: "/site-map" },
    ],
  },
];

export function SiteMap() {
  const totalRoutes = SITEMAP_GROUPS.reduce((sum, g) => sum + g.links.length, 0);

  return (
    <div className="bg-white min-h-screen text-[#121317]">
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-16 border-b border-[rgba(18,19,23,0.08)]">
        <HeroAtmosphere variant="brand" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-[#121317] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#121317] font-medium">Site Map</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[rgba(18,19,23,0.08)] mb-4">
              <Compass size={13} className="text-[#B54D25]" />
              <span className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#121317]">
                ARCHITECTURE INDEX · {totalRoutes} ACTIVE ROUTES
              </span>
            </div>
            <h1 className="arch-display-xl text-[#121317] mb-4">
              Complete Site Map of Arch Computing
            </h1>
            <p className="text-base md:text-lg text-[#45474D] leading-relaxed">
              Navigate directly to every engineering practice, capability deep-dive, industry solution, working prototype, and governance document across our studio platform.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITEMAP_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25] font-semibold mb-1">
                  {group.tag}
                </div>
                <h2 className="text-xl font-medium text-[#121317] mb-4 pb-3 border-b border-[rgba(18,19,23,0.08)]">
                  {group.title}
                </h2>
                <ul className="space-y-2.5">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="group flex items-center justify-between gap-2 text-sm text-[#45474D] hover:text-[#121317] transition-colors"
                      >
                        <span className="font-medium group-hover:underline underline-offset-4">
                          {item.label}
                        </span>
                        <ArrowRight
                          size={13}
                          className="shrink-0 text-[#B54D25] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                        />
                      </Link>
                      {item.note && (
                        <div className="text-[11px] text-[#6B7280] mt-0.5">{item.note}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-5 mt-5 border-t border-[rgba(18,19,23,0.06)] font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
                {group.links.length} ROUTES INDEXED
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
