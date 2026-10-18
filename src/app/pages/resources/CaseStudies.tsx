import { motion } from "motion/react";
import { WorkShowcase } from "../../components/WorkShowcase";

export function CaseStudies() {
  return (
    <div className="min-h-screen bg-[#f5f5f3] pt-24 md:pt-32 font-['Space_Grotesk'] text-[#171717] selection:bg-[#4e26ff] selection:text-white">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[2.8rem] leading-[0.9] font-medium tracking-[-0.05em] md:text-[5.5rem]"
          >
            proven
            <span
              className="block font-bold text-transparent md:inline md:ml-5"
              style={{
                background: "linear-gradient(135deg, #4e26ff 0%, #7660ff 50%, #a99eff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              solutions
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex max-w-sm flex-col gap-3 pb-4"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#4e26ff]">
              02 — Case Studies
            </span>
            <p className="text-base text-[#626262] md:text-lg">
              Deep analytical breakdowns of how we solve complex problems.
            </p>
          </motion.div>
        </div>
      </div>

      <WorkShowcase showIntro={false} />
    </div>
  );
}
