import { useReducedMotion, LazyMotion, domAnimation, m } from "motion/react";
import { useState, useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { 
  Network, Search, BrainCircuit, Workflow, MessageSquareText, Zap,
  Database, LineChart, ShieldCheck, Target, ArrowRight, ArrowUpRight
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════
// DATA CONSTANTS & UTILS
// ═══════════════════════════════════════════════════════════════════════
const NeonPill = ({ children, color = "green" }: { children: ReactNode, color?: "green" | "yellow" }) => (
  <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border border-slate-300 bg-white/5 backdrop-blur-md ${color === "green" ? "text-[#4e26ff]" : "text-[#111111]"}`}>
    {children}
  </span>
);

// ═══════════════════════════════════════════════════════════════════════
// HERO: 3D NODE NETWORK SHOWCASE
// ═══════════════════════════════════════════════════════════════════════
function AuraIntelligenceCore({ navigate }: { navigate: any }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 md:pb-[100px] md:pt-[200px] lg:px-16">
      <div className="flex w-full flex-col items-start justify-between gap-10 lg:flex-row lg:items-end lg:gap-16">
        <m.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex-1 pt-8"
        >
          <div className="mb-6 flex items-center gap-4 md:mb-8">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4e26ff] shadow-[0_0_18px_rgba(78,38,255,0.4)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/50 sm:text-xs">Enterprise support // Arch AI</span>
          </div>

          <h1 className="mb-6 text-[clamp(44px,6.5vw,100px)] font-bold leading-[0.9] tracking-[-0.04em] text-black md:mb-8">
            Scaling Customer Support on any platform
          </h1>

          <p className="max-w-2xl text-[clamp(16px,2.3vw,24px)] font-light leading-[1.5] text-black/60 md:leading-[1.6]">
            Autonomous AI agent that answer questions, process orders, and handle customer requests 24/7 with human-grade precision.
          </p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col items-start gap-6 sm:items-end lg:w-[320px] lg:shrink-0"
        >
          <div className="w-full rounded-[28px] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              <span>Impact</span>
              <ArrowUpRight className="h-4 w-4 text-[#4e26ff]" />
            </div>
            <div className="text-[2.6rem] font-semibold tracking-[-0.06em] text-slate-900">24/7</div>
            <p className="mt-4 text-sm leading-6 text-slate-600">Never leave a customer waiting, regardless of timezone.</p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:w-full lg:flex-col">
            <button
              type="button"
              onClick={() => navigate("?contact=true")}
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4e26ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4e26ff]"
            >
              Deploy Agent
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white">
                <ArrowRight className="h-3 w-3" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/docs")}
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4e26ff]"
            >
              View Documentation
            </button>
          </div>
        </m.div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// CAPABILITIES & OUTCOMES
// ═══════════════════════════════════════════════════════════════════════


const AURA_PLATFORM_LAYERS = [
  { icon: Network, title: "Self-improving agent", desc: "Learns from your workflows and customer interactions to improve with every task." },
  { icon: Search, title: "Custom knowledge", desc: "Connects to your internal systems and data so the agent understands your business context." },
  { icon: BrainCircuit, title: "Brand-aware conversations", desc: "Speaks in your tone and reflects your brand across every customer interaction." },
  { icon: Workflow, title: "Customer assistance", desc: "Handles support and service tasks across the journey without slowing your team down." },
  { icon: MessageSquareText, title: "Human handoff", desc: "Escalates complex or sensitive cases with all the relevant context already attached." },
  { icon: ShieldCheck, title: "Embed anywhere", desc: "Works across web, messaging, and internal tools while keeping governance in place." }
];


export function AuraAI() {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const motionProps = (props: any) => (prefersReducedMotion ? {} : props);

  useEffect(() => {
    document.title = "Arch AI | Autonomous Cognitive Architecture";
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <main className="w-full bg-[#F5F5F7] text-[#111111] min-h-screen font-sans selection:bg-[#00ff66] selection:text-black overflow-hidden relative">
        
        {/* Background ambient glow */}
        <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-[#00ff66]/8 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-[#dfff00]/8 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0" />
        
        {/* Noise texture overlay */}
        <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        <AuraIntelligenceCore navigate={navigate} />


        <div className="mx-auto w-full max-w-[1600px] border-t border-slate-300" />

        <section className="py-[140px] px-6 md:px-12 max-w-[1600px] mx-auto w-full border-b border-slate-300 relative z-10">
          <div className="flex justify-between items-end mb-20">
            <h2 className="text-[clamp(40px,5vw,80px)] font-bold leading-[0.9] tracking-[-0.03em]">
              features
            </h2>
            <NeonPill color="green">Adaptive Systems</NeonPill>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AURA_PLATFORM_LAYERS.map((layer, i) => (
              <m.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-10 bg-white border border-slate-300 rounded-[32px] hover:bg-slate-50 hover:border-[#00ff66]/50 transition-all duration-500 group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ff66]/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-300 flex items-center justify-center mb-8 text-[#00ff66] group-hover:scale-110 transition-transform duration-500">
                  <layer.icon size={24} className="stroke-[1.5px]" />
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight relative z-10">{layer.title}</h3>
                <p className="font-light text-black/50 leading-relaxed relative z-10">{layer.desc}</p>
              </m.div>
            ))}
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1600px] border-t border-slate-300" />

        <section className="relative z-10 mx-auto w-full max-w-[1600px] bg-[#f7f7f5] px-6 py-[140px] md:px-12">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500 md:text-[12px]">
                see arch AI in action
              </span>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#fafaf9] px-5 py-4 text-[11px] uppercase tracking-[0.18em] text-slate-600">
                <span>Agent Console</span>
                <span className="rounded-full border border-[#00ff66]/30 bg-[#ecfff3] px-2 py-1 text-[10px] text-[#0a8c40]">Live Demo</span>
              </div>

              <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-r lg:p-8">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Customer support</p>
                      <h3 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-slate-900">Order issue recovery</h3>
                    </div>
                    <div className="rounded-full border border-[#00ff66]/30 bg-[#ebfff1] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0d8d41]">
                      Resolved in 42s
                    </div>
                  </div>

                  <div className="space-y-4 rounded-[22px] border border-slate-200 bg-[#f9fafb] p-5">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">Customer</p>
                      <p className="text-base leading-7 text-slate-700">“My order is marked shipped but I still haven’t gotten the tracking email.”</p>
                    </div>

                    <div className="rounded-2xl border border-[#00ff66]/20 bg-[#ecfff3] p-4">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#0d8d41]">Arch AI</p>
                      <p className="text-base leading-7 text-slate-800">I checked the shipment status, found the carrier label was created 3 hours ago, and sent the customer the real-time tracking link while confirming the delivery window.</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 lg:p-8">
                  <div className="mb-6">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Workflow health</p>
                    <h3 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-slate-900">Live system actions</h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: "Intent recognized", value: "Order tracking", tone: "text-[#0d8d41]" },
                      { label: "Data sync", value: "Carrier API + CRM", tone: "text-[#b58400]" },
                      { label: "Resolution sent", value: "Tracking link + ETA", tone: "text-[#4e26ff]" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-slate-200 bg-[#f9fafb] p-4">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{item.label}</span>
                          <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${item.tone}`}>{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1600px] border-t border-slate-300" />

        {/* Business Outcomes */}
        <section className="relative z-10 mx-auto w-full max-w-[1600px] border-b border-slate-300 bg-[#f3f4f6] px-6 py-[140px] md:px-12">
          <div className="mx-auto max-w-[1400px] text-center">
            <div className="mb-8 text-[11px] font-medium uppercase tracking-[0.28em] text-slate-500 md:text-[12px]">
              delivery signals
            </div>

            <h2 className="mx-auto max-w-[1500px] text-[clamp(44px,5vw,112px)] font-bold leading-[0.92] tracking-[-0.06em] text-slate-900">
              Built for teams that need scalable systems without
              <span className="mt-2 block text-slate-900">unnecessary complexity</span>
            </h2>

            <p className="mx-auto mt-10 max-w-[980px] text-[clamp(18px,2vw,32px)] font-light leading-[1.5] text-slate-600">
              Our work combines product thinking, technical depth, and operational pragmatism so startups can launch well and larger teams can scale with confidence.
            </p>
          </div>
        </section>
        

        <div className="mx-auto w-full max-w-[1600px] border-t border-slate-300" />

        <section className="py-[140px] px-6 md:px-12 max-w-[1600px] mx-auto w-full border-b border-slate-300 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            <div className="w-full lg:w-[40%]">
              <h2 className="text-[clamp(50px,8vw,100px)] font-bold leading-[0.9] tracking-[-0.04em] mb-8">
                business <br />
                <span className="text-black/20">outcomes.</span>
              </h2>
              <p className="text-lg text-black/50 font-light max-w-sm leading-relaxed">
                Avoid technical jargon overload. We deploy intelligence to solve specific operational bottlenecks and drive immediate ROI.
              </p>
            </div>

            <div className="w-full lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { value: "24/7", label: "Respond Instantly", desc: "Never leave a customer waiting regardless of timezone." },
                { value: "-80%", label: "Reduce Repetitive Work", desc: "Eliminate manual data entry, routing, and reporting." },
                { value: "3x", label: "Increase Lead Conv.", desc: "Qualify leads and book meetings while intent is peak." },
                { value: "+45%", label: "Improve CSAT", desc: "Deliver accurate, context-aware support resolutions." }
              ].map((stat, i) => (
                <m.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="flex flex-col p-10 bg-white border border-slate-300 rounded-[32px] hover:border-[#dfff00]/50 transition-all duration-500"
                >
                  <span className="text-5xl lg:text-6xl font-bold tracking-tight text-[#dfff00] mb-6">{stat.value}</span>
                  <span className="text-xl font-bold text-black mb-3">{stat.label}</span>
                  <span className="font-light text-sm text-black/50">{stat.desc}</span>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        
        {/* Final CTA */}
        <section className="py-[140px] px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center bg-white border border-slate-300 rounded-[30px] p-12 lg:p-24 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-[#00ff66]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <h2 className="text-[clamp(40px,6vw,80px)] leading-[0.9] tracking-[-0.04em] font-bold mb-12 relative z-10">
              ready to deploy <br/>
              <span className="text-[#00ff66]">intelligence?</span>
            </h2>                         
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto relative z-10">
              <button
                onClick={() => navigate("?contact=true")}
                className="w-full sm:w-auto min-h-[52px] rounded-full bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4e26ff] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4e26ff]/20"
              >
                Book a Strategy Session
              </button>
              <button
                onClick={() => navigate("/services/web")}
                className="w-full sm:w-auto min-h-[52px] rounded-full border border-slate-300 bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4e26ff]/8"
              >
                Explore Integrations
              </button>
            </div>
          </div>
        </section>

      </main>
    </LazyMotion>
  );
}
