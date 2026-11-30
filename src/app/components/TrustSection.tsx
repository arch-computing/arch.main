import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  Users, 
  FileText, 
  GraduationCap, 
  CalendarCheck, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { DottedBg } from "./shared/DottedBg";

const SHOWCASE_SCREENS = [
  {
    id: "control-room",
    title: "Control Room",
    label: "Operations & Telemetry",
    icon: BarChart3,
    image: "/images/showcase/control-room.jpg",
    headline: "Academic & Reporting Control Room",
    description: "Real-time cohort telemetry, mark pipeline verification, and automated deadline tracking across secular and theology departments.",
    specs: ["Live sync pipeline", "Cohort mean progression", "Deadline outlier audits"],
    tech: ["React 18", "Supabase", "Telemetry Engine"]
  },
  {
    id: "marks-entry",
    title: "Marks Entry",
    label: "Dual-Curriculum Grid",
    icon: Layers,
    image: "/images/showcase/marks-entry.jpg",
    headline: "High-Throughput Assessment Matrix",
    description: "Accelerated keyboard-navigable mark entry for 20+ teachers, handling nursery letter grades and percentage scales simultaneously.",
    specs: ["Keyboard shortcuts (Ctrl+S)", "Real-time mean auto-calculation", "Instant validation"],
    tech: ["Optimistic UI", "PostgreSQL", "Audit Trail"]
  },
  {
    id: "report-cards",
    title: "Report Studio",
    label: "Bilingual PDF Engine",
    icon: FileText,
    image: "/images/showcase/report-cards.jpg",
    headline: "Dual-Curriculum Bilingual Report Generation",
    description: "Automated generation of composite English and Arabic academic dossiers, complete with digital signatures, grading keys, and official stamps.",
    specs: ["Batch PDF generation", "Right-to-Left Arabic typography", "One-click cohort printing"],
    tech: ["Client-Side PDF", "Arabic Typography", "Print Ready"]
  },
  {
    id: "classes-cohorts",
    title: "Class Cohorts",
    label: "Enrollment & Streams",
    icon: GraduationCap,
    image: "/images/showcase/classes-cohorts.jpg",
    headline: "Cohort & Stream Architecture",
    description: "Hierarchical management of 19 active class streams across Nursery, Lower Primary, Upper Primary, and dedicated Theology divisions.",
    specs: ["19 active cohorts", "Multi-stream navigation", "Dual enrollment mapping"],
    tech: ["State Sync", "Role-Based Access", "IndexedDB"]
  },
  {
    id: "attendance-roster",
    title: "Daily Roll Call",
    label: "Real-Time Attendance",
    icon: CalendarCheck,
    image: "/images/showcase/attendance-roster.png",
    headline: "Class Attendance & Daily Roll Call",
    description: "Streamlined attendance tracking synchronized directly into final student report card metrics with single-tap cohort status recording.",
    specs: ["Auto-sync to report cards", "Quick-mark cohort buttons", "Printable roll-call rosters"],
    tech: ["Real-time Sync", "Touch Optimized", "Offline Queue"]
  }
];

const VERIFIED_STATS = [
  { value: "207", label: "Enrolled Learners", sub: "19 active cohorts managed" },
  { value: "19", label: "Active Staff", sub: "Assigned teachers & instructors" },
  { value: "1,600+", label: "Assessment Records", sub: "Logged in live marks pipeline" },
  { value: "100%", label: "Verified Production", sub: "Live institutional deployment" }
];

export function TrustSection() {
  const [activeTab, setActiveTab] = useState(0);
  const activeScreen = SHOWCASE_SCREENS[activeTab];

  return (
    <section id="proof" className="py-24 md:py-32 relative overflow-hidden border-y border-slate-100 bg-[#FCFBF9]">
      <DottedBg opacity={0.25} />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-800">
              Verified In Production
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-['Inter'] font-semibold tracking-tight text-slate-900 leading-[1.15] mb-5">
            Architected for critical operations.
          </h2>
          
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            We engineer mission-critical digital systems that solve real administrative bottlenecks.
            Here is a look inside our live school management and bilingual reporting system in active daily use.
          </p>
        </div>

        {/* Verified Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {VERIFIED_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/70 shadow-sm flex flex-col justify-between"
            >
              <div className="text-3xl md:text-4xl font-['Inter'] font-bold text-slate-900 tracking-tight mb-1">
                {stat.value}
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Showcase Frame */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          {/* Tabs bar */}
          <div className="flex items-center gap-2 p-3 md:p-4 bg-slate-50/80 border-b border-slate-200/70 overflow-x-auto no-scrollbar">
            {SHOWCASE_SCREENS.map((screen, idx) => {
              const Icon = screen.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-white text-indigo-600 shadow-sm border border-slate-200/80 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                  }`}
                >
                  <Icon size={16} className={isActive ? "text-indigo-600" : "text-slate-400"} />
                  <span>{screen.title}</span>
                  <span className="text-xs opacity-60 hidden sm:inline">· {screen.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Screen Display */}
          <div className="p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Screenshot Preview */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreen.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-900 group"
                  >
                    {/* Window Title Bar */}
                    <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 text-xs text-slate-400 font-mono">
                          arch-engine // {activeScreen.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                        <CheckCircle2 size={12} />
                        <span>Live Production Telemetry</span>
                      </div>
                    </div>

                    {/* Image */}
                    <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                      <img
                        src={activeScreen.image}
                        alt={activeScreen.headline}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                <p className="text-xs text-slate-400 mt-2.5 italic text-center md:text-left">
                  * Note: School name and student records redacted in public showcases to preserve institutional data privacy.
                </p>
              </div>

              {/* Screen Specs & Details */}
              <div className="lg:col-span-4 flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                    {activeScreen.label}
                  </div>
                  <h3 className="text-xl md:text-2xl font-['Inter'] font-bold text-slate-900 mb-3 leading-snug">
                    {activeScreen.headline}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {activeScreen.description}
                  </p>

                  <div className="space-y-2.5 mb-8">
                    {activeScreen.specs.map((spec) => (
                      <div key={spec} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2.5">
                    Engineering Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeScreen.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
