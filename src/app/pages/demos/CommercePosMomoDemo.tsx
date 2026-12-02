import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Minus,
  PackageCheck,
  Plus,
  Receipt,
  RotateCcw,
  ShoppingCart,
  Smartphone,
  Store,
  Trash2,
  Warehouse,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type PosRole = "Cashier Counter" | "Branch Manager";
type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card";

interface SkuItem {
  sku: string;
  name: string;
  category: string;
  unitPriceUgx: number;
  stock: number;
  reorderAt: number;
  branch: string;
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
  isNew?: boolean;
}

const INITIAL_SKUS: SkuItem[] = [
  {
    sku: "SKU-KLA-101",
    name: "Thermal Receipt Roll Pack (10x)",
    category: "POS Supplies",
    unitPriceUgx: 35000,
    stock: 28,
    reorderAt: 10,
    branch: "Kampala Central",
  },
  {
    sku: "SKU-KLA-104",
    name: "Solar Inverter Battery 12V 100Ah",
    category: "Power Hardware",
    unitPriceUgx: 420000,
    stock: 7,
    reorderAt: 5,
    branch: "Kampala Central",
  },
  {
    sku: "SKU-MKN-202",
    name: "Commercial Coffee Beans (2kg Bag)",
    category: "Wholesale Pantry",
    unitPriceUgx: 68000,
    stock: 19,
    reorderAt: 8,
    branch: "Mukono Depot",
  },
  {
    sku: "SKU-KLA-209",
    name: "4G Dual-SIM Office Router",
    category: "Networking",
    unitPriceUgx: 185000,
    stock: 11,
    reorderAt: 4,
    branch: "Kampala Central",
  },
  {
    sku: "SKU-MKN-305",
    name: "Medical Exam Gloves (Box of 100)",
    category: "Clinic Stock",
    unitPriceUgx: 24000,
    stock: 34,
    reorderAt: 12,
    branch: "Mukono Depot",
  },
  {
    sku: "SKU-KLA-318",
    name: "Barcode Handheld USB Scanner",
    category: "POS Hardware",
    unitPriceUgx: 145000,
    stock: 6,
    reorderAt: 4,
    branch: "Kampala Central",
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
  },
  {
    ref: "AIR-UG-508192",
    rail: "Airtel Money",
    accountHint: "070x ••• 903",
    itemsSummary: "1× 4G Dual-SIM Office Router",
    amountUgx: 185000,
    timestamp: "09:18 EAT",
    status: "MATCHED · VERIFIED",
  },
  {
    ref: "CARD-UG-319405",
    rail: "Card",
    accountHint: "VISA •••• 4421",
    itemsSummary: "1× Solar Inverter Battery 12V",
    amountUgx: 420000,
    timestamp: "08:51 EAT",
    status: "MATCHED · VERIFIED",
  },
];

function formatUgx(value: number): string {
  return `UGX ${value.toLocaleString("en-US")}`;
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
  const reduceMotion = useReducedMotion();

  const [role, setRole] = useState<PosRole>("Cashier Counter");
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

  const skuMap = new Map(skus.map((item) => [item.sku, item]));

  const basketRows = basket
    .map((entry) => {
      const product = skuMap.get(entry.sku);
      if (!product) return null;
      return {
        ...product,
        qty: entry.qty,
        lineTotal: product.unitPriceUgx * entry.qty,
      };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  const basketTotalUgx = basketRows.reduce((sum, item) => sum + item.lineTotal, 0);
  const basketItemCount = basketRows.reduce((sum, item) => sum + item.qty, 0);

  const totalInventoryValuationUgx = skus.reduce(
    (sum, item) => sum + item.unitPriceUgx * item.stock,
    0
  );
  const lowStockCount = skus.filter((item) => item.stock <= item.reorderAt).length;
  const totalSettledUgx = ledger.reduce((sum, entry) => sum + entry.amountUgx, 0);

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

    const summary =
      basketRows.length === 1
        ? `${basketRows[0].qty}× ${basketRows[0].name}`
        : `${basketItemCount} items (${basketRows[0].name} +${basketRows.length - 1})`;

    const maskedAccount =
      payRail === "Card"
        ? `CARD •••• ${cleaned.slice(-4)}`
        : `${cleaned.slice(0, 3)}x ••• ${cleaned.slice(-3)}`;

    const newEntry: SettlementEntry = {
      ref,
      rail: payRail,
      accountHint: maskedAccount,
      itemsSummary: summary,
      amountUgx: basketTotalUgx,
      timestamp: `${hh}:${mm} EAT`,
      status: "MATCHED · VERIFIED",
      isNew: true,
    };

    // Deduct sold quantities from live stock state
    setSkus((prev) =>
      prev.map((item) => {
        const sold = basket.find((b) => b.sku === item.sku);
        if (!sold) return item;
        return { ...item, stock: Math.max(0, item.stock - sold.qty) };
      })
    );

    setLedger((prev) => [
      newEntry,
      ...prev.map((entry) => ({ ...entry, isNew: false })),
    ]);
    setLastTxRef(ref);
    setBasket([]);
    setInputNotice(null);
  };

  const handleRestockSku = (skuCode: string) => {
    setSkus((prev) =>
      prev.map((item) =>
        item.sku === skuCode ? { ...item, stock: item.stock + 10 } : item
      )
    );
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
    setPayRail("MTN MoMo");
    setPhoneOrCardInput("0772 000 184");
  };

  return (
    <div className="min-h-screen bg-white text-[#121317]">
      {/* Header & Breadcrumb */}
      <section className="relative overflow-hidden pt-28 md:pt-32 pb-8 md:pb-12">
        <HeroAtmosphere variant="web" />
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-6"
        >
          <Link to="/" className="hover:text-[#121317] transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <Link to="/demos" className="hover:text-[#121317] transition-colors">
            Live Demos
          </Link>
          <ChevronRight size={12} className="opacity-50" />
          <span className="text-[#121317] font-medium">Retail POS &amp; MoMo</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121317] text-white font-['JetBrains_Mono'] text-[11px] font-medium uppercase tracking-[0.12em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CD5E33]" />
                COMMERCE &amp; MOBILE MONEY SANDBOX
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-xs font-medium text-[#45474D]">
                UGX Currency · Kampala &amp; Mukono Retail Flow
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[48px] font-[450] tracking-[-0.03em] leading-[1.08] text-[#121317] mb-4">
              Retail POS, Stock Audit &amp; MoMo Settlement
            </h1>

            <p className="text-base md:text-[17px] text-[#45474D] leading-[1.6] max-w-2xl">
              Simulate a Ugandan retail checkout terminal: tap SKUs in UGX to build a basket,
              trigger a synthetic MTN MoMo, Airtel Money, or Card push request, and watch stock
              levels and the auto-matched settlement ledger update live.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] w-fit shrink-0"
          >
            <RotateCcw size={14} />
            <span>Reset POS &amp; stock</span>
          </button>
        </div>
        </div>
      </section>

      {/* Main POS & Stock Workspace */}
      <section className="py-4 md:py-8 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.1)] overflow-hidden shadow-[0_16px_40px_rgba(18,19,23,0.05)]">
          {/* Top Bar with Role Switcher */}
          <div className="bg-[#121317] text-white px-5 md:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Store size={17} className="text-[#CD5E33]" />
              <span className="text-sm font-medium">
                Arch Commerce Terminal · Synthetic Branch Sandbox
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="POS role switcher">
              {(["Cashier Counter", "Branch Manager"] as PosRole[]).map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRole(r)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border active:scale-[0.98] transition-all ${
                      active
                        ? "bg-[#CD5E33] border-[#CD5E33] text-white shadow-sm"
                        : "bg-white/10 hover:bg-white/15 border-white/15 text-[#F8F9FC]"
                    }`}
                  >
                    {r === "Cashier Counter" ? (
                      <ShoppingCart size={13} className="shrink-0" />
                    ) : (
                      <Warehouse size={13} className="shrink-0" />
                    )}
                    <span>{r}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 md:p-7 space-y-6">
            <AnimatePresence mode="wait">
              {role === "Cashier Counter" ? (
                <motion.div
                  key="cashier-counter"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  {/* Clickable UGX SKU Grid */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
                          1. TAP PRODUCT SKUS TO ADD TO BASKET
                        </div>
                        <p className="text-xs text-[#45474D] mt-0.5">
                          Synthetic catalog priced in Uganda Shillings (UGX) with live stock locks.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {skus.map((item) => {
                        const inBasket = basket.find((b) => b.sku === item.sku)?.qty ?? 0;
                        const outOfStock = item.stock <= 0 || inBasket >= item.stock;
                        return (
                          <button
                            key={item.sku}
                            type="button"
                            disabled={outOfStock}
                            onClick={() => handleAddToBasket(item.sku)}
                            className={`text-left rounded-2xl bg-white border p-4 transition-all ${
                              outOfStock
                                ? "opacity-60 cursor-not-allowed border-[rgba(18,19,23,0.06)]"
                                : "border-[rgba(18,19,23,0.09)] hover:border-[#CD5E33] hover:shadow-sm"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                                {item.sku}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                                  item.stock <= item.reorderAt
                                    ? "bg-[#FAF6F3] text-[#B54D25] border border-[rgba(205,94,51,0.25)]"
                                    : "bg-[#F8F9FC] text-[#45474D]"
                                }`}
                              >
                                {item.stock} in stock
                              </span>
                            </div>

                            <div className="text-sm font-medium text-[#121317] mb-1">
                              {item.name}
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-[rgba(18,19,23,0.06)] mt-2">
                              <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                                {formatUgx(item.unitPriceUgx)}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#CD5E33]">
                                <Plus size={13} />
                                <span>{inBasket > 0 ? `Add (${inBasket})` : "Add"}</span>
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Basket & Payment Push Terminal */}
                  <div className="lg:col-span-5 rounded-3xl bg-white border border-[rgba(18,19,23,0.1)] p-5 md:p-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-[rgba(18,19,23,0.08)] pb-3.5">
                      <div>
                        <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33]">
                          2. ACTIVE BASKET &amp; PUSH CHECKOUT
                        </div>
                        <h2 className="text-lg font-medium text-[#121317]">
                          {basketItemCount} {basketItemCount === 1 ? "item" : "items"} selected
                        </h2>
                      </div>

                      {basketRows.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setBasket([])}
                          className="text-xs text-[#6B7280] hover:text-[#B54D25] inline-flex items-center gap-1"
                        >
                          <Trash2 size={13} />
                          <span>Clear</span>
                        </button>
                      )}
                    </div>

                    {/* Basket Lines */}
                    {basketRows.length === 0 ? (
                      <div className="rounded-2xl bg-[#F8F9FC] border border-dashed border-[rgba(18,19,23,0.16)] p-5 text-center text-xs text-[#6B7280]">
                        Basket is empty. Tap any SKU on the left to ring up a sale.
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                        {basketRows.map((row) => (
                          <div
                            key={row.sku}
                            className="rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[#121317] truncate">
                                {row.name}
                              </div>
                              <div className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                                {formatUgx(row.unitPriceUgx)} × {row.qty} ={" "}
                                <strong className="text-[#121317]">
                                  {formatUgx(row.lineTotal)}
                                </strong>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${row.name}`}
                                onClick={() => handleAdjustQty(row.sku, -1)}
                                className="w-7 h-7 rounded-lg bg-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center hover:bg-[#EFF2F7]"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-5 text-center font-['JetBrains_Mono'] text-xs">
                                {row.qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${row.name}`}
                                disabled={row.qty >= row.stock}
                                onClick={() => handleAdjustQty(row.sku, 1)}
                                className="w-7 h-7 rounded-lg bg-white border border-[rgba(18,19,23,0.12)] flex items-center justify-center hover:bg-[#EFF2F7] disabled:opacity-40"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Payment Rail Selector */}
                    <div className="space-y-3 pt-2 border-t border-[rgba(18,19,23,0.08)]">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                        3. SELECT PAYMENT RAIL
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(["MTN MoMo", "Airtel Money", "Card"] as PaymentRail[]).map((rail) => {
                          const active = payRail === rail;
                          const RailIcon =
                            rail === "MTN MoMo"
                              ? MtnMomoIcon
                              : rail === "Airtel Money"
                              ? AirtelMoneyIcon
                              : CardRailIcon;
                          return (
                            <button
                              key={rail}
                              type="button"
                              onClick={() => handleSelectRail(rail)}
                              className={`py-2 px-2.5 rounded-xl text-xs font-medium border transition-all inline-flex items-center justify-center gap-1.5 ${
                                active
                                  ? "bg-[#121317] text-white border-[#121317]"
                                  : "bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#45474D] border-[rgba(18,19,23,0.09)]"
                              }`}
                            >
                              <RailIcon size={16} />
                              <span className="truncate">{rail}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Synthetic Phone Prefix / Card Input */}
                      <div>
                        <label
                          htmlFor="synthetic-payer-input"
                          className="block font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280] mb-1.5"
                        >
                          {payRail === "Card"
                            ? "SYNTHETIC CARD MASK (DEMO)"
                            : `SYNTHETIC ${payRail.toUpperCase()} PHONE PREFIX`}
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]">
                            {payRail === "Card" ? (
                              <CreditCard size={15} />
                            ) : (
                              <Smartphone size={15} />
                            )}
                          </span>
                          <input
                            id="synthetic-payer-input"
                            type="text"
                            value={phoneOrCardInput}
                            onChange={(e) => setPhoneOrCardInput(e.target.value)}
                            placeholder={
                              payRail === "MTN MoMo"
                                ? "077x / 078x synthetic number"
                                : payRail === "Airtel Money"
                                ? "070x / 075x synthetic number"
                                : "4532 •••• •••• 8810"
                            }
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] focus:border-[#CD5E33] focus:outline-none font-['JetBrains_Mono'] text-xs text-[#121317]"
                          />
                        </div>

                        {payRail !== "Card" && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {(payRail === "MTN MoMo"
                              ? ["0772 000 184", "0784 000 310"]
                              : ["0701 000 429", "0752 000 612"]
                            ).map((preset) => (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => setPhoneOrCardInput(preset)}
                                className="px-2 py-0.5 rounded-md bg-[#F8F9FC] hover:bg-[#EFF2F7] border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10px] text-[#45474D]"
                              >
                                {preset}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {inputNotice && (
                      <div className="rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.3)] px-3 py-2 text-xs text-[#B54D25]">
                        {inputNotice}
                      </div>
                    )}

                    {/* Total & Request Payment Push CTA */}
                    <div className="pt-3 border-t border-[rgba(18,19,23,0.08)] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#45474D]">Total Due</span>
                        <span className="text-2xl font-semibold text-[#121317] font-['JetBrains_Mono']">
                          {formatUgx(basketTotalUgx)}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={basketRows.length === 0}
                        onClick={handleRequestPaymentPush}
                        className="w-full py-3.5 px-5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] disabled:bg-[#CDD4DC] disabled:cursor-not-allowed text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>Request Payment Push</span>
                        <ArrowRight size={15} />
                      </button>

                      {lastTxRef && (
                        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-medium">
                              Verified ref <span className="font-['JetBrains_Mono']">{lastTxRef}</span>
                            </div>
                            <div className="text-emerald-700 mt-0.5">
                              Added live to the auto-matched settlement ledger below and deducted
                              from branch stock.
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="branch-manager"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  {/* Branch Manager Audit KPIs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        LIVE STOCK VALUATION
                      </div>
                      <div className="text-2xl font-medium text-[#121317] mt-1 font-['JetBrains_Mono']">
                        {formatUgx(totalInventoryValuationUgx)}
                      </div>
                      <div className="text-xs text-[#45474D] mt-0.5">
                        Across Kampala Central &amp; Mukono Depot
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        REORDER ALERTS
                      </div>
                      <div className="text-2xl font-medium text-[#CD5E33] mt-1">
                        {lowStockCount} {lowStockCount === 1 ? "SKU" : "SKUs"}
                      </div>
                      <div className="text-xs text-[#45474D] mt-0.5">
                        At or below threshold after live sales
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] p-4">
                      <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
                        RECONCILED TILL VOLUME
                      </div>
                      <div className="text-2xl font-medium text-[#121317] mt-1 font-['JetBrains_Mono']">
                        {formatUgx(totalSettledUgx)}
                      </div>
                      <div className="text-xs text-[#45474D] mt-0.5">
                        {ledger.length} auto-matched transactions today
                      </div>
                    </div>
                  </div>

                  {/* Stock Audit Table */}
                  <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.08)] overflow-hidden">
                    <div className="px-5 py-4 border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-medium text-[#121317]">
                          Branch Manager Stock Audit
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          Sales completed on the Cashier Counter update stock counts here in real
                          time.
                        </p>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#CD5E33]">
                        AUDIT VIEW · MANAGER PERMISSION
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[720px]">
                        <thead>
                          <tr className="bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                            <th className="py-3 px-4">SKU &amp; Product</th>
                            <th className="py-3 px-3">Branch</th>
                            <th className="py-3 px-3">Unit Price</th>
                            <th className="py-3 px-3">Remaining Stock</th>
                            <th className="py-3 px-3">Audit Status</th>
                            <th className="py-3 px-4">Quick Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[rgba(18,19,23,0.06)] text-sm">
                          {skus.map((item) => {
                            const low = item.stock <= item.reorderAt;
                            return (
                              <tr key={item.sku} className="hover:bg-[#F8F9FC]/70">
                                <td className="py-3.5 px-4">
                                  <div className="font-medium text-[#121317]">{item.name}</div>
                                  <div className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
                                    {item.sku} · {item.category}
                                  </div>
                                </td>
                                <td className="py-3 px-3 text-xs text-[#45474D]">{item.branch}</td>
                                <td className="py-3 px-3 font-['JetBrains_Mono'] text-xs text-[#121317]">
                                  {formatUgx(item.unitPriceUgx)}
                                </td>
                                <td className="py-3 px-3 font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                                  {item.stock} units
                                </td>
                                <td className="py-3 px-3">
                                  {low ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF6F3] border border-[rgba(205,94,51,0.28)] text-[#B54D25] text-[11px] font-medium">
                                      <AlertTriangle size={11} />
                                      <span>Low (≤ {item.reorderAt})</span>
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-medium">
                                      <PackageCheck size={11} />
                                      <span>Healthy</span>
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 px-4">
                                  <button
                                    type="button"
                                    onClick={() => handleRestockSku(item.sku)}
                                    className="px-3 py-1.5 rounded-full bg-[#F8F9FC] hover:bg-[#121317] hover:text-white border border-[rgba(18,19,23,0.1)] text-xs font-medium text-[#121317] transition-colors"
                                  >
                                    +10 Restock
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Auto-Matched Settlement Ledger (Live across both roles) */}
            <div className="rounded-2xl bg-white border border-[rgba(18,19,23,0.1)] overflow-hidden">
              <div className="px-5 py-4 border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Receipt size={16} className="text-[#CD5E33]" />
                  <div>
                    <h3 className="text-base font-medium text-[#121317]">
                      Auto-Matched Settlement Ledger
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      Every Mobile Money or Card push is automatically matched to its POS order
                      reference.
                    </p>
                  </div>
                </div>
                <span className="font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
                  Total Settled: <strong className="text-[#121317]">{formatUgx(totalSettledUgx)}</strong>
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                      <th className="py-3 px-4">Transaction Ref</th>
                      <th className="py-3 px-3">Payment Rail</th>
                      <th className="py-3 px-3">Payer Hint</th>
                      <th className="py-3 px-3">Order Summary</th>
                      <th className="py-3 px-3">Amount (UGX)</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(18,19,23,0.06)] text-xs sm:text-sm">
                    {ledger.map((row) => (
                      <tr
                        key={row.ref}
                        className={row.isNew ? "bg-emerald-50/60" : "hover:bg-[#F8F9FC]/60"}
                      >
                        <td className="py-3 px-4 font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                          {row.ref}
                          <div className="text-[10.5px] font-normal text-[#6B7280]">
                            {row.timestamp}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2.5 py-1 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] text-[11px] font-medium text-[#121317]">
                            {row.rail}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-['JetBrains_Mono'] text-xs text-[#45474D]">
                          {row.accountHint}
                        </td>
                        <td className="py-3 px-3 text-xs text-[#45474D]">{row.itemsSummary}</td>
                        <td className="py-3 px-3 font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                          {formatUgx(row.amountUgx)}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-['JetBrains_Mono'] text-[10px] font-medium text-emerald-700">
                            <CheckCircle2 size={11} />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scoping CTA Card */}
      <section className="py-8 md:py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.22)] p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#B54D25] mb-2">
              CUSTOM POS &amp; MOBILE MONEY ARCHITECTURE · 2–4 WEEKS
            </div>
            <h2 className="text-2xl sm:text-3xl font-[450] tracking-[-0.02em] text-[#121317] mb-3">
              Ready to unify branch inventory and Mobile Money reconciliation?
            </h2>
            <p className="text-sm sm:text-base text-[#45474D] leading-relaxed">
              Engineered in Kampala &amp; Mukono with 3 years of experience. Milestone billing via
              MTN MoMo, Airtel Money, or Card — with 100% Source Code &amp; Design ownership
              transferred on full payment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact?service=Software%20%26%20Data%20Systems"
              className="px-6 py-3.5 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Scope POS &amp; MoMo System</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/services/software-development/pos-inventory"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F8F9FC] border border-[rgba(18,19,23,0.14)] text-[#121317] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>POS &amp; Inventory Specs</span>
              <ArrowUpRight size={14} className="text-[#CD5E33]" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
