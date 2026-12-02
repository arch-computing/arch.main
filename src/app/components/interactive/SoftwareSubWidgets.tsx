import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  CreditCard,
  KeyRound,
  Lock,
  Minus,
  Package,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  Terminal,
  UserCheck,
} from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";
import { AirtelMoneyIcon, CardRailIcon, MtnMomoIcon } from "../shared/ChannelBrandIcons";

/* -------------------------------------------------------------------------- */
/* 1. CustomSaaSWidget                                                        */
/* -------------------------------------------------------------------------- */

type WorkspaceId = "kampala-academy" | "nkubu-pharmacy" | "mukono-wholesale";
type TenantRole = "Org Owner" | "Operations Staff" | "Billing Admin";

interface WorkspaceMeta {
  id: WorkspaceId;
  name: string;
  tenantSlug: string;
  tenantUuid: string;
  tier: string;
  seatsUsed: string;
  region: string;
  isolationPolicy: string;
  sampleTable: string;
  visibleRecords: number;
}

const WORKSPACES: WorkspaceMeta[] = [
  {
    id: "kampala-academy",
    name: "Kampala Academy",
    tenantSlug: "kla-academy",
    tenantUuid: "ten_01j9k2_kla",
    tier: "Scale Tier",
    seatsUsed: "24 / 50 seats",
    region: "Kampala, UG",
    isolationPolicy: "auth.jwt() ->> 'tenant_id' = row.tenant_id",
    sampleTable: "academic_cohorts",
    visibleRecords: 19,
  },
  {
    id: "nkubu-pharmacy",
    name: "Nkubu Pharmacy",
    tenantSlug: "nkubu-rx",
    tenantUuid: "ten_04m8p1_nkb",
    tier: "Growth Tier",
    seatsUsed: "12 / 25 seats",
    region: "Central Region",
    isolationPolicy: "auth.jwt() ->> 'tenant_id' = row.tenant_id",
    sampleTable: "dispensary_batches",
    visibleRecords: 148,
  },
  {
    id: "mukono-wholesale",
    name: "Mukono Wholesale",
    tenantSlug: "mukono-dist",
    tenantUuid: "ten_09r5v4_mkn",
    tier: "Enterprise Tier",
    seatsUsed: "38 / 100 seats",
    region: "Mukono, UG",
    isolationPolicy: "auth.jwt() ->> 'tenant_id' = row.tenant_id",
    sampleTable: "branch_ledgers",
    visibleRecords: 312,
  },
];

const TENANT_ROLE_PERMS: Record<
  TenantRole,
  { scope: string; allowed: string[]; blocked: string[] }
> = {
  "Org Owner": {
    scope: "tenant:*",
    allowed: [
      "Invite & revoke workspace team members",
      "Configure subscription tier & billing rails",
      "Export tenant-scoped audit logs & backups",
    ],
    blocked: ["Cross-tenant platform tables remain strictly unreachable"],
  },
  "Operations Staff": {
    scope: "tenant:ops_write",
    allowed: [
      "Create & update daily operational records",
      "Filter & export assigned workspace reports",
      "Queue offline updates for auto-reconciliation",
    ],
    blocked: ["Locked out of subscription billing & member role changes"],
  },
  "Billing Admin": {
    scope: "tenant:billing_read_write",
    allowed: [
      "Manage MTN MoMo, Airtel Money & Card invoices",
      "Download monthly subscription & seat receipts",
      "Configure webhook & payout notifications",
    ],
    blocked: ["Read-only access to operational staff workflows"],
  },
};

export function CustomSaaSWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<WorkspaceId>("kampala-academy");
  const [role, setRole] = useState<TenantRole>("Org Owner");
  const [isolationChecked, setIsolationChecked] = useState(true);
  const [crossTenantBlockedCount, setCrossTenantBlockedCount] = useState(1);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 4200,
    onTick: () => {
      const combos: Array<[WorkspaceId, TenantRole]> = [
        ["kampala-academy", "Org Owner"],
        ["nkubu-pharmacy", "Operations Staff"],
        ["mukono-wholesale", "Billing Admin"],
      ];
      beatRef.current = (beatRef.current + 1) % combos.length;
      const [wsId, nextRole] = combos[beatRef.current];
      setSelectedId(wsId);
      setRole(nextRole);
      setCrossTenantBlockedCount((c) => c + 1);
    },
  });

  const activeWorkspace =
    WORKSPACES.find((w) => w.id === selectedId) ?? WORKSPACES[0];
  const roleData = TENANT_ROLE_PERMS[role];

  const handleRunIsolationCheck = () => {
    pause();
    setIsolationChecked(true);
    setCrossTenantBlockedCount((prev) => prev + 1);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Multi-Tenant Workspace Sandbox · PostgreSQL Row-Level Isolation</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[rgba(205,94,51,0.2)] border border-[rgba(205,94,51,0.45)] font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
            {activeWorkspace.tier} · {activeWorkspace.seatsUsed}
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause SaaS workspace demo" : "Resume SaaS workspace demo"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2">
              1. SWITCH TENANT WORKSPACE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {WORKSPACES.map((ws) => {
                const isSelected = ws.id === selectedId;
                return (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => {
                      pause();
                      setSelectedId(ws.id);
                    }}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      isSelected
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-[#F8F9FC] text-[#121317] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <Building2
                        size={13}
                        className={isSelected ? "text-[#CD5E33]" : "text-[#6B7280]"}
                      />
                      <span
                        className={`font-['JetBrains_Mono'] text-[9.5px] uppercase ${
                          isSelected ? "text-[#F4A282]" : "text-[#6B7280]"
                        }`}
                      >
                        {ws.tier.split(" ")[0]}
                      </span>
                    </div>
                    <div className="text-xs font-medium truncate">{ws.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2">
              2. TOGGLE WORKSPACE ROLE
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(TENANT_ROLE_PERMS) as TenantRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-medium border transition-colors ${
                    role === r
                      ? "bg-[#CD5E33] text-white border-[#CD5E33]"
                      : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#CD5E33]">
                ROLE SCOPE: {roleData.scope}
              </span>
              <UserCheck size={14} className="text-[#CD5E33]" />
            </div>
            <ul className="space-y-1.5">
              {roleData.allowed.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#121317]">
                  <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
              {roleData.blocked.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#6B7280]">
                  <Lock size={13} className="text-[#CD5E33] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleRunIsolationCheck}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Run Tenant Row-Isolation Check</span>
          </button>
        </div>

        {/* Right Isolation Inspector */}
        <div className="lg:col-span-6 rounded-2xl bg-[#121317] text-[#F8F9FC] p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
                <KeyRound size={13} />
                <span>RLS POLICY · {activeWorkspace.tenantSlug}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-['JetBrains_Mono'] text-[10px] text-emerald-300">
                {isolationChecked ? "ISOLATION VERIFIED ✓" : "CHECKING"}
              </span>
            </div>

            <motion.div
              key={activeWorkspace.id + role + String(crossTenantBlockedCount)}
              initial={reduceMotion ? false : { opacity: 0.65, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-3">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase">
                    Scoped Rows Returned
                  </div>
                  <div className="text-xl font-semibold text-white mt-1">
                    {activeWorkspace.visibleRecords}
                  </div>
                  <div className="font-['JetBrains_Mono'] text-[10px] text-emerald-400 mt-0.5">
                    table: {activeWorkspace.sampleTable}
                  </div>
                </div>
                <div className="rounded-xl bg-[#1B1C22] border border-white/10 p-3">
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#A1A6B3] uppercase">
                    Cross-Tenant Leak
                  </div>
                  <div className="text-xl font-semibold text-white mt-1">0 rows</div>
                  <div className="font-['JetBrains_Mono'] text-[10px] text-[#F4A282] mt-0.5">
                    {crossTenantBlockedCount} probe(s) blocked
                  </div>
                </div>
              </div>

              <pre className="font-['JetBrains_Mono'] text-[11.5px] leading-relaxed text-[#D1D5DB] bg-[#0B0C0F] rounded-xl p-4 border border-white/10 overflow-x-auto">
                {JSON.stringify(
                  {
                    active_tenant: activeWorkspace.name,
                    tenant_id: activeWorkspace.tenantUuid,
                    subscription_tier: activeWorkspace.tier,
                    actor_role: role,
                    permission_scope: roleData.scope,
                    rls_predicate: activeWorkspace.isolationPolicy,
                    cross_tenant_probe: "403_BLOCKED_AT_DB_LAYER",
                  },
                  null,
                  2
                )}
              </pre>
            </motion.div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-['JetBrains_Mono'] text-[#A1A6B3]">
            <span>REGION: {activeWorkspace.region}</span>
            <span>TENANT CONTEXT: STRICT JWT</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. InternalToolsWidget                                                     */
/* -------------------------------------------------------------------------- */

type QueueFilter = "All" | "Pending Approval" | "Approved";

interface ApprovalItem {
  id: string;
  department: string;
  title: string;
  requester: string;
  amountUgx: number;
  status: "Pending Approval" | "Approved";
  submittedAt: string;
}

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: "REQ-408",
    department: "Academic Ops",
    title: "Term Report Card Print Batch (207 learners)",
    requester: "Registrar Desk",
    amountUgx: 640000,
    status: "Pending Approval",
    submittedAt: "09:14 EAT",
  },
  {
    id: "REQ-409",
    department: "Logistics",
    title: "Mukono Branch Stock Replenishment PO",
    requester: "Depot Lead",
    amountUgx: 1850000,
    status: "Pending Approval",
    submittedAt: "10:02 EAT",
  },
  {
    id: "REQ-410",
    department: "Finance",
    title: "Weekly MTN MoMo Supplier Settlement",
    requester: "Accounts Officer",
    amountUgx: 1220000,
    status: "Pending Approval",
    submittedAt: "10:45 EAT",
  },
  {
    id: "REQ-405",
    department: "Facilities",
    title: "Solar Backup Inverter Maintenance",
    requester: "Site Operations",
    amountUgx: 480000,
    status: "Approved",
    submittedAt: "Yesterday",
  },
];

export function InternalToolsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<QueueFilter>("All");
  const [items, setItems] = useState<ApprovalItem[]>(INITIAL_APPROVALS);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      const filters: QueueFilter[] = ["All", "Pending Approval", "Approved"];
      setFilter((prev) => filters[(filters.indexOf(prev) + 1) % filters.length]);
    },
  });

  const pendingCount = items.filter((i) => i.status === "Pending Approval").length;
  const approvedCount = items.filter((i) => i.status === "Approved").length;
  const approvedValue = items
    .filter((i) => i.status === "Approved")
    .reduce((sum, item) => sum + item.amountUgx, 0);

  const visibleItems = items.filter((item) =>
    filter === "All" ? true : item.status === filter
  );

  const handleApprove = (id: string) => {
    pause();
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Approved" } : item
      )
    );
  };

  const handleReset = () => {
    pause();
    setItems(INITIAL_APPROVALS);
    setFilter("All");
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Internal ERP Control Room · Department Approval Queue</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 font-['JetBrains_Mono'] text-[11px] text-[#F8F9FC] inline-flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw size={11} />
            <span>Reset Demo Queue</span>
          </button>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause ERP queue tour" : "Resume ERP queue tour"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Live KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
              Pending Approvals
            </div>
            <div className="text-2xl font-semibold text-[#121317] mt-1">
              {pendingCount}
            </div>
            <div className="text-xs text-[#CD5E33] mt-0.5">
              {pendingCount === 0 ? "Queue cleared" : "Awaiting manager sign-off"}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280]">
              Approved Requests
            </div>
            <div className="text-2xl font-semibold text-[#121317] mt-1">
              {approvedCount}
            </div>
            <div className="text-xs text-emerald-700 mt-0.5">
              Audit trail stamped &amp; locked
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF6F3] border border-[rgba(205,94,51,0.2)] p-4">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#CD5E33]">
              Cleared Spend (UGX)
            </div>
            <div className="text-2xl font-semibold text-[#121317] mt-1">
              UGX {approvedValue.toLocaleString()}
            </div>
            <div className="text-xs text-[#45474D] mt-0.5">
              Synced to finance ledger
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Pending Approval", "Approved"] as QueueFilter[]).map(
              (tab) => {
                const count =
                  tab === "All"
                    ? items.length
                    : items.filter((i) => i.status === tab).length;
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? "bg-[#121317] text-white border-[#121317]"
                        : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                    }`}
                  >
                    {tab} ({count})
                  </button>
                );
              }
            )}
          </div>
          <span className="font-['JetBrains_Mono'] text-[11px] text-[#6B7280]">
            CLICK APPROVE TO UPDATE LIVE LEDGER
          </span>
        </div>

        {/* Queue Rows */}
        <div className="space-y-3">
          {visibleItems.length === 0 ? (
            <div className="rounded-2xl bg-[#F8F9FC] border border-dashed border-[rgba(18,19,23,0.14)] p-8 text-center text-sm text-[#6B7280]">
              No requests match the &ldquo;{filter}&rdquo; filter. Switch tabs or reset the queue.
            </div>
          ) : (
            visibleItems.map((item) => (
              <motion.div
                key={item.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0.75 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-['JetBrains_Mono'] text-[11px] font-medium text-[#CD5E33]">
                      {item.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[rgba(18,19,23,0.08)] text-[11px] font-medium text-[#121317]">
                      {item.department}
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      {item.requester} · {item.submittedAt}
                    </span>
                  </div>
                  <div className="text-[15px] font-medium text-[#121317]">
                    {item.title}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="font-['JetBrains_Mono'] text-xs font-semibold text-[#121317]">
                      UGX {item.amountUgx.toLocaleString()}
                    </div>
                    <div
                      className={`font-['JetBrains_Mono'] text-[10px] uppercase ${
                        item.status === "Approved"
                          ? "text-emerald-700"
                          : "text-[#CD5E33]"
                      }`}
                    >
                      {item.status}
                    </div>
                  </div>

                  {item.status === "Pending Approval" ? (
                    <button
                      type="button"
                      onClick={() => handleApprove(item.id)}
                      className="px-4 py-2 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium transition-colors"
                    >
                      Approve
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                      <CheckCircle2 size={13} />
                      <span>Approved</span>
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. PosInventoryWidget                                                      */
/* -------------------------------------------------------------------------- */

type BranchName = "Kampala Flagship" | "Mukono Depot";

interface SkuStockItem {
  sku: string;
  name: string;
  unitPriceUgx: number;
  threshold: number;
  stock: Record<BranchName, number>;
}

const INITIAL_SKUS: SkuStockItem[] = [
  {
    sku: "SKU-104",
    name: "Thermal Receipt Roll Pack (10s)",
    unitPriceUgx: 35000,
    threshold: 8,
    stock: { "Kampala Flagship": 11, "Mukono Depot": 6 },
  },
  {
    sku: "SKU-209",
    name: "20L Cooking Oil Jerrycan",
    unitPriceUgx: 138000,
    threshold: 10,
    stock: { "Kampala Flagship": 14, "Mukono Depot": 12 },
  },
  {
    sku: "SKU-318",
    name: "POS Barcode Scanner USB",
    unitPriceUgx: 165000,
    threshold: 4,
    stock: { "Kampala Flagship": 5, "Mukono Depot": 3 },
  },
];

export function PosInventoryWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [branch, setBranch] = useState<BranchName>("Kampala Flagship");
  const [skus, setSkus] = useState<SkuStockItem[]>(INITIAL_SKUS);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      setBranch((prev) => (prev === "Kampala Flagship" ? "Mukono Depot" : "Kampala Flagship"));
    },
  });

  const adjustStock = (skuCode: string, delta: number) => {
    pause();
    setSkus((prev) =>
      prev.map((item) => {
        if (item.sku !== skuCode) return item;
        const current = item.stock[branch];
        const next = Math.max(0, current + delta);
        return {
          ...item,
          stock: {
            ...item.stock,
            [branch]: next,
          },
        };
      })
    );
  };

  const lowStockItems = skus.filter(
    (item) => item.stock[branch] <= item.threshold
  );
  const totalBranchUnits = skus.reduce(
    (sum, item) => sum + item.stock[branch],
    0
  );

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Multi-Branch POS &amp; Stock Ledger · Live Threshold Monitor</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-['JetBrains_Mono'] text-[11px] text-[#A1A6B3]">
            TOTAL IN BRANCH: {totalBranchUnits} UNITS
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause POS branch tour" : "Resume POS branch tour"}
            className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Branch Switcher + Alert Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(["Kampala Flagship", "Mukono Depot"] as BranchName[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`px-4 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                  branch === b
                    ? "bg-[#121317] text-white border-[#121317]"
                    : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div
            className={`px-4 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 ${
              lowStockItems.length > 0
                ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.35)] text-[#B54D25]"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            {lowStockItems.length > 0 ? (
              <>
                <AlertTriangle size={14} className="text-[#CD5E33] shrink-0" />
                <span>
                  Low-stock alert: {lowStockItems.length} SKU
                  {lowStockItems.length > 1 ? "s" : ""} at/below reorder point
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                <span>All SKUs healthy in {branch}</span>
              </>
            )}
          </div>
        </div>

        {/* SKU Table Cards */}
        <div className="space-y-3">
          {skus.map((item) => {
            const qty = item.stock[branch];
            const isLow = qty <= item.threshold;
            return (
              <div
                key={item.sku}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  isLow
                    ? "bg-[#FAF6F3] border-[rgba(205,94,51,0.35)]"
                    : "bg-[#F8F9FC] border-[rgba(18,19,23,0.08)]"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-['JetBrains_Mono'] text-[11px] font-medium text-[#121317]">
                      <Package size={12} className="text-[#CD5E33]" />
                      {item.sku}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[10.5px] text-[#6B7280]">
                      Reorder threshold: &le; {item.threshold}
                    </span>
                    {isLow && (
                      <span className="px-2 py-0.5 rounded-full bg-[#CD5E33] text-white font-['JetBrains_Mono'] text-[10px] font-semibold uppercase">
                        LOW STOCK ALERT
                      </span>
                    )}
                  </div>
                  <div className="text-[15px] font-medium text-[#121317]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    Unit price: UGX {item.unitPriceUgx.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <div className="flex items-center gap-2 bg-white rounded-full border border-[rgba(18,19,23,0.1)] p-1">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} stock`}
                      onClick={() => adjustStock(item.sku, -1)}
                      className="w-8 h-8 rounded-full bg-[#F8F9FC] hover:bg-[#EFF2F7] text-[#121317] flex items-center justify-center transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-12 text-center font-['JetBrains_Mono'] text-sm font-semibold text-[#121317]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} stock`}
                      onClick={() => adjustStock(item.sku, 1)}
                      className="w-8 h-8 rounded-full bg-[#121317] hover:bg-[#2F3034] text-white flex items-center justify-center transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ApiPaymentsWidget                                                       */
/* -------------------------------------------------------------------------- */

type PaymentRail = "MTN MoMo" | "Airtel Money" | "Card";

interface RailConfig {
  rail: PaymentRail;
  providerCode: string;
  endpoint: string;
  samplePhoneOrMask: string;
  amountUgx: number;
  signaturePreview: string;
}

const RAIL_CONFIGS: Record<PaymentRail, RailConfig> = {
  "MTN MoMo": {
    rail: "MTN MoMo",
    providerCode: "MTN_MOMO_UG",
    endpoint: "POST /webhooks/payments/mtn-momo",
    samplePhoneOrMask: "+256 772 ••• 814",
    amountUgx: 420000,
    signaturePreview: "sha256=9f4c21a8e07b4d31c852e6b4f019a7cd",
  },
  "Airtel Money": {
    rail: "Airtel Money",
    providerCode: "AIRTEL_MONEY_UG",
    endpoint: "POST /webhooks/payments/airtel",
    samplePhoneOrMask: "+256 704 ••• 291",
    amountUgx: 285000,
    signaturePreview: "sha256=3b8e70f5d12a94c6a71e80b2c59d14ef",
  },
  Card: {
    rail: "Card",
    providerCode: "CARD_GATEWAY_UGX",
    endpoint: "POST /webhooks/payments/card",
    samplePhoneOrMask: "VISA •••• 4821",
    amountUgx: 1150000,
    signaturePreview: "sha256=7d1a59c4e28b03f6d942c1a8e75f60bd",
  },
};

export function ApiPaymentsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [rail, setRail] = useState<PaymentRail>("MTN MoMo");
  const [triggerCount, setTriggerCount] = useState(1);
  const [verified, setVerified] = useState(true);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1750,
    intervalMs: 4200,
    onTick: () => {
      const rails: PaymentRail[] = ["MTN MoMo", "Airtel Money", "Card"];
      beatRef.current = (beatRef.current + 1) % (rails.length * 2);
      const railIdx = Math.floor(beatRef.current / 2);
      setRail(rails[railIdx]);
      if (beatRef.current % 2 === 0) {
        setVerified(false);
      } else {
        setTriggerCount((c) => c + 1);
        setVerified(true);
      }
    },
  });

  const cfg = RAIL_CONFIGS[rail];

  const handleSelectRail = (nextRail: PaymentRail) => {
    pause();
    setRail(nextRail);
    setVerified(false);
  };

  const handleTriggerWebhook = () => {
    pause();
    setTriggerCount((c) => c + 1);
    setVerified(true);
  };

  const payload = {
    event: "payment.collection.settled",
    delivery_id: `wh_evt_00${triggerCount}_${cfg.providerCode.toLowerCase()}`,
    rail: cfg.providerCode,
    payer_ref: cfg.samplePhoneOrMask,
    amount_ugx: cfg.amountUgx,
    idempotency_key: `idem_${cfg.providerCode}_${100 + triggerCount}`,
    hmac_verified: verified,
    ledger_status: verified ? "RECONCILED_200_OK" : "AWAITING_WEBHOOK_TRIGGER",
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>REST &amp; Webhook Verifier · HMAC SHA-256 Signature Check</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[11px] border ${
              verified
                ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                : "bg-white/10 border-white/15 text-[#A1A6B3]"
            }`}
          >
            {verified ? "HMAC SHA-256 VERIFIED ✓" : "READY TO TRIGGER"}
          </span>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause webhook tour" : "Resume webhook tour"}
            className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-['JetBrains_Mono'] text-[10px] uppercase inline-flex items-center gap-1 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Rail Selector & Trigger */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2">
              1. SELECT PAYMENT RAIL
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["MTN MoMo", "Airtel Money", "Card"] as PaymentRail[]).map(
                (r) => {
                  const active = rail === r;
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
                      onClick={() => handleSelectRail(r)}
                      className={`py-2.5 px-2.5 rounded-xl text-xs font-medium border flex flex-col items-center gap-1.5 transition-colors ${
                        active
                          ? "bg-[#121317] text-white border-[#121317]"
                          : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                      }`}
                    >
                      <RailIcon size={18} />
                      <span>{r}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 space-y-2.5">
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#CD5E33]">
              WEBHOOK HEADERS
            </div>
            <div className="font-['JetBrains_Mono'] text-[11px] text-[#121317] break-all">
              <span className="text-[#6B7280]">X-Arch-Signature:</span>{" "}
              {cfg.signaturePreview}
            </div>
            <div className="font-['JetBrains_Mono'] text-[11px] text-[#121317]">
              <span className="text-[#6B7280]">Endpoint:</span> {cfg.endpoint}
            </div>
            <div className="font-['JetBrains_Mono'] text-[11px] text-[#121317]">
              <span className="text-[#6B7280]">Amount:</span> UGX{" "}
              {cfg.amountUgx.toLocaleString()}
            </div>
          </div>

          <button
            type="button"
            onClick={handleTriggerWebhook}
            className="w-full px-5 py-3 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Send size={13} />
            <span>Trigger Signed Webhook</span>
          </button>
        </div>

        {/* Right JSON Payload Inspector */}
        <div className="lg:col-span-7 rounded-2xl bg-[#121317] text-[#F8F9FC] p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
                <Terminal size={13} />
                <span>{cfg.endpoint}</span>
              </div>
              <span
                className={`font-['JetBrains_Mono'] text-[10px] px-2.5 py-0.5 rounded-full ${
                  verified
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/10 text-[#A1A6B3]"
                }`}
              >
                {verified ? "200 OK · SIGNATURE VALID" : "PENDING DISPATCH"}
              </span>
            </div>

            <motion.pre
              key={rail + String(triggerCount) + String(verified)}
              initial={reduceMotion ? false : { opacity: 0.65 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="font-['JetBrains_Mono'] text-[12px] leading-relaxed text-[#D1D5DB] overflow-x-auto"
            >
              {JSON.stringify(payload, null, 2)}
            </motion.pre>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
            <span>HASH: HMAC-SHA256 CONSTANT-TIME</span>
            <span>REPLAY GUARD: IDEMPOTENCY KEY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
