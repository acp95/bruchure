import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "../config";

const menuItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#soluciones" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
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
            ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/70 py-3.5"
            : "bg-white/60 backdrop-blur-md py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Minimalist Wordmark */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 cursor-pointer text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-lg"
            >
              <span className="w-9 h-9 rounded-xl bg-slate-900 text-white font-display font-bold text-sm flex items-center justify-center tracking-tight shadow-xs group-hover:bg-blue-600 transition-colors">
                PC
              </span>
              <div className="leading-tight">
                <span className="font-display font-bold text-[15px] tracking-tight text-slate-900 block">
                  {siteConfig.shortName}
                </span>
                <span className="text-xs text-slate-500 font-medium block">
                  Ing. en Informática · CIP {siteConfig.cip}
                </span>
              </div>
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-7">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("#contacto")}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-medium px-5 py-2.5 transition-colors cursor-pointer shadow-xs"
              >
                <span>Conversemos</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200/80 overflow-hidden"
            >
              <div className="px-5 pt-3 pb-6 space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left text-slate-700 hover:text-slate-950 hover:bg-slate-50 rounded-xl px-3 py-3 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("#contacto")}
                    className="w-full rounded-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-medium py-3 transition-colors cursor-pointer"
                  >
                    Conversemos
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
