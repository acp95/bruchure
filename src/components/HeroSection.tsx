import { ArrowRight, Activity, Server, ShieldCheck, Layers } from "lucide-react";
import { motion } from "motion/react";

const techChips = [
  "React / Node.js",
  "Arquitectura Cloud",
  "Redes Ubiquiti",
  "Analítica de Datos",
];

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden cobalt-spotlight">
      {/* Subtle dramatic ambient beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[8%] w-[520px] h-[520px] rounded-full bg-blue-600/18 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Split */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-blue-500/10 border border-blue-400/25 px-4 py-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-blue-300">
                Ingeniero en Informática &amp; Desarrollador Full-Stack
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.85rem] text-white tracking-[-0.035em] leading-[1.02] uppercase"
            >
              Soluciones
              <br />
              Digitales que
              <br />
              <span className="text-blue-500">Escalan.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Arquitectura de software de alto rendimiento, desarrollo full-stack, analítica de datos e infraestructura de redes Ubiquiti diseñadas para operaciones de escala empresarial e institucional.
            </motion.p>

            {/* Dark Tech Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap gap-2"
            >
              {techChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white/[0.04] border border-white/10 text-slate-300 text-xs font-medium px-3.5 py-1.5"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <button
                type="button"
                onClick={() => handleScrollTo("soluciones")}
                className="rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-7 py-3.5 transition-all duration-200 cursor-pointer cobalt-glow-btn"
              >
                Ver Portafolio
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo("contacto")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-blue-400 transition-colors cursor-pointer py-2"
              >
                <span>Consultoría Técnica</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Right Dramatic Cobalt-Lit Dark Dashboard Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl p-4 sm:p-6 bg-[#090E19]/90 border border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
              {/* Cobalt spotlight behind inner showcase */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-4 w-72 h-72 rounded-full bg-blue-600/25 blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-6 w-64 h-64 rounded-full bg-blue-500/15 blur-[80px]"
              />

              {/* Embedded App Window */}
              <div className="relative z-10 rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
                {/* macOS Window Top Bar */}
                <div className="h-10 px-4 bg-[#101829] border-b border-white/[0.07] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="h-5 w-40 rounded-md bg-white/[0.05] border border-white/[0.06] flex items-center justify-center">
                    <span className="text-[10px] font-mono text-slate-400">core.enterprise.pe</span>
                  </div>
                  <span className="w-12 h-4 rounded-md bg-blue-600/80" />
                </div>

                {/* Inner Dashboard Body */}
                <div className="grid grid-cols-12">
                  {/* Slim Mini Sidebar */}
                  <div className="hidden sm:flex col-span-2 flex-col items-center gap-4 py-5 bg-[#0A0F1B] border-r border-white/[0.06]">
                    <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-slate-500 flex items-center justify-center">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-slate-500 flex items-center justify-center">
                      <Server className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-slate-500 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Main Metrics & Luminous Cobalt Charts */}
                  <div className="col-span-12 sm:col-span-10 p-4 sm:p-5 space-y-4">
                    {/* 3 Top KPI Cards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-3">
                        <span className="font-display font-bold text-base sm:text-lg text-white block">
                          99.98%
                        </span>
                        <span className="text-[10px] text-slate-400">Disponibilidad</span>
                      </div>
                      <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-3">
                        <span className="font-display font-bold text-base sm:text-lg text-blue-400 block">
                          -40%
                        </span>
                        <span className="text-[10px] text-slate-400">Tiempo operativo</span>
                      </div>
                      <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-3">
                        <span className="font-display font-bold text-base sm:text-lg text-emerald-400 block">
                          En vivo
                        </span>
                        <span className="text-[10px] text-slate-400">Sincronización</span>
                      </div>
                    </div>

                    {/* Curve Chart + Donut Row */}
                    <div className="grid grid-cols-12 gap-3">
                      {/* Smooth Cobalt Line Chart */}
                      <div className="col-span-12 sm:col-span-8 rounded-xl bg-[#11192B] border border-white/[0.07] p-3.5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-medium text-slate-300">
                            Rendimiento de Procesos
                          </span>
                          <span className="text-[10px] font-mono text-blue-400">+38.4%</span>
                        </div>
                        <svg viewBox="0 0 260 95" className="w-full h-24 overflow-visible" aria-hidden="true">
                          <defs>
                            <linearGradient id="cobaltArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.42" />
                              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          {/* Subtle horizontal guide lines */}
                          <line x1="0" y1="20" x2="260" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                          <line x1="0" y1="50" x2="260" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                          <line x1="0" y1="80" x2="260" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                          {/* Area */}
                          <path
                            d="M 4 74 C 35 66, 48 52, 76 58 C 108 65, 128 34, 158 40 C 188 46, 212 18, 254 12 L 254 90 L 4 90 Z"
                            fill="url(#cobaltArea)"
                          />
                          {/* Glowing Cobalt Line */}
                          <path
                            d="M 4 74 C 35 66, 48 52, 76 58 C 108 65, 128 34, 158 40 C 188 46, 212 18, 254 12"
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="76" cy="58" r="3.5" fill="#93C5FD" />
                          <circle cx="158" cy="40" r="3.5" fill="#93C5FD" />
                          <circle cx="254" cy="12" r="4.5" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2.5" />
                        </svg>
                      </div>

                      {/* Donut Gauge */}
                      <div className="col-span-12 sm:col-span-4 rounded-xl bg-[#11192B] border border-white/[0.07] p-3.5 flex flex-col items-center justify-center">
                        <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90" aria-hidden="true">
                          <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                          <circle
                            cx="40"
                            cy="40"
                            r="28"
                            fill="none"
                            stroke="#3B82F6"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray="176"
                            strokeDashoffset="32"
                          />
                        </svg>
                        <span className="text-[11px] font-semibold text-white mt-1.5">SLA 99.9%</span>
                        <span className="text-[10px] text-slate-400">Redes UniFi</span>
                      </div>
                    </div>

                    {/* Live Modules Strip */}
                    <div className="rounded-xl bg-[#11192B] border border-white/[0.07] px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span>APIs RENIEC / SUNAT &amp; Docker Cluster</span>
                      </div>
                      <span className="font-mono text-[10px] text-blue-400">12 ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
