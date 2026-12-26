import { useState, useEffect } from "react";
import { Cpu, Menu, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "../config";

const menuItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Propuesta", href: "#propuesta" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Diagnóstico", href: "#diagnostico" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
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
    <header>
      <nav
        aria-label="Navegación principal"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-3"
            : "bg-slate-50/80 backdrop-blur-sm py-5"
        }`}
      >
        {/* Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-800 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Brand */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center space-x-3 cursor-pointer group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
            >
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4 }}
                className="bg-indigo-600 p-2 text-white flex items-center justify-center shadow-md shadow-indigo-600/15"
              >
                <Cpu className="w-5 h-5" />
              </motion.div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight text-slate-900 block uppercase leading-none">
                  {siteConfig.shortName}
                </span>
                <span className="text-[10px] font-mono text-indigo-700 tracking-[0.16em] uppercase block mt-1 font-semibold">
                  Ing. en Informática // CIP: {siteConfig.cip}
                </span>
              </div>
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-7">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="text-slate-700 hover:text-indigo-600 font-mono text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer relative py-1 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}

              <button
                type="button"
                onClick={() => scrollToSection("#contacto")}
                className="bg-slate-900 border border-slate-900 hover:bg-indigo-600 hover:border-indigo-600 text-white font-mono text-xs font-bold uppercase tracking-widest py-2.5 px-5 transition-all duration-300 cursor-pointer flex items-center space-x-1.5 shadow-sm"
              >
                <span>Consultar</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-800 hover:text-indigo-600 p-2 transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left text-slate-700 hover:text-indigo-600 font-mono text-xs uppercase tracking-wider py-3 border-b border-slate-100 font-bold cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("#contacto")}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center font-mono text-xs font-bold uppercase tracking-widest py-3.5 shadow-sm cursor-pointer transition-colors"
                  >
                    Solicitar Consultoría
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
