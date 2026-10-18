import { useMemo } from "react";
import { useNavigate } from "react-router";
import { LazyMotion, domAnimation, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Factory,
  Network,
  ShieldCheck,
  Workflow,
  Cpu,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Infrastructure analysis",
    desc: "We evaluate your current IT environment to uncover bottlenecks, inefficiencies, and opportunities for meaningful transformation.",
    icon: Network,
  },
  {
    title: "Planning & development",
    desc: "Our engineers design a secure integration roadmap that connects your systems, APIs, and data flows into a stable operating model.",
    icon: Workflow,
  },
  {
    title: "Implementation",
    desc: "We connect ERP, CRM, MES, legacy applications, and cloud tools with minimal disruption and no loss of business continuity.",
    icon: Cpu,
  },
  {
    title: "Training & support",
    desc: "We help teams adopt the new infrastructure and provide long-term support for ongoing optimization, governance, and scalability.",
    icon: ShieldCheck,
  },
];

const BENEFITS = [
  "Secure data migration with no loss",
  "Increased performance across all systems and units",
  "Enhanced collaboration across departments",
  "Improved data security and governance",
  "Better visibility across your entire infrastructure",
];

const INDUSTRIES = [
  { title: "Manufacturing", icon: Factory },
  { title: "Logistics", icon: ArrowUpRight },
  { title: "Healthcare", icon: Building2 },
  { title: "Education", icon: Blocks },
  { title: "Retail", icon: BriefcaseBusiness },
  { title: "Professional Services", icon: Network },
];

const TECHNOLOGIES = [
  "API integration",
  "ERP / CRM ",
  "Legacy modernization",
  "Data migration",
  "Process automation",
  "Business intelligence",
  "Cybersecurity",
];

const NeonPill = ({ children, color = "red" }: { children: React.ReactNode; color?: "red" | "slate" }) => (
  <span
    className={`rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] backdrop-blur-md ${
      color === "red"
        ? "border-[#4e26ff]/20 bg-[#4e26ff]/5 text-[#4e26ff]"
        : "border-slate-300 bg-white/5 text-slate-700"
    }`}
  >
    {children}
  </span>
);

export function SoftwareDevelopment() {
  const navigate = useNavigate();

  const cards = useMemo(
    () =>
      CAPABILITIES.map((item, index) => ({
        ...item,
        index,
      })),
    [],
  );

  return (
    <LazyMotion features={domAnimation}>
      <main className="w-full min-h-screen overflow-hidden bg-white text-[#111111] font-sans selection:bg-[#4e26ff] selection:text-white">
        <div className="fixed left-0 top-0 z-0 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4e26ff]/10 blur-[150px] pointer-events-none" />
        <div className="fixed bottom-0 right-0 z-0 h-[600px] w-[600px] translate-x-1/4 translate-y-1/4 rounded-full bg-[#111111]/10 blur-[120px] pointer-events-none" />
        <div
          className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          }}
        />

        <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-16 pt-24 sm:px-6 md:pb-[100px] md:pt-[200px] lg:px-16">
          <m.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-16"
          >
            <div className="w-full flex-1">
              <div className="mb-6 flex items-center gap-4 md:mb-8">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4e26ff] shadow-[0_0_18px_rgba(78,38,255,0.55)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/50 sm:text-xs">
                  01 – capabilities // software development
                </span>
              </div>

              <h1 className="mb-6 text-[clamp(30px,6vw,100px)] font-bold leading-[0.88] tracking-[-0.04em] text-black md:mb-8">
                software development <br />
                <span className="bg-gradient-to-r from-[#4e26ff] to-[#111111] bg-clip-text text-transparent">
                  & intergration
                </span>
              </h1>

              <p className="max-w-2xl text-[clamp(16px,2.3vw,24px)] font-light leading-[1.5] text-black/60 md:leading-[1.6]">
                Arch Computing helps organizations connect platforms, software, and business units into a single, high-performing environment — built for continuity, clarity, and sustainable growth.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <div className="flex w-full flex-col items-start gap-6 lg:items-end">
                <div className="w-full rounded-[28px] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-6 lg:w-[320px]">
                  <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    <span>impact</span>
                    <ArrowUpRight className="h-4 w-4 text-[#4e26ff]" />
                  </div>
                  <div className="text-[2.6rem] font-semibold tracking-[-0.06em] text-slate-900">2–12</div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    Typical project delivery windows for architecture, implementation, and team enablement across critical systems.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("?contact=true")}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-primary px-6 py-4 text-[14px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(78,38,255,0.3)] sm:w-auto"
                >
                  Talk to our team
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white transition-colors group-hover:bg-white/40">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              </div>
            </div>
          </m.div>
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1600px] border-t border-slate-300 px-4 py-16 sm:px-6 md:py-[140px] lg:px-16">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-[clamp(30px,6vw,80px)] font-bold leading-[0.9] tracking-[-0.03em] text-slate-900">
              our integration workflow
            </h2>
            <NeonPill>systems-first approach</NeonPill>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, index) => {
              const Icon = card.icon;

              return (
                <m.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex flex-col overflow-hidden rounded-[32px] border border-slate-300 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#4e26ff]/40 hover:bg-white/[0.06] sm:p-8"
                >
                  <div className="absolute right-0 top-0 p-6 opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100">
                    <Icon className="h-16 w-16 text-[#4e26ff]" />
                  </div>

                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#4e26ff] transition-colors duration-300 group-hover:bg-[#4e26ff]/10">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="relative z-10 mb-4 text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900 sm:text-[22px] lg:text-[24px]">
                    {card.title}
                  </h3>

                  <p className="relative z-10 text-[15px] leading-[1.7] text-black/60">{card.desc}</p>
                </m.div>
              );
            })}
          </div>
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 md:py-16 lg:px-16">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[28px] border border-slate-200 bg-[#111827] p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">Why it matters</p>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,4rem)] font-medium leading-[0.96] tracking-[-0.06em] text-white">
                Take full advantage of a connected, secure, scalable infrastructure.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit}
                  className="rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#4e26ff]/8 text-[#4e26ff]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <p className="text-base leading-7 text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px]">
          <div className=" items-center gap-4 mb-20">
            <h2 className="text-[clamp(20px,3vw,30px)] font-bold leading-[0.85] tracking-[-0.04em]">
              Don't settle from minimum viable - lets build it right.
            </h2>
            <p className="text-black/60 text-lg leading-relaxed font-light mt-6">
                Move beyond prototypes and disconnected tools. Design a system that holds in production.
            </p>
          </div>
          <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-8 py-4 rounded-full font-bold text-[14px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Discuss Architecture 
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
          </button>

          
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 md:py-16 lg:px-16">
          <div className="mb-10 flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">04 — industries we support</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {INDUSTRIES.map(({ title, icon: Icon }) => (
              <div
                key={title}
                className="group rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4f46e5]/40 hover:shadow-[0_18px_40px_rgba(79,70,229,0.1)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition-colors duration-300 group-hover:bg-[#4f46e5]/10 group-hover:text-[#4f46e5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-[1.65rem] font-medium tracking-[-0.05em] text-slate-900">{title}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 md:py-16 lg:px-16">
          <div className="mb-10 flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">05 — technology areas</span>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <div className="flex flex-wrap gap-3">
              {TECHNOLOGIES.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-20 pt-12 sm:px-6 md:pb-24 md:pt-16 lg:px-16">
          <div className="flex flex-col gap-6 rounded-[28px] border border-slate-200 bg-gradient-to-r from-[#4e26ff] to-[#111111] p-8 text-white shadow-[0_24px_60px_rgba(78,38,255,0.15)] md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-100">06 — next step</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,4rem)] font-medium leading-[0.96] tracking-[-0.06em] text-white">
                Build a system that supports growth.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("?contact=true")}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-transform duration-200 hover:-translate-y-0.5"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </LazyMotion>
  );
}

export { SoftwareDevelopment as Pro };
