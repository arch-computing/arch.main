import { useReducedMotion, LazyMotion, domAnimation, m } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowRight,
  ShieldCheck,
  Gauge,
  Database as DatabaseIcon,
  CloudCog,
  ArrowUpRight,
  Workflow,
  DatabaseZap,
  Sparkles
} from "lucide-react";

const OFFERINGS = [
  {
    title: "database design & architecture",
    desc: "We design efficient data models, access patterns, and indexing strategies that balance performance, security, and long-term scalability for your business."
  },
  {
    title: "custom database development",
    desc: "We build tailored database systems for your workflows, reporting needs, and internal processes — from transactional platforms to analytics-ready structures."
  },
  {
    title: "migration & modernization",
    desc: "We safely migrate, merge, and modernize legacy systems to improve reliability, reduce operational risk, and support sustainable growth."
  },
  {
    title: "performance tuning & optimization",
    desc: "We optimize queries, storage patterns, and deployment architecture so your systems remain fast, secure, and ready for growth."
  },
  {
    title: "strategic consulting",
    desc: "Our consultants help you choose the right technologies, define efficient data models, and align every decision with compliance and business goals."
  },
  {
    title: "integration & maintenance",
    desc: "We connect databases with your existing tools, improve operational continuity, and support monitoring, maintenance, and long-term performance."
  }
];

const TIMELINE = [
  {
    step: "01",
    title: "requirements gathering & analysis",
    desc: "We review your current data ecosystem, business rules, and goals to define the right solution before implementation begins."
  },
  {
    step: "02",
    title: "conceptual & logical modeling",
    desc: "We map entities, relationships, and business logic into clear logical models that improve integrity and reduce duplication."
  },
  {
    step: "03",
    title: "physical design & implementation",
    desc: "We define the database structure, indexes, constraints, backups, and security rules before deploying the chosen technology stack."
  },
  {
    step: "04",
    title: "testing, deployment & maintenance",
    desc: "We validate performance and reliability, then support ongoing optimization, recovery planning, and system evolution as your needs change."
  }
];

const DATABASE_TYPES = [
 
  {
    title: "document-oriented databases",
    desc: "Store semi-structured content in scalable document formats that are easy to update and maintain."
  },
  {
    title: "relational databases",
    desc: "Implement proven SQL-based systems for structured data, transactional consistency, and dependable operations."
  },
  {
    title: "navigational databases",
    desc: "Support efficient record access and workflow-driven navigation with systems designed around your operations."
  },
 
 
];

const ADVANTAGES = [
  {
    title: "reduction in costs & time",
    desc: "Optimized database architecture lowers maintenance overhead, speeds up operations, and helps teams work with less waste.",
    icon: Gauge
  },
  {
    title: "increased productivity",
    desc: "Well-structured access, reporting, and interfaces accelerate day-to-day work and free teams to focus on higher-value priorities.",
    icon: DatabaseIcon
  },
  {
    title: "improved data quality",
    desc: "Clear models, validation rules, and migration frameworks improve consistency and support stronger decisions across the business.",
    icon: ShieldCheck
  },
  {
    title: "insightful analytics",
    desc: "Tailored structures support deeper reporting, forecasting, and business intelligence without rigid off-the-shelf constraints.",
    icon: CloudCog
  }
];

const STATS = [
  { value: "3+", label: "years of database experience" },
  { value: "40+", label: "clients worldwide" },
  { value: "160+", label: "in-house specialists" }
];

const NeonPill = ({ children, color = "red" }: { children: React.ReactNode; color?: "red" | "dark" | "yellow" }) => (
  <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border border-slate-300 bg-white/5 backdrop-blur-md ${color === "red" ? "text-[#4e26ff]" : color === "yellow" ? "text-amber-600" : "text-[#111111]"}`}>
    {children}
  </span>
);

export function Database() {
  const navigate = useNavigate();

  return (
    <LazyMotion features={domAnimation}>
      <main className="w-full bg-white text-[#111111] min-h-screen font-sans selection:bg-[#4e26ff] selection:text-white overflow-hidden">
        <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-[#4e26ff]/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-[#111111]/5 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0" />
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-16 md:pt-[200px] md:pb-[100px] w-full max-w-[1600px] mx-auto relative z-10 border-b border-slate-300">
          <m.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 lg:gap-16"
          >
            <div className="flex-1 w-full">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="w-2 h-2 bg-[#4e26ff] rounded-full animate-pulse shadow-[0_0_10px_rgba(78,38,255,0.7)]" />
                <span className="font-mono text-[10px] sm:text-xs text-black/50 uppercase tracking-[0.18em] sm:tracking-[0.2em]">01 – Capabilities // Database</span>
              </div>

              <h1 className="text-[clamp(30px,6vw,100px)] font-bold leading-[0.88] tracking-[-0.04em] mb-6 md:mb-8">
                database design<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4e26ff] to-[#111111]">& development</span>
              </h1>

              <p className="text-[clamp(16px,2.3vw,24px)] text-black/60 leading-[1.5] md:leading-[1.6] max-w-2xl font-light">
                Arch Computing  delivers secure, scalable data foundations for businesses that need reliable systems, smarter reporting, and better operational decision-making.
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-6">
              <div className="w-full lg:w-80 p-5 sm:p-6 rounded-2xl bg-white/5 border border-slate-300 backdrop-blur-lg flex flex-col gap-4">
                <div className="flex justify-between items-center text-black/40 text-xs font-mono uppercase tracking-widest">
                  <span>dedicated database experts</span>
                  <ArrowUpRight className="w-4 h-4 text-[#4e26ff]" />
                </div>
                <div className="text-4xl font-bold">24/7<span className="text-[#4e26ff]"> support</span></div>
              </div>

              <button onClick={() => navigate("?contact=true")} className="w-full sm:w-auto bg-gradient-primary text-white px-6 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-[14px] sm:text-[15px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Talk to our team
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            </div>
          </m.div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/5 p-4 sm:p-5 backdrop-blur-sm">
                <div className="text-2xl sm:text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-xs sm:text-sm text-black/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-16 md:py-[140px] w-full max-w-[1600px] mx-auto relative z-10 border-b border-slate-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-20 gap-4 sm:gap-6">
            <h2 className="text-[clamp(30px,6vw,80px)] font-bold leading-[0.9] tracking-[-0.03em]">
              our database development services
            </h2>
            <NeonPill color="yellow">full-spectrum support</NeonPill>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OFFERINGS.map((item, index) => (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col p-6 sm:p-8 lg:p-10 rounded-[32px] bg-white/[0.03] border border-slate-300 hover:bg-white/[0.06] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 text-[#4e26ff]">
                  {index % 2 === 0 ? <DatabaseZap className="w-16 h-16 sm:w-20 sm:h-20 stroke-[1px]" /> : <Workflow className="w-16 h-16 sm:w-20 sm:h-20 stroke-[1px]" />}
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8 border border-slate-300 group-hover:bg-[#4e26ff]/20 transition-colors duration-500">
                  {index % 2 === 0 ? <DatabaseZap className="w-5 h-5 text-black group-hover:text-[#4e26ff]" /> : <Workflow className="w-5 h-5 text-black group-hover:text-[#4e26ff]" />}
                </div>

                <h3 className="text-[20px] sm:text-[21px] lg:text-[24px] font-bold leading-[1.15] tracking-[-0.02em] mb-4 relative z-10 uppercase break-words">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-[1.7] text-black/60 relative z-10">
                  {item.desc}
                </p>
              </m.div>
            ))}
          </div>
        </section>

        <section className="relative z-10 w-full bg-[#0a0a0a] py-32 text-black md:py-48">
          <div className="mx-auto max-w-[1400px] px-6 md:px-20">
            <div className="flex flex-col gap-20 lg:flex-row lg:gap-32">
              <div className="lg:w-1/3">
                <div className="sticky top-40">
                  <span className="mb-6 block text-sm font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                    03 — Database development process
                  </span>
                  <h2 className="mb-8 text-[50px] font-medium leading-[1.1] tracking-tight text-gray-100 md:text-[50px]">
                    A disciplined path to reliable data systems.
                  </h2>
                  <p className="max-w-md text-lg font-light leading-relaxed text-gray-400 md:text-xl">
                    We combine architecture, delivery discipline, and operational insight to create database foundations that stay secure, scalable, and ready for growth.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-32 pt-20 lg:w-2/3 lg:pt-0">
                {TIMELINE.map((step, idx) => (
                  <m.div
                    key={step.step}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative border-l border-gray-800 pl-8 md:pl-16"
                  >
                    <div className="absolute -left-[1px] top-0 h-12 w-[3px] bg-gradient-to-b from-[#9CA3AF] to-[#A1A1AA]" />

                    <span className="mb-4 block text-2xl font-light text-gray-600">{step.step}</span>
                    <h3 className="mb-6 text-3xl font-medium tracking-tight text-gray-100 md:text-5xl">
                      {step.title}
                    </h3>
                    <p className="max-w-2xl text-lg font-light leading-relaxed text-gray-400 md:text-xl">
                      {step.desc}
                    </p>
                  </m.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-16 md:py-[140px] w-full max-w-[1600px] mx-auto relative z-10 border-b border-slate-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-20 gap-4 sm:gap-6">
            <h2 className="text-[clamp(30px,6vw,80px)] font-bold leading-[0.9] tracking-[-0.03em]">
              types of databases we are developing
            </h2>
            <NeonPill color="yellow">modern stack</NeonPill>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {DATABASE_TYPES.map((item, index) => (
              <div key={index} className="p-6 border border-slate-200 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-5 gap-3">
                  <h4 className="font-semibold text-base lg:text-lg text-black/80 leading-snug break-words">{item.title}</h4>
                  <Sparkles className="w-4 h-4 text-[#4e26ff] shrink-0" />
                </div>
                <p className="text-sm text-black/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
        
        <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px] bg-transparent">
          <div className=" items-center gap-4 mb-20">
            <h2 className="text-[clamp(20px,3vw,30px)] font-bold leading-[0.85] tracking-[-0.04em]">
              Ready to discuss your database development project?
            </h2>
            <p className="text-black/60 text-lg leading-relaxed font-light mt-6">
                Get in touch with our development team to discuss how purpose-built data solutions can optimize your operations.  
            </p>
          </div>
          <button onClick={() => navigate("?contact=true")} className="bg-gradient-primary text-white px-8 py-4 rounded-full font-bold text-[14px] flex items-center justify-center gap-3 hover:shadow-[0_0_25px_rgba(78,38,255,0.5)] hover:-translate-y-1 transition-all duration-300 group">
                Contact us  
                <span className="bg-white/20 backdrop-blur-md text-black w-6 h-6 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
          </button>

          
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-16 md:py-[140px] w-full max-w-[1600px] mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-20 gap-4 sm:gap-6">
            <h2 className="text-[clamp(30px,5vw,80px)] font-bold leading-[0.9] tracking-[-0.03em]">
              why choose custom database design & development
            </h2>
            <NeonPill>business value</NeonPill>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[28px] border border-slate-200 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                  <Icon className="w-9 h-9 text-[#4e26ff] mb-4" />
                  <h3 className="font-semibold text-base lg:text-lg mb-3 uppercase tracking-[0.03em] text-black/80 leading-snug break-words">{item.title}</h3>
                  <p className="text-sm text-black/60 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-16 w-full pb-16 md:pb-24 relative z-10">
          <div className="max-w-[1500px] mx-auto border border-slate-300 rounded-[28px] md:rounded-[36px] bg-gradient-to-r from-[#00ff66]/10 to-[#dfff00]/10 p-6 sm:p-8 lg:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="w-full lg:w-auto">
              <div className="mb-4 flex items-center gap-3">
                <span className="w-3 h-3 bg-[#00ff66] rounded-full" />
                <span className="font-mono text-[10px] sm:text-xs text-black/50 uppercase tracking-[0.18em]">database success</span>
              </div>
              <h3 className="text-[clamp(28px,6vw,56px)] font-bold leading-[1] tracking-[-0.03em] mb-3">
                ready to build the right data foundation?
              </h3>
              <p className="text-black/60 text-base sm:text-lg max-w-2xl">
                Reach out for a consultation on how custom database services can improve insights, productivity, and operational efficiency.
              </p>
            </div>

            <button onClick={() => navigate("?contact=true")} className="w-full sm:w-auto bg-gradient-primary text-white px-6 sm:px-8 py-4 rounded-full font-bold flex items-center justify-center gap-3 whitespace-nowrap group">
              Let’s talk
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </section>
      </main>
    </LazyMotion>
  );
}
