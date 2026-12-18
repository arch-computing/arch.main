import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  Award,
  Bike,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Utensils,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type RestoRole = "Customer Ordering" | "Kitchen Display (KDS)" | "Rider & Owner P&L";
type FulfilmentMode = "Dine-In QR Table" | "Counter Pickup" | "Kampala Delivery";
type MenuCategory = "All" | "Wood-Fired Grills" | "Local Classics" | "Fresh Juices & Sides";
type TicketStatus = "Queued" | "Firing" | "Ready for Rider" | "Handed Off";
type KitchenScope = "Flagship Luxury Terrace (Kololo)" | "Multi-Branch Cloud Kitchen";

interface Dish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  priceUgx: number;
  foodCostUgx: number;
  prepMins: number;
  rating: string;
  badge: string;
  dietary: string;
  image: string;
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
    rating: "4.9",
    badge: "Chef's Signature",
    dietary: "Halal · Banana-Leaf Steamed",
    image: "/assets/arch/demos/dish-luwombo.jpg",
    desc: "Slow-steamed tender beef & groundnut luwombo served steaming with golden matooke & herbs.",
  },
  {
    id: "st-2",
    name: "Charcoal Peri-Peri Lake Tilapia",
    category: "Wood-Fired Grills",
    priceUgx: 48000,
    foodCostUgx: 20500,
    prepMins: 16,
    rating: "4.9",
    badge: "Guest Favorite",
    dietary: "Fresh Lake Catch",
    image: "/assets/arch/demos/dish-tilapia.jpg",
    desc: "Whole butterflied tilapia finished over acacia embers with citrus herbs & cassava fries.",
  },
  {
    id: "st-3",
    name: "Kampala Nyama Choma Skewers",
    category: "Wood-Fired Grills",
    priceUgx: 36000,
    foodCostUgx: 15000,
    prepMins: 11,
    rating: "4.8",
    badge: "Smoked Daily",
    dietary: "Prime Aged Beef",
    image: "/assets/arch/demos/dish-nyama-choma.jpg",
    desc: "Chargrilled marinated beef sirloin skewers glazed in rosemary oil with tomato kachumbari.",
  },
  {
    id: "st-4",
    name: "Royal Pilau & Roasted Chicken",
    category: "Local Classics",
    priceUgx: 34000,
    foodCostUgx: 14000,
    prepMins: 12,
    rating: "4.9",
    badge: "Aromatic Spice",
    dietary: "Halal · Cardamom Basmati",
    image: "/assets/arch/demos/dish-pilau-chicken.jpg",
    desc: "Whole-spice cardamom Swahili pilau rice paired with slow-glazed farm-raised chicken.",
  },
  {
    id: "st-5",
    name: "Passion, Ginger & Citrus Press",
    category: "Fresh Juices & Sides",
    priceUgx: 14000,
    foodCostUgx: 4500,
    prepMins: 3,
    rating: "4.8",
    badge: "Pressed to Order",
    dietary: "Zero Added Sugar",
    image: "/assets/arch/demos/dish-passion-press.jpg",
    desc: "Chilled 500ml pressed Mukono passion fruit blended with highland ginger and sun-ripened orange.",
  },
  {
    id: "st-6",
    name: "Artisan Layered Chapati & Sides",
    category: "Fresh Juices & Sides",
    priceUgx: 12000,
    foodCostUgx: 3800,
    prepMins: 5,
    rating: "4.8",
    badge: "Warm from Skillet",
    dietary: "Vegetarian Friendly",
    image: "/assets/arch/demos/dish-gonja-chapati.jpg",
    desc: "Flaky hand-rolled pan chapati duo served hot beside house-roasted sides and herb dip.",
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
    id: " #ST-407".trim(),
    channel: "Kampala Delivery",
    destination: "Ntinda · Stretcher Rd",
    itemsSummary: "1× Royal Pilau & Chicken, 1× Artisan Chapati",
    totalUgx: 46000,
    foodCostUgx: 17800,
    status: "Handed Off",
    elapsed: "19:40",
    rider: "J. Okello",
  },
];

const REWARD_DISCOUNT_UGX = 10000;

export function RestaurantFoodOpsDemo() {
  const [role, setRole] = useState<RestoRole>("Customer Ordering");
  const [fulfilment, setFulfilment] = useState<FulfilmentMode>("Kampala Delivery");
  const [zone, setZone] = useState("Kololo");
  const [category, setCategory] = useState<MenuCategory>("All");
  const [spiceChoice, setSpiceChoice] = useState("Mild Herbs");
  const [kitchenScope, setKitchenScope] = useState<KitchenScope>("Flagship Luxury Terrace (Kololo)");
  const [rewardPoints, setRewardPoints] = useState(420);
  const [redeemReward, setRedeemReward] = useState(false);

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
    const raw = cart.reduce(
      (acc, entry) => {
        const dish = MENU.find((d) => d.id === entry.dishId);
        if (!dish) return acc;
        acc.revenue += dish.priceUgx * entry.qty;
        acc.cost += dish.foodCostUgx * entry.qty;
        return acc;
      },
      { revenue: 0, cost: 0 }
    );
    const discount = redeemReward && raw.revenue >= 25000 ? REWARD_DISCOUNT_UGX : 0;
    return {
      subtotal: raw.revenue,
      discount,
      revenue: Math.max(0, raw.revenue - discount),
      cost: raw.cost,
    };
  }, [cart, redeemReward]);

  const activeTrackedTicket = useMemo(
    () => (lastPlacedId ? tickets.find((t) => t.id === lastPlacedId) ?? null : null),
    [lastPlacedId, tickets]
  );

  const dailySummary = useMemo(() => {
    const baseRevenue = kitchenScope === "Multi-Branch Cloud Kitchen" ? 8450000 : 4620000;
    const baseCost = kitchenScope === "Multi-Branch Cloud Kitchen" ? 3320000 : 1890000;
    const liveRev = tickets.reduce((s, t) => s + t.totalUgx, 0);
    const liveCost = tickets.reduce((s, t) => s + t.foodCostUgx, 0);
    const totalRev = baseRevenue + liveRev;
    const totalCost = baseCost + liveCost;
    const marginPct = Math.round(((totalRev - totalCost) / totalRev) * 100);
    return { totalRev, totalCost, marginPct };
  }, [tickets, kitchenScope]);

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
          ? "Table 07 · Terrace Hall"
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

    const earnedPts = Math.round(totals.revenue / 1000);
    setRewardPoints((pts) => pts - (totals.discount > 0 ? 150 : 0) + earnedPts);
    setRedeemReward(false);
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
      {/* Candlelit Luxury Dining Full-Bleed Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 bg-[#141210] text-white border-b border-white/10">
        <img
          src="/assets/arch/demos/resto-hero.jpg"
          alt="Savannah Table Candlelit Terrace Dining"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/94 via-[#141210]/78 to-[#141210]/45"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-300 font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/demos" className="hover:text-white transition-colors">
              Interactive Demos
            </Link>
            <ChevronRight size={13} />
            <span className="text-amber-400 font-medium">Savannah Table Food &amp; KDS Ops</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-amber-400/50 text-amber-300 mb-4">
                <Utensils size={13} />
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em]">
                  FINE DINING · KITCHEN DISPLAY (KDS) · RIDER FLEET
                </span>
              </div>
              <h1 className="arch-display-xl text-white mb-4">
                Savannah Table — Unified Dining, KDS &amp; Kampala Rider Platform.
              </h1>
              <p className="text-base md:text-lg text-stone-200 leading-relaxed max-w-2xl">
                Step inside a flagship hospitality &amp; quick-commerce platform built for both guests and kitchen operators: browse photographed plated dishes, redeem loyalty points, fire live Kitchen Display (KDS) tickets, and watch P&amp;L margins update in real time.
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 gap-1">
              {(["Customer Ordering", "Kitchen Display (KDS)", "Rider & Owner P&L"] as RestoRole[]).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      role === r
                        ? "bg-amber-500 text-[#141210]"
                        : "text-stone-200 hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-7 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 text-[#FAF7F2] px-5 py-3 text-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-amber-400 shrink-0" />
              <span>
                <strong>Working Prototype · Sample Culinary Menu &amp; Live Kitchen Sync</strong> — Orders settled here appear instantly on the KDS bump board.
              </span>
            </div>
            <div className="flex items-center gap-3 font-['JetBrains_Mono'] text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <Award size={13} /> {rewardPoints} Loyalty Pts
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300">{tickets.length} ACTIVE KDS TICKETS</span>
            </div>
          </div>

          {activeTrackedTicket && (
            <div className="mt-4 rounded-2xl bg-emerald-950/92 border border-emerald-700/60 text-emerald-100 p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <div>
                  <div>
                    Live Order <strong>{activeTrackedTicket.id}</strong> status:{" "}
                    <span className="font-semibold text-amber-300">{activeTrackedTicket.status}</span>
                  </div>
                  <div className="text-[11px] text-emerald-300 mt-0.5">
                    Confirmed → Firing on Acacia Grill → Quality Pass → {activeTrackedTicket.destination}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRole("Kitchen Display (KDS)")}
                className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold cursor-pointer self-start sm:self-center"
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
                        className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                          category === cat
                            ? "bg-[#141210] text-white border-[#141210]"
                            : "bg-white text-[#45474D] border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                <label className="text-xs flex items-center gap-2">
                  <span className="text-stone-600 font-medium">Prep Note:</span>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {visibleMenu.map((dish) => (
                  <div
                    key={dish.id}
                    className="group rounded-3xl bg-white border border-stone-200 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-300"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2 bg-gradient-to-b from-black/55 to-transparent">
                          <span className="px-2.5 py-1 rounded-full bg-amber-500 text-[#141210] font-['JetBrains_Mono'] text-[10px] font-bold">
                            {dish.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-semibold">
                            <Star size={11} className="text-amber-400 fill-amber-400" />
                            {dish.rating}
                          </span>
                        </div>
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-xs text-stone-100 text-[10.5px] font-medium">
                          {dish.dietary}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-amber-800 font-semibold">
                            {dish.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
                            <Clock size={11} /> {dish.prepMins} mins prep
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-[#141210]">{dish.name}</h3>
                        <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{dish.desc}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="font-['JetBrains_Mono'] text-base font-bold text-[#141210]">
                        UGX {dish.priceUgx.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => addDish(dish.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141210] hover:bg-stone-800 text-white px-4 py-2 text-xs font-semibold cursor-pointer transition-colors"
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
              <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-5 sticky top-24 shadow-xs">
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
                        className={`p-2 rounded-xl text-[10.5px] font-medium border text-center transition-colors cursor-pointer ${
                          fulfilment === m
                            ? "bg-amber-50 border-amber-500 text-amber-950"
                            : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:border-stone-300"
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
                      Select plated dishes from the menu to fire a live kitchen ticket.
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
                          <div className="flex items-center gap-2.5">
                            <img
                              src={d.image}
                              alt={d.name}
                              className="w-10 h-10 rounded-lg object-cover shrink-0 border border-stone-200"
                            />
                            <div>
                              <div className="font-semibold text-[#141210]">{d.name}</div>
                              <div className="text-[11px] text-stone-500">{entry.spice}</div>
                            </div>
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
                              className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 hover:border-stone-400 transition-colors cursor-pointer"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="font-['JetBrains_Mono'] font-bold">{entry.qty}</span>
                            <button
                              type="button"
                              onClick={() => addDish(entry.dishId)}
                              className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 hover:border-stone-400 transition-colors cursor-pointer"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Loyalty Reward Redeem Toggle */}
                {rewardPoints >= 150 && (
                  <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs cursor-pointer">
                    <span className="flex items-center gap-2 text-amber-950 font-medium">
                      <Award size={14} className="text-amber-700" />
                      Redeem 150 pts (-UGX 10,000)
                    </span>
                    <input
                      type="checkbox"
                      checked={redeemReward}
                      onChange={(e) => setRedeemReward(e.target.checked)}
                      className="w-4 h-4 accent-amber-700"
                    />
                  </label>
                )}

                <div className="pt-3 border-t border-stone-200 space-y-2.5">
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-xs text-emerald-700 font-medium">
                      <span>Loyalty Points Discount</span>
                      <span className="font-['JetBrains_Mono']">
                        -UGX {totals.discount.toLocaleString()}
                      </span>
                    </div>
                  )}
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
                      className="px-3.5 py-1.5 rounded-full bg-[#141210] hover:bg-amber-600 transition-colors disabled:opacity-40 disabled:hover:bg-[#141210] text-white text-xs font-medium cursor-pointer"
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
            <div className="rounded-2xl bg-white border border-stone-200 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#141210]">
                <Store size={15} className="text-amber-700" />
                <span>Operating Topology Mode:</span>
              </div>
              <div className="inline-flex p-1 rounded-full bg-stone-100 gap-1">
                {(
                  [
                    "Flagship Luxury Terrace (Kololo)",
                    "Multi-Branch Cloud Kitchen",
                  ] as KitchenScope[]
                ).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setKitchenScope(mode)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      kitchenScope === mode
                        ? "bg-[#141210] text-amber-400"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white border border-stone-200 p-6">
                <div className="font-['JetBrains_Mono'] text-[11px] text-stone-500 uppercase">
                  LIVE SHIFT GROSS SALES
                </div>
                <div className="text-2xl font-bold font-['JetBrains_Mono'] mt-1">
                  UGX {dailySummary.totalRev.toLocaleString()}
                </div>
                <div className="text-xs text-emerald-700 mt-1">{kitchenScope}</div>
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
                        className="px-3.5 py-1.5 rounded-full bg-[#141210] hover:bg-amber-600 transition-colors text-white text-xs font-medium cursor-pointer"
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
