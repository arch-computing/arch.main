import { useEffect, useRef, useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
  FileText,
  Download,
  Lock,
  UserCheck,
  Gauge,
  Code2,
  Copy,
  Check,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import { AirtelMoneyIcon, CardRailIcon, MtnMomoIcon } from "../shared/ChannelBrandIcons";

type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card";

interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  priceUgx: number;
  tag: string;
}

const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "coffee-reserve",
    sku: "KRR-500",
    name: "Mt. Elgon Roast Reserve (500g)",
    subtitle: "Whole bean · Same-day Kampala dispatch",
    priceUgx: 45000,
    tag: "BESTSELLER",
  },
  {
    id: "shea-bundle",
    sku: "NSB-200",
    name: "Cold-Pressed Shea & Honey Pack",
    subtitle: "200ml + 150g jar · Sealed gift carton",
    priceUgx: 68000,
    tag: "NEW ARRIVAL",
  },
];

export function EcommerceStorefrontWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bag, setBag] = useState<Record<string, number>>({
    "coffee-reserve": 1,
    "shea-bundle": 0,
  });
  const [rail, setRail] = useState<PaymentRail>("MTN MoMo");
  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);
  const stepRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 4000,
    onTick: () => {
      const s = (stepRef.current + 1) % 5;
      stepRef.current = s;
      if (s === 0) {
        setBag({ "coffee-reserve": 1, "shea-bundle": 0 });
        setRail("MTN MoMo");
        setCheckoutConfirmed(false);
      } else if (s === 1) {
        setBag({ "coffee-reserve": 1, "shea-bundle": 1 });
        setCheckoutConfirmed(false);
      } else if (s === 2) {
        setRail("Airtel Money");
        setCheckoutConfirmed(false);
      } else if (s === 3) {
        setCheckoutConfirmed(true);
      } else {
        setRail("Card");
        setCheckoutConfirmed(false);
      }
    },
  });

  const addToBag = (productId: string) => {
    pause();
    setBag((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + 1 }));
    setCheckoutConfirmed(false);
  };

  const adjustQty = (productId: string, delta: number) => {
    pause();
    setBag((prev) => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] ?? 0) + delta),
    }));
    setCheckoutConfirmed(false);
  };

  const itemCount = CATALOG_PRODUCTS.reduce((sum, p) => sum + (bag[p.id] ?? 0), 0);
  const subtotalUgx = CATALOG_PRODUCTS.reduce(
    (sum, p) => sum + (bag[p.id] ?? 0) * p.priceUgx,
    0,
  );

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      <div className="px-5 md:px-7 py-3.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
          <ShoppingBag size={12} className="text-[#CD5E33]" />
          <span>shop.client-store.ug/catalog</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
            <Smartphone size={13} />
            <span>Mobile Checkout</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[11px]">
            Bag: {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause storefront preview" : "Resume storefront preview"}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Storefront Catalog */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
            TAP ADD TO BAG OR ADJUST QUANTITIES
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATALOG_PRODUCTS.map((product) => {
              const qty = bag[product.id] ?? 0;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] text-[#CD5E33]">
                        {product.tag}
                      </span>
                      <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">
                        {product.sku}
                      </span>
                    </div>
                    <h4 className="text-[15px] font-medium text-[#121317] leading-snug mb-1">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#45474D] mb-3">{product.subtitle}</p>
                    <div className="font-['JetBrains_Mono'] text-sm font-semibold text-[#121317]">
                      UGX {product.priceUgx.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[rgba(18,19,23,0.07)]">
                    <button
                      type="button"
                      onClick={() => addToBag(product.id)}
                      className="px-3.5 py-2 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Plus size={13} />
                      <span>Add to Bag</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${product.name}`}
                        onClick={() => adjustQty(product.id, -1)}
                        disabled={qty === 0}
                        className="w-7 h-7 rounded-full bg-white border border-[rgba(18,19,23,0.14)] flex items-center justify-center text-[#121317] disabled:opacity-40"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-['JetBrains_Mono'] text-xs w-5 text-center text-[#121317]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${product.name}`}
                        onClick={() => adjustQty(product.id, 1)}
                        className="w-7 h-7 rounded-full bg-white border border-[rgba(18,19,23,0.14)] flex items-center justify-center text-[#121317]"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* UGX Order Summary & Payment Selector */}
        <div className="lg:col-span-5 rounded-2xl bg-[#121317] text-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#CD5E33]">
                UGX CHECKOUT SUMMARY
              </div>
              <div className="text-xs text-[#A1A6B3] mt-0.5">
                {itemCount === 0
                  ? "Bag is empty — add an item to calculate total"
                  : `${itemCount} ${itemCount === 1 ? "item" : "items"} ready for dispatch`}
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">
                UGX {subtotalUgx.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {CATALOG_PRODUCTS.map((p) => {
              const qty = bag[p.id] ?? 0;
              if (qty === 0) return null;
              return (
                <div key={p.id} className="flex items-center justify-between text-[#D1D5DB]">
                  <span>
                    {qty} × {p.name}
                  </span>
                  <span className="font-['JetBrains_Mono'] text-white">
                    UGX {(qty * p.priceUgx).toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>

          <div>
            <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#A1A6B3] mb-2">
              PAYMENT METHOD
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["MTN MoMo", "Airtel Money", "Card"] as PaymentRail[]).map((option) => {
                const RailIcon =
                  option === "MTN MoMo"
                    ? MtnMomoIcon
                    : option === "Airtel Money"
                    ? AirtelMoneyIcon
                    : CardRailIcon;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      pause();
                      setRail(option);
                      setCheckoutConfirmed(false);
                    }}
                    className={`py-2 px-2 rounded-xl text-[11.5px] font-medium border inline-flex items-center justify-center gap-1.5 transition-colors ${
                      rail === option
                        ? "bg-[#CD5E33] text-white border-[#CD5E33]"
                        : "bg-[#1B1C22] text-[#D1D5DB] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <RailIcon size={15} dark={true} />
                    <span className="truncate">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={itemCount === 0}
            onClick={() => {
              pause();
              setCheckoutConfirmed(true);
            }}
            className={`w-full py-3 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 ${
              checkoutConfirmed
                ? "bg-emerald-600 text-white"
                : "bg-white text-[#121317] hover:bg-[#F8F9FC]"
            }`}
          >
            <CheckCircle2 size={14} />
            <span>
              {checkoutConfirmed
                ? `Paid UGX ${subtotalUgx.toLocaleString()} via ${rail}`
                : `Pay UGX ${subtotalUgx.toLocaleString()} with ${rail}`}
            </span>
          </button>

          <div className="flex items-center justify-between text-[11px] text-[#A1A6B3] pt-1">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-400" />
              <span>Verified callback receipt</span>
            </span>
            <span className="font-['JetBrains_Mono']">UGX · 0% Lock-in</span>
          </div>
        </div>
      </div>
    </div>
  );
}

type PortalRole = "Parent View" | "Partner Admin";
type DocFilter = "All Documents" | "Fee Receipts" | "Signed PDFs";

interface PortalDocument {
  id: string;
  title: string;
  category: Exclude<DocFilter, "All Documents">;
  roles: PortalRole[];
  meta: string;
  filename: string;
}

const PORTAL_DOCUMENTS: PortalDocument[] = [
  {
    id: "term-report",
    title: "Term II Academic Report Card — Nakato A.",
    category: "Signed PDFs",
    roles: ["Parent View", "Partner Admin"],
    meta: "Signed by Academic Office · 207-learner cohort",
    filename: "Term-II-Report-Nakato-A.pdf",
  },
  {
    id: "momo-receipt",
    title: "Tuition Installment Receipt #REC-4082",
    category: "Fee Receipts",
    roles: ["Parent View", "Partner Admin"],
    meta: "Settled via MTN MoMo · UGX 450,000",
    filename: "Fee-Receipt-REC-4082.pdf",
  },
  {
    id: "batch-reports",
    title: "Cohort Marks & Signed Report Batch (P.6)",
    category: "Signed PDFs",
    roles: ["Partner Admin"],
    meta: "1,600+ verified marks records · Admin only",
    filename: "Cohort-P6-Signed-Batch.pdf",
  },
  {
    id: "reconciliation",
    title: "Monthly MoMo & Airtel Fee Reconciliation",
    category: "Fee Receipts",
    roles: ["Partner Admin"],
    meta: "Bursar audit trail · 20+ staff approvals",
    filename: "Monthly-Fee-Reconciliation.pdf",
  },
];

export function ClientPortalWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState<PortalRole>("Parent View");
  const [filter, setFilter] = useState<DocFilter>("All Documents");
  const [toastDoc, setToastDoc] = useState<string | null>(null);
  const stepRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      const combos: Array<[PortalRole, DocFilter]> = [
        ["Parent View", "All Documents"],
        ["Parent View", "Fee Receipts"],
        ["Partner Admin", "Signed PDFs"],
        ["Partner Admin", "All Documents"],
      ];
      stepRef.current = (stepRef.current + 1) % combos.length;
      setRole(combos[stepRef.current][0]);
      setFilter(combos[stepRef.current][1]);
    },
  });

  useEffect(() => {
    if (!toastDoc) return;
    const timer = window.setTimeout(() => setToastDoc(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastDoc]);

  const visibleDocs = PORTAL_DOCUMENTS.filter(
    (doc) =>
      doc.roles.includes(role) &&
      (filter === "All Documents" || doc.category === filter),
  );

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      <div className="px-5 md:px-7 py-4 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Lock size={14} className="text-[#CD5E33]" />
          <span>Role-Gated Client &amp; Parent Document Portal</span>
        </div>

        <div className="flex items-center gap-1.5">
          {(["Parent View", "Partner Admin"] as PortalRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                pause();
                setRole(r);
              }}
              className={`px-3.5 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium transition-colors ${
                role === r
                  ? "bg-[#CD5E33] text-white"
                  : "bg-white/10 text-[#D1D5DB] hover:bg-white/20"
              }`}
            >
              {r}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause portal preview" : "Resume portal preview"}
            className="ml-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(["All Documents", "Fee Receipts", "Signed PDFs"] as DocFilter[]).map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => setFilter(pill)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  filter === pill
                    ? "bg-[#121317] text-white border-[#121317]"
                    : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#FAF6F3]"
                }`}
              >
                {pill}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] text-xs text-[#121317]">
            <UserCheck size={13} className="text-[#CD5E33]" />
            <span>
              {role === "Parent View"
                ? "Scoped: Single family records only"
                : "Admin scope: Cohort batches & fee ledgers"}
            </span>
          </div>
        </div>

        {toastDoc && (
          <div
            role="status"
            className="rounded-xl bg-[#121317] text-white px-4 py-3 flex items-center justify-between gap-3 text-xs"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
              <span>
                Prepared <span className="font-['JetBrains_Mono'] text-[#FAF6F3]">{toastDoc}</span>{" "}
                under <span className="font-medium">{role}</span> permissions.
              </span>
            </div>
            <button
              type="button"
              aria-label="Dismiss download notification"
              onClick={() => setToastDoc(null)}
              className="text-[#A1A6B3] hover:text-white"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className="divide-y divide-[rgba(18,19,23,0.08)] rounded-2xl border border-[rgba(18,19,23,0.08)] bg-[#F8F9FC]">
          {visibleDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-4 md:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white border border-[rgba(18,19,23,0.08)] flex items-center justify-center shrink-0">
                  <FileText size={16} className="text-[#CD5E33]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#121317]">{doc.title}</div>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded bg-white border border-[rgba(18,19,23,0.08)] text-[#45474D]">
                      {doc.category}
                    </span>
                    <span className="text-xs text-[#45474D]">{doc.meta}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setToastDoc(doc.filename)}
                className="px-4 py-2 rounded-full bg-white hover:bg-[#121317] hover:text-white border border-[rgba(18,19,23,0.12)] text-xs font-medium text-[#121317] inline-flex items-center gap-1.5 self-start sm:self-center transition-colors"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type BuildProfile = "Marketing Site" | "MoMo Store" | "Web Portal";

interface ProfileSpec {
  routeSample: string;
  bundleKb: string;
  lcpTarget: string;
  inpTarget: string;
  clsTarget: string;
  viewportChecks: string[];
  schema: Record<string, unknown>;
}

const PROFILE_SPECS: Record<BuildProfile, ProfileSpec> = {
  "Marketing Site": {
    routeSample: "https://yourbusiness.ug/",
    bundleKb: "62 KB gzip",
    lcpTarget: "< 1.4s on 4G",
    inpTarget: "< 80ms",
    clsTarget: "< 0.02",
    viewportChecks: [
      "390px mobile grid · 0 horizontal overflow",
      "Preloaded headings & compressed WebP media",
      "Direct WhatsApp CTA & semantic landmarks",
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Arch Computing Client Site",
      url: "https://yourbusiness.ug",
      areaServed: "UG",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        availableLanguage: ["English"],
      },
    },
  },
  "MoMo Store": {
    routeSample: "https://shop.yourbusiness.ug/",
    bundleKb: "84 KB gzip",
    lcpTarget: "< 1.7s on 4G",
    inpTarget: "< 100ms",
    clsTarget: "< 0.03",
    viewportChecks: [
      "390px thumb-zone bag & quantity controls",
      "Lazy-split checkout rails (MTN MoMo, Airtel, Card)",
      "UGX price formatting & structured product markup",
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Your Ugandan Storefront",
      url: "https://shop.yourbusiness.ug",
      areaServed: "UG",
      paymentAccepted: ["MTN Mobile Money", "Airtel Money", "Card"],
      currenciesAccepted: "UGX",
    },
  },
  "Web Portal": {
    routeSample: "https://portal.yourorg.ug/",
    bundleKb: "94 KB gzip",
    lcpTarget: "< 1.8s on 4G",
    inpTarget: "< 100ms",
    clsTarget: "< 0.02",
    viewportChecks: [
      "Route-level code splitting for admin & parent views",
      "390px responsive document tables & PDF triggers",
      "Strict noindex auth routes + clean public login shell",
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Client Operations Portal",
      url: "https://portal.yourorg.ug",
      areaServed: "UG",
      knowsAbout: ["Role-Based Access", "PDF Reporting", "Fee Receipts"],
    },
  },
};

export function PerformanceSeoWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState<BuildProfile>("Marketing Site");
  const [copied, setCopied] = useState(false);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4300,
    onTick: () => {
      const profiles: BuildProfile[] = ["Marketing Site", "MoMo Store", "Web Portal"];
      setProfile((prev) => profiles[(profiles.indexOf(prev) + 1) % profiles.length]);
    },
  });

  const spec = PROFILE_SPECS[profile];
  const jsonLdString = JSON.stringify(spec.schema, null, 2);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = () => {
    pause();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(jsonLdString).catch(() => {});
    }
    setCopied(true);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      <div className="px-5 md:px-7 py-4 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#121317]">
          <Gauge size={15} className="text-[#CD5E33]" />
          <span>Bundle Budget, Core Web Vitals &amp; JSON-LD Inspector</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["Marketing Site", "MoMo Store", "Web Portal"] as BuildProfile[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                pause();
                setProfile(item);
                setCopied(false);
              }}
              className={`px-3.5 py-1.5 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border transition-colors ${
                profile === item
                  ? "bg-[#121317] text-white border-[#121317]"
                  : "bg-white text-[#45474D] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.25)]"
              }`}
            >
              {item}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause telemetry tour" : "Resume telemetry tour"}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Core Web Vitals & Mobile Readiness */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-4">
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#CD5E33]">
                INITIAL JS BUNDLE
              </div>
              <div className="text-xl font-semibold text-[#121317] mt-1">{spec.bundleKb}</div>
            </div>
            <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                LCP TARGET
              </div>
              <div className="text-xl font-semibold text-[#121317] mt-1">{spec.lcpTarget}</div>
            </div>
            <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                INP TARGET
              </div>
              <div className="text-xl font-semibold text-[#121317] mt-1">{spec.inpTarget}</div>
            </div>
            <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
              <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                CLS TARGET
              </div>
              <div className="text-xl font-semibold text-[#121317] mt-1">{spec.clsTarget}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#121317]">
                <Smartphone size={13} className="text-[#CD5E33]" />
                <span>MOBILE VIEWPORT READINESS</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-['JetBrains_Mono'] text-[10px] text-emerald-700">
                390px PASS
              </span>
            </div>
            <ul className="space-y-1.5">
              {spec.viewportChecks.map((check) => (
                <li key={check} className="flex items-start gap-2 text-xs text-[#45474D]">
                  <CheckCircle2 size={13} className="text-[#CD5E33] shrink-0 mt-0.5" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Live JSON-LD Organization Schema */}
        <div className="lg:col-span-6 rounded-2xl bg-[#121317] text-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
              <div className="min-w-0 inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#FAF6F3]">
                <Code2 size={14} className="text-[#CD5E33] shrink-0" />
                <span className="truncate">application/ld+json · {spec.routeSample}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 active:scale-[0.98] font-['JetBrains_Mono'] text-[10.5px] text-white inline-flex items-center gap-1 transition-all"
              >
                {copied ? <Check size={11} className="text-emerald-400 shrink-0" /> : <Copy size={11} className="shrink-0" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="font-['JetBrains_Mono'] text-[11.5px] leading-relaxed text-[#D1D5DB] overflow-x-auto whitespace-pre">
              {jsonLdString}
            </pre>
          </div>
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#A1A6B3]">
            <span>Structured Organization Schema</span>
            <span className="font-['JetBrains_Mono'] text-[#CD5E33]">INDEXABLE HTML</span>
          </div>
        </div>
      </div>
    </div>
  );
}
