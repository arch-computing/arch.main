import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ServicesSection } from "../components/ServicesSection";
import { ProcessSection } from "../components/ProcessSection";
import { SupportParticleEngine } from "../utils/SupportParticleEngine";
import { ArrowRight, ArrowUpRight, Code, PenTool, Layout, Box, MonitorSmartphone, PenLine } from "lucide-react";

export function Capabilities() {
  const fullText = "Building reliable systems for intelligent operations.";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [engine, setEngine] = useState<SupportParticleEngine | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!canvasRef.current || engine) return;

      try {
        const newEngine = new SupportParticleEngine(canvasRef.current);
        setEngine(newEngine);
      } catch (error) {
        console.warn('WebGL particle background unavailable on this device; continuing without it.', error);
        if (canvasRef.current) {
          canvasRef.current.style.display = 'none';
        }
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (engine) engine.destroy();
    };
  }, [engine]);

  return (
    <div className="flex flex-col bg-[#F5F5F7] relative overflow-hidden">
      
      {/* Cinematic Glowing Orbs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-10%] w-[40vw] h-[40vw] bg-[#1EA7D6]/10 rounded-full blur-[100px] pointer-events-none z-0"
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.5, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-[#5A53C8]/10 rounded-full blur-[100px] pointer-events-none z-0"
      />
      <motion.div 
        animate={{ 
          x: [0, 50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[30%] w-[30vw] h-[30vw] bg-[#F7A521]/10 rounded-full blur-[100px] pointer-events-none z-0"
      />

      {/* Premium Canvas Particle Engine Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-100 mix-blend-multiply">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      <section className="pt-28 pb-4 px-4 md:px-8 max-w-[1400px] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-left text-left"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-5 py-2 rounded-full border border-gray-200 text-[11px] font-bold tracking-[0.1em] text-gray-500 uppercase mb-8 bg-white/60 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
          >
            Capabilities
          </motion.div>
          
          <h1 className="text-[clamp(20px,5vw,90px)] font-bold leading-[0.85] tracking-[-0.04em] mb-8">
            <span>
              {fullText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 + 0.3, ease: "easeOut" }}
                  style={{
                    background: "transparent",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "#000",
                    backgroundClip: "text",
                  }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
                className="inline-block w-[5px] h-[0.75em] ml-3 align-left rounded-full shadow-[0_0_15px_rgba(233,30,99,0.5)]"
                style={{ background: "transparent" }}
              />
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
            className="text-[18px] md:text-[20px] text-gray-600 font-['Inter'] max-w-3xl mx-auto drop-shadow-sm align-left"
          >
            From deep-tech engineering and AI orchestration to immersive digital experiences, we build the infrastructure of tomorrow.
          </motion.p>
        </motion.div>
      </section>


      <div className="relative z-10 pb-8">
        <ServicesSection />
      </div>
      
      <div className="relative z-10 pb-20">
        <ProcessSection />
      </div>
      
       <section className="py-[140px] px-6 lg:px-16 w-full max-w-[1600px] mx-auto relative z-10 border-t border-slate-300 mt-[100px] bg-transparent">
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
    </div>
    
  );
}
