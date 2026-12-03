import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, Car, GraduationCap, ShieldCheck, Sparkles, Utensils } from "lucide-react";

interface PrototypeCard {
  id: string;
  badge: string;
  accentHex: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  screensSummary: string;
  roles: string[];
  href: string;
  icon: typeof GraduationCap;
}

const FLAGSHIP_PROTOTYPES: PrototypeCard[] = [
  {
    id: "smart-report-engine",
    badge: "FLAGSHIP · V2 MULTI-TENANT + AI",
    accentHex: "#10B981",
    title: "Smart Report Engine v2 — Academic Control Room",
    subtitle:
      "Multi-tenant school operating platform engineered in Uganda: switch between Nursery/Primary UNEB (D1–F9 + Arabic IPLE RTL) and Secondary O-Level/A-Level sandboxes, trigger Aura AI term summaries, and test offline WA-SQLite sync.",
    image: "/images/showcase/control-room.jpg",
    imageAlt: "Smart Report Engine v2 multi-tenant control room preview",
    screensSummary: "Teacher Marks · Principal Approval · Bursar MoMo · AI Briefs",
    roles: ["Teacher", "Principal", "Bursar", "Multi-Tenant"],
    href: "/demos/academic-control-room",
    icon: GraduationCap,
  },
  {
    id: "kasra-atelier",
    badge: "LUXURY COUTURE · MULTI-CURRENCY",
    accentHex: "#C6A35B",
    title: "Kasra — Modest Women’s Couture & Bespoke Men’s Shirts",
    subtitle:
      "Full editorial storefront and Kampala atelier backend across Graduation, Nikah & Silk Abayas plus a luxury Men’s Giza-87 Shirts edit. Toggle UGX/USD/GBP live, specify custom measurements, add keepsake gift boxes, and manage tailoring queues.",
    image: "/assets/arch/demos/kasra-hero.jpg",
    imageAlt: "Kasra luxury modest fashion boutique & bespoke shirts prototype",
    screensSummary: "Boutique Shopper · Custom Tailoring · Keepsake Gift · Atelier Admin",
    roles: ["Boutique Shopper", "Atelier Store Admin"],
    href: "/demos/kasra-luxury-atelier",
    icon: Sparkles,
  },
  {
    id: "eddy-motors",
    badge: "AUTO CARE · AI OBD2 DIAGNOSTICS",
    accentHex: "#EA580C",
    title: "Eddy Motors — Wantoni, Mukono HQ & Nationwide Rescue",
    subtitle:
      "Physical flagship workshop at Wantoni, Mukono (Kampala–Jinja Highway) paired with nationwide Uganda mobile mechanic rescue. Run instant AI OBD2 & symptom triage, approve digital repair photos, track 8-point safety checklists, and settle via MoMo escrow.",
    image: "/assets/arch/demos/eddy-hero.jpg",
    imageAlt: "Eddy Motors Wantoni Mukono workshop and AI OBD2 dispatch prototype",
    screensSummary: "AI OBD2 Triage · Roadside Mobile Van · Wantoni Bays · MoMo Escrow",
    roles: ["Driver / Owner", "Field Mechanic", "Wantoni HQ"],
    href: "/demos/eddy-motors",
    icon: Car,
  },
  {
    id: "restaurant-food-ops",
    badge: "FOOD & KDS · LIVE DISPATCH",
    accentHex: "#F59E0B",
    title: "Savannah Table — Ordering, Kitchen Display & Rider P&L",
    subtitle:
      "Unified restaurant & quick-commerce flow connecting table QR / delivery checkout directly to the live Kitchen Display bump board (KDS), Kampala boda rider dispatch zones, and real-time kitchen margin P&L.",
    image: "/assets/arch/demos/resto-hero.jpg",
    imageAlt: "Savannah Table candlelit dining, kitchen KDS and rider P&L prototype",
    screensSummary: "Customer Menu · Live KDS Bump Board · Kampala Riders · Net Margin",
    roles: ["Customer Ordering", "Kitchen KDS", "Rider & Owner P&L"],
    href: "/demos/restaurant-food-ops",
    icon: Utensils,
  },
];

export function OurPrototypesSection() {
  return (
    <section
      id="prototypes"
      className="py-20 md:py-28 bg-[#101218] text-white border-y border-white/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(650px circle at 15% 10%, rgba(205,94,51,0.16), transparent 65%), radial-gradient(600px circle at 85% 90%, rgba(16,185,129,0.12), transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-6 bg-[#CD5E33]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#CD5E33]">
                OUR WORKING PROTOTYPES
              </span>
            </div>
            <h2 className="arch-display-xl text-white mb-4">
              Working products we engineered and run on live sample data.
            </h2>
            <p className="text-base md:text-lg text-[#B5BAC7] leading-relaxed">
              Interactive prototypes designed and built by our engineers across every user role — customer views, operator workflows, Mobile Money settlement, and admin control rooms. Open any product below and test it hands-on.
            </p>
          </div>

          <Link
            to="/demos"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white text-[#101218] px-5 py-3 text-sm font-semibold hover:bg-[#FAF7F2] transition-colors self-start lg:self-end"
          >
            <span>Explore all 7 live demos</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* 2x2 Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {FLAGSHIP_PROTOTYPES.map((proto) => {
            const Icon = proto.icon;
            return (
              <article
                key={proto.id}
                style={{ "--bento-accent": proto.accentHex } as CSSProperties}
                className="group arch-bento-card rounded-3xl bg-[#161922] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Bespoke Preview Image Frame */}
                  <Link
                    to={proto.href}
                    className="block relative aspect-[16/10] bg-[#0B0D12] overflow-hidden border-b border-white/10"
                  >
                    <img
                      src={proto.image}
                      alt={proto.imageAlt}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055] ${
                        proto.id === "smart-report-engine"
                          ? "object-contain bg-[#FAF7F2]"
                          : "object-cover object-top"
                      }`}
                    />
                    <span className="arch-bento-sheen" aria-hidden="true" />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none z-10">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101218]/92 backdrop-blur-xs border border-white/15 font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[0.1em]"
                        style={{ color: proto.accentHex }}
                      >
                        <Icon size={13} />
                        <span>{proto.badge}</span>
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 md:p-7">
                    <h3 className="text-xl md:text-2xl font-medium tracking-[-0.02em] text-white mb-2.5 leading-snug">
                      {proto.title}
                    </h3>
                    <p className="text-[15px] text-[#CBD5E1] leading-relaxed mb-5">
                      {proto.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {proto.roles.map((roleLabel) => (
                        <span
                          key={roleLabel}
                          className="font-['JetBrains_Mono'] text-xs px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-[#F1F5F9]"
                        >
                          {roleLabel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 md:px-7 pb-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-[#C8CDD8]">
                    <strong className="text-white font-medium">Screens:</strong>{" "}
                    {proto.screensSummary}
                  </div>
                  <Link
                    to={proto.href}
                    className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#CD5E33] transition-colors"
                  >
                    <span>Open live prototype</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sample-Data Disclosure Footer Strip */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
            <span>
              All interactive prototypes run on synthetic sample data — never client production records.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/demos" className="text-[#CD5E33] hover:text-white underline underline-offset-4">
              See all 7 live demos
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="text-white hover:text-[#CD5E33] underline underline-offset-4">
              Request a prototype for your idea
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
