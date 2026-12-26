import { ArrowRight, Award, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../config";

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] bg-slate-50 pt-28 pb-16 flex items-center overflow-hidden border-b border-slate-200">
      {/* Subtle architectural corner ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-[480px] h-[480px] bg-indigo-200/20 rounded-full blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-emerald-200/15 rounded-full blur-[100px] pointer-events-none"
      />

      {/* Side coordinate markers */}
      <div
        aria-hidden="true"
        className="absolute left-6 top-1/3 hidden 2xl:block font-mono text-[10px] text-slate-400 tracking-[0.28em] uppercase rotate-90 origin-left select-none"
      >
        [ UBICACIÓN // {siteConfig.location.toUpperCase()} ]
      </div>
      <div
        aria-hidden="true"
        className="absolute right-6 top-2/3 hidden 2xl:block font-mono text-[10px] text-slate-400 tracking-[0.28em] uppercase -rotate-90 origin-right select-none"
      >
        [ REGISTRO CIP // {siteConfig.cip} ]
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-5">
            {/* Academic Credentials */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex self-start items-center space-x-2 bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-indigo-800 font-mono shadow-2xs"
            >
              <Award className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase">
                Ing. en Informática // CIP: {siteConfig.cip} // Egresado de Maestría
              </span>
            </motion.div>

            {/* Primary Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] text-slate-900 tracking-tight leading-[0.98] uppercase">
                <span className="text-indigo-700">Soluciones</span>
                <br />
                Tecnológicas.
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed max-w-xl font-medium"
            >
              Diseño y desarrollo de sistemas web a la medida, automatización de flujos de trabajo clave y análisis inteligente de datos. Ayudamos a empresas e instituciones a simplificar procesos complejos, optimizar su rendimiento operativo y tomar decisiones respaldadas por información real.
            </motion.p>

            {/* Specialty Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {["Gestión Web", "Ciencia de Datos", "Arquitectura TI", "Redes Ubiquiti"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono bg-white border border-slate-200 text-slate-700 py-1.5 px-3 tracking-widest uppercase font-bold shadow-2xs"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => handleScrollTo("contacto")}
                className="bg-slate-900 border border-slate-900 hover:bg-indigo-600 hover:border-indigo-600 text-white font-mono text-xs font-bold uppercase tracking-[0.18em] py-3.5 px-7 transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>Agendar Consultoría</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo("soluciones")}
                className="border border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-100 text-slate-800 font-mono text-xs font-bold uppercase tracking-[0.18em] py-3.5 px-7 transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2 shadow-2xs"
              >
                <span>Ver Soluciones</span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>
            </motion.div>

            {/* Key Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200"
            >
              <div>
                <span className="block font-display font-bold text-2xl xl:text-3xl text-indigo-700">
                  -40%
                </span>
                <span className="block text-[10px] font-mono text-slate-500 tracking-wider uppercase mt-0.5 font-semibold">
                  Tiempos de Gestión
                </span>
              </div>
              <div>
                <span className="block font-display font-bold text-2xl xl:text-3xl text-slate-900">
                  99.9%
                </span>
                <span className="block text-[10px] font-mono text-slate-500 tracking-wider uppercase mt-0.5 font-semibold">
                  Redes Estables
                </span>
              </div>
              <div>
                <span className="block font-display font-bold text-2xl xl:text-3xl text-indigo-700">
                  BI / ML
                </span>
                <span className="block text-[10px] font-mono text-slate-500 tracking-wider uppercase mt-0.5 font-semibold">
                  Ciencia de Datos
                </span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Technical Profile Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="glass-card surface-elevated relative p-6 corner-brackets">
              <div className="absolute -top-3.5 left-6 bg-indigo-600 px-3.5 py-1 text-[10px] font-mono text-white tracking-widest uppercase font-bold shadow-xs">
                PERFIL EJECUTIVO // POSTGRADO CS
              </div>

              {/* Terminal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 bg-rose-500 rounded-full" />
                  <div className="w-2.5 h-2.5 bg-amber-400 rounded-full" />
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                  SYSTEM_INTEGRITY.SH
                </div>
              </div>

              {/* Technical Readout */}
              <div className="space-y-4 font-mono text-xs text-slate-700">
                <div className="space-y-1">
                  <p className="text-slate-500 text-[10px]">// perfil_profesional_ejecutivo</p>
                  <p className="text-slate-800">
                    $ <span className="text-indigo-700 font-bold">cat</span> profile_summary.json
                  </p>
                  <div className="bg-slate-50 p-3.5 border border-slate-200 text-[11px] leading-relaxed text-slate-700">
                    <span className="text-indigo-700 font-bold">{"{"}</span>
                    <br />
                    &nbsp;&nbsp;&quot;título&quot;: &quot;Ingeniero en Informática (CIP: {siteConfig.cip})&quot;,
                    <br />
                    &nbsp;&nbsp;&quot;postgrado&quot;: &quot;Egresado de Maestría en Ciencias de la Computación&quot;,
                    <br />
                    &nbsp;&nbsp;&quot;enfoque&quot;: &quot;Desarrollo Enterprise, Cloud &amp; Networking&quot;,
                    <br />
                    &nbsp;&nbsp;&quot;especialidades&quot;: [&quot;Gestión Web&quot;, &quot;Ciencia de Datos&quot;, &quot;Arquitectura TI&quot;]
                    <br />
                    <span className="text-indigo-700 font-bold">{"}"}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-slate-500 text-[10px]">// monitoreo_red_ubiquiti</p>
                  <p className="text-slate-800">
                    $ <span className="text-indigo-700 font-bold">ping</span> -c 1 ubiquiti.network
                  </p>
                  <div className="flex items-center space-x-2.5 bg-slate-50 p-3 border border-slate-200 text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-slate-800 font-bold uppercase tracking-wider">Sedes Enlazadas OK</span>
                    <span className="text-indigo-700 ml-auto font-bold bg-indigo-50 px-2 py-0.5 border border-indigo-200">
                      0.24 ms
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-slate-500 text-[10px]">// monitoreo_contenedores_docker</p>
                  <div className="bg-slate-50 p-3.5 border border-slate-200 text-slate-700 flex flex-col space-y-2.5">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-slate-800 uppercase">UPTIME GENERAL: 99.98%</span>
                      <span className="text-indigo-700 uppercase">CARGA CPU: 12%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 overflow-hidden">
                      <div className="w-[12%] h-full bg-emerald-500" />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
                      <span>SERVIDORES ACTIVOS: 4/4</span>
                      <span>MEMORIA: 3.1 / 8.0 GB</span>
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
