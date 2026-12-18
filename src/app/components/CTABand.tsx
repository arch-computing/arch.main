import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { ScrollReveal } from "./shared/ScrollReveal";
import { DottedBg } from "./shared/DottedBg";

const SERVICE_CHIPS = ["design", "web", "commerce", "ai systems", "branding", "software development"];
const NAV_CHIPS = ["home", "capabilities", "cases", "blog", "about"];

export function CTABand() {
  const navigate = useNavigate();
  const handleContact = () => {
    navigate("?contact=true");
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "#FFFFFF", padding: "100px 0" }}
    >
      <DottedBg opacity={0.2} />
      <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
            {/* Left column */}
            <div className="flex flex-col items-start" style={{ maxWidth: "700px" }}>
              {/* Availability badge */}
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="rounded-full"
                  style={{ width: "8px", height: "8px", background: "#c3c3c4", flexShrink: 0 }}
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px", fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "0.14em",
                    color: "#475569",
                  }}
                >
                  Available for new projects
                </span>
              </div>

              {/* Headline */}
              <div className="mb-6">
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(56px, 10vw, 130px)",
                    letterSpacing: "-0.03em",
                    lineHeight: 0.95,
                    color: "#05050A",
                    textTransform: "uppercase"
                  }}
                >
                  New project
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(56px, 10vw, 130px)",
                    letterSpacing: "-0.03em",
                    lineHeight: 0.95,
                    background: "linear-gradient(135deg, #6366F1 0%, #A855F7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    textTransform: "uppercase"
                  }}
                >
                  on the horizon?
                </div>
              </div>

              {/* Service chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                {SERVICE_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full"
                    style={{
                      background: "rgba(0,0,0,0.03)",
                      border: "1px solid rgba(0,0,0,0.1)",
                      padding: "0 14px",
                      height: "32px",
                      display: "inline-flex",
                      alignItems: "center",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px", fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.12em",
                      color: "#475569",
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {/* Quick nav */}
              <div className="flex flex-wrap gap-5">
                {NAV_CHIPS.map((nav) => (
                  <button
                    key={nav}
                    type="button"
                    className="bg-transparent border-none cursor-pointer p-0 text-[#6e819c] hover:text-white transition-colors"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px", fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.12em",
                    }}
                    onClick={() => {
                      const el = document.querySelector(`#${nav === "capabilities" ? "services" : nav === "cases" ? "work" : nav}`);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {nav}
                  </button>
                ))}
              </div>
            </div>

            
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
