import { useReducedMotion, LazyMotion, domAnimation, m } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Code, PenTool, Layout, Box, MonitorSmartphone, PenLine } from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════
// arch: the antigravity signature design
// cyber-luxury / dark mode / high-end tech agency
// ═══════════════════════════════════════════════════════════════════════

const SERVICES = [
  {
    title: "brand identity",
    desc: "We build visual systems that command authority. From primary marks to comprehensive guidelines, ensuring absolute consistency.",
    tags: ["logo design", "brand books", "visual language"],
    icon: PenTool,
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]"
  },
  {
    title: "product ui/ux",
    desc: "Frictionless interfaces for complex systems. We architect user journeys that convert, wrapped in aesthetics that build trust.",
    tags: ["web apps", "mobile interfaces", "wireframing"],
    icon: Layout,
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]"
  },
  {
    title: "web design",
    desc: "Marketing sites that don't just look pretty—they perform. High-conversion landing pages and immersive corporate websites.",
    tags: ["landing pages", "corporate sites", "interactions"],
    icon: Code,
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]"
  },
  {
    title: "packaging",
    desc: "Physical manifestations of digital brands. We design packaging that jumps off the shelf and delivers a premium unboxing experience.",
    tags: ["box design", "labeling", "3d rendering"],
    icon: Box,
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]"
  },
  {
    title: "art direction",
    desc: "Defining the overarching visual narrative. We direct photography, illustration styles, and 3D assets to create a cohesive universe.",
    tags: ["photography", "3d assets", "illustration"],
    icon: MonitorSmartphone,
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]"
  },
  {
    title: "motion design",
    desc: "Adding the dimension of time. Micro-interactions, promotional videos, and UI animations that bring static designs to life.",
    tags: ["ui motion", "promos", "lottie"],
    icon: PenLine,
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]"
  }
];

const CASES = [
  {
    title: "Helio FinTech App",
    category: "Product UI/UX",
    date: "09.24",
    img: "/images/pro_bg.png",
    challenge: "Financial tools were fragmented and difficult to trust, leading to hesitation during onboarding and low completion rates.",
    solution: "We redesigned the experience around a clearer decision flow, simplified risk communication, and more confident transactional interactions."
  },
  {
    title: "Aura Skincare Rebrand",
    category: "Brand Identity",
    date: "08.24",
    img: "/images/aura_ai_chat.png",
    challenge: "The brand lacked a distinct visual voice and struggled to feel premium in a crowded wellness market.",
    solution: "We created a refined identity system, elevated packaging language, and a cohesive digital presence that reinforced trust and desirability."
  },
  {
    title: "Merida Labs Dashboard",
    category: "Product UI/UX",
    date: "07.24",
    img: "/images/web_bg.png",
    challenge: "Researchers were drowning in dense data and inconsistent reporting workflows, slowing decisions and reducing visibility.",
    solution: "We restructured the dashboard into a cleaner decision system with layered insights, stronger hierarchy, and clearer operational actions."
  },
  {
    title: "Vanguard Architecture",
    category: "Web Design",
    date: "06.24",
    img: "/images/team_artifact_1782480085547.png",
    challenge: "The studio needed a stronger online presence that translated credibility into high-value client inquiries.",
    solution: "We built a luxury-focused digital narrative with polished storytelling, stronger portfolio framing, and conversion-led landing patterns."
  }
];

// Reusable micro-components
const NeonPill = ({ children, color = "red" }: { children: React.ReactNode, color?: "red" | "dark" }) => (
  <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border border-slate-300 bg-white/5 backdrop-blur-md ${color === "red" ? "text-[#4e26ff]" : "text-[#111111]"}`}>
    {children}
  </span>
);

export function Design() {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <LazyMotion features={domAnimation}>
      <main className="w-full bg-white text-[#111111] min-h-screen font-sans selection:bg-[#4e26ff] selection:text-white overflow-hidden">
        
        {/* Background ambient glow */}
        <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-[#4e26ff]/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-[#111111]/5 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0" />
        
        {/* Noise texture overlay */}
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* HERO SECTION */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="pt-[200px] pb-[100px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-b border-slate-300">
          <m.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16"
          >
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-8">
                <span className="w-2 h-2 bg-[#4e26ff] rounded-full animate-pulse shadow-[0_0_10px_rgba(78,38,255,0.7)]" />
                <span className="font-mono text-xs text-black/50 uppercase tracking-[0.2em]">Service Architecture // 01</span>
              </div>
              
              <h1 className="text-[clamp(30px,6vw,100px)] font-bold leading-[0.85] tracking-[-0.04em] mb-8">
                design beyond <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4e26ff] to-[#111111]">expectation.</span>
              </h1>
              
              <p className="text-[clamp(18px,2vw,24px)] text-black/60 leading-[1.6] max-w-2xl font-light">
                We engineer digital experiences that dominate markets. Not just pretty pixels—calculated, strategic, high-conversion visual architecture.
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-6">
              <div className="w-full lg:w-72 p-6 rounded-2xl bg-white/5 border border-slate-300 backdrop-blur-lg flex flex-col gap-4">
                <div className="flex justify-between items-center text-black/40 text-xs font-mono uppercase tracking-widest">
                  <span>Client Win Rate</span>
                  <ArrowUpRight className="w-4 h-4 text-[#4e26ff]" />
                </div>
                <div className="text-4xl font-bold">98<span className="text-[#4e26ff]">%</span></div>
              </div>
              <button onClick={() => navigate("?contact=true")} className="w-full lg:w-auto bg-gradient-primary text-white px-10 py-5 rounded-full font-bold text-[15px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Initiate Project 
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            </div>
          </m.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* CAPABILITIES (Bento Grid) */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-b border-slate-300">
          <div className="flex justify-between items-end mb-20">
            <h2 className="text-[clamp(40px,5vw,80px)] font-bold leading-[0.9] tracking-[-0.03em]">
              capabilities
            </h2>
            <NeonPill color="yellow">Core Services</NeonPill>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, i) => {
              const Icon = srv.icon;
              return (
                <m.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col p-10 rounded-[32px] bg-white/[0.03] border border-slate-300 hover:bg-white/[0.06] hover:border-slate-300 transition-all duration-500 overflow-hidden ${srv.glow}`}
                >
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 text-[#4e26ff]">
                    <Icon className="w-24 h-24 stroke-[1px]" />
                  </div>
                  
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-slate-300 group-hover:bg-[#4e26ff]/20 transition-colors duration-500">
                    <Icon className="w-5 h-5 text-black group-hover:text-[#4e26ff]" />
                  </div>

                  <h3 className="text-[28px] lg:text-[36px] font-bold leading-[1.1] tracking-[-0.02em] mb-4 relative z-10">
                    {srv.title}
                  </h3>
                  
                  <p className="text-[16px] leading-[1.6] text-black/60 mb-12 max-w-[90%] relative z-10">
                    {srv.desc}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 relative z-10">
                    {srv.tags.map((tag, tIndex) => (
                      <span key={tIndex} className="px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider bg-black/50 border border-slate-200 text-black/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </m.div>
              );
            })}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* SHOWCASE (Cinematic Layout) */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
            <h2 className="text-[clamp(60px,8vw,140px)] font-bold leading-[0.8] tracking-[-0.04em]">
              selected <br />
              <span className="text-black/20">works.</span>
            </h2>
            <div className="max-w-md">
              <p className="text-black/60 text-lg leading-relaxed font-light mb-6">
                A highly curated selection of our recent engagements. We don't just build websites; we architect digital empires.
              </p>
              <button onClick={() => navigate('/resources/case-studies')} className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border border-[#4e26ff]/30 bg-[#4e26ff]/5 backdrop-blur-md text-[#4e26ff] hover:bg-[#4e26ff]/20 transition-all flex items-center gap-2 mt-4">
                View Case Studies <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {CASES.slice(0, 2).map((item, i) => (
              <m.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-slate-200/80 bg-white/80 p-2 shadow-[0_10px_28px_rgba(15,23,42,0.035)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/80 hover:shadow-[0_18px_38px_rgba(79,70,229,0.08)] md:flex-row md:items-stretch md:p-1.5 md:min-h-[280px]"
              >
                <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-slate-100 md:w-[42%] md:flex-shrink-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] md:h-full"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-2.5 md:px-2.5 md:py-2">
                  <span className="mb-2 inline-block font-['Inter'] text-[9px] font-semibold uppercase tracking-[0.16em] text-[#4ea5ff]">
                    {item.category}
                  </span>

                  <h3 className="mb-2 font-bold text-[clamp(1.3rem,1.6vw,1.9rem)] leading-[1] tracking-[-0.05em] text-[#111111] transition-colors duration-300 group-hover:text-[#4e26ff]">
                    {item.title}
                  </h3>

                  <div className="mb-4 grid gap-2.5 md:content-center">
                    <div className="rounded-[12px] border border-slate-200 bg-slate-50/90 p-2.5">
                      <p className="mb-1.5 font-['Inter'] text-[8px] font-semibold uppercase tracking-[0.14em] text-[#8a8f98]">
                        Challenge
                      </p>
                      <p className="font-['Inter'] text-[0.85rem] leading-[1.55] text-[#555555]">
                        {item.challenge}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-indigo-100 bg-indigo-50/80 p-2.5">
                      <p className="mb-1.5 font-['Inter'] text-[8px] font-semibold uppercase tracking-[0.14em] text-[#4e26ff]">
                        How we solved it
                      </p>
                      <p className="font-['Inter'] text-[0.85rem] leading-[1.55] text-[#555555]">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto border-t border-slate-200 pt-3.5">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                      <div className="min-h-[40px]">
                        <div className="font-['Inter'] text-[0.9rem] font-semibold text-[#111111] md:text-[1rem]">
                          98%
                        </div>
                        <div className="mt-1 font-['Inter'] text-[7px] font-medium uppercase tracking-[0.12em] text-[#8a8f98]">
                          CLIENT WIN RATE
                        </div>
                      </div>
                      <div className="min-h-[40px]">
                        <div className="font-['Inter'] text-[0.9rem] font-semibold text-[#111111] md:text-[1rem]">
                          {item.date}
                        </div>
                        <div className="mt-1 font-['Inter'] text-[7px] font-medium uppercase tracking-[0.12em] text-[#8a8f98]">
                          RELEASED
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="mt-4 flex w-full items-center justify-between rounded-full border border-slate-200 bg-[#f8f8f7] px-3 py-2.5 text-left font-['Inter'] text-[8px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-slate-300 hover:bg-white"
                    >
                      <span>Explore</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </button>
                  </div>
                </div>
              </m.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('/resources/case-studies')}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#4e26ff]"
            >
              Explore all case studies
              <ArrowUpRight size={14} className="shrink-0" />
            </button>
          </div>
        </section>

        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px]">
          <div className=" items-center gap-4 mb-20">
            <h2 className="text-[clamp(20px,3vw,30px)] font-bold leading-[0.85] tracking-[-0.04em]">
              Beyond the demo to where things matters.
            </h2>
            <p className="text-black/60 text-lg leading-relaxed font-light mt-6">
                Move beyond prototypes  
            </p>
          </div>
          <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-8 py-4 rounded-full font-bold text-[14px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Discuss Architecture 
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
          </button>

          
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* PHILOSOPHY / CTA (Giant Marquee feel) */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-16">
          <div className="bg-white/5 border border-slate-300 rounded-[40px] p-10 lg:p-24 overflow-hidden relative group">
            {/* Ambient hover glow inside CTA */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-[#00ff66]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-[clamp(40px,6vw,90px)] font-bold leading-[0.9] tracking-[-0.03em] mb-8">
                  stop blending in. <br />
                  <span className="text-[#00ff66]">start dominating.</span>
                </h2>
                <p className="text-xl text-black/60 leading-[1.6] max-w-lg mb-12 font-light">
                  A remarkable result is the consequence of elite execution. We manage the process entirely, allowing you to focus on your business.
                </p>
                <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-10 py-5 rounded-full font-bold text-[15px] flex items-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300">
                  Start a Project <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-8 lg:pt-4">
                <div className="p-8 rounded-2xl bg-transparent/30 border border-slate-300 hover:border-[#4e26ff]/50 transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-4">Timeless, Not Trendy.</h3>
                  <p className="text-black/50 leading-relaxed">We deconstruct trends and utilize them strategically. Our designs remain visually dominant for years, not months.</p>
                </div>
                <div className="p-8 rounded-2xl bg-transparent/30 border border-slate-300 hover:border-[#111111]/10 transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-4">Calculated Execution.</h3>
                  <p className="text-black/50 leading-relaxed">Excellence requires a system. We prioritize, divide into strict stages, and execute flawlessly. No black boxes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </LazyMotion>
  );
}
