import { Check, MessageSquare, FileCheck, BarChart3, ShieldCheck, Globe } from "lucide-react";

export function WebCommerceVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-2xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden flex flex-col justify-between ${
        compact ? "p-3.5 min-h-[195px]" : "p-5 min-h-[250px]"
      }`}
    >
      {/* Top browser bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(18,19,23,0.07)]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B54D25]" />
          <span className="w-2 h-2 rounded-full bg-[#CDD4DC]" />
          <span className="w-2 h-2 rounded-full bg-[#CDD4DC]" />
        </div>
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8F9FC] border border-[rgba(18,19,23,0.07)] font-['JetBrains_Mono'] text-[10px] text-[#45474D]">
          <Globe size={10} className="text-[#B54D25]" />
          <span>store.arch-client.ug</span>
        </div>
      </div>

      {/* Storefront / Portal layout */}
      <div
        className={
          compact
            ? "my-2.5 space-y-2"
            : "my-3 grid grid-cols-12 gap-2.5 items-stretch"
        }
      >
        <div
          className={`rounded-xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.06)] flex flex-col justify-between ${
            compact ? "p-2.5" : "col-span-7 p-3"
          }`}
        >
          <div>
            <div className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.14em] text-[#B54D25] mb-1">
              MOBILE-FIRST PORTAL
            </div>
            <div className="text-xs font-medium text-[#121317] leading-snug">
              Catalogue &amp; Instant Checkout
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="h-5 px-2.5 rounded-full bg-[#121317] text-white text-[10px] font-medium inline-flex items-center whitespace-nowrap">
              Order Now
            </span>
            <span className="h-5 px-2.5 rounded-full bg-white border border-[rgba(18,19,23,0.1)] text-[#45474D] text-[10px] inline-flex items-center whitespace-nowrap">
              SSL Active
            </span>
          </div>
        </div>

        <div
          className={`rounded-xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] flex flex-col justify-between ${
            compact ? "p-2.5" : "col-span-5 p-2.5"
          }`}
        >
          <div className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.12em] text-[#45474D]">
            PAYMENTS
          </div>
          <div
            className={
              compact
                ? "grid grid-cols-2 gap-1.5 mt-1.5"
                : "space-y-1 my-1.5"
            }
          >
            <div className="px-2 py-1 rounded-md bg-white border border-[rgba(18,19,23,0.08)] text-[10px] font-medium text-[#121317] flex items-center justify-between gap-1 whitespace-nowrap">
              <span>MTN MoMo</span>
              <Check size={10} className="text-[#B54D25] shrink-0" />
            </div>
            <div className="px-2 py-1 rounded-md bg-white border border-[rgba(18,19,23,0.08)] text-[10px] font-medium text-[#121317] flex items-center justify-between gap-1 whitespace-nowrap">
              <span>Airtel / Card</span>
              <Check size={10} className="text-[#B54D25] shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom status strip */}
      <div className="pt-2 border-t border-[rgba(18,19,23,0.07)] flex items-center justify-between text-[10.5px] text-[#45474D]">
        <span className="inline-flex items-center gap-1 text-[#121317] font-medium">
          <ShieldCheck size={12} className="text-emerald-600" />
          <span>Lightweight bundle</span>
        </span>
        <span className="font-['JetBrains_Mono'] text-[10px] text-[#6B7280]">2–4 WEEKS</span>
      </div>
    </div>
  );
}

export function ArchAIVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-2xl bg-[#121317] border border-white/10 text-white overflow-hidden flex flex-col justify-between ${
        compact ? "p-3.5 min-h-[195px]" : "p-5 min-h-[250px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="font-['JetBrains_Mono'] text-[10.5px] font-medium text-white tracking-wider">
            ARCH AGENT ENGINE
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[9.5px] font-semibold uppercase tracking-wider text-[#F4A282]">
          BETA
        </span>
      </div>

      {/* Deterministic 3-step pipeline */}
      <div className="my-3 space-y-2">
        <div className="rounded-xl bg-[#1B1C22] border border-white/10 px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <MessageSquare size={13} className="text-[#CD5E33] shrink-0" />
            <span className="text-[11.5px] text-[#F8F9FC] truncate">
              WhatsApp enquiry received
            </span>
          </div>
          <span className="font-['JetBrains_Mono'] text-[9.5px] text-emerald-400 shrink-0">
            LOGGED
          </span>
        </div>

        <div className="rounded-xl bg-[#1B1C22] border border-white/10 px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FileCheck size={13} className="text-[#CD5E33] shrink-0" />
            <span className="text-[11.5px] text-[#F8F9FC] truncate">
              Receipt &amp; MoMo ref matched
            </span>
          </div>
          <span className="font-['JetBrains_Mono'] text-[9.5px] text-[#F4A282] shrink-0">
            VERIFIED
          </span>
        </div>

        <div className="rounded-xl bg-[#1B1C22] border border-white/10 px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BarChart3 size={13} className="text-[#CD5E33] shrink-0" />
            <span className="text-[11.5px] text-[#F8F9FC] truncate">
              Daily summary queued for admin
            </span>
          </div>
          <span className="font-['JetBrains_Mono'] text-[9.5px] text-[#A1A6B3] shrink-0">
            READY
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-['JetBrains_Mono'] text-[#A1A6B3]">
        <span>HUMAN HANDOFF GUARDRAILS</span>
        <span className="text-[#E87A4F]">1–2 WEEKS</span>
      </div>
    </div>
  );
}

export function DesignSystemVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] overflow-hidden flex flex-col justify-between ${
        compact ? "p-3.5 min-h-[195px]" : "p-5 min-h-[250px]"
      }`}
    >
      {/* Top token header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(18,19,23,0.08)]">
        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.14em] text-[#45474D]">
          DESIGN SYSTEM TOKENS
        </span>
        <span className="font-['JetBrains_Mono'] text-[10px] text-[#B54D25] font-medium">
          SOURCE FILES
        </span>
      </div>

      {/* Typography + Palette card */}
      <div className="my-3 grid grid-cols-12 gap-2.5 items-stretch">
        <div className="col-span-6 rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-3 flex flex-col justify-between">
          <div className="text-2xl font-[450] tracking-[-0.03em] text-[#121317] leading-none">
            Aa
          </div>
          <div className="mt-2">
            <div className="text-[11px] font-medium text-[#121317]">Google Sans Flex</div>
            <div className="font-['JetBrains_Mono'] text-[9.5px] text-[#6B7280]">w450 · -0.025em</div>
          </div>
        </div>

        <div className="col-span-6 rounded-xl bg-white border border-[rgba(18,19,23,0.08)] p-2.5 flex flex-col justify-between">
          <div className="font-['JetBrains_Mono'] text-[9px] text-[#6B7280] uppercase">Palette</div>
          <div className="grid grid-cols-4 gap-1.5 my-1.5">
            <span className="h-6 rounded-md bg-[#121317]" title="#121317" />
            <span className="h-6 rounded-md bg-[#B54D25]" title="#CD5E33" />
            <span className="h-6 rounded-md bg-[#F8F9FC] border border-[rgba(18,19,23,0.12)]" title="#F8F9FC" />
            <span className="h-6 rounded-md bg-white border border-[rgba(18,19,23,0.12)]" title="#FFFFFF" />
          </div>
          <div className="font-['JetBrains_Mono'] text-[9px] text-[#45474D]">#121317 · #CD5E33</div>
        </div>
      </div>

      {/* Component samples */}
      <div className="pt-2 border-t border-[rgba(18,19,23,0.08)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-[#121317] text-white text-[10px] font-medium">
            Primary Pill
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,19,23,0.12)] text-[#121317] text-[10px]">
            Tonal
          </span>
        </div>
        <span className="font-['JetBrains_Mono'] text-[9.5px] text-[#6B7280]">r=9999px</span>
      </div>
    </div>
  );
}
