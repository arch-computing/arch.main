import { useRef, useState } from "react";
import { Globe, CheckCircle2, ShieldCheck, Smartphone, Pause, Play } from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import { AirtelMoneyIcon, CardRailIcon, MtnMomoIcon } from "../shared/ChannelBrandIcons";

type Rail = "MTN MoMo" | "Airtel Money" | "Card";

export function WebCommercePreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currency, setCurrency] = useState<"UGX" | "USD">("UGX");
  const [qty, setQty] = useState(2);
  const [rail, setRail] = useState<Rail>("MTN MoMo");
  const [paid, setPaid] = useState(false);
  const stepRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 3900,
    onTick: () => {
      const s = (stepRef.current + 1) % 6;
      stepRef.current = s;
      if (s === 0) {
        setCurrency("UGX");
        setRail("MTN MoMo");
        setQty(2);
        setPaid(false);
      } else if (s === 1) {
        setQty(3);
        setPaid(false);
      } else if (s === 2) {
        setRail("Airtel Money");
        setPaid(false);
      } else if (s === 3) {
        setPaid(true);
      } else if (s === 4) {
        setCurrency("USD");
        setRail("Card");
        setPaid(false);
      } else {
        setPaid(true);
      }
    },
  });

  const unitPrice = currency === "UGX" ? 65000 : 18;
  const total = qty * unitPrice;

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] ring-1 ring-inset ring-black/[0.04] shadow-[0_14px_38px_rgba(18,19,23,0.06)] overflow-hidden"
    >
      <div className="px-5 md:px-7 py-3.5 bg-[#F8F9FC] border-b border-[rgba(18,19,23,0.08)] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.08)] font-['JetBrains_Mono'] text-[11px] text-[#45474D]">
          <Globe size={12} className="text-[#CD5E33]" />
          <span>storefront.arch-client.ug/checkout</span>
        </div>
        <div className="flex items-center gap-1.5">
          {(["UGX", "USD"] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => {
                pause();
                setCurrency(cur);
                setPaid(false);
              }}
              className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[11px] font-medium border ${
                currency === cur
                  ? "bg-[#121317] text-white border-[#121317]"
                  : "bg-white text-[#45474D] border-[rgba(18,19,23,0.1)]"
              }`}
            >
              {cur}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause checkout demo" : "Resume checkout demo"}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.1)] font-['JetBrains_Mono'] text-[10px] uppercase text-[#45474D]"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-600" /> : <Play size={10} className="text-[#CD5E33]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Storefront Cart Card */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33]">
              MOBILE-FIRST CHECKOUT
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
              <Smartphone size={13} />
              <span>390px Tuned</span>
            </span>
          </div>

          <div className="rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-[#121317]">Client Order Package</div>
              <div className="text-xs text-[#6B7280]">
                {currency === "UGX" ? "UGX 65,000 / unit" : "$18 USD / unit"}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  pause();
                  setQty((q) => Math.max(1, q - 1));
                  setPaid(false);
                }}
                className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.14)] text-xs font-medium"
              >
                -
              </button>
              <span className="font-['JetBrains_Mono'] text-xs px-1.5">{qty}</span>
              <button
                type="button"
                onClick={() => {
                  pause();
                  setQty((q) => q + 1);
                  setPaid(false);
                }}
                className="w-7 h-7 rounded-full border border-[rgba(18,19,23,0.14)] text-xs font-medium"
              >
                +
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["MTN MoMo", "Airtel Money", "Card"] as Rail[]).map((r) => {
              const RailIcon =
                r === "MTN MoMo"
                  ? MtnMomoIcon
                  : r === "Airtel Money"
                  ? AirtelMoneyIcon
                  : CardRailIcon;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    pause();
                    setRail(r);
                    setPaid(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-medium border inline-flex items-center justify-center gap-1.5 transition-all ${
                    rail === r
                      ? "bg-[#121317] text-white border-[#121317]"
                      : "bg-white text-[#45474D] border-[rgba(18,19,23,0.09)] hover:bg-[#EFF2F7]"
                  }`}
                >
                  <RailIcon size={16} />
                  <span className="truncate">{r}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Payment Confirmation & Performance */}
        <div className="lg:col-span-6 rounded-2xl bg-[#121317] text-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs text-[#A1A6B3]">Order Total ({rail})</span>
            <span className="text-xl font-semibold text-white">
              {currency === "UGX" ? `UGX ${total.toLocaleString()}` : `$${total} USD`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#1B1C22] p-3 border border-white/10">
              <div className="text-[#A1A6B3] text-[10.5px]">SSL &amp; Webhook</div>
              <div className="font-medium text-emerald-400 mt-0.5 inline-flex items-center gap-1">
                <ShieldCheck size={12} />
                <span>HMAC Signed</span>
              </div>
            </div>
            <div className="rounded-xl bg-[#1B1C22] p-3 border border-white/10">
              <div className="text-[#A1A6B3] text-[10.5px]">Settlement State</div>
              <div className="font-medium text-white mt-0.5">
                {paid ? "Confirmed · Stock Deducted" : "Ready for Payment Push"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              pause();
              setPaid(true);
            }}
            className={`w-full py-3 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors ${
              paid ? "bg-emerald-600 text-white" : "bg-[#CD5E33] hover:bg-[#B54D25] text-white"
            }`}
          >
            <CheckCircle2 size={14} />
            <span>{paid ? `Payment Verified via ${rail}` : `Simulate ${rail} Checkout`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
