import { Outlet, useSearchParams } from "react-router";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { FloatingScrollButton } from "./FloatingScrollButton";
import { MobileActionBar } from "./shared/MobileActionBar";
import { FloatingWhatsAppButton } from "./shared/FloatingWhatsAppButton";
import { ContactSection } from "./ContactSection";

export function Root() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isContactOpen = searchParams.get("contact") === "true";

  const closeContact = () => {
    setSearchParams((prev) => {
      prev.delete("contact");
      return prev;
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-[#121317]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
      <FloatingScrollButton />
      <FloatingWhatsAppButton />
      <MobileActionBar />

      <AnimatePresence>
        {isContactOpen && <ContactSection onClose={closeContact} />}
      </AnimatePresence>
    </div>
  );
}
