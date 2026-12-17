import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Tag,
  Trash2,
  Truck,
  Warehouse,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type PosRole = "Buyer Marketplace" | "Cashier Counter" | "Branch Manager";
type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card";
type EscrowStage = "Paid · Held in Escrow" | "Courier In Transit" | "Delivered · 48h Inspect" | "Released to Seller";

interface SkuItem {
  sku: string;
  name: string;
  category: string;
  unitPriceUgx: number;
  compareAtUgx?: number;
  moqQty?: number;
  moqDiscountPct?: number;
  sellerName: string;
  sellerLocation: string;
  rating: string;
  reviews: number;
  image: string;
  stock: number;
  reorderAt: number;
  branch: string;
  isFlashDeal?: boolean;
}

interface BasketItem {
  sku: string;
  qty: number;
}

interface SettlementEntry {
  ref: string;
  rail: PaymentRail;
  accountHint: string;
  itemsSummary: string;
  amountUgx: number;
  timestamp: string;
  status: "MATCHED · VERIFIED";
  escrowStage: EscrowStage;
  isNew?: boolean;
}

const INITIAL_SKUS: SkuItem[] = [
  {
    sku: "SKU-KLA-104",
    name: "Solar Inverter Battery 12V 100Ah Deep-Cycle",
    category: "Power Hardware",
    unitPriceUgx: 420000,
    compareAtUgx: 495000,
    moqQty: 4,
    moqDiscountPct: 10,
    sellerName: "KlaPower Official",
    sellerLocation: "Kampala · Industrial Area",
    rating: "4.9",
    reviews: 84,
    image: "/assets/arch/demos/prod-solar-battery.jpg",
    stock: 7,
    reorderAt: 5,
    branch: "Kampala Central",
    isFlashDeal: true,
  },
  {
    sku: "SKU-KLA-209",
    name: "4G Dual-Band Mesh Wi-Fi Router Pack",
    category: "Networking",
    unitPriceUgx: 185000,
    compareAtUgx: 215000,
    moqQty: 5,
    moqDiscountPct: 10,
    sellerName: "NileTech Store",
    sellerLocation: "Kampala · Kololo",
    rating: "4.8",
    reviews: 61,
    image: "/assets/arch/demos/prod-4g-router.jpg",
    stock: 11,
    reorderAt: 4,
    branch: "Kampala Central",
    isFlashDeal: true,
  },
  {
    sku: "SKU-MKN-202",
    name: "Commercial Roasted Arabica Coffee (2kg Bag)",
    category: "Wholesale Pantry",
    unitPriceUgx: 68000,
    moqQty: 5,
    moqDiscountPct: 10,
    sellerName: "Mt. Elgon Roasters",
    sellerLocation: "Mukono · Wantoni Depot",
    rating: "4.9",
    reviews: 129,
    image: "/assets/arch/demos/prod-coffee-beans.jpg",
    stock: 19,
    reorderAt: 8,
    branch: "Mukono Depot",
  },
  {
    sku: "SKU-KLA-318",
    name: "Handheld USB Laser Barcode Scanner (POS)",
    category: "POS Hardware",
    unitPriceUgx: 145000,
    compareAtUgx: 170000,
    moqQty: 3,
    moqDiscountPct: 10,
    sellerName: "Arch Retail Systems",
    sellerLocation: "Kampala · Nakasero",
    rating: "4.9",
    reviews: 47,
    image: "/assets/arch/demos/prod-barcode-scanner.jpg",
    stock: 6,
    reorderAt: 4,
    branch: "Kampala Central",
  },
  {
    sku: "SKU-KLA-101",
    name: "Thermal Receipt Roll Pack 80mm (10 Rolls)",
    category: "POS Supplies",
    unitPriceUgx: 35000,
    moqQty: 5,
    moqDiscountPct: 10,
    sellerName: "Arch Retail Systems",
    sellerLocation: "Kampala · Nakasero",
    rating: "4.8",
    reviews: 93,
    image: "/assets/arch/demos/prod-receipt-rolls.jpg",
    stock: 28,
    reorderAt: 10,
    branch: "Kampala Central",
  },
  {
    sku: "SKU-MKN-305",
    name: "Protective Nitrile Medical Exam Gloves (100x)",
    category: "Clinic Stock",
    unitPriceUgx: 24000,
    moqQty: 10,
    moqDiscountPct: 10,
    sellerName: "MedCare East Africa",
    sellerLocation: "Mukono · Kira Depot",
    rating: "4.9",
    reviews: 152,
    image: "/assets/arch/demos/prod-exam-gloves.jpg",
    stock: 34,
    reorderAt: 12,
    branch: "Mukono Depot",
  },
];

const INITIAL_LEDGER: SettlementEntry[] = [
  {
    ref: "MOMO-UG-792410",
    rail: "MTN MoMo",
    accountHint: "077x ••• 418",
    itemsSummary: "2× Thermal Receipt Roll Pack",
    amountUgx: 70000,
    timestamp: "09:42 EAT",
    status: "MATCHED · VERIFIED",
    escrowStage: "Delivered · 48h Inspect",
  },
  {
    ref: "AIR-UG-508192",
    rail: "Airtel Money",
    accountHint: "070x ••• 903",
    itemsSummary: "1× 4G Dual-Band Mesh Router",
    amountUgx: 185000,
    timestamp: "09:18 EAT",
    status: "MATCHED · VERIFIED",
    escrowStage: "Paid · Held in Escrow",
  },
  {
    ref: "CARD-UG-319405",
    rail: "Card",
    accountHint: "VISA •••• 4421",
    itemsSummary: "1× Solar Inverter Battery 12V",
    amountUgx: 420000,
    timestamp: "08:51 EAT",
    status: "MATCHED · VERIFIED",
    escrowStage: "Released to Seller",
  },
];

function formatUgx(value: number): string {
  return `UGX ${Math.round(value).toLocaleString("en-US")}`;
}

function defaultAccountForRail(rail: PaymentRail): string {
  if (rail === "MTN MoMo") return "0772 000 184";
  if (rail === "Airtel Money") return "0701 000 429";
  return "4532 •••• •••• 8810";
}

function generateTransactionRef(rail: PaymentRail, sequence: number): string {
  const prefix =
    rail === "MTN MoMo" ? "MOMO-UG" : rail === "Airtel Money" ? "AIR-UG" : "CARD-UG";
  const code = 810000 + ((sequence * 13729) % 189000);
  return `${prefix}-${code}`;
}

export function CommercePosMomoDemo() {
  const [role, setRole] = useState<PosRole>("Buyer Marketplace");
  const [skus, setSkus] = useState<SkuItem[]>(INITIAL_SKUS);
  const [basket, setBasket] = useState<BasketItem[]>([
    { sku: "SKU-KLA-101", qty: 2 },
    { sku: "SKU-MKN-202", qty: 1 },
  ]);
  const [payRail, setPayRail] = useState<PaymentRail>("MTN MoMo");
  const [phoneOrCardInput, setPhoneOrCardInput] = useState<string>("0772 000 184");
  const [ledger, setLedger] = useState<SettlementEntry[]>(INITIAL_LEDGER);
  const [lastTxRef, setLastTxRef] = useState<string | null>(null);
  const [txCounter, setTxCounter] = useState<number>(1);
  const [inputNotice, setInputNotice] = useState<string | null>(null);

  // Two-sided Marketplace filters, Wishlist, Coupon & Seller Listing Form
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [wishlist, setWishlist] = useState<string[]>(["SKU-KLA-104"]);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  // Seller Listing Form state
  const [newProdName, setNewProdName] = useState("");
  const [newProdCat, setNewProdCat] = useState("Power Hardware");
  const [newProdPrice, setNewProdPrice] = useState("95000");

  const skuMap = new Map(skus.map((item) => [item.sku, item]));

  const filteredMarketplaceSkus = useMemo(() => {
    return skus.filter((s) => {
      const catMatch = activeCategory === "All" || s.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const qMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.sellerName.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [skus, activeCategory, searchQuery]);

  const basketRows = basket
    .map((entry) => {
      const product = skuMap.get(entry.sku);
      if (!product) return null;
      const bulkEligible = product.moqQty && entry.qty >= product.moqQty;
      const unitEffective = bulkEligible
        ? Math.round(product.unitPriceUgx * 0.9)
        : product.unitPriceUgx;
      return {
        ...product,
        qty: entry.qty,
        bulkApplied: Boolean(bulkEligible),
        lineTotal: unitEffective * entry.qty,
      };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  const basketRawUgx = basketRows.reduce((sum, item) => sum + item.lineTotal, 0);
  const couponDiscountUgx = couponApplied ? Math.round(basketRawUgx * 0.1) : 0;
  const basketTotalUgx = Math.max(0, basketRawUgx - couponDiscountUgx);
  const basketItemCount = basketRows.reduce((sum, item) => sum + item.qty, 0);

  const escrowedBalanceUgx = ledger
    .filter((e) => e.escrowStage !== "Released to Seller")
    .reduce((s, e) => s + e.amountUgx, 0);
  const availableBalanceUgx = ledger
    .filter((e) => e.escrowStage === "Released to Seller")
    .reduce((s, e) => s + e.amountUgx, 0);
  const lowStockCount = skus.filter((item) => item.stock <= item.reorderAt).length;

  const handleSelectRail = (nextRail: PaymentRail) => {
    setPayRail(nextRail);
    setPhoneOrCardInput(defaultAccountForRail(nextRail));
    setInputNotice(null);
  };

  const handleAddToBasket = (skuCode: string) => {
    const product = skuMap.get(skuCode);
    if (!product || product.stock <= 0) return;
    setInputNotice(null);

    setBasket((prev) => {
      const existing = prev.find((b) => b.sku === skuCode);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((b) => (b.sku === skuCode ? { ...b, qty: b.qty + 1 } : b));
      }
      return [...prev, { sku: skuCode, qty: 1 }];
    });
  };

  const handleAdjustQty = (skuCode: string, delta: number) => {
    const product = skuMap.get(skuCode);
    if (!product) return;

    setBasket((prev) =>
      prev
        .map((item) => {
          if (item.sku !== skuCode) return item;
          const nextQty = Math.min(product.stock, item.qty + delta);
          return { ...item, qty: nextQty };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleRequestPaymentPush = () => {
    if (basketRows.length === 0) return;

    const cleaned = phoneOrCardInput.trim();
    if (cleaned.length < 3) {
      setInputNotice("Enter a synthetic phone prefix (e.g. 077 / 078 / 070) or card suffix.");
      return;
    }

    const ref = generateTransactionRef(payRail, txCounter);
    setTxCounter((c) => c + 1);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const summaryText = basketRows.map((row) => `${row.qty}× ${row.name}`).join(", ");

    setSkus((prev) =>
      prev.map((sku) => {
        const ordered = basket.find((b) => b.sku === sku.sku);
        if (!ordered) return sku;
        return { ...sku, stock: Math.max(0, sku.stock - ordered.qty) };
      })
    );

    const newEntry: SettlementEntry = {
      ref,
      rail: payRail,
      accountHint: cleaned,
      itemsSummary: summaryText,
      amountUgx: basketTotalUgx,
      timestamp: `${hh}:${mm} EAT`,
      status: "MATCHED · VERIFIED",
      escrowStage: "Paid · Held in Escrow",
      isNew: true,
    };

    setLedger((prev) => [newEntry, ...prev]);
    setLastTxRef(ref);
    setBasket([]);
    setCouponApplied(false);
    setInputNotice(null);
  };

  const handleAdvanceEscrow = (ref: string) => {
    const order: EscrowStage[] = [
      "Paid · Held in Escrow",
      "Courier In Transit",
      "Delivered · 48h Inspect",
      "Released to Seller",
    ];
    setLedger((prev) =>
      prev.map((e) => {
        if (e.ref !== ref) return e;
        const idx = order.indexOf(e.escrowStage);
        return { ...e, escrowStage: order[Math.min(order.length - 1, idx + 1)] };
      })
    );
  };

  const handleRestockSku = (skuCode: string) => {
    setSkus((prev) =>
      prev.map((item) =>
        item.sku === skuCode ? { ...item, stock: item.stock + 10 } : item
      )
    );
  };

  const handleSellerPublishProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const createdSku: SkuItem = {
      sku: `SKU-USR-${400 + skus.length}`,
      name: newProdName.trim(),
      category: newProdCat,
      unitPriceUgx: Math.max(5000, Number(newProdPrice) || 75000),
      moqQty: 5,
      moqDiscountPct: 10,
      sellerName: "Verified Partner Store",
      sellerLocation: "Kampala · Seller Center",
      rating: "5.0",
      reviews: 1,
      image: "/assets/arch/demos/prod-4g-router.jpg",
      stock: 15,
      reorderAt: 4,
      branch: "Kampala Central",
    };
    setSkus((prev) => [createdSku, ...prev]);
    setNewProdName("");
  };

  const handleResetDemo = () => {
    setSkus(INITIAL_SKUS);
    setBasket([
      { sku: "SKU-KLA-101", qty: 2 },
      { sku: "SKU-MKN-202", qty: 1 },
    ]);
    setLedger(INITIAL_LEDGER);
    setLastTxRef(null);
    setInputNotice(null);
    setCouponApplied(false);
    setPayRail("MTN MoMo");
    setPhoneOrCardInput("0772 000 184");
  };

  const categories = ["All", "Power Hardware", "Networking", "Wholesale Pantry", "POS Hardware", "POS Supplies", "Clinic Stock"];

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#121317]">
      {/* Architectural Showroom Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-12 md:pb-16 bg-[#121317] text-white border-b border-white/10">
        <img
          src="/assets/arch/demos/commerce-hero.jpg"
          alt="Arch Commerce Multi-Vendor Showroom & POS Operations"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#121317]/94 via-[#121317]/82 to-[#121317]/48"
        />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300 font-['JetBrains_Mono'] mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <Link to="/demos" className="hover:text-white transition-colors">
              Live Demos
            </Link>
            <ChevronRight size={12} className="opacity-50" />
            <span className="text-[#F4A282] font-medium">Commerce, Marketplace &amp; POS</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-[#CD5E33]/50 text-[#F4A282] font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.12em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B54D25]" />
                  TWO-SIDED MARKETPLACE + POS &amp; MOMO ESCROW
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-medium text-slate-200">
                  48h Buyer Protection · Bulk MOQ Tiers
                </span>
              </div>

              <h1 className="arch-display-xl text-white mb-4">
                Multi-Vendor Marketplace, Walk-In POS &amp; Mobile Money Escrow.
              </h1>

              <p className="text-base md:text-[17px] text-slate-200 leading-[1.6] max-w-2xl">
                Built for East African commerce: buyers browse studio-photographed products with verified sellers and bulk discounts, walk-in cashiers check out in seconds, and sellers manage stock &amp; escrow payouts live.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-xs font-medium text-white w-fit shrink-0 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset POS &amp; stock</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Two-Sided Commerce Workspace */}
      <section className="py-8 md:py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-[rgba(18,19,23,0.1)] overflow-hidden shadow-[0_16px_40px_rgba(18,19,23,0.06)]">
          {/* Top Bar with Role Switcher */}
          <div className="bg-[#121317] text-white px-5 md:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Store size={17} className="text-[#CD5E33]" />
              <span className="text-sm font-medium">
                Arch Commerce Platform · Buyer + Cashier + Seller Center
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="POS role switcher">
              {(["Buyer Marketplace", "Cashier Counter", "Branch Manager"] as PosRole[]).map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRole(r)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-all ${
                      active
                        ? "bg-[#B54D25] text-white"
                        : "bg-white/10 text-[#C6CBD5] hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {r === "Buyer Marketplace" ? (
                      <ShoppingBag size={14} />
                    ) : r === "Cashier Counter" ? (
                      <ShoppingCart size={14} />
                    ) : (
                      <Warehouse size={14} />
                    )}
                    <span>{r}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 md:p-8 bg-[#F8F9FC]">
            {(role === "Buyer Marketplace" || role === "Cashier Counter") && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Left Catalog Column */}
                <div className="lg:col-span-7 space-y-5">
                  {role === "Buyer Marketplace" ? (
                    <div className="space-y-4">
                      {/* Marketplace Search + Category Bar */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search solar batteries, routers, sellers, POS gear..."
                            className="w-full rounded-full bg-white border border-[rgba(18,19,23,0.12)] pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#CD5E33]"
                          />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800 shrink-0 self-start">
                          <ShieldCheck size={14} /> Buyer Escrow Protected (48h)
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCategory(cat)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium border cursor-pointer transition-colors ${
                              activeCategory === cat
                                ? "bg-[#121317] text-white border-[#121317]"
                                : "bg-white hover:bg-[#F8F9FC] text-[#45474D] hover:text-[#121317] border-[rgba(18,19,23,0.1)] hover:border-[rgba(18,19,23,0.28)]"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="font-['JetBrains_Mono'] text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#6B7280] mb-1">
                        1. FAST WALK-IN POS TERMINAL
                      </div>
                      <p className="text-sm text-[#45474D]">
                        Tap product cards in Uganda Shillings (UGX) with real-time branch stock locks.
                      </p>
                    </div>
                  )}

                  {/* Photographed Product Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredMarketplaceSkus.map((item) => {
                      const inBasketQty = basket.find((b) => b.sku === item.sku)?.qty || 0;
                      const outOfStock = item.stock <= 0;
                      const isWished = wishlist.includes(item.sku);
                      return (
                        <div
                          key={item.sku}
                          className="group rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
                        >
                          <div>
                            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-x-0 top-0 p-2.5 flex items-center justify-between gap-1 bg-gradient-to-b from-black/45 to-transparent">
                                {item.isFlashDeal ? (
                                  <span className="px-2 py-0.5 rounded-full bg-[#B54D25] text-white font-['JetBrains_Mono'] text-[9.5px] font-bold">
                                    FLASH DEAL · -15%
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full bg-black/65 text-white font-['JetBrains_Mono'] text-[9.5px]">
                                    {item.category}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setWishlist((prev) =>
                                      prev.includes(item.sku)
                                        ? prev.filter((x) => x !== item.sku)
                                        : [...prev, item.sku]
                                    )
                                  }
                                  aria-label={`Favorite ${item.name}`}
                                  className="w-7 h-7 rounded-full bg-white/90 hover:bg-white hover:scale-110 flex items-center justify-center cursor-pointer transition-all"
                                >
                                  <Heart
                                    size={13}
                                    className={isWished ? "text-rose-600 fill-rose-600" : "text-slate-700"}
                                  />
                                </button>
                              </div>
                              <span
                                className={`absolute bottom-2 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                  outOfStock
                                    ? "bg-red-100 text-red-700"
                                    : item.stock <= item.reorderAt
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-white/92 text-[#121317]"
                                }`}
                              >
                                {outOfStock ? "Out of stock" : `${item.stock} in stock`}
                              </span>
                            </div>

                            <div className="p-4">
                              <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                                <span className="inline-flex items-center gap-1 font-semibold text-[#121317]">
                                  <Star size={11} className="text-amber-500 fill-amber-500" />
                                  {item.rating} ({item.reviews})
                                </span>
                                <span className="text-emerald-700 font-medium truncate">
                                  {item.sellerName}
                                </span>
                              </div>
                              <div className="text-sm font-semibold text-[#121317] leading-snug line-clamp-2 min-h-[2.5rem]">
                                {item.name}
                              </div>
                              {item.moqQty && (
                                <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-['JetBrains_Mono'] text-[9.5px]">
                                  <Tag size={10} /> Wholesale {item.moqQty}+ units: -{item.moqDiscountPct}%
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div>
                              <div className="font-['JetBrains_Mono'] text-xs font-bold text-[#121317]">
                                {formatUgx(item.unitPriceUgx)}
                              </div>
                              {item.compareAtUgx && (
                                <div className="font-['JetBrains_Mono'] text-[10px] text-slate-400 line-through">
                                  {formatUgx(item.compareAtUgx)}
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              disabled={outOfStock}
                              onClick={() => handleAddToBasket(item.sku)}
                              className="px-3 py-1.5 rounded-full bg-[#121317] hover:bg-[#B54D25] disabled:opacity-40 text-white text-xs font-semibold transition-colors cursor-pointer"
                            >
                              {inBasketQty > 0 ? `+ Add (${inBasketQty})` : "+ Add to Cart"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Checkout + Escrow Lifecycle Sidebar */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.1)] p-5 md:p-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-[rgba(18,19,23,0.08)] pb-4">
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#B54D25]">
                          2. ACTIVE CART &amp; ESCROW CHECKOUT
                        </div>
                        <h3 className="text-lg font-medium text-[#121317] mt-0.5">
                          {basketItemCount} {basketItemCount === 1 ? "item" : "items"} selected
                        </h3>
                      </div>
                      {basketRows.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setBasket([])}
                          className="text-xs text-[#6B7280] hover:text-red-600 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={13} /> Clear
                        </button>
                      )}
                    </div>

                    {basketRows.length === 0 ? (
                      <div className="py-6 text-center text-sm text-[#6B7280]">
                        Basket is empty. Click any photographed product on the left to add items.
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                        {basketRows.map((row) => (
                          <div
                            key={row.sku}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.06)] p-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={row.image}
                                alt={row.name}
                                className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-200"
                              />
                              <div className="min-w-0">
                                <div className="text-xs font-medium text-[#121317] truncate">
                                  {row.name}
                                </div>
                                <div className="font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
                                  {row.bulkApplied ? "Bulk -10% applied" : `${formatUgx(row.unitPriceUgx)} × ${row.qty}`} ={" "}
                                  <strong className="text-[#121317]">{formatUgx(row.lineTotal)}</strong>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleAdjustQty(row.sku, -1)}
                                className="w-7 h-7 rounded-full bg-white hover:bg-[#121317] hover:text-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-5 text-center font-['JetBrains_Mono'] text-xs font-medium">
                                {row.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleAdjustQty(row.sku, 1)}
                                className="w-7 h-7 rounded-full bg-white hover:bg-[#121317] hover:text-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Promo Coupon Box */}
                    <div className="flex gap-2">
                      <input
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Promo code (try ARCH10)"
                        className="flex-1 rounded-xl border border-[rgba(18,19,23,0.12)] px-3 py-2 text-xs font-['JetBrains_Mono']"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (couponInput.trim().toUpperCase() === "ARCH10") {
                            setCouponApplied(true);
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-[#B54D25] text-white text-xs font-medium cursor-pointer transition-colors"
                      >
                        {couponApplied ? "-10% Applied" : "Apply"}
                      </button>
                    </div>

                    {/* Payment Rail Selector */}
                    <div className="space-y-3 pt-2 border-t border-[rgba(18,19,23,0.08)]">
                      <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
                        3. EXPRESS PAYMENT RAIL
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(["MTN MoMo", "Airtel Money", "Card"] as PaymentRail[]).map((rail) => {
                          const selected = payRail === rail;
                          return (
                            <button
                              key={rail}
                              type="button"
                              onClick={() => handleSelectRail(rail)}
                              className={`px-2 py-2.5 rounded-xl text-[11px] font-medium border flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                                selected
                                  ? "bg-[#121317] text-white border-[#121317]"
                                  : "bg-[#F8F9FC] hover:bg-white text-[#45474D] hover:text-[#121317] border-[rgba(18,19,23,0.08)] hover:border-[rgba(18,19,23,0.26)]"
                              }`}
                            >
                              {rail === "MTN MoMo" ? (
                                <MtnMomoIcon size={15} />
                              ) : rail === "Airtel Money" ? (
                                <AirtelMoneyIcon size={15} />
                              ) : (
                                <CardRailIcon size={15} />
                              )}
                              <span>{rail}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#6B7280]">
                          SYNTHETIC {payRail.toUpperCase()} ACCOUNT
                        </label>
                        <div className="flex items-center gap-2 rounded-xl border border-[rgba(18,19,23,0.12)] bg-[#F8F9FC] px-3 py-2">
                          {payRail === "Card" ? (
                            <CreditCard size={14} className="text-[#6B7280]" />
                          ) : (
                            <Smartphone size={14} className="text-[#6B7280]" />
                          )}
                          <input
                            type="text"
                            value={phoneOrCardInput}
                            onChange={(e) => setPhoneOrCardInput(e.target.value)}
                            className="w-full bg-transparent text-xs font-['JetBrains_Mono'] text-[#121317] focus:outline-none"
                          />
                        </div>
                        {inputNotice && (
                          <div className="text-[11px] text-[#B54D25]">{inputNotice}</div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[rgba(18,19,23,0.08)] space-y-3">
                      {couponDiscountUgx > 0 && (
                        <div className="flex items-center justify-between text-xs text-emerald-700 font-medium">
                          <span>Coupon (ARCH10)</span>
                          <span className="font-['JetBrains_Mono']">-{formatUgx(couponDiscountUgx)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#45474D]">Total Settlement Due</span>
                        <span className="text-2xl font-semibold text-[#121317] tracking-tight">
                          {formatUgx(basketTotalUgx)}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={basketRows.length === 0}
                        onClick={handleRequestPaymentPush}
                        className="w-full py-3.5 rounded-full bg-[#B54D25] hover:bg-[#B54D25] disabled:opacity-40 text-white text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Receipt size={15} />
                        <span>Trigger {payRail} Push &amp; Escrow Order</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Escrow Lifecycle Tracker */}
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#121317] font-semibold">
                        LIVE ESCROW TRACKER (CLICK TO ADVANCE)
                      </span>
                      {lastTxRef && (
                        <span className="text-[11px] font-semibold text-emerald-700">
                          New: {lastTxRef}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2">
                      {ledger.slice(0, 3).map((entry) => (
                        <div
                          key={entry.ref}
                          className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-3 text-xs flex flex-wrap items-center justify-between gap-2"
                        >
                          <div>
                            <div className="font-['JetBrains_Mono'] font-semibold text-[#121317]">
                              {entry.ref} · {formatUgx(entry.amountUgx)}
                            </div>
                            <div className="text-[11px] text-[#6B7280]">{entry.itemsSummary}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAdvanceEscrow(entry.ref)}
                            className={`px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10px] font-semibold hover:opacity-85 cursor-pointer transition-opacity ${
                              entry.escrowStage === "Released to Seller"
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            <Truck size={10} className="inline mr-1" />
                            {entry.escrowStage}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {role === "Branch Manager" && (
              <div className="space-y-6">
                {/* Two-Sided Seller Wallet KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-emerald-700">
                      AVAILABLE SELLER BALANCE
                    </div>
                    <div className="text-xl font-semibold text-[#121317] mt-1">
                      {formatUgx(availableBalanceUgx)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-amber-700">
                      HELD IN BUYER ESCROW
                    </div>
                    <div className="text-xl font-semibold text-[#121317] mt-1">
                      {formatUgx(escrowedBalanceUgx)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-[#6B7280]">
                      SETTLED TX COUNT
                    </div>
                    <div className="text-xl font-semibold text-[#121317] mt-1">
                      {ledger.length} verified
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5">
                    <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-wider text-[#6B7280]">
                      LOW-STOCK ALERTS
                    </div>
                    <div className={`text-xl font-semibold mt-1 ${lowStockCount > 0 ? "text-[#B54D25]" : "text-emerald-700"}`}>
                      {lowStockCount} SKUs
                    </div>
                  </div>
                </div>

                {/* Seller Publish Product Form */}
                <form
                  onSubmit={handleSellerPublishProduct}
                  className="rounded-2xl bg-white border border-[rgba(18,19,23,0.1)] p-5 flex flex-col md:flex-row md:items-end gap-3"
                >
                  <div className="flex-1">
                    <label className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#6B7280] mb-1">
                      + LIST NEW MARKETPLACE PRODUCT (PUBLISHES LIVE)
                    </label>
                    <input
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="e.g. Dual-Band Fiber ONT Modem"
                      className="w-full rounded-xl border border-[rgba(18,19,23,0.14)] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#6B7280] mb-1">
                      Category
                    </label>
                    <select
                      value={newProdCat}
                      onChange={(e) => setNewProdCat(e.target.value)}
                      className="rounded-xl border border-[rgba(18,19,23,0.14)] px-3 py-2 text-xs"
                    >
                      {categories.filter((c) => c !== "All").map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#6B7280] mb-1">
                      UGX Price
                    </label>
                    <input
                      type="number"
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      className="w-28 rounded-xl border border-[rgba(18,19,23,0.14)] px-3 py-2 text-xs font-['JetBrains_Mono']"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#121317] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#B54D25] cursor-pointer transition-colors"
                  >
                    <Sparkles size={13} /> Publish SKU
                  </button>
                </form>

                {/* Stock Audit: Stacked Cards on Mobile (<768px) + Clean Hairline Table on md:+ */}
                <div className="md:hidden space-y-2.5">
                  {skus.map((item) => {
                    const lowStock = item.stock <= item.reorderAt;
                    return (
                      <div
                        key={item.sku}
                        className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-3.5 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-[#121317] truncate">{item.name}</div>
                              <div className="text-xs text-[#4B5563] truncate">{item.sellerName}</div>
                            </div>
                          </div>
                          <span
                            className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              lowStock
                                ? "bg-amber-50 text-amber-800 border border-amber-200"
                                : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            }`}
                          >
                            {lowStock ? "Low" : "Healthy"}
                          </span>
                        </div>
                        <div className="pt-2.5 border-t border-[rgba(18,19,23,0.06)] flex items-center justify-between gap-2">
                          <div className="font-['JetBrains_Mono'] text-xs tabular-nums text-[#121317]">
                            <span className="font-semibold">{formatUgx(item.unitPriceUgx)}</span>
                            <span className="text-[#4B5563]"> · {item.stock.toLocaleString()} units</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRestockSku(item.sku)}
                            className="min-h-[44px] px-4 py-2 rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.97] text-white text-xs font-medium cursor-pointer transition-all"
                          >
                            +10 units
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div tabIndex={0} className="hidden md:block rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[rgba(18,19,23,0.09)] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.1em] text-[#4B5563]">
                        <th className="py-3.5 px-4 font-medium">Product</th>
                        <th className="py-3.5 px-4 font-medium">Seller</th>
                        <th className="py-3.5 px-4 font-medium">Status</th>
                        <th className="py-3.5 px-4 text-right font-medium">Stock</th>
                        <th className="py-3.5 px-4 text-right font-medium">Unit Price</th>
                        <th className="py-3.5 px-4 text-right font-medium">Restock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(18,19,23,0.06)] text-sm">
                      {skus.map((item) => {
                        const lowStock = item.stock <= item.reorderAt;
                        return (
                          <tr key={item.sku} className="hover:bg-[#F8F9FC]/70 transition-colors">
                            <td className="py-3 px-4 flex items-center gap-3 font-medium text-[#121317]">
                              <img src={item.image} alt={item.name} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                              <span>{item.name}</span>
                            </td>
                            <td className="py-3 px-4 text-xs text-[#4B5563]">{item.sellerName}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                                  lowStock
                                    ? "bg-amber-50 text-amber-800 border border-amber-200"
                                    : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                }`}
                              >
                                {lowStock ? "Low" : "Healthy"}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right font-['JetBrains_Mono'] text-xs tabular-nums text-[#121317]">
                              {item.stock.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-right font-['JetBrains_Mono'] text-xs tabular-nums font-semibold text-[#121317]">
                              {formatUgx(item.unitPriceUgx)}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleRestockSku(item.sku)}
                                className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#121317] hover:bg-[#B54D25] active:scale-[0.97] text-white text-xs font-medium cursor-pointer transition-all"
                              >
                                +10 units
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Settlement Audit Log */}
                <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-5 space-y-2.5">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <PackageCheck size={16} className="text-emerald-700" />
                    <span>Auto-Matched Payment &amp; Escrow Settlement Log</span>
                  </div>
                  {ledger.map((entry) => (
                    <div key={entry.ref} className="flex flex-wrap items-center justify-between gap-2 text-xs p-3 rounded-xl bg-[#F8F9FC]">
                      <span className="font-['JetBrains_Mono'] font-semibold">
                        {entry.ref} · {entry.rail}
                      </span>
                      <span className="text-[#45474D]">{entry.itemsSummary}</span>
                      <span className="font-['JetBrains_Mono'] font-bold">{formatUgx(entry.amountUgx)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
