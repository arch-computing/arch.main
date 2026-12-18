import { useCallback, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, Car, GraduationCap, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import { ScrollReveal } from "./ScrollMotion";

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
      "Multi-tenant school operating platform engineered in Uganda: switch between Nursery/Primary UNEB (D1–F9 + Arabic IPLE RTL) and Secondary O-Level/A-Level sandboxes, trigger Arch Agent term summaries, and test offline WA-SQLite sync.",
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const children = Array.from(el.children) as HTMLElement[];
    let best = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    setActiveIdx(best);
  }, []);

  const scrollToProto = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(FLAGSHIP_PROTOTYPES.length - 1, idx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      const left = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
      el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      setActiveIdx(clamped);
    }
  };

  return (
    <section
      id="prototypes"
      className="py-8 md:py-11 bg-[#121317] text-white border-y border-white/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(650px circle at 15% 10%, rgba(205,94,51,0.12), transparent 65%), radial-gradient(600px circle at 85% 90%, rgba(16,185,129,0.09), transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-5 md:mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#E87A4F]" aria-hidden="true" />
              <span className="font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A4F]">
                OUR WORKING PROTOTYPES
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,4.4vw,2.85rem)] leading-[1.08] tracking-[-0.03em] font-[450] text-white mb-2">
              Working products we engineered and run on live sample data.
            </h2>
            <p className="text-[14.5px] md:text-[16px] text-[#C8CDD8] leading-[1.5]">
              Interactive prototypes built by our engineers across every user role — customer views, operator workflows, Mobile Money settlement, and admin control rooms.
            </p>
          </div>

          <Link
            to="/demos"
            className="shrink-0 min-h-[44px] inline-flex items-center gap-2 rounded-full bg-white text-[#121317] px-5 py-2.5 text-sm font-semibold hover:bg-[#FAF7F2] active:scale-[0.97] transition-all self-start lg:self-end"
          >
            <span>Explore all 7 live demos</span>
            <ArrowRight size={15} className="shrink-0" />
          </Link>
        </ScrollReveal>

        {/* Mobile Touch-Snap Carousel (<768px) / Compact 2x2 Tablet & 4-Col Desktop Grid (md:+) */}
        <ScrollReveal y={20}>
          <div tabIndex={0}
            ref={trackRef}
            onScroll={handleScroll}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar gap-3 md:gap-4 pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-pl-4 scroll-smooth"
          >
            {FLAGSHIP_PROTOTYPES.map((proto) => {
              const Icon = proto.icon;
              return (
                <article
                  key={proto.id}
                  style={{ "--bento-accent": proto.accentHex } as CSSProperties}
                  className="w-[82vw] max-w-[308px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink group arch-bento-card rounded-2xl bg-[#1A1C22] border border-white/10 overflow-hidden flex flex-col justify-between active:scale-[0.985]"
                >
                  <div>
                    {/* Bespoke Preview Image Frame with Top Scrim */}
                    <Link
                      to={proto.href}
                      className="block relative aspect-[16/10] bg-[#151820] overflow-hidden border-b border-white/10"
                    >
                      <img
                        src={proto.image}
                        alt={proto.imageAlt}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#121317]/75 via-[#121317]/25 to-transparent"
                      />
                      <span className="arch-bento-sheen" aria-hidden="true" />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none z-10">
                        <span
                          className="max-w-full inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#121317]/92 backdrop-blur-xs border border-white/15 font-['JetBrains_Mono'] text-[9.5px] font-medium uppercase tracking-[0.09em]"
                          style={{ color: proto.accentHex }}
                        >
                          <Icon size={11} className="shrink-0" />
                          <span className="truncate">{proto.badge}</span>
                        </span>
                      </div>
                    </Link>

                    <div className="p-4 sm:p-5">
                      <h3 className="text-[16.5px] sm:text-[17.5px] font-medium tracking-[-0.02em] text-white mb-1.5 leading-snug line-clamp-2">
                        {proto.title}
                      </h3>
                      <p className="text-[13px] text-[#CBD5E1] leading-[1.5] mb-3.5 line-clamp-3">
                        {proto.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {proto.roles.map((roleLabel) => (
                          <span
                            key={roleLabel}
                            className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-white/8 border border-white/12 text-[#F1F5F9]"
                          >
                            {roleLabel}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#C8CDD8] truncate">
                      {proto.screensSummary}
                    </span>
                    <Link
                      to={proto.href}
                      className="shrink-0 min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#CD5E33] active:scale-[0.97] transition-all whitespace-nowrap"
                    >
                      <span>Open demo</span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mobile Progress Pills (<768px only) */}
        <div className="mt-1.5 flex md:hidden items-center justify-center" role="tablist" aria-label="Prototype slide progress">
          {FLAGSHIP_PROTOTYPES.map((proto, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={proto.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Jump to ${proto.title}`}
                onClick={() => scrollToProto(idx)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer active:scale-[0.94]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-6 bg-[#E87A4F]" : "w-1.5 bg-white/25"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Sample-Data Disclosure Footer Strip */}
        <div className="mt-5 md:mt-10 pt-4 md:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#C8CDD8]">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              All interactive prototypes run on synthetic sample data — never client production records.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link
              to="/products/arch-agent"
              className="min-h-[44px] inline-flex items-center text-[#A5B4FC] hover:text-white active:scale-[0.97] underline underline-offset-4"
            >
              Explore Arch Agent AI
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/demos"
              className="min-h-[44px] inline-flex items-center text-[#E87A4F] hover:text-white active:scale-[0.97] underline underline-offset-4"
            >
              See all 7 live demos
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/contact"
              className="min-h-[44px] inline-flex items-center text-white hover:text-[#E87A4F] active:scale-[0.97] underline underline-offset-4"
            >
              Request a prototype for your idea
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
