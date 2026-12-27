import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../config";

const highlights = [
  {
    value: "-40%",
    label: "Tiempos de gestión",
    detail: "Automatización de flujos internos y reportes",
  },
  {
    value: "99.9%",
    label: "Disponibilidad de red",
    detail: "Infraestructura Ubiquiti UniFi y servidores Linux",
  },
  {
    value: "100%",
    label: "Propiedad del código",
    detail: "Arquitectura modular, limpia y auditable",
  },
];

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-slate-50/90 via-white to-white pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
      {/* Subtle Apple/Stripe atmospheric top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-blue-100/50 blur-[110px]"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-sm font-medium text-blue-600 tracking-tight mb-5"
        >
          {siteConfig.title} · CIP {siteConfig.cip} · {siteConfig.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.75rem] text-slate-950 tracking-[-0.035em] leading-[1.08] max-w-4xl mx-auto"
        >
          Software a medida e infraestructura sólida para tu organización.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          Diseño y desarrollo sistemas de gestión web, tableros analíticos y redes corporativas Ubiquiti que simplifican procesos complejos y entregan resultados medibles.
        </motion.p>

        {/* Pill Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => handleScrollTo("contacto")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-medium px-7 py-3.5 transition-colors duration-200 cursor-pointer shadow-sm"
          >
            <span>Agendar consultoría</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo("soluciones")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-medium px-7 py-3.5 transition-colors duration-200 cursor-pointer shadow-2xs"
          >
            <span>Explorar proyectos</span>
          </button>
        </motion.div>

        {/* Clean Hairline Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-16 sm:mt-20 pt-10 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left sm:text-center"
        >
          {highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <span className="font-display font-bold text-3xl sm:text-4xl text-slate-950 tracking-tight block">
                {item.value}
              </span>
              <span className="text-sm font-semibold text-slate-800 block">{item.label}</span>
              <span className="text-xs text-slate-500 block leading-relaxed">{item.detail}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
