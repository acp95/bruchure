import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "../config";

const menuItems = [
  { label: "Proyectos", href: "#soluciones" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
      <nav
        aria-label="Navegación principal"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
          isScrolled
            ? "bg-[#090D16]/90 backdrop-blur-xl border-white/12 shadow-[0_16px_45px_-15px_rgba(0,0,0,0.85)] py-2.5 sm:py-3 px-4 sm:px-5"
            : "bg-[#0B101B]/75 backdrop-blur-xl border-white/10 shadow-[0_12px_35px_-15px_rgba(0,0,0,0.65)] py-3 sm:py-3.5 px-4 sm:px-5"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand Left */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-lg min-w-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)] shrink-0" />
            <div className="flex flex-wrap items-baseline gap-x-2.5 min-w-0">
              <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight text-white uppercase truncate">
                {siteConfig.shortName}
              </span>
              <span className="text-xs font-mono text-slate-400 hidden lg:inline">
                — CIP {siteConfig.cip}
              </span>
            </div>
          </button>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-200 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Right High-Contrast White CTA */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => scrollToSection("#contacto")}
              className="rounded-xl bg-white hover:bg-blue-50 text-slate-950 text-sm font-semibold px-5 py-2.5 transition-all duration-200 cursor-pointer shadow-sm"
            >
              Iniciar Proyecto
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-white/10 mt-3 pt-3"
            >
              <div className="space-y-1 pb-2">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left text-slate-300 hover:text-white hover:bg-white/5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection("#contacto")}
                    className="w-full rounded-xl bg-white hover:bg-blue-50 text-slate-950 text-sm font-semibold py-2.5 transition-colors cursor-pointer"
                  >
                    Iniciar Proyecto
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
