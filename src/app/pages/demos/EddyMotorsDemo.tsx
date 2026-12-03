import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  Car,
  ChevronRight,
  Cpu,
  Disc,
  MapPin,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";
import { CTASection } from "../../components/CTASection";
import {
  AirtelMoneyIcon,
  CardRailIcon,
  MtnMomoIcon,
} from "../../components/shared/ChannelBrandIcons";

type EddyRole = "Driver / Car Owner" | "Field Mechanic" | "Eddy Motors HQ (Wantoni)";
type DispatchMode =
  | "Mobile Rescue Anywhere in Uganda"
  | "Home / Office Pickup & Return"
  | "Drive to Wantoni Workshop (Mukono)";

interface FaultPreset {
  id: string;
  code: string;
  title: string;
  severity: "Safe to Drive" | "Limp to Wantoni" | "Stop & Dispatch Rescue";
  severityColor: string;
  diagnosis: string;
  partsLine: string;
  partsUgx: number;
  laborUgx: number;
  dispatchUgx: number;
}

interface WorkshopSpecialty {
  id: string;
  presetId: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  icon: typeof Wrench;
}

const VEHICLES = [
  "2017 Toyota Harrier (2.0L Petrol)",
  "2018 Subaru Forester XT",
  "2016 Mercedes-Benz C200",
  "2020 Toyota Hilux Double Cab (Diesel)",
  "2019 Nissan X-Trail",
];

const UGANDA_ZONES = [
  { name: "Wantoni, Mukono (Kampala–Jinja Hwy HQ)", eta: "Bay Ready Immediately", feeUgx: 0 },
  { name: "Kampala Metro (Kololo / Ntinda / Nakawa)", eta: "25–40 mins Van ETA", feeUgx: 35000 },
  { name: "Jinja / Lugazi / Seeta Corridor", eta: "20–50 mins Van ETA", feeUgx: 45000 },
  { name: "Entebbe / Wakiso", eta: "45–65 mins Van ETA", feeUgx: 55000 },
  { name: "Mbarara / Masaka / Upcountry Dispatch", eta: "Scheduled Mobile Unit", feeUgx: 120000 },
];

const WORKSHOP_SPECIALTIES: WorkshopSpecialty[] = [
  {
    id: "spec-engine",
    presetId: "p0302",
    title: "Engine & Gearbox Overhaul",
    tag: "DRIVETRAIN · OBD2",
    summary:
      "Full engine timing, head-gasket rebuilds, automatic transmission servicing & live OBD2 misfire diagnostics at Wantoni Bay #01.",
    image: "/assets/arch/demos/eddy-engine-gearbox.jpg",
    icon: Cpu,
  },
  {
    id: "spec-spray",
    presetId: "paint",
    title: "Body Restoration & Spray-Painting",
    tag: "PANEL BEATING · 2K OVEN",
    summary:
      "Panel straightening, rust proofing, bumper reshaping & factory-matched 2K clearcoat oven resprays inside our masked booth.",
    image: "/assets/arch/demos/eddy-spray-booth.jpg",
    icon: Paintbrush,
  },
  {
    id: "spec-align",
    presetId: "align",
    title: "3D Wheel Alignment & Routine Service",
    tag: "SUSPENSION · BRAKES",
    summary:
      "Precision laser camber/toe geometry, shock & bushing replacement, genuine oil/filter changes, and ceramic brake servicing.",
    image: "/assets/arch/demos/eddy-alignment-service.jpg",
    icon: Disc,
  },
  {
    id: "spec-rescue",
    presetId: "alt",
    title: "Uganda-Wide Mobile Rescue Vans",
    tag: "MUKONO · KAMPALA · JINJA+",
    summary:
      "Equipped breakdown vans or enclosed home/office valet pickup anywhere in Uganda when you cannot drive to Wantoni HQ.",
    image: "/assets/arch/demos/eddy-mobile-rescue.jpg",
    icon: Truck,
  },
];

const FAULT_PRESETS: FaultPreset[] = [
  {
    id: "p0302",
    code: "P0302 · ENGINE MISFIRE",
    title: "Engine Shaking + Cylinder 2 Misfire / Engine Tuning",
    severity: "Limp to Wantoni",
    severityColor: "#D97706",
    diagnosis:
      "Primary ignition coil resistance spike on Cylinder #2 causing rough idle under acceleration. Safe for short low-RPM drive (<8 km) to Wantoni Engine Bay #01 or mobile roadside coil swap.",
    partsLine: "Genuine Denso Ignition Coil #2 + Spark Plug Set",
    partsUgx: 185000,
    laborUgx: 55000,
    dispatchUgx: 35000,
  },
  {
    id: "brakes",
    code: "ABS C1241 · BRAKE WEAR",
    title: "Metallic Grinding & Steering Shudder on Braking",
    severity: "Stop & Dispatch Rescue",
    severityColor: "#DC2626",
    diagnosis:
      "Front inner brake pad friction layer depleted (<1.5mm) scoring rotor face. Do not descend steep hills; dispatch Mobile Rescue Van for on-site pad & caliper service.",
    partsLine: "Front Ceramic Pad Set + Rotor Skim & DOT-4 Bleed",
    partsUgx: 240000,
    laborUgx: 85000,
    dispatchUgx: 35000,
  },
  {
    id: "paint",
    code: "BODY · 2K SPRAY PAINT",
    title: "Full Bumper Renovation & Color-Matched 2K Respray",
    severity: "Safe to Drive",
    severityColor: "#0F766E",
    diagnosis:
      "Spectrophotometer paint match, panel filler feathering, primer sealer & dust-free oven clearcoat cure at Eddy Motors Wantoni Body Bay.",
    partsLine: "Dupont 2K Basecoat + Clearcoat + Masked Booth Consumables",
    partsUgx: 290000,
    laborUgx: 195000,
    dispatchUgx: 0,
  },
  {
    id: "align",
    code: "CHASSIS · 3D ALIGNMENT",
    title: "3D Wheel Alignment, Balancing & 10,000km Service",
    severity: "Safe to Drive",
    severityColor: "#0F766E",
    diagnosis:
      "Four-wheel laser toe/camber calibration paired with 5W-30 synthetic oil, genuine oil/air filter change & underbody suspension bush check.",
    partsLine: "5W-30 Full Synthetic 5L + Genuine Filters + Wheel Weights",
    partsUgx: 215000,
    laborUgx: 75000,
    dispatchUgx: 0,
  },
  {
    id: "alt",
    code: "SYS 11.8V · CHARGING",
    title: "Battery Warning Light + Dimming Headlamps",
    severity: "Stop & Dispatch Rescue",
    severityColor: "#DC2626",
    diagnosis:
      "Alternator regulator output fell below 12.1V under load. Vehicle may stall once battery depletes. Field technician dispatched anywhere in Uganda with regulator & load tester.",
    partsLine: "Denso Alternator Brush Pack + Serpentine Belt Check",
    partsUgx: 165000,
    laborUgx: 70000,
    dispatchUgx: 35000,
  },
  {
    id: "cool",
    code: "P0118 · OVERHEAT",
    title: "Temperature Gauge Rising / Cooling Flush",
    severity: "Stop & Dispatch Rescue",
    severityColor: "#DC2626",
    diagnosis:
      "Cooling fan relay timeout or stuck thermostat housing. Shut engine down immediately to protect head gasket; mobile pressure-test van dispatched.",
    partsLine: "OEM Thermostat + Long-Life Red Coolant Flush (4L)",
    partsUgx: 145000,
    laborUgx: 75000,
    dispatchUgx: 35000,
  },
];

const INITIAL_SAFETY_ITEMS = [
  { id: "c1", label: "OBD2 Pre-Scan Fault Freeze-Frame Logged", done: true },
  { id: "c2", label: "Battery Resting & Alternator Load (14.2V)", done: true },
  { id: "c3", label: "Brake Pad Thickness >= 4mm & Fluid Level", done: true },
  { id: "c4", label: "Coolant Pressure & Radiator Fan Kick-In", done: false },
  { id: "c5", label: "Gearbox ATF Level & Lower Control Arm Bushes", done: false },
  { id: "c6", label: "3D Wheel Alignment Toe & Steering Rack Check", done: false },
  { id: "c7", label: "Road Test Along Wantoni Slope Verified", done: false },
  { id: "c8", label: "Driver Digital Photo Sign-Off Captured", done: false },
];

export function EddyMotorsDemo() {
  const [role, setRole] = useState<EddyRole>("Driver / Car Owner");
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [zoneIdx, setZoneIdx] = useState(1);
  const [dispatchMode, setDispatchMode] = useState<DispatchMode>(
    "Mobile Rescue Anywhere in Uganda"
  );
  const [activePresetId, setActivePresetId] = useState<string>("p0302");
  const [customSymptom, setCustomSymptom] = useState("");
  const [aiAnalysed, setAiAnalysed] = useState(true);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Driver <-> Mechanic inspection finding loop
  const [findingSubmitted, setFindingSubmitted] = useState(true);
  const [driverApprovedExtra, setDriverApprovedExtra] = useState(false);
  const [extraFindingText, setExtraFindingText] = useState(
    "Front sway-bar link bush torn (UGX 68,000 parts + labor) — mechanic photo attached."
  );

  // Mechanic state
  const [safetyChecklist, setSafetyChecklist] = useState(INITIAL_SAFETY_ITEMS);
  const [partsRequisitioned, setPartsRequisitioned] = useState(false);
  const [mechanicPayoutReleased, setMechanicPayoutReleased] = useState(false);

  // HQ Workshop bays in Wantoni, Mukono
  const [bays, setBays] = useState([
    { bay: "Bay 01 · Engine & Gearbox Overhaul", vehicle: "2018 Subaru Forester XT", mech: "Eddy M.", status: "In Service" },
    { bay: "Bay 02 · Brakes & 3D Laser Alignment", vehicle: "2019 Nissan X-Trail", mech: "J. Ssemakula", status: "Awaiting Driver Approval" },
    { bay: "Bay 03 · 2K Spray-Paint & Body Oven", vehicle: "2016 Mercedes-Benz C200", mech: "D. Kizza", status: "Cure Cycle · 2h Left" },
    { bay: "Mobile Van #02 · KLA–Jinja Hwy", vehicle: "Active Dispatch (Kampala Rd)", mech: "R. Wasswa", status: "En Route · 18m" },
  ]);

  const activePreset = useMemo(
    () => FAULT_PRESETS.find((f) => f.id === activePresetId) ?? FAULT_PRESETS[0],
    [activePresetId]
  );

  const zone = UGANDA_ZONES[zoneIdx];
  const zoneDispatchFee =
    dispatchMode === "Drive to Wantoni Workshop (Mukono)" ? 0 : zone.feeUgx;
  const quotedTotalUgx =
    activePreset.partsUgx +
    activePreset.laborUgx +
    zoneDispatchFee +
    (driverApprovedExtra ? 68000 : 0);

  const checklistPercent = Math.round(
    (safetyChecklist.filter((i) => i.done).length / safetyChecklist.length) * 100
  );

  const runAiTriage = () => {
    const q = customSymptom.toLowerCase();
    if (q.includes("brake") || q.includes("shudder") || q.includes("grind")) {
      setActivePresetId("brakes");
    } else if (q.includes("paint") || q.includes("dent") || q.includes("spray") || q.includes("body")) {
      setActivePresetId("paint");
    } else if (q.includes("align") || q.includes("service") || q.includes("oil")) {
      setActivePresetId("align");
    } else if (q.includes("battery") || q.includes("light") || q.includes("alternator")) {
      setActivePresetId("alt");
    } else if (q.includes("heat") || q.includes("coolant") || q.includes("boil")) {
      setActivePresetId("cool");
    }
    setAiAnalysed(true);
  };

  const toggleSafetyItem = (id: string) => {
    setSafetyChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const dispatchBookingToHq = () => {
    setBookingConfirmed(true);
    setBays((prev) => [
      {
        bay:
          dispatchMode === "Drive to Wantoni Workshop (Mukono)"
            ? "Bay 04 · Wantoni Priority"
            : "Mobile Van #01 · Dispatched",
        vehicle: `${vehicle.split(" (")[0]} (${activePreset.code})`,
        mech: "R. Wasswa",
        status: zone.eta,
      },
      ...prev.slice(0, 3),
    ]);
  };

  return (
    <div className="bg-[#F6F8FB] text-[#0F141A] min-h-screen">
      {/* Precision Full-Bleed Automotive Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 bg-[#0D1117] text-white border-b border-white/10">
        <img
          src="/assets/arch/demos/eddy-hero.jpg"
          alt="Eddy Motors Performance Workshop & Diagnostics"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D1117]/95 via-[#0D1117]/84 to-[#0D1117]/55"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-['JetBrains_Mono'] mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/demos" className="hover:text-white transition-colors">
              Interactive Demos
            </Link>
            <ChevronRight size={13} />
            <span className="text-orange-400 font-medium">Eddy Motors</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-xs border border-orange-500/50 text-orange-300 mb-4">
                <MapPin size={13} />
                <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em]">
                  WANTONI, MUKONO HQ (KAMPALA–JINJA HWY) · NATIONWIDE UGANDA RESCUE
                </span>
              </div>
              <h1 className="arch-display-xl text-white mb-4">
                Eddy Motors — Driver, Mechanic &amp; Complete Workshop Platform.
              </h1>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Full-spectrum automotive care anchored in Wantoni, Mukono with mobile rescue vans anywhere in Uganda — covering engine &amp; gearbox overhauls, 2K oven spray-painting, 3D laser alignment, routine servicing, and AI OBD2 diagnostics.
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 gap-1">
              {(["Driver / Car Owner", "Field Mechanic", "Eddy Motors HQ (Wantoni)"] as EddyRole[]).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      role === r
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-7 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 px-5 py-3 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-cyan-400 shrink-0" />
              <span>
                <strong>Working Prototype · Sample Fleet &amp; Full Workshop Bays</strong> — Engine/gearbox, paint booth, alignment lift &amp; Uganda roadside rescue.
              </span>
            </div>
            <div className="flex items-center gap-3 font-['JetBrains_Mono'] text-[11px] text-cyan-300">
              <span>MoMo ESCROW PROTECTED</span>
              <span>·</span>
              <span>DIGITAL PHOTO APPROVAL</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <section className="py-12 md:py-16 px-6 md:px-12 max-w-7xl mx-auto">
        {role === "Driver / Car Owner" && (
          <div className="space-y-10">
            {/* Full Workshop Services Visual Showcase (4 Real Photographs) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#EA580C] font-semibold">
                    WANTONI MUKONO WORKSHOP &amp; NATIONWIDE DISPATCH
                  </div>
                  <h2 className="text-xl md:text-2xl font-semibold text-[#0F141A]">
                    Select a Workshop Specialty or Run AI OBD2 Fault Triage
                  </h2>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs text-slate-500">
                  Click any card to pre-load estimate
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WORKSHOP_SPECIALTIES.map((spec) => {
                  const Icon = spec.icon;
                  const active = activePresetId === spec.presetId;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => {
                        setActivePresetId(spec.presetId);
                        setAiAnalysed(true);
                        setBookingConfirmed(false);
                      }}
                      className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                        active
                          ? "border-[#EA580C] ring-2 ring-[#EA580C]/20 shadow-lg"
                          : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                          <img
                            src={spec.image}
                            alt={spec.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/55 to-transparent">
                            <span className="font-['JetBrains_Mono'] text-[9.5px] px-2.5 py-1 rounded-full bg-black/70 text-orange-300 border border-orange-400/40">
                              {spec.tag}
                            </span>
                            <span className="w-7 h-7 rounded-full bg-white/90 text-[#0F141A] flex items-center justify-center">
                              <Icon size={14} />
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="text-base font-semibold text-[#0F141A] mb-1.5">
                            {spec.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{spec.summary}</p>
                        </div>
                      </div>
                      <div className="px-4 pb-4 pt-1 font-['JetBrains_Mono'] text-[11px] font-semibold text-[#EA580C]">
                        {active ? "✓ Loaded in AI Quote" : "Select Service →"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: AI OBD2 & Dispatch Selector */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-7 space-y-6 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Cpu size={18} className="text-[#EA580C]" />
                      <h2 className="text-xl font-semibold text-[#0F141A]">
                        1. AI Symptom, OBD2 &amp; Service Triage
                      </h2>
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[11px] px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                      Aura Auto-Triage Active
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="text-xs">
                      <span className="block font-semibold text-slate-600 mb-1.5">Your Vehicle</span>
                      <select
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium"
                      >
                        {VEHICLES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="text-xs">
                      <span className="block font-semibold text-slate-600 mb-1.5">
                        Your Location in Uganda
                      </span>
                      <select
                        value={zoneIdx}
                        onChange={(e) => setZoneIdx(Number(e.target.value))}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium"
                      >
                        {UGANDA_ZONES.map((z, idx) => (
                          <option key={z.name} value={idx}>
                            {z.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {/* Preset OBD2 / Workshop Service Pills */}
                  <div>
                    <div className="text-xs font-semibold text-slate-600 mb-2">
                      Select OBD2 Fault Code or Workshop Job:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {FAULT_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setActivePresetId(preset.id);
                            setAiAnalysed(true);
                            setBookingConfirmed(false);
                          }}
                          className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            activePresetId === preset.id
                              ? "bg-[#0F141A] text-white border-[#0F141A]"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                          }`}
                        >
                          {preset.code}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Free-text Symptom Runner */}
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      value={customSymptom}
                      onChange={(e) => setCustomSymptom(e.target.value)}
                      placeholder="Describe symptom or job (e.g. 'spray paint', 'brakes shudder', 'wheel alignment')..."
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={runAiTriage}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#DC4E07] text-white px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      <Sparkles size={14} />
                      <span>Analyze Fault</span>
                    </button>
                  </div>

                  {/* Dispatch Mode */}
                  <div>
                    <div className="text-xs font-semibold text-slate-600 mb-2">
                      Service Delivery Preference
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {(
                        [
                          "Mobile Rescue Anywhere in Uganda",
                          "Home / Office Pickup & Return",
                          "Drive to Wantoni Workshop (Mukono)",
                        ] as DispatchMode[]
                      ).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDispatchMode(mode)}
                          className={`p-3 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                            dispatchMode === mode
                              ? "border-[#EA580C] bg-orange-50 text-[#0F141A]"
                              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-[#0F141A]"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Digital Inspection Approval Card */}
                {findingSubmitted && (
                  <div className="rounded-3xl bg-white border border-amber-200 p-6 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm">
                        <AlertTriangle size={16} />
                        <span>Field Mechanic Digital Inspection Finding</span>
                      </div>
                      <span className="font-['JetBrains_Mono'] text-[11px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        Requires Driver Consent
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 mb-4">{extraFindingText}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Zero extra work proceeds unless you explicitly tap Approve below.
                      </span>
                      <button
                        type="button"
                        onClick={() => setDriverApprovedExtra((v) => !v)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          driverApprovedExtra
                            ? "bg-emerald-600 text-white"
                            : "bg-[#0F141A] text-white hover:bg-slate-800"
                        }`}
                      >
                        {driverApprovedExtra
                          ? "✓ Extra Item Approved (+UGX 68,000)"
                          : "Approve Extra Repair (+UGX 68,000)"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Live AI Quote & Dispatch Confirmation */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-[#0D1117] text-white p-6 md:p-7 border border-slate-800 space-y-5 sticky top-24">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-['JetBrains_Mono'] text-[10.5px] uppercase tracking-[0.14em] text-cyan-400">
                      {aiAnalysed ? "AI TRIAGE VERDICT" : "PENDING"}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: activePreset.severityColor }}
                    >
                      {activePreset.severity}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{activePreset.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{activePreset.diagnosis}</p>
                  </div>

                  <div className="rounded-2xl bg-[#151B24] border border-white/10 p-4 space-y-2.5 text-xs">
                    <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-slate-400">
                      GUARANTEED UPFRONT UGX ESTIMATE
                    </div>
                    <div className="flex justify-between text-slate-200">
                      <span>{activePreset.partsLine}</span>
                      <span className="font-['JetBrains_Mono']">
                        UGX {activePreset.partsUgx.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-200">
                      <span>Technician Diagnostics &amp; Labor</span>
                      <span className="font-['JetBrains_Mono']">
                        UGX {activePreset.laborUgx.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-200">
                      <span>Dispatch ({zone.name.split(" (")[0]})</span>
                      <span className="font-['JetBrains_Mono']">
                        UGX {zoneDispatchFee.toLocaleString()}
                      </span>
                    </div>
                    {driverApprovedExtra && (
                      <div className="flex justify-between text-emerald-300">
                        <span>Approved Sway-Bar Link Bush</span>
                        <span className="font-['JetBrains_Mono']">UGX 68,000</span>
                      </div>
                    )}
                    <div className="pt-2.5 border-t border-white/15 flex justify-between text-base font-bold text-orange-400">
                      <span>Total Escrow Cap</span>
                      <span className="font-['JetBrains_Mono']">
                        UGX {quotedTotalUgx.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-300 bg-white/5 rounded-xl px-3.5 py-2.5">
                    <span>Dispatch SLA:</span>
                    <span className="font-['JetBrains_Mono'] text-emerald-400 font-semibold">
                      {zone.eta}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={dispatchBookingToHq}
                    className="w-full py-3.5 rounded-full bg-[#EA580C] hover:bg-[#F97316] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {bookingConfirmed
                      ? "✓ Dispatched to Eddy Motors HQ & Mobile Van"
                      : "Confirm Escrow & Dispatch Mechanic →"}
                  </button>

                  <div className="flex items-center justify-center gap-4 pt-1 opacity-85">
                    <MtnMomoIcon size={18} />
                    <AirtelMoneyIcon size={18} />
                    <CardRailIcon size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {role === "Field Mechanic" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 md:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.14em] text-[#EA580C]">
                    ACTIVE ROADSIDE JOB · VAN #02
                  </div>
                  <h2 className="text-xl font-semibold text-[#0F141A]">
                    8-Point Safety &amp; Roadworthiness Checklist ({checklistPercent}%)
                  </h2>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs font-bold px-3 py-1 rounded-full bg-slate-100">
                  {vehicle.split(" (")[0]}
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] transition-all duration-300"
                  style={{ width: `${checklistPercent}%` }}
                />
              </div>

              <div className="space-y-2.5">
                {safetyChecklist.map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      item.done
                        ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleSafetyItem(item.id)}
                      className="w-4 h-4 accent-emerald-700"
                    />
                    <span className="text-sm font-medium">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
                <h3 className="text-lg font-semibold text-[#0F141A]">
                  Push Digital Finding to Car Owner
                </h3>
                <textarea
                  rows={3}
                  value={extraFindingText}
                  onChange={(e) => setExtraFindingText(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 text-xs"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFindingSubmitted(true)}
                    className="px-4 py-2 rounded-full bg-[#0F141A] hover:bg-[#EA580C] transition-colors text-white text-xs font-semibold cursor-pointer"
                  >
                    Send Finding for Driver Approval
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartsRequisitioned(true)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      partsRequisitioned
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
                        : "bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100 hover:border-slate-400"
                    }`}
                  >
                    {partsRequisitioned
                      ? "✓ Wantoni Parts Reserved"
                      : "Reserve Parts at Wantoni HQ"}
                  </button>
                </div>
              </div>

              <div className="rounded-3xl bg-[#0D1117] text-white p-6 space-y-4">
                <div className="font-['JetBrains_Mono'] text-[11px] text-emerald-400 uppercase tracking-[0.14em]">
                  MECHANIC INSTANT PAYOUT LEDGER
                </div>
                <div className="text-2xl font-['JetBrains_Mono'] font-bold">
                  UGX {(activePreset.laborUgx * 0.72).toLocaleString()}
                </div>
                <p className="text-xs text-slate-300">
                  Released automatically to mechanic MTN MoMo once 8/8 safety checklist reaches 100% and driver signs off.
                </p>
                <button
                  type="button"
                  onClick={() => setMechanicPayoutReleased(true)}
                  className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                >
                  {mechanicPayoutReleased
                    ? "✓ MoMo Payout Disbursed to Technician"
                    : "Complete Job & Release MoMo Payout"}
                </button>
              </div>
            </div>
          </div>
        )}

        {role === "Eddy Motors HQ (Wantoni)" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="font-['JetBrains_Mono'] text-[10.5px] text-slate-500 uppercase">
                  WANTONI BAYS OCCUPIED
                </div>
                <div className="text-2xl font-bold mt-1">3 / 4 Bays</div>
                <div className="text-xs text-emerald-700 mt-1">Kampala–Jinja Rd Garage</div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="font-['JetBrains_Mono'] text-[10.5px] text-slate-500 uppercase">
                  MOBILE VANS ACTIVE
                </div>
                <div className="text-2xl font-bold mt-1">2 Units</div>
                <div className="text-xs text-slate-600 mt-1">Kampala &amp; Jinja Corridor</div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="font-['JetBrains_Mono'] text-[10.5px] text-slate-500 uppercase">
                  ESCROW HELD TODAY
                </div>
                <div className="text-2xl font-bold mt-1 font-['JetBrains_Mono']">
                  UGX {(1845000 + (bookingConfirmed ? quotedTotalUgx : 0)).toLocaleString()}
                </div>
                <div className="text-xs text-slate-600 mt-1">MTN MoMo + Airtel + Card</div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <div className="font-['JetBrains_Mono'] text-[10.5px] text-slate-500 uppercase">
                  AVERAGE RESCUE ETA
                </div>
                <div className="text-2xl font-bold mt-1 text-[#EA580C]">24 mins</div>
                <div className="text-xs text-slate-600 mt-1">Mukono &amp; Greater Kampala</div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Wrench size={17} className="text-[#EA580C]" />
                  <h2 className="text-lg font-semibold">
                    Wantoni, Mukono Workshop Bays &amp; Nationwide Rescue Fleet
                  </h2>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs text-emerald-700">● Live Sync</span>
              </div>
              <div className="divide-y divide-slate-100">
                {bays.map((b) => (
                  <div
                    key={b.bay + b.vehicle}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      {b.bay.includes("Mobile") ? (
                        <Truck size={18} className="text-[#EA580C] shrink-0" />
                      ) : (
                        <Car size={18} className="text-slate-700 shrink-0" />
                      )}
                      <div>
                        <div className="text-sm font-semibold text-[#0F141A]">{b.bay}</div>
                        <div className="text-xs text-slate-600">
                          {b.vehicle} · Technician: {b.mech}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 font-['JetBrains_Mono'] text-xs font-medium text-slate-800 self-start sm:self-center">
                      {b.status}
                    </span>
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
