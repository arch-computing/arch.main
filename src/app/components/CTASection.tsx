import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";
import { DottedBg } from "./shared/DottedBg";

export function CTASection() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Flashlight position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <section className="py-24 md:py-36 relative overflow-hidden bg-[#FAF7F2] border-t border-slate-200/60">
      <DottedBg opacity={0.3} />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <motion.div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[32px] md:rounded-[40px] bg-slate-900 text-white p-8 md:p-16 lg:p-20 overflow-hidden shadow-2xl border border-slate-800"
        >
          {/* Interactive flashlight glow */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-[40px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              opacity: isHovered ? 0.35 : 0,
              background: `radial-gradient(600px circle at ${springX}px ${springY}px, rgba(99, 102, 241, 0.45), transparent 40%)`,
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for new projects</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-['Inter'] font-extrabold tracking-tight leading-[1.1] mb-6">
              Ready to build infrastructure around your workflows?
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl">
              From web software and AI automations to resilient operational systems, we deliver scalable infrastructure engineered for outcomes.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-10">
              <button
                onClick={() => navigate("/contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <span>Talk to our team</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/capabilities")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/15 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>See Capabilities</span>
              </button>
            </div>

            {/* Verified founder guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10 w-full text-xs text-slate-400 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                <span>2–4 week standard delivery</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                <span>Mobile Money & Card accepted</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                <span>Source code & files handed over</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
