import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  CheckCircle2,
  ChevronRight,
  Gift,
  Heart,
  Layers,
  Minus,
  Package,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Trash2,
  X,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type KasraRole = "Boutique Shopper" | "Atelier Store Admin";
type CurrencyCode = "UGX" | "USD" | "GBP";
type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card";
type OrderStage = "Pending Tailor" | "Quality Check" | "Kampala Courier Dispatched";

type GarmentCategory =
  | "All"
  | "Graduation"
  | "Nikah & Wedding"
  | "Silk Abayas"
  | "Everyday Dresses & Sets"
  | "Hijabs & Shaylas"
  | "Men's Luxury Shirts";

interface KasraGarment {
  id: string;
  sku: string;
  name: string;
  category: Exclude<GarmentCategory, "All">;
  priceUgx: number;
  stock: number;
  rating: string;
  reviews: number;
  image: string;
  fabric: string;
  opacitySpec: string;
  silhouetteNote: string;
  shaylaIncluded: boolean;
  isMensShirt?: boolean;
  sizes: string[];
}

interface BagLine {
  key: string;
  garmentId: string;
  sizeOrBespoke: string;
  bespokeDetails?: string;
  giftBox: boolean;
  giftNote?: string;
  qty: number;
}

interface AtelierOrder {
  id: string;
  customer: string;
  rail: PaymentRail;
  currency: CurrencyCode;
  totalUgx: number;
  summary: string;
  bespokeSpec?: string;
  hasGiftBox: boolean;
  stage: OrderStage;
  createdAt: string;
}

const RATES: Record<CurrencyCode, { symbol: string; divisor: number }> = {
  UGX: { symbol: "UGX ", divisor: 1 },
  USD: { symbol: "$", divisor: 3750 },
  GBP: { symbol: "£", divisor: 4720 },
};

const INITIAL_CATALOG: KasraGarment[] = [
  {
    id: "ksr-01",
    sku: "KSR-NK-01",
    name: "Nour Champagne Satin Abaya",
    category: "Nikah & Wedding",
    priceUgx: 485000,
    stock: 9,
    rating: "4.9",
    reviews: 42,
    image: "/assets/arch/demos/kasra-nikah-abaya.jpg",
    fabric: "Double-layer Korean pearl crepe & silk satin lapels",
    opacitySpec: "5/5 Complete Opacity · Full breathable lining",
    silhouetteNote: "Zero-cling ceremonial fall with hand-finished French seams",
    shaylaIncluded: true,
    sizes: ['52"', '54"', '56"', '58"'],
  },
  {
    id: "ksr-02",
    sku: "KSR-GR-04",
    name: "Amira Velvet & Silk Kaftan",
    category: "Graduation",
    priceUgx: 390000,
    stock: 14,
    rating: "4.9",
    reviews: 31,
    image: "/assets/arch/demos/kasra-grad-kaftan.jpg",
    fabric: "Matte Mulberry georgette & satin brocade yoke",
    opacitySpec: "5/5 Complete Opacity · Zero-cling inner slip",
    silhouetteNote: "Tailored bishop cuff for graduation gown & ceremony comfort",
    shaylaIncluded: true,
    sizes: ['52"', '54"', '56"', '58"'],
  },
  {
    id: "ksr-03",
    sku: "KSR-AB-09",
    name: "Safiya Obsidian Bisht Abaya",
    category: "Silk Abayas",
    priceUgx: 420000,
    stock: 11,
    rating: "4.8",
    reviews: 27,
    image: "/assets/arch/demos/kasra-obsidian-abaya.jpg",
    fabric: "Authentic Madina matte obsidian silk",
    opacitySpec: "5/5 Complete Opacity · UV breathable weave",
    silhouetteNote: "Hand-embroidered cuffs with concealed nursing zip option",
    shaylaIncluded: true,
    sizes: ['52"', '54"', '56"', '58"'],
  },
  {
    id: "ksr-04",
    sku: "KSR-EV-12",
    name: "Layla Tailored Modest Trench & Co-ord",
    category: "Everyday Dresses & Sets",
    priceUgx: 275000,
    stock: 18,
    rating: "4.8",
    reviews: 19,
    image: "/assets/arch/demos/kasra-linen-coord.jpg",
    fabric: "Pre-washed Belgian flax & cotton blend",
    opacitySpec: "5/5 Complete Opacity · Wide-leg modesty trouser & coat",
    silhouetteNote: "Kampala warm-climate drape · Deep pockets & covered placket",
    shaylaIncluded: false,
    sizes: ['52"', '54"', '56"', '58"'],
  },
  {
    id: "ksr-05",
    sku: "KSR-HJ-03",
    name: "Al-Maha Silk & Cashmere Shayla Trio",
    category: "Hijabs & Shaylas",
    priceUgx: 135000,
    stock: 28,
    rating: "5.0",
    reviews: 54,
    image: "/assets/arch/demos/kasra-shayla-trio.jpg",
    fabric: "Non-slip Malaysian chiffon & jacquard silk",
    opacitySpec: "Double-fold 200cm × 72cm coverage",
    silhouetteNote: "Curated tone bundle inside satin ribbon atelier box",
    shaylaIncluded: true,
    sizes: ["Standard 200cm"],
  },
  {
    id: "ksr-06",
    sku: "KSR-MS-01",
    name: "Zahir Giza-87 Sea Island Shirt",
    category: "Men's Luxury Shirts",
    priceUgx: 340000,
    stock: 16,
    rating: "4.9",
    reviews: 38,
    image: "/assets/arch/demos/kasra-mens-white-shirt.jpg",
    fabric: "120s two-ply Egyptian Giza-87 long-staple cotton",
    opacitySpec: "5/5 Crisp Poplin Weave · Luxury men's shirt edit",
    silhouetteNote: "Mother-of-pearl buttons, hidden French placket · Luxury Shirts Only",
    shaylaIncluded: false,
    isMensShirt: true,
    sizes: ['Collar 15.5"', 'Collar 16"', 'Collar 16.5"', 'Collar 17"'],
  },
  {
    id: "ksr-07",
    sku: "KSR-MS-04",
    name: "Tariq Fine Stripe Giza Cotton Shirt",
    category: "Men's Luxury Shirts",
    priceUgx: 315000,
    stock: 10,
    rating: "4.9",
    reviews: 24,
    image: "/assets/arch/demos/kasra-mens-charcoal-shirt.jpg",
    fabric: "Italian Albini two-ply crisp woven cotton twill",
    opacitySpec: "5/5 Opaque · Anti-crease executive travel finish",
    silhouetteNote: "Tailored collar crafted exclusively for Nikah & executive evening wear",
    shaylaIncluded: false,
    isMensShirt: true,
    sizes: ['Collar 15.5"', 'Collar 16"', 'Collar 16.5"', 'Collar 17"'],
  },
];

const INITIAL_ORDERS: AtelierOrder[] = [
  {
    id: "KSR-2026-409",
    customer: "Amina Nakato (Kololo)",
    rail: "MTN MoMo",
    currency: "UGX",
    totalUgx: 510000,
    summary: '1× Nour Champagne Satin Abaya (54")',
    hasGiftBox: true,
    stage: "Quality Check",
    createdAt: "14 mins ago",
  },
  {
    id: "KSR-2026-408",
    customer: "Farouk Ssemakula (Bugolobi)",
    rail: "Card",
    currency: "USD",
    totalUgx: 340000,
    summary: "1× Zahir Giza-87 Sea Island Shirt (Bespoke)",
    bespokeSpec: 'Shoulder 18.5" · Sleeve 25" · Collar 16"',
    hasGiftBox: false,
    stage: "Pending Tailor",
    createdAt: "41 mins ago",
  },
  {
    id: "KSR-2026-407",
    customer: "Zahra Nabirye (Entebbe)",
    rail: "Airtel Money",
    currency: "UGX",
    totalUgx: 420000,
    summary: '1× Safiya Obsidian Bisht Abaya (56")',
    hasGiftBox: false,
    stage: "Kampala Courier Dispatched",
    createdAt: "2 hrs ago",
  },
];

const GIFT_BOX_UGX = 25000;

function formatPrice(ugx: number, currency: CurrencyCode): string {
  const rate = RATES[currency];
  if (currency === "UGX") {
    return `${rate.symbol}${Math.round(ugx).toLocaleString()}`;
  }
  const converted = Math.round(ugx / rate.divisor);
  return `${rate.symbol}${converted.toLocaleString()}`;
}

export function KasraLuxuryAtelierDemo() {
  const [role, setRole] = useState<KasraRole>("Boutique Shopper");
  const [currency, setCurrency] = useState<CurrencyCode>("UGX");
  const [category, setCategory] = useState<GarmentCategory>("All");
  const [catalog, setCatalog] = useState<KasraGarment[]>(INITIAL_CATALOG);
  const [selectedGarmentId, setSelectedGarmentId] = useState<string>(INITIAL_CATALOG[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>(["ksr-01", "ksr-06"]);

  // Quick-view customization state
  const [sizeMode, setSizeMode] = useState<"standard" | "bespoke">("standard");
  const [selectedSize, setSelectedSize] = useState<string>('54"');
  const [shoulderIn, setShoulderIn] = useState("15.5");
  const [sleeveIn, setSleeveIn] = useState("23.5");
  const [lengthIn, setLengthIn] = useState("55");
  const [fitNote, setFitNote] = useState("Leave 1cm allowance around cuffs");
  const [giftBox, setGiftBox] = useState(true);
  const [giftNote, setGiftNote] = useState("Warmest blessings for your milestone celebration.");

  // Bag + Orders
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([
    {
      key: 'ksr-01-54"-gift',
      garmentId: "ksr-01",
      sizeOrBespoke: '54"',
      giftBox: true,
      giftNote: "For Mariam's Nikah morning.",
      qty: 1,
    },
  ]);
  const [paymentRail, setPaymentRail] = useState<PaymentRail>("MTN MoMo");
  const [buyerName, setBuyerName] = useState("Mariam Namukasa (Naguru)");
  const [orders, setOrders] = useState<AtelierOrder[]>(INITIAL_ORDERS);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const selectedGarment = useMemo(
    () => catalog.find((g) => g.id === selectedGarmentId) ?? catalog[0],
    [catalog, selectedGarmentId]
  );

  const filteredCatalog = useMemo(() => {
    if (category === "All") return catalog;
    return catalog.filter((g) => g.category === category);
  }, [catalog, category]);

  const bagSubtotalUgx = useMemo(() => {
    return bag.reduce((sum, line) => {
      const item = catalog.find((g) => g.id === line.garmentId);
      if (!item) return sum;
      return sum + (item.priceUgx + (line.giftBox ? GIFT_BOX_UGX : 0)) * line.qty;
    }, 0);
  }, [bag, catalog]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openProductDetail = (garment: KasraGarment) => {
    setSelectedGarmentId(garment.id);
    setSizeMode("standard");
    setSelectedSize(garment.sizes[1] || garment.sizes[0]);
    setDrawerOpen(true);
  };

  const handleAddToBag = () => {
    const bespokeText =
      sizeMode === "bespoke"
        ? `Shoulder ${shoulderIn}" · Sleeve ${sleeveIn}" · Length ${lengthIn}" (${fitNote})`
        : undefined;
    const sizeLabel = sizeMode === "bespoke" ? "Bespoke Tailoring" : selectedSize;
    const key = `${selectedGarment.id}-${sizeLabel}-${giftBox ? "gift" : "std"}`;

    setBag((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      }
      return [
        ...prev,
        {
          key,
          garmentId: selectedGarment.id,
          sizeOrBespoke: sizeLabel,
          bespokeDetails: bespokeText,
          giftBox,
          giftNote: giftBox ? giftNote : undefined,
          qty: 1,
        },
      ];
    });
    setDrawerOpen(false);
    setBagOpen(true);
    setToastMsg(`Added ${selectedGarment.name} to boutique bag.`);
  };

  const handleCheckout = () => {
    if (bag.length === 0) return;
    const newOrderId = `KSR-2026-${410 + orders.length}`;
    const summary = bag
      .map((line) => {
        const g = catalog.find((item) => item.id === line.garmentId);
        return `${line.qty}× ${g?.name ?? "Garment"} (${line.sizeOrBespoke})`;
      })
      .join(", ");
    const firstBespoke = bag.find((l) => l.bespokeDetails)?.bespokeDetails;
    const anyGift = bag.some((l) => l.giftBox);

    const created: AtelierOrder = {
      id: newOrderId,
      customer: buyerName.trim() || "Walk-in Boutique Client",
      rail: paymentRail,
      currency,
      totalUgx: bagSubtotalUgx,
      summary,
      bespokeSpec: firstBespoke,
      hasGiftBox: anyGift,
      stage: "Pending Tailor",
      createdAt: "Just now",
    };

    setOrders((prev) => [created, ...prev]);
    setCatalog((prev) =>
      prev.map((g) => {
        const orderedQty = bag
          .filter((l) => l.garmentId === g.id)
          .reduce((acc, l) => acc + l.qty, 0);
        return orderedQty > 0 ? { ...g, stock: Math.max(0, g.stock - orderedQty) } : g;
      })
    );
    setBag([]);
    setBagOpen(false);
    setToastMsg(`Synthetic order ${newOrderId} placed via ${paymentRail}. Inspect it in Atelier Store Admin.`);
  };

  const advanceOrderStage = (orderId: string) => {
    const stages: OrderStage[] = [
      "Pending Tailor",
      "Quality Check",
      "Kampala Courier Dispatched",
    ];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const nextIdx = (stages.indexOf(o.stage) + 1) % stages.length;
        return { ...o, stage: stages[nextIdx] };
      })
    );
  };

  const adjustStock = (id: string, delta: number) => {
    setCatalog((prev) =>
      prev.map((g) => (g.id === id ? { ...g, stock: Math.max(0, g.stock + delta) } : g))
    );
  };

  return (
    <div className="bg-[#F8F5F0] text-[#161412] min-h-screen">
      {/* Immersive Full-Bleed Boutique Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 bg-[#161412] text-[#F8F5F0] border-b border-white/10">
        <img
          src="/assets/arch/demos/kasra-hero.jpg"
          alt="Kasra Luxury Modest Fashion Boutique Interior"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#161412]/92 via-[#161412]/78 to-[#161412]/48"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#D6CFC4] font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/demos" className="hover:text-white transition-colors">
              Interactive Demos
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#C6A35B] font-medium">Kasra Luxury Atelier</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-[#C6A35B]/50 text-[#E5C67E] mb-4">
                <Sparkles size={13} />
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.15em]">
                  MODEST WOMEN&apos;S COUTURE &amp; LUXURY MEN&apos;S SHIRTS ONLY
                </span>
              </div>
              <h1
                className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.04] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                KASRA — Modern modesty, <span className="italic font-medium text-[#E5C67E]">tailored with quiet grace.</span>
              </h1>
              <p className="text-base md:text-lg text-[#E6E0D6] leading-relaxed max-w-2xl">
                Walk into an editorial luxury storefront paired with a live Kampala tailoring backend. Browse real silhouettes, switch currencies cleanly, request bespoke height &amp; sleeve measurements, and settle via MoMo or Card.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Role Switcher */}
              <div className="inline-flex p-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                {(["Boutique Shopper", "Atelier Store Admin"] as KasraRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      role === r
                        ? "bg-[#C6A35B] text-[#161412] shadow-sm"
                        : "text-[#F8F5F0] hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              {/* Currency Switcher */}
              <div
                aria-label="Currency selector"
                className="inline-flex p-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20"
              >
                {(["UGX", "USD", "GBP"] as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`px-3 py-1.5 rounded-full font-['JetBrains_Mono'] text-xs font-semibold transition-colors cursor-pointer ${
                      currency === c
                        ? "bg-white text-[#161412]"
                        : "text-[#E6E0D6] hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 text-[#F8F5F0] px-5 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-[#C6A35B] shrink-0" />
              <span>
                <strong>Working Two-Sided Prototype · Sample Boutique Catalog &amp; Tailoring Backend</strong> (Women&apos;s Modest Couture + Men&apos;s Luxury Shirts Only).
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-['JetBrains_Mono']">
                <Heart size={12} className="text-[#C6A35B] fill-[#C6A35B]" /> {wishlist.length} Saved
              </span>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A35B] text-[#161412] px-4 py-1.5 font-semibold hover:bg-[#D5B572] transition-colors cursor-pointer"
              >
                <ShoppingBag size={14} />
                <span>
                  Bag ({bag.reduce((s, l) => s + l.qty, 0)}) · {formatPrice(bagSubtotalUgx, currency)}
                </span>
              </button>
            </div>
          </div>

          {toastMsg && (
            <div className="mt-4 rounded-xl bg-emerald-950/90 text-emerald-100 border border-emerald-700/60 px-4 py-3 text-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                <span>{toastMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setToastMsg(null)}
                className="text-emerald-300 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main Role Workspace */}
      <section className="py-12 md:py-16 px-6 md:px-12 max-w-7xl mx-auto">
        {role === "Boutique Shopper" ? (
          <div>
            {/* Editorial Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "All",
                    "Graduation",
                    "Nikah & Wedding",
                    "Silk Abayas",
                    "Everyday Dresses & Sets",
                    "Hijabs & Shaylas",
                    "Men's Luxury Shirts",
                  ] as GarmentCategory[]
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      category === cat
                        ? "bg-[#161412] text-[#F8F5F0] border-[#161412]"
                        : "bg-white text-[#4D4740] border-[rgba(22,20,18,0.12)] hover:border-[#161412]/40"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.12em] text-[#7D6E59]">
                {filteredCatalog.length} CURATED PIECES · CURRENCY: {currency}
              </div>
            </div>

            {/* Garment Grid with Studio Photography */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCatalog.map((item) => {
                const isWished = wishlist.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="group bg-white rounded-3xl border border-[rgba(22,20,18,0.1)] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-[#EAE4D8] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between gap-2 bg-gradient-to-b from-black/45 to-transparent">
                          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-xs border border-[#C6A35B]/50 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#E5C67E]">
                            {item.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-label={`Save ${item.name} to wishlist`}
                            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs transition-transform active:scale-95 cursor-pointer"
                          >
                            <Heart
                              size={14}
                              className={
                                isWished
                                  ? "text-rose-600 fill-rose-600"
                                  : "text-[#161412]"
                              }
                            />
                          </button>
                        </div>
                        <span className="absolute bottom-3 left-3.5 px-2.5 py-1 rounded-full bg-white/92 text-[#161412] font-['JetBrains_Mono'] text-[10px] font-semibold shadow-xs">
                          {item.stock} left in atelier
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#7D6E59] mb-1.5">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#161412]">
                            <Star size={12} className="text-[#C6A35B] fill-[#C6A35B]" />
                            {item.rating}
                            <span className="text-[#7D6E59] font-normal">({item.reviews} fit reviews)</span>
                          </span>
                          <span className="font-['JetBrains_Mono'] text-[10px] text-[#9A7B38]">
                            {item.sku}
                          </span>
                        </div>

                        <h2
                          className="text-2xl font-semibold text-[#161412] leading-snug mb-2"
                          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                        >
                          {item.name}
                        </h2>
                        <p className="text-xs text-[#5E574F] leading-relaxed mb-4">
                          {item.fabric} — {item.silhouetteNote}
                        </p>

                        <div className="space-y-1.5 text-xs bg-[#FAF7F2] rounded-xl p-3.5 border border-[rgba(22,20,18,0.06)]">
                          <div className="flex items-center justify-between">
                            <span className="text-[#7D6E59]">Opacity &amp; Drape</span>
                            <span className="font-medium text-[#161412]">5/5 Opaque Lined</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#7D6E59]">
                              {item.isMensShirt ? "Edit" : "Matching Shayla"}
                            </span>
                            <span className="font-medium text-[#161412]">
                              {item.isMensShirt
                                ? "Men's Shirt Edit"
                                : item.shaylaIncluded
                                ? "Included Complimentary"
                                : "Optional Add-on"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#8C7B65]">
                          ATELIER PRICE
                        </div>
                        <div className="font-['JetBrains_Mono'] text-lg font-bold text-[#161412]">
                          {formatPrice(item.priceUgx, currency)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProductDetail(item)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#161412] text-[#F8F5F0] px-4 py-2.5 text-xs font-medium hover:bg-[#2B2622] transition-colors cursor-pointer"
                      >
                        <Ruler size={13} className="text-[#C6A35B]" />
                        <span>Select Fit &amp; Bag</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* Atelier Store Admin View */
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white border border-[rgba(22,20,18,0.1)] p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#8C7B65] mb-2">
                  SYNTHETIC ATELIER REVENUE
                </div>
                <div className="font-['JetBrains_Mono'] text-2xl font-bold text-[#161412]">
                  {formatPrice(
                    orders.reduce((s, o) => s + o.totalUgx, 0),
                    currency
                  )}
                </div>
                <p className="text-xs text-[#5E574F] mt-1">
                  Updates live as shoppers complete MoMo or Card checkout
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[rgba(22,20,18,0.1)] p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#8C7B65] mb-2">
                  BESPOKE TAILORING QUEUE
                </div>
                <div className="font-['JetBrains_Mono'] text-2xl font-bold text-[#161412]">
                  {orders.filter((o) => o.stage !== "Kampala Courier Dispatched").length} Active
                </div>
                <p className="text-xs text-[#5E574F] mt-1">
                  Custom height, sleeve &amp; Nikah fitting requests
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[rgba(22,20,18,0.1)] p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#8C7B65] mb-2">
                  KEEPSAKE GIFT BOXES
                </div>
                <div className="font-['JetBrains_Mono'] text-2xl font-bold text-[#9A7B38]">
                  {orders.filter((o) => o.hasGiftBox).length} Packed
                </div>
                <p className="text-xs text-[#5E574F] mt-1">
                  Includes silk ribbon box + handwritten card
                </p>
              </div>
            </div>

            {/* Live Orders Table */}
            <div className="rounded-2xl bg-white border border-[rgba(22,20,18,0.1)] overflow-hidden">
              <div className="px-6 py-4 border-b border-[rgba(22,20,18,0.08)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Store size={17} className="text-[#9A7B38]" />
                  <h2 className="text-lg font-semibold text-[#161412]">
                    Atelier Fulfilment &amp; Custom Tailoring Queue
                  </h2>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs text-[#5E574F]">
                  Click stage pill to advance status
                </span>
              </div>
              <div className="divide-y divide-[rgba(22,20,18,0.07)]">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#161412]">
                          {order.id}
                        </span>
                        <span className="text-xs font-medium text-[#4D4740]">{order.customer}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#F8F5F0] border border-[rgba(22,20,18,0.1)] font-['JetBrains_Mono'] text-[10px] text-[#7D6E59]">
                          {order.rail} · {order.createdAt}
                        </span>
                        {order.hasGiftBox && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-medium text-amber-900">
                            <Gift size={10} /> Gift Box
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-[#161412] font-medium">{order.summary}</div>
                      {order.bespokeSpec && (
                        <div className="font-['JetBrains_Mono'] text-xs text-[#9A7B38]">
                          Bespoke Spec: {order.bespokeSpec}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="font-['JetBrains_Mono'] text-sm font-bold text-[#161412]">
                        {formatPrice(order.totalUgx, currency)}
                      </div>
                      <button
                        type="button"
                        onClick={() => advanceOrderStage(order.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-85 cursor-pointer ${
                          order.stage === "Kampala Courier Dispatched"
                            ? "bg-emerald-100 text-emerald-900"
                            : order.stage === "Quality Check"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-[#161412] text-[#F8F5F0]"
                        }`}
                      >
                        {order.stage} →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Atelier Inventory Stock Control with Thumbnails */}
            <div className="rounded-2xl bg-white border border-[rgba(22,20,18,0.1)] overflow-hidden">
              <div className="px-6 py-4 border-b border-[rgba(22,20,18,0.08)] flex items-center gap-2.5">
                <Package size={17} className="text-[#9A7B38]" />
                <h2 className="text-lg font-semibold text-[#161412]">
                  Garment Inventory &amp; Bolt Stock
                </h2>
              </div>
              <div className="divide-y divide-[rgba(22,20,18,0.07)]">
                {catalog.map((item) => (
                  <div
                    key={item.id}
                    className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover border border-[rgba(22,20,18,0.1)]"
                      />
                      <div>
                        <div className="text-sm font-semibold text-[#161412]">{item.name}</div>
                        <div className="font-['JetBrains_Mono'] text-[11px] text-[#7D6E59]">
                          {item.sku} · {item.category} · {formatPrice(item.priceUgx, currency)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustStock(item.id, -1)}
                        aria-label={`Decrease stock for ${item.name}`}
                        className="w-8 h-8 rounded-full border border-[rgba(22,20,18,0.14)] flex items-center justify-center hover:bg-[#F8F5F0] cursor-pointer"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="font-['JetBrains_Mono'] text-sm font-bold w-16 text-center">
                        {item.stock} pcs
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustStock(item.id, 1)}
                        aria-label={`Increase stock for ${item.name}`}
                        className="w-8 h-8 rounded-full border border-[rgba(22,20,18,0.14)] flex items-center justify-center hover:bg-[#F8F5F0] cursor-pointer"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Modesty Spec & Bespoke Sizing Modal */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${selectedGarment.name}`}
        >
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl border border-[rgba(22,20,18,0.1)]">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <img
                  src={selectedGarment.image}
                  alt={selectedGarment.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-[rgba(22,20,18,0.12)] shrink-0"
                />
                <div>
                  <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#9A7B38]">
                    {selectedGarment.category} · {selectedGarment.sku}
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-semibold text-[#161412] mt-0.5"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {selectedGarment.name}
                  </h3>
                  <div className="font-['JetBrains_Mono'] text-base font-bold text-[#161412] mt-0.5">
                    {formatPrice(selectedGarment.priceUgx, currency)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close customization dialog"
                className="p-2 rounded-full hover:bg-[#F8F5F0] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF7F2] p-4 border border-[rgba(22,20,18,0.08)] space-y-2 text-xs mb-6">
              <div className="flex items-center gap-2 font-semibold text-[#161412]">
                <Layers size={14} className="text-[#9A7B38]" />
                <span>Modesty, Fabric &amp; Opacity Guarantee</span>
              </div>
              <p className="text-[#4D4740]">
                <strong>Fabric:</strong> {selectedGarment.fabric}
              </p>
              <p className="text-[#4D4740]">
                <strong>Spec:</strong> {selectedGarment.opacitySpec}
              </p>
            </div>

            {/* Standard vs Bespoke Fit Switch */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4D4740]">
                  Fit &amp; Length Mode
                </span>
                <div className="inline-flex p-1 rounded-full bg-[#F8F5F0] border border-[rgba(22,20,18,0.1)]">
                  <button
                    type="button"
                    onClick={() => setSizeMode("standard")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      sizeMode === "standard" ? "bg-[#161412] text-white" : "text-[#4D4740] hover:text-[#161412] hover:bg-white/70"
                    }`}
                  >
                    Standard Sizes
                  </button>
                  <button
                    type="button"
                    onClick={() => setSizeMode("bespoke")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      sizeMode === "bespoke" ? "bg-[#161412] text-white" : "text-[#4D4740] hover:text-[#161412] hover:bg-white/70"
                    }`}
                  >
                    Bespoke Measurements
                  </button>
                </div>
              </div>

              {sizeMode === "standard" ? (
                <div className="flex flex-wrap gap-2">
                  {selectedGarment.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl font-['JetBrains_Mono'] text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? "bg-[#161412] text-[#F8F5F0] border-[#161412]"
                          : "bg-white text-[#161412] border-[rgba(22,20,18,0.14)] hover:bg-[#FAF7F2] hover:border-[#161412]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[rgba(22,20,18,0.08)]">
                  <label className="text-xs">
                    <span className="block text-[#5E574F] mb-1">Shoulder (in)</span>
                    <input
                      value={shoulderIn}
                      onChange={(e) => setShoulderIn(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(22,20,18,0.15)] bg-white px-2.5 py-1.5 font-['JetBrains_Mono'] text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="block text-[#5E574F] mb-1">Sleeve (in)</span>
                    <input
                      value={sleeveIn}
                      onChange={(e) => setSleeveIn(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(22,20,18,0.15)] bg-white px-2.5 py-1.5 font-['JetBrains_Mono'] text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="block text-[#5E574F] mb-1">Length (in)</span>
                    <input
                      value={lengthIn}
                      onChange={(e) => setLengthIn(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(22,20,18,0.15)] bg-white px-2.5 py-1.5 font-['JetBrains_Mono'] text-xs"
                    />
                  </label>
                  <label className="col-span-3 text-xs">
                    <span className="block text-[#5E574F] mb-1">Tailor Cuffs / Collar Notes</span>
                    <input
                      value={fitNote}
                      onChange={(e) => setFitNote(e.target.value)}
                      className="w-full rounded-lg border border-[rgba(22,20,18,0.15)] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Keepsake Gift Box Option */}
            <div className="rounded-2xl border border-[rgba(198,163,91,0.45)] bg-amber-50/40 p-4 mb-6">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Gift size={16} className="text-[#9A7B38]" />
                  <div>
                    <div className="text-xs font-semibold text-[#161412]">
                      Include Kasra Keepsake Gift Box &amp; Calligraphy Card
                    </div>
                    <div className="text-[11px] text-[#5E574F]">
                      Adds {formatPrice(GIFT_BOX_UGX, currency)} · Linen rigid box
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={giftBox}
                  onChange={(e) => setGiftBox(e.target.checked)}
                  className="w-4 h-4 accent-[#161412]"
                />
              </label>
              {giftBox && (
                <input
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Optional handwritten note..."
                  className="mt-3 w-full rounded-lg border border-[rgba(22,20,18,0.14)] bg-white px-3 py-2 text-xs"
                />
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full py-3.5 rounded-full bg-[#161412] text-[#F8F5F0] text-sm font-semibold hover:bg-[#2B2622] transition-colors cursor-pointer"
            >
              Add to Boutique Bag —{" "}
              {formatPrice(
                selectedGarment.priceUgx + (giftBox ? GIFT_BOX_UGX : 0),
                currency
              )}
            </button>
          </div>
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Boutique shopping bag"
        >
          <div className="bg-white w-full max-w-md h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(22,20,18,0.1)]">
                <h3
                  className="text-2xl font-semibold text-[#161412]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Your Kasra Bag ({bag.reduce((s, l) => s + l.qty, 0)})
                </h3>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close bag drawer"
                  className="p-2 rounded-full hover:bg-[#F8F5F0] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {bag.length === 0 ? (
                <p className="text-sm text-[#5E574F] py-10 text-center">
                  Your bag is currently empty. Add a modest couture garment or men&apos;s Giza-87 shirt.
                </p>
              ) : (
                <div className="divide-y divide-[rgba(22,20,18,0.08)] my-4">
                  {bag.map((line) => {
                    const g = catalog.find((item) => item.id === line.garmentId);
                    if (!g) return null;
                    const unitUgx = g.priceUgx + (line.giftBox ? GIFT_BOX_UGX : 0);
                    return (
                      <div key={line.key} className="py-4 space-y-2">
                        <div className="flex justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={g.image}
                              alt={g.name}
                              className="w-12 h-12 rounded-xl object-cover border border-[rgba(22,20,18,0.1)] shrink-0"
                            />
                            <div>
                              <div className="text-sm font-semibold text-[#161412]">{g.name}</div>
                              <div className="font-['JetBrains_Mono'] text-[11px] text-[#7D6E59]">
                                {line.sizeOrBespoke} {line.giftBox ? "+ Keepsake Box" : ""}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setBag((prev) => prev.filter((item) => item.key !== line.key))
                            }
                            aria-label={`Remove ${g.name}`}
                            className="text-[#7D6E59] hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        {line.bespokeDetails && (
                          <div className="text-[11px] bg-[#FAF7F2] px-2.5 py-1.5 rounded-lg text-[#4D4740]">
                            {line.bespokeDetails}
                          </div>
                        )}
                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center gap-2 border border-[rgba(22,20,18,0.14)] rounded-full px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                setBag((prev) =>
                                  prev.map((item) =>
                                    item.key === line.key
                                      ? { ...item, qty: Math.max(1, item.qty - 1) }
                                      : item
                                  )
                                )
                              }
                              className="cursor-pointer hover:text-[#C59B4E] transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-['JetBrains_Mono'] text-xs px-1">{line.qty}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setBag((prev) =>
                                  prev.map((item) =>
                                    item.key === line.key ? { ...item, qty: item.qty + 1 } : item
                                  )
                                )
                              }
                              className="cursor-pointer hover:text-[#C59B4E] transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-['JetBrains_Mono'] text-xs font-bold">
                            {formatPrice(unitUgx * line.qty, currency)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-[rgba(22,20,18,0.1)] pt-5 space-y-4">
                <label className="block text-xs">
                  <span className="block text-[#5E574F] mb-1">Client Name &amp; Kampala Area</span>
                  <input
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full rounded-xl border border-[rgba(22,20,18,0.14)] px-3 py-2 text-xs"
                  />
                </label>

                <div>
                  <div className="text-xs font-medium text-[#5E574F] mb-2">
                    Select Payment Rail (Synthetic Sandbox)
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["MTN MoMo", "Airtel Money", "Card"] as PaymentRail[]).map((rail) => (
                      <button
                        key={rail}
                        type="button"
                        onClick={() => setPaymentRail(rail)}
                        className={`p-2 rounded-xl border text-[11px] font-medium flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                          paymentRail === rail
                            ? "border-[#161412] bg-[#FAF7F2] text-[#161412]"
                            : "border-[rgba(22,20,18,0.1)] text-[#5E574F] hover:border-[#161412]/40 hover:bg-[#FAF7F2]/60"
                        }`}
                      >
                        {rail === "MTN MoMo" ? (
                          <MtnMomoIcon size={18} />
                        ) : rail === "Airtel Money" ? (
                          <AirtelMoneyIcon size={18} />
                        ) : (
                          <CardRailIcon size={18} />
                        )}
                        <span>{rail}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm font-bold pt-2">
                  <span>Total Settlement</span>
                  <span className="font-['JetBrains_Mono']">
                    {formatPrice(bagSubtotalUgx, currency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-full bg-[#161412] text-[#C6A35B] font-semibold text-sm hover:bg-[#2B2622] transition-colors cursor-pointer"
                >
                  Complete Simulated Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <CTASection />
    </div>
  );
}
