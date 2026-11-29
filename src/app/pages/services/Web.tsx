import { useReducedMotion, LazyMotion, domAnimation, m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Code, Layout, Globe, Server, Layers, Cpu, Smartphone, ShoppingCart, Share2 } from "lucide-react";
import archMarkDark from "../../../assets/arch-mark-dark.svg";
import { TechSection } from "../../components/TechSection";

// ═══════════════════════════════════════════════════════════════════════
// arch: cyber-luxury web engineering
// ═══════════════════════════════════════════════════════════════════════

const SERVICES = [
  {
    title: "landing page",
    desc: "A highly-optimized one-page site with targeted information regarding a product or service designed to turn visitors into customers at maximum conversion rates.",
    tags: ["lead generation", "new launch", "events"],
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]",
    icon: Globe
  },
  {
    title: "corporate website",
    desc: "A powerful company representation on the internet. Contains information about the company's activities, services, catalogs, and acts as the digital headquarters.",
    tags: ["brand", "company", "group"],
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]",
    icon: Layout
  },
  {
    title: "multipage website",
    desc: "Complex architecture with a branched sitemap. Contains multiple portals and subpages within a structured menu, usually duplicated across several localized languages.",
    tags: ["branched sitemap", "unlimited scalability", "multilingual"],
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]",
    icon: Layers
  },
    {
    title: "ecommerce platforms",
    desc: "We develop different eCom solutions depending on the goals and business needs from simple online stores with a fast launch to the enterprise level which help brands succeed online.",
    tags: ["online stores", "professional native solution", "standard professional solution", "native enterprise solution"],
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]",
    icon: ShoppingCart
  },
  {
    title: "mobile dev",
    desc: "We build cross-platform apps that run on iOS and Android through a single code base to expand reach, decrease risks and maximize velocity; create exceptional apps with attractive design.",
    tags: ["android app", "iOS app", "cross-platform app", "design and modernization"],
    glow: "group-hover:shadow-[0_0_40px_rgba(223,255,0,0.15)]",
    icon: Smartphone
  },
  {
    title: "social commerce",
    desc: "Social commerce sells products directly through social networks. It differs from Social Media Marketing in that you offer users the opportunity to make a purchase directly on the network they are using.",
    tags: ["effective sales", "customization", "usability"],
    glow: "group-hover:shadow-[0_0_40px_rgba(0,255,102,0.15)]",
    icon: Share2
  }
];


const PRICING_FACTORS = [
  {
    title: "functional",
    desc: "The need to add personal accounts, secure authentication, real-time feeds, complex state management, or e-commerce capabilities.",
    icon: Cpu
  },
  {
    title: "complexity",
    desc: "A single landing page is faster to engineer than a multi-page corporate portal with CMS integration and custom 3D webGL assets.",
    icon: Layers
  },
  {
    title: "content",
    desc: "Whether we are responsible for the creation of high-end promotional videos, 3D renders, copywriting, or bespoke Lottie animations.",
    icon: Smartphone
  },
  {
    title: "services",
    desc: "Connecting external third-party tools, ERP/CRM integrations, complex analytics pipelines, and advanced SEO architectures.",
    icon: Server
  }
];

const CASES = [
  {
    title: "CMMZE",
    category: "Web Design",
    date: "07.24",
    img: "/images/pro_bg.png",
    challenge: "The digital experience needed a clearer way to present its offer and build confidence with visitors.",
    solution: "We shaped the page around a direct content hierarchy, cohesive visual language, and focused calls to action."
  },
  {
    title: "Zero E",
    category: "Web Design",
    date: "07.24",
    img: "/images/web_bg.png",
    challenge: "Visitors needed a faster path from discovering the brand to understanding its offer and taking action.",
    solution: "We streamlined the page structure, made key information easier to scan, and brought calls to action into the main journey."
  },
  {
    title: "Revo Analytics",
    category: "Web Design",
    date: "06.24",
    img: "/images/bakery_landing.png",
    challenge: "The product story needed to make a complex analytics offer easier to understand at a glance.",
    solution: "We organized the content into a clearer narrative with stronger hierarchy and a more purposeful page flow."
  },
  {
    title: "Lamar Enterprise",
    category: "Web Design",
    date: "05.24",
    img: "/images/team_artifact_1782480085547.png",
    challenge: "The website needed to communicate enterprise capabilities without overwhelming prospective clients.",
    solution: "We clarified the information architecture and gave the core services and next steps more visible placement."
  }
];

const NeonPill = ({ children, color = "red" }: { children: React.ReactNode, color?: "red" | "dark" }) => (
  <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border border-slate-300 bg-white/5 backdrop-blur-md ${color === "red" ? "text-[#4e26ff]" : "text-[#111111]"}`}>
    {children}
  </span>
);

export function Web() {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  // Macbook tilt animation
  const macbookRef = useRef(null);
  const { scrollYProgress: macbookScroll } = useScroll({
    target: macbookRef,
    offset: ["start end", "center center"]
  });
  const macbookRotateX = useTransform(macbookScroll, [0, 1], [15, 0]);
  const macbookScale = useTransform(macbookScroll, [0, 1], [0.9, 1]);
  const macbookY = useTransform(macbookScroll, [0, 1], [100, 0]);

  return (
    <LazyMotion features={domAnimation}>
      <main className="w-full bg-white text-[#111111] min-h-screen font-sans selection:bg-[#4e26ff] selection:text-white overflow-hidden">
        
        {/* Background ambient glow */}
        <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-[#4e26ff]/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-[#111111]/10 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0" />
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* HERO SECTION */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="pt-[200px] pb-[100px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10">
          <m.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-24"
          >
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-8">
                <img src={archMarkDark} alt="Arch Computing Logo" className="w-8 h-8 object-contain" />
                <span className="font-mono text-xs text-black/50 uppercase tracking-[0.2em]">01 – Capabilities - Web</span>
              </div>
              
              <h1 className="text-[clamp(30px,6vw,100px)] font-bold leading-[0.85] tracking-[-0.04em] mb-8">
                web engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4e26ff] to-[#111111]">{"{ smart approach }"}</span>
              </h1>
            </div>

            <div className="w-full lg:w-1/3 flex flex-col items-start lg:items-end gap-6 text-left lg:text-right">
              <p className="text-black/60 text-lg leading-relaxed font-light mb-4">
                Develop websites with an eye on SEO-optimization and extreme performance. We have over six years' experience creating user focused and highly effective websites using agile principles.
              </p>
              <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-8 py-4 rounded-full font-bold text-[14px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Discuss Architecture 
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            </div>
          </m.div>

          {/* Cinematic Macbook Tilt */}
          <div className="w-full flex justify-center perspective-[2000px] mt-12">
            <m.div
              ref={macbookRef}
              style={{
                rotateX: prefersReducedMotion ? 0 : macbookRotateX,
                scale: prefersReducedMotion ? 1 : macbookScale,
                y: prefersReducedMotion ? 0 : macbookY,
                transformStyle: "preserve-3d",
              }}
              className="w-full max-w-[1400px] relative rounded-[32px] overflow-hidden shadow-[0_0_80px_rgba(223,255,0,0.1)] border border-slate-300 bg-white/5"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 pointer-events-none" />
              <img 
                src="/images/web_bg.png" 
                alt="Web Engineering Dashboard" 
                className="w-full h-auto object-cover aspect-[16/9] lg:aspect-[21/9] mix-blend-luminosity opacity-80"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center w-full">
                <Code className="w-16 h-16 text-[#4e26ff] mx-auto mb-6 opacity-80" />
                <div className="text-3xl font-bold tracking-widest uppercase opacity-90">engineered for scale</div>
              </div>
            </m.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* SERVICES CARDS */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px]">
          <div className="flex items-center gap-4 mb-20">
            <span className="font-mono text-xs text-black/50 uppercase tracking-[0.2em]">02 – Our Services</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, i) => {
              const Icon = srv.icon;
              return (
                <m.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col p-10 lg:p-12 rounded-[40px] bg-white/[0.03] border border-slate-300 hover:bg-white/[0.06] hover:border-slate-300 transition-all duration-500 overflow-hidden ${srv.glow}`}
                >
                  {/* Subtle gradient background inspired by the screenshots but adapted for dark mode */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <h3 className="text-[40px] lg:text-[56px] font-bold leading-[0.9] tracking-[-0.04em] mb-8 relative z-10">
                    {srv.title.split(' ').map((word, wIdx) => (
                      <span key={wIdx} className="block">{word}</span>
                    ))}
                  </h3>
                  
                  <p className="text-[16px] leading-[1.6] text-black/60 mb-16 relative z-10 font-light">
                    {srv.desc}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 relative z-10">
                    {srv.tags.map((tag, tIndex) => (
                      <span key={tIndex} className="px-4 py-2 rounded-full text-[12px] font-medium tracking-wide bg-white/10 border border-slate-200 text-black/80 backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </m.div>
              );
            })}
          </div>
        </section>

        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px]">
          <div className=" items-center gap-4 mb-20">
            <h2 className="text-[clamp(20px,3vw,30px)] font-bold leading-[0.85] tracking-[-0.04em]">
              move beyond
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
        {/* PRICING FACTORS */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            {/* Left sticky headline */}
            <div className="lg:sticky lg:top-32 h-max">
              <h2 className="text-[clamp(50px,6vw,100px)] font-bold leading-[0.9] tracking-[-0.04em] mb-12">
                What does <br />
                the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4e26ff] to-[#111111]">{"{ price }"}</span> <br />
                depend on
              </h2>
              
              <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-8 py-4 rounded-full font-bold text-[14px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group mt-12 w-max">
                Become a client <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right side factors */}
            <div className="flex flex-col gap-12">
              {PRICING_FACTORS.map((factor, i) => {
                const Icon = factor.icon;
                return (
                  <m.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="group"
                  >
                    <div className="flex items-center gap-6 mb-4">
                      <h3 className="text-[40px] lg:text-[60px] font-bold leading-[1.0] tracking-[-0.03em] group-hover:text-[#4e26ff] transition-colors duration-300">
                        {factor.title}
                      </h3>
                    </div>
                    <p className="text-[18px] text-black/50 leading-[1.6] font-light max-w-lg">
                      {factor.desc}
                    </p>
                  </m.div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* CASES SHOWCASE */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-8">
            <h2 className="text-[clamp(60px,8vw,140px)] font-bold leading-[0.85] tracking-[-0.04em]">
              user friendly
            </h2>
            <div className="max-w-md">
              <NeonPill color="green">AND HIGH QUALITY</NeonPill>
              <p className="text-black/60 text-lg leading-relaxed font-light mt-6">
                Using clear calls to action, smooth and fast functionality and breathtaking visual designs, we help increase your website's traffic, conversions and, ultimately, your business' revenue.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {CASES.slice(0, 2).map((item, i) => (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-slate-200/80 bg-white/80 p-2 shadow-[0_10px_28px_rgba(15,23,42,0.035)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/80 hover:shadow-[0_18px_38px_rgba(79,70,229,0.08)] md:min-h-[280px] md:flex-row md:items-stretch md:p-1.5"
              >
                <div className="overflow-hidden rounded-[14px] border border-slate-200 bg-slate-100 md:w-[42%] md:flex-shrink-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] md:h-full"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-2.5 md:px-2.5 md:py-2">
                  <span className="mb-2 inline-block font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563eb]">
                    {item.category}
                  </span>

                  <h3 className="mb-3 font-bold text-[clamp(1.5rem,1.8vw,2.1rem)] leading-[1.05] tracking-[-0.04em] text-[#111111] transition-colors duration-300 group-hover:text-[#4e26ff]">
                    {item.title}
                  </h3>

                  <div className="mb-4 grid gap-2.5 md:content-center">
                    <div className="rounded-[12px] border border-slate-200 bg-slate-50/90 p-2.5">
                      <p className="mb-1.5 font-['Inter'] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#626b78]">
                        Challenge
                      </p>
                      <p className="font-['Inter'] text-[1rem] leading-[1.55] text-[#3f4650]">
                        {item.challenge}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-indigo-100 bg-indigo-50/80 p-2.5">
                      <p className="mb-1.5 font-['Inter'] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4e26ff]">
                        How we solved it
                      </p>
                      <p className="font-['Inter'] text-[1rem] leading-[1.55] text-[#3f4650]">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto border-t border-slate-200 pt-3.5">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                      <div className="min-h-[40px]">
                        <div className="font-['Inter'] text-[1.1rem] font-semibold text-[#111111]">
                          98%
                        </div>
                        <div className="mt-1 font-['Inter'] text-[9px] font-medium uppercase tracking-[0.1em] text-[#626b78]">
                          CLIENT WIN RATE
                        </div>
                      </div>
                      <div className="min-h-[40px]">
                        <div className="font-['Inter'] text-[1.1rem] font-semibold text-[#111111]">
                          {item.date}
                        </div>
                        <div className="mt-1 font-['Inter'] text-[9px] font-medium uppercase tracking-[0.1em] text-[#626b78]">
                          RELEASED
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="mt-4 flex w-full items-center justify-between rounded-full border border-slate-200 bg-[#f8f8f7] px-3 py-2.5 text-left font-['Inter'] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors duration-200 hover:border-slate-300 hover:bg-white"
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

        <TechSection />

      </main>
    </LazyMotion>
  );
}
