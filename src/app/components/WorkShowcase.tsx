import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    eyebrow: "SYSTEM CLASSIFIED: HEALTHCARE",
    title: "Many United - Smart Health\nSystems",
    challenge:
      "A health-tech platform built to streamline coordination between doctors and community health workers, with scheduling and communication flows designed to improve outpatient care.",
    solution:
      "We built the operating layer for that flow by simplifying appointments, aligning care teams, and reducing administrative friction in day-to-day service delivery.",
    metrics: [
      { value: "85%", label: "PATIENT ENGAGEMENT" },
      { value: "12K", label: "MONTHLY CONSULTATIONS" },
    ],
    image: "/images/uc_healthcare_1_1782481955830.png",
    cta: "DECRYPT CASE STUDY",
  },
  {
    eyebrow: "SYSTEM CLASSIFIED: CUSTOMER EXPERIENCE",
    title: "upserve - Autonomous clinical\nAppointment Scheduling",
    challenge:
      "An interoperable appointment scheduling system that integrates with existing EMR platforms, automating patient bookings and reducing administrative overhead.",
    solution:
      "We redesigned the scheduling logic around automation and interoperability so clinics can move faster while keeping operational handoffs reliable.",
    metrics: [
      { value: "99.9%", label: "SYSTEM UPTIME" },
      { value: "R3.5M", label: "ANNUAL SAVINGS" },
    ],
    image: "/images/uc_education_1_1782481941967.png",
    cta: "DECRYPT CASE STUDY",
  },
  {
    eyebrow: "SYSTEM CLASSIFIED: MARKET RESEARCH",
    title: "Replay - Field Research",
    badge: "Automation",
    challenge:
      "A distributed system that automates field research data collection, processing, and reporting, enabling real-time insights for market research teams.",
    solution:
      "We introduced a cleaner data pipeline and review workflow so researchers could move from collection to insight in a more consistent and scalable way.",
    metrics: [
      { value: "4.2x", label: "DATA COLLECTION SPEED" },
      { value: "94.5%", label: "QUALITY ASSURANCE SCORE" },
    ],
    image: "/images/pro_bg.png",
    cta: "DECRYPT CASE STUDY",
  },
];

export function WorkShowcase({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section className={`relative overflow-hidden bg-[#f5f5f3] text-[#171717] ${showIntro ? "py-16 md:py-20" : "py-8 md:py-12"}`}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        {showIntro ? (
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e26ff]">
                Selected work
              </span>
              <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[#171717]">
                Built for clarity,
                <span className="block text-[#777777]">momentum, and trust.</span>
              </h2>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-2 self-start rounded-full border border-black/10 bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors duration-200 hover:border-black/20 hover:bg-[#f8f8f8]"
            >
              View Case Studies <ArrowRight size={14} className="shrink-0" />
            </button>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group flex min-h-[560px] flex-col overflow-hidden border border-black/10 bg-white text-[#171717] shadow-[0_10px_28px_rgba(0,0,0,0.06)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#4e26ff]/50"
            >
              <div className="overflow-hidden border-b border-black/10 bg-[#f5f5f3] p-1">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-[220px] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <span className="mb-4 inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e26ff]">
                  {project.eyebrow}
                </span>

                {project.badge ? (
                  <div className="mb-4 flex justify-start">
                    <span className="inline-flex items-center rounded-md border border-black/10 bg-[#eeeeec] px-3 py-1.5 text-[12px] font-medium text-[#333333]">
                      {project.badge}
                    </span>
                  </div>
                ) : null}

                <h3 className="mb-4 font-medium text-[clamp(2.2rem,2.2vw,3.2rem)] leading-[0.95] tracking-[-0.06em] text-[#171717]">
                  {project.title.split("\n").map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>

                <p className="mb-6 text-[0.95rem] leading-[1.7] text-[#626262]">
                  {project.challenge}
                </p>

                <div className="mt-auto border-t border-black/10 pt-5">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="min-h-[52px]">
                        <div className="text-[1.3rem] font-semibold text-[#171717] md:text-[1.7rem]">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-[8px] font-medium uppercase tracking-[0.14em] text-[#777777]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="mt-6 flex w-full items-center justify-between border border-black/15 bg-white px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors duration-200 hover:border-black/30 hover:bg-[#f5f5f3]"
                  >
                    <span>{project.cta}</span>
                    <ArrowUpRight size={14} className="shrink-0" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
