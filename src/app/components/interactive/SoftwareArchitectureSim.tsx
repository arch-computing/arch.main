import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Wifi, WifiOff, RefreshCw, Shield, Lock, Unlock, Terminal, Pause, Play } from "lucide-react";
import { useAutoShowcase } from "../../hooks/useAutoShowcase";

type RoleKey = "Admin" | "Teacher" | "Finance";

const ROLE_DATA: Record<
  RoleKey,
  {
    badge: string;
    canWrite: string[];
    restricted: string[];
    sampleAction: string;
    payload: Record<string, unknown>;
  }
> = {
  Admin: {
    badge: "Full Cohort & User Governance",
    canWrite: ["Manage staff roles & cohorts", "Approve final report batches", "Export full audit logs"],
    restricted: ["Cannot purge immutable financial audit rows"],
    sampleAction: "POST /api/cohorts/p5-blue/approve-reports",
    payload: {
      actor_role: "admin",
      cohort_id: "P5-BLUE-2026",
      learners_verified: 42,
      pdf_batch_status: "SIGNED_READY",
      timestamp: "2026-12-01T10:15:00Z",
    },
  },
  Teacher: {
    badge: "Scoped Marks & Attendance Entry",
    canWrite: ["Submit subject marks for assigned cohorts", "Mark daily roll call offline", "Preview class report drafts"],
    restricted: ["Locked out of bursar fees & other teachers' classes"],
    sampleAction: "POST /api/marks/offline-sync",
    payload: {
      actor_role: "teacher",
      subject: "Mathematics",
      cohort: "P4-WEST",
      records_queued: 18,
      sync_strategy: "powersync_wa_sqlite_merge",
    },
  },
  Finance: {
    badge: "Mobile Money & Fee Reconciliation",
    canWrite: ["Reconcile MTN MoMo & Airtel references", "Issue verified fee receipts", "Export termly balance sheets"],
    restricted: ["Read-only view of academic marks"],
    sampleAction: "POST /api/payments/reconcile-momo",
    payload: {
      actor_role: "finance",
      rail: "MTN_MOMO_UG",
      tx_ref: "MOMO-849201-KLA",
      amount_ugx: 420000,
      reconciled: true,
    },
  },
};

export function SoftwareArchitectureSim() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [role, setRole] = useState<RoleKey>("Teacher");
  const [offline, setOffline] = useState(false);
  const [queueCount, setQueueCount] = useState(3);
  const [syncedNotice, setSyncedNotice] = useState(false);
  const beatRef = useRef(0);

  const { isAutoPlaying, pause, toggleAutoPlay, hoverHandlers } = useAutoShowcase({
    containerRef,
    firstDelayMs: 1700,
    intervalMs: 4100,
    onTick: () => {
      const s = (beatRef.current + 1) % 5;
      beatRef.current = s;
      if (s === 0) {
        setRole("Teacher");
        setOffline(false);
        setQueueCount(3);
        setSyncedNotice(false);
      } else if (s === 1) {
        setOffline(true);
        setQueueCount(4);
        setSyncedNotice(false);
      } else if (s === 2) {
        setRole("Finance");
        setOffline(false);
        setSyncedNotice(false);
      } else if (s === 3) {
        setRole("Admin");
        setQueueCount(2);
        setSyncedNotice(false);
      } else {
        setOffline(false);
        setQueueCount(0);
        setSyncedNotice(true);
      }
    },
  });

  const info = ROLE_DATA[role];

  const handleQueueEdit = () => {
    pause();
    setQueueCount((c) => c + 1);
    setSyncedNotice(false);
  };

  const handleSync = () => {
    pause();
    setOffline(false);
    setQueueCount(0);
    setSyncedNotice(true);
  };

  return (
    <div
      ref={containerRef}
      {...hoverHandlers}
      className="rounded-3xl bg-white border border-[rgba(18,19,23,0.09)] ring-1 ring-inset ring-black/[0.04] shadow-[0_14px_38px_rgba(18,19,23,0.06)] overflow-hidden"
    >
      {/* Top Window Chrome */}
      <div className="px-5 py-3.5 bg-[#121317] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Operational Architecture Simulator · Multi-Role &amp; Offline Queue</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              pause();
              setOffline((v) => !v);
              setSyncedNotice(false);
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-['JetBrains_Mono'] inline-flex items-center gap-1.5 border ${
              offline
                ? "bg-[rgba(205,94,51,0.22)] border-[rgba(205,94,51,0.5)] text-[#F4A282]"
                : "bg-white/10 border-white/15 text-emerald-300"
            }`}
          >
            {offline ? <WifiOff size={12} /> : <Wifi size={12} />}
            <span>{offline ? "OFFLINE (INDEXEDDB)" : "ONLINE SYNC"}</span>
          </button>
          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={isAutoPlaying ? "Pause architecture simulator" : "Resume architecture simulator"}
            className="px-2.5 py-1 rounded-full text-[10px] font-['JetBrains_Mono'] uppercase inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/15 text-white"
          >
            {isAutoPlaying ? <Pause size={10} className="text-emerald-400" /> : <Play size={10} className="text-[#F4A282]" />}
            <span>{isAutoPlaying ? "Live" : "Paused"}</span>
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Role Selector & Offline Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] mb-2">
              1. SWITCH USER PERMISSION ROLE
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["Teacher", "Finance", "Admin"] as RoleKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    pause();
                    setRole(key);
                    setSyncedNotice(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all active:scale-[0.98] cursor-pointer ${
                    role === key
                      ? "bg-[#121317] text-white border-[#121317] shadow-xs"
                      : "bg-[#F8F9FC] text-[#45474D] border-[rgba(18,19,23,0.08)] hover:bg-[#EFF2F7]"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8F9FC] border border-[rgba(18,19,23,0.08)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.12em] text-[#CD5E33]">
                {info.badge}
              </span>
              <Shield size={14} className="text-[#CD5E33]" />
            </div>

            <div className="space-y-1.5">
              {info.canWrite.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs text-[#121317]">
                  <Unlock size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
              {info.restricted.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs text-[#6B7280]">
                  <Lock size={12} className="text-[#CD5E33] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleQueueEdit}
              className="px-4 py-2 rounded-full bg-[#EFF2F7] hover:bg-[#E6EAF0] text-[#121317] text-xs font-medium"
            >
              Queue Offline Action ({queueCount})
            </button>
            <button
              type="button"
              onClick={handleSync}
              className="px-4 py-2 rounded-full bg-[#CD5E33] hover:bg-[#B54D25] text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <RefreshCw size={12} />
              <span>{syncedNotice ? "Flushed to DB ✓" : "Sync Queued Edits"}</span>
            </button>
          </div>
        </div>

        {/* Right Live Event & API Payload Stream */}
        <div className="lg:col-span-7 rounded-2xl bg-[#121317] text-[#F8F9FC] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-[#F4A282]">
                <Terminal size={13} />
                <span>{info.sampleAction}</span>
              </div>
              <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-emerald-400">
                RLS VERIFIED
              </span>
            </div>

            <motion.pre
              key={role + String(queueCount) + String(syncedNotice)}
              initial={reduceMotion ? false : { opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="font-['JetBrains_Mono'] text-[12px] leading-relaxed text-[#D1D5DB] overflow-x-auto"
            >
              {JSON.stringify(
                {
                  ...info.payload,
                  offline_queue_depth: queueCount,
                  connection_mode: offline ? "indexeddb_queued" : "postgresql_live",
                },
                null,
                2
              )}
            </motion.pre>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-['JetBrains_Mono'] text-[#A1A6B3]">
            <span>IDEMPOTENT RETRY PROTECTION: ON</span>
            <span>AUDIT TRAIL: APPEND-ONLY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
