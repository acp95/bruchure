import { useState, useCallback } from "react";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ValueProposition from "./components/ValueProposition";
import ProjectsSection from "./components/ProjectsSection";
import InteractiveEstimator from "./components/InteractiveEstimator";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import { ContactPrefill } from "./types";
import { buildWhatsAppUrl } from "./config";
import { FaWhatsapp } from "react-icons/fa";

export default function App() {
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  const handlePrefillContact = useCallback((prefill: Omit<ContactPrefill, "timestamp">) => {
    setContactPrefill({
      ...prefill,
      timestamp: Date.now(),
    });

    const contactSection = document.getElementById("contacto");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const whatsappQuickUrl = buildWhatsAppUrl(
    "Hola Porfirio, vi tu portafolio web y me gustaría consultar sobre una solución tecnológica."
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-indigo-600 selection:text-white antialiased font-sans">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <ValueProposition />
        <ProjectsSection onSelectProject={handlePrefillContact} />
        <InteractiveEstimator onApplyDiagnostic={handlePrefillContact} />
        <ContactCTA prefill={contactPrefill} />
      </main>
      <Footer />

      {whatsappQuickUrl && (
        <a
          href={whatsappQuickUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold uppercase tracking-wider px-4 py-3 shadow-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <FaWhatsapp className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
    </div>
  );
}
