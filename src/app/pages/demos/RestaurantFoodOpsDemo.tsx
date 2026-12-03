import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  Bike,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Utensils,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import { HeroAtmosphere } from "../../components/shared/HeroAtmosphere";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type RestoRole = "Customer Ordering" | "Kitchen Display (KDS)" | "Rider & Owner P&L";
type FulfilmentMode = "Dine-In QR Table" | "Counter Pickup" | "Kampala Delivery";
type MenuCategory = "All" | "Wood-Fired Grills" | "Local Classics" | "Fresh Juices & Sides";
type TicketStatus = "Queued" | "Firing" | "Ready for Rider" | "Handed Off";

interface Dish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  priceUgx: number;
  foodCostUgx: number;
  prepMins: number;
  desc: string;
}

interface CartEntry {
  dishId: string;
  spice: string;
  qty: number;
}

interface KdsTicket {
  id: string;
  channel: FulfilmentMode;
  destination: string;
  itemsSummary: string;
  totalUgx: number;
  foodCostUgx: number;
  status: TicketStatus;
  elapsed: string;
  rider?: string;
}

const MENU: Dish[] = [
  {
    id: "st-1",
    name: "Wood-Fired Luwombo Platter",
    category: "Local Classics",
    priceUgx: 42000,
    foodCostUgx: 17500,
    prepMins: 14,
    desc: "Slow-steamed beef & groundnut luwombo in banana leaf with matooke & greens.",
  },
  {
    id: "st-2",
    name: "Charcoal Peri-Peri Lake Tilapia",
    category: "Wood-Fired Grills",
    priceUgx: 48000,
    foodCostUgx: 20500,
    prepMins: 16,
    desc: "Whole butterflied tilapia finished over acacia embers with crispy cassava fries.",
  },
  {
    id: "st-3",
    name: "Kampala Nyama Choma Skewers",
    category: "Wood-Fired Grills",
    priceUgx: 36000,
    foodCostUgx: 15000,
    prepMins: 11,
    desc: "Chargrilled marinated beef sirloin skewers with kachumbari & garlic flatbread.",
  },
  {
    id: "st-4",
    name: "Royal Pilau & Roasted Chicken",
    category: "Local Classics",
    priceUgx: 34000,
    foodCostUgx: 14000,
    prepMins: 12,
    desc: "Whole-spice cardamom Swahili pilau paired with slow-glazed farm chicken.",
  },
  {
    id: "st-5",
    name: "Passion, Ginger & Mint Cold Press",
    category: "Fresh Juices & Sides",
    priceUgx: 14000,
    foodCostUgx: 4500,
    prepMins: 3,
    desc: "Zero-sugar 500ml pressed Mukono passion fruit with fresh highland ginger.",
  },
  {
    id: "st-6",
    name: "Spiced Gonja & Chapati Duo",
    category: "Fresh Juices & Sides",
    priceUgx: 12000,
    foodCostUgx: 3800,
    prepMins: 5,
    desc: "Caramelised sweet plantain ribbons with layered house chapati.",
  },
];

const INITIAL_TICKETS: KdsTicket[] = [
  {
    id: "#ST-409",
    channel: "Kampala Delivery",
    destination: "Kololo · Acacia Ave",
    itemsSummary: "1× Wood-Fired Luwombo Platter, 2× Passion Press",
    totalUgx: 70000,
    foodCostUgx: 26500,
    status: "Firing",
    elapsed: "07:14",
    rider: "M. Wasswa",
  },
  {
    id: "#ST-408",
    channel: "Dine-In QR Table",
    destination: "Table 04 · Terrace",
    itemsSummary: "2× Charcoal Peri-Peri Tilapia",
    totalUgx: 96000,
    foodCostUgx: 41000,
    status: "Ready for Rider",
    elapsed: "11:02",
  },
  {
    id: "#ST-407",
    channel: "Kampala Delivery",
    destination: "Ntinda · Stretcher Rd",
    itemsSummary: "1× Royal Pilau & Chicken, 1× Gonja Duo",
    totalUgx: 46000,
    foodCostUgx: 17800,
    status: "Handed Off",
    elapsed: "19:40",
    rider: "J. Okello",
  },
];

export function RestaurantFoodOpsDemo() {
  const [role, setRole] = useState<RestoRole>("Customer Ordering");
  const [fulfilment, setFulfilment] = useState<FulfilmentMode>("Kampala Delivery");
  const [zone, setZone] = useState("Kololo");
  const [category, setCategory] = useState<MenuCategory>("All");
  const [spiceChoice, setSpiceChoice] = useState("Mild Herbs");
  const [cart, setCart] = useState<CartEntry[]>([
    { dishId: "st-1", spice: "Medium Peri", qty: 1 },
    { dishId: "st-5", spice: "Chilled", qty: 1 },
  ]);
  const [tickets, setTickets] = useState<KdsTicket[]>(INITIAL_TICKETS);
  const [lastPlacedId, setLastPlacedId] = useState<string | null>(null);

  const visibleMenu = useMemo(
    () => (category === "All" ? MENU : MENU.filter((d) => d.category === category)),
    [category]
  );

  const totals = useMemo(() => {
    return cart.reduce(
      (acc, entry) => {
        const dish = MENU.find((d) => d.id === entry.dishId);
        if (!dish) return acc;
        acc.revenue += dish.priceUgx * entry.qty;
        acc.cost += dish.foodCostUgx * entry.qty;
        return acc;
      },
      { revenue: 0, cost: 0 }
    );
  }, [cart]);

  const dailySummary = useMemo(() => {
    const baseRevenue = 4620000;
    const baseCost = 1890000;
    const liveRev = tickets.reduce((s, t) => s + t.totalUgx, 0);
    const liveCost = tickets.reduce((s, t) => s + t.foodCostUgx, 0);
    const totalRev = baseRevenue + liveRev;
    const totalCost = baseCost + liveCost;
    const marginPct = Math.round(((totalRev - totalCost) / totalRev) * 100);
    return { totalRev, totalCost, marginPct };
  }, [tickets]);

  const addDish = (dishId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.dishId === dishId && c.spice === spiceChoice);
      if (existing) {
        return prev.map((c) =>
          c.dishId === dishId && c.spice === spiceChoice ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { dishId, spice: spiceChoice, qty: 1 }];
    });
  };

  const placeOrderToKds = () => {
    if (cart.length === 0) return;
    const nextNum = 410 + tickets.length;
    const newId = `#ST-${nextNum}`;
    const summary = cart
      .map((entry) => {
        const d = MENU.find((item) => item.id === entry.dishId);
        return `${entry.qty}× ${d?.name ?? "Dish"} (${entry.spice})`;
      })
      .join(", ");

    const ticket: KdsTicket = {
      id: newId,
      channel: fulfilment,
      destination:
        fulfilment === "Dine-In QR Table"
          ? "Table 07 · Main Hall"
          : fulfilment === "Counter Pickup"
          ? "Counter Walk-In"
          : `${zone} Delivery`,
      itemsSummary: summary,
      totalUgx: totals.revenue,
      foodCostUgx: totals.cost,
      status: "Queued",
      elapsed: "00:05",
      rider: fulfilment === "Kampala Delivery" ? "R. Kato (Assigned)" : undefined,
    };
    setTickets((prev) => [ticket, ...prev]);
    setCart([]);
    setLastPlacedId(newId);
  };

  const advanceTicket = (id: string) => {
    const order: TicketStatus[] = ["Queued", "Firing", "Ready for Rider", "Handed Off"];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = order.indexOf(t.status);
        const next = order[Math.min(order.length - 1, idx + 1)];
        return { ...t, status: next };
      })
    );
  };

  return (
    <div className="bg-[#FAF7F2] text-[#141210] min-h-screen">
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-14 border-b border-[rgba(18,19,23,0.08)]">
        <HeroAtmosphere variant="web" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-[#121317] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/demos" className="hover:text-[#121317] transition-colors">
              Interactive Demos
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#121317] font-medium">Savannah Table Food &amp; KDS Ops</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 mb-4">
                <Utensils size={13} />
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em]">
                  RESTAURANT · KITCHEN DISPLAY (KDS) · RIDER FLEET
                </span>
              </div>
              <h1 className="arch-display-xl text-[#141210] mb-4">
                Savannah Table — Unified Dining, KDS &amp; Kampala Rider Platform.
              </h1>
              <p className="text-base md:text-lg text-[#45474D] leading-relaxed max-w-2xl">
                Every order placed in the customer view flows straight into the live Kitchen Display System (KDS) and Owner P&amp;L margin board — powered by MTN MoMo, Airtel Money &amp; Card settlement.
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-2xl bg-white border border-[rgba(18,19,23,0.1)] gap-1">
              {(["Customer Ordering", "Kitchen Display (KDS)", "Rider & Owner P&L"] as RestoRole[]).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      role === r ? "bg-[#141210] text-white" : "text-[#45474D] hover:text-[#141210]"
                    }`}
                  >
                    {r}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#141210] text-[#FAF7F2] px-5 py-3 text-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-amber-400 shrink-0" />
              <span>
                <strong>Working Prototype · Sample Menu &amp; Live Kitchen State</strong> — Switch roles above to watch one order move from table/bag through KDS to delivery.
              </span>
            </div>
            <span className="font-['JetBrains_Mono'] text-[11px] text-amber-300">
              {tickets.length} ACTIVE KDS TICKETS
            </span>
          </div>

          {lastPlacedId && (
            <div className="mt-4 rounded-xl bg-emerald-950 text-emerald-100 px-4 py-3 text-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                <span>
                  Ticket <strong>{lastPlacedId}</strong> dispatched directly to Kitchen Display (KDS). Switch to <strong>Kitchen Display (KDS)</strong> above to fire and advance it!
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRole("Kitchen Display (KDS)")}
                className="px-3 py-1 rounded-full bg-emerald-600 text-white font-semibold cursor-pointer"
              >
                Open KDS →
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12 max-w-7xl mx-auto">
        {role === "Customer Ordering" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(["All", "Wood-Fired Grills", "Local Classics", "Fresh Juices & Sides"] as MenuCategory[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer ${
                          category === cat
                            ? "bg-[#141210] text-white border-[#141210]"
                            : "bg-white text-[#45474D] border-stone-200"
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                <label className="text-xs flex items-center gap-2">
                  <span className="text-stone-500 font-medium">Prep Note:</span>
                  <select
                    value={spiceChoice}
                    onChange={(e) => setSpiceChoice(e.target.value)}
                    className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium"
                  >
                    <option value="Mild Herbs">Mild Herbs</option>
                    <option value="Medium Peri">Medium Peri</option>
                    <option value="Extra Chili">Extra Chili</option>
                    <option value="Chilled">Chilled</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visibleMenu.map((dish) => (
                  <div
                    key={dish.id}
                    className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-amber-700 font-semibold">
                          {dish.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
                          <Clock size={11} /> {dish.prepMins}m
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#141210]">{dish.name}</h3>
                      <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{dish.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                      <span className="font-['JetBrains_Mono'] text-sm font-bold">
                        UGX {dish.priceUgx.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => addDish(dish.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141210] hover:bg-stone-800 text-white px-3.5 py-2 text-xs font-medium cursor-pointer"
                      >
                        <Plus size={13} /> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Order Bag */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-5 sticky top-24">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-semibold">
                    <ShoppingBag size={17} className="text-amber-700" />
                    <span>Order Tray</span>
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs text-stone-500">
                    {cart.reduce((s, c) => s + c.qty, 0)} items
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {(["Dine-In QR Table", "Counter Pickup", "Kampala Delivery"] as FulfilmentMode[]).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setFulfilment(m)}
                        className={`p-2 rounded-xl text-[10.5px] font-medium border text-center cursor-pointer ${
                          fulfilment === m
                            ? "bg-amber-50 border-amber-500 text-amber-950"
                            : "bg-stone-50 border-stone-200 text-stone-600"
                        }`}
                      >
                        {m.split(" ")[0]} {m.split(" ")[1]}
                      </button>
                    )
                  )}
                </div>

                {fulfilment === "Kampala Delivery" && (
                  <label className="block text-xs">
                    <span className="block text-stone-500 mb-1">Kampala Delivery Zone</span>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs font-medium"
                    >
                      {["Kololo", "Ntinda", "Bugolobi", "Bukoto", "Mukono"].map((z) => (
                        <option key={z} value={z}>
                          {z}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="divide-y divide-stone-100 max-h-60 overflow-y-auto">
                  {cart.length === 0 ? (
                    <p className="text-xs text-stone-500 py-4 text-center">
                      Select dishes from the menu to send a live ticket to KDS.
                    </p>
                  ) : (
                    cart.map((entry) => {
                      const d = MENU.find((item) => item.id === entry.dishId);
                      if (!d) return null;
                      return (
                        <div
                          key={`${entry.dishId}-${entry.spice}`}
                          className="py-2.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-semibold text-[#141210]">{d.name}</div>
                            <div className="text-[11px] text-stone-500">{entry.spice}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setCart((prev) =>
                                  prev
                                    .map((c) =>
                                      c.dishId === entry.dishId && c.spice === entry.spice
                                        ? { ...c, qty: c.qty - 1 }
                                        : c
                                    )
                                    .filter((c) => c.qty > 0)
                                )
                              }
                              className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center cursor-pointer"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="font-['JetBrains_Mono'] font-bold">{entry.qty}</span>
                            <button
                              type="button"
                              onClick={() => addDish(entry.dishId)}
                              className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center cursor-pointer"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="pt-3 border-t border-stone-200 space-y-3">
                  <div className="flex justify-between font-bold text-sm">
                    <span>Total Settlement</span>
                    <span className="font-['JetBrains_Mono']">
                      UGX {totals.revenue.toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={placeOrderToKds}
                    className="w-full py-3 rounded-full bg-[#141210] disabled:opacity-40 hover:bg-stone-800 text-amber-400 font-semibold text-xs cursor-pointer"
                  >
                    Settle &amp; Send Order to Kitchen (KDS) →
                  </button>
                  <div className="flex items-center justify-center gap-4 pt-1">
                    <MtnMomoIcon size={17} />
                    <AirtelMoneyIcon size={17} />
                    <CardRailIcon size={17} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {role === "Kitchen Display (KDS)" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame size={18} className="text-amber-600" />
                <h2 className="text-xl font-semibold">Live Kitchen Bump Board (KDS)</h2>
              </div>
              <span className="font-['JetBrains_Mono'] text-xs text-stone-600">
                Click any ticket action button to advance prep status
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-['JetBrains_Mono'] text-sm font-bold">{t.id}</span>
                      <span
                        className={`px-2.5 py-1 rounded-full font-['JetBrains_Mono'] text-[10.5px] font-semibold ${
                          t.status === "Handed Off"
                            ? "bg-stone-100 text-stone-600"
                            : t.status === "Ready for Rider"
                            ? "bg-emerald-100 text-emerald-900"
                            : t.status === "Firing"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-orange-100 text-orange-900"
                        }`}
                      >
                        {t.status} · {t.elapsed}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-stone-500 mb-1.5">
                      {t.channel} — {t.destination}
                    </div>
                    <p className="text-sm font-semibold text-[#141210] leading-snug">
                      {t.itemsSummary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="font-['JetBrains_Mono'] text-xs font-bold">
                      UGX {t.totalUgx.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      disabled={t.status === "Handed Off"}
                      onClick={() => advanceTicket(t.id)}
                      className="px-3.5 py-1.5 rounded-full bg-[#141210] disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
                    >
                      {t.status === "Queued"
                        ? "Start Firing →"
                        : t.status === "Firing"
                        ? "Mark Ready →"
                        : t.status === "Ready for Rider"
                        ? "Hand Off →"
                        : "Completed"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {role === "Rider & Owner P&L" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white border border-stone-200 p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] text-stone-500 uppercase">
                  LIVE SHIFT GROSS SALES
                </div>
                <div className="text-2xl font-bold font-['JetBrains_Mono'] mt-1">
                  UGX {dailySummary.totalRev.toLocaleString()}
                </div>
                <div className="text-xs text-emerald-700 mt-1">Zero missed paper chits</div>
              </div>
              <div className="rounded-2xl bg-white border border-stone-200 p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] text-stone-500 uppercase">
                  INGREDIENT COST (COGS)
                </div>
                <div className="text-2xl font-bold font-['JetBrains_Mono'] mt-1">
                  UGX {dailySummary.totalCost.toLocaleString()}
                </div>
                <div className="text-xs text-stone-600 mt-1">Auto-deducted per plated dish</div>
              </div>
              <div className="rounded-2xl bg-white border border-stone-200 p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] text-stone-500 uppercase">
                  GROSS KITCHEN MARGIN
                </div>
                <div className="text-2xl font-bold font-['JetBrains_Mono'] text-emerald-700 mt-1">
                  {dailySummary.marginPct}% Net Margin
                </div>
                <div className="text-xs text-stone-600 mt-1">Updates on every KDS ticket</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-stone-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-200 flex items-center gap-2.5">
                <Bike size={18} className="text-amber-700" />
                <h2 className="text-lg font-semibold">Kampala Rider Dispatch Queue</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {tickets
                  .filter((t) => t.channel === "Kampala Delivery")
                  .map((t) => (
                    <div
                      key={t.id}
                      className="p-5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-semibold">
                          {t.id} · {t.destination}
                        </div>
                        <div className="text-xs text-stone-600">
                          {t.itemsSummary} · Rider: {t.rider || "Dispatch Assigning"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => advanceTicket(t.id)}
                        className="px-3.5 py-1.5 rounded-full bg-[#141210] text-white text-xs font-medium cursor-pointer"
                      >
                        {t.status} →
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
