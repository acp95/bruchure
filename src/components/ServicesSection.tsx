import { useState } from "react";
import {
  Check,
  Cpu,
  Server,
  Lock,
  Landmark,
  ArrowUpRight,
  Database,
  Activity,
  GitBranch,
  Code,
} from "lucide-react";
import {
  SiReact,
  SiAngular,
  SiPhp,
  SiNodedotjs,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiPython,
  SiD3,
  SiGooglecloud,
  SiUbiquiti,
  SiLinux,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { servicesData } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function ServicesSection() {
  const [selectedPillar, setSelectedPillar] = useState<string>("gestion");

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case "FileText":
        return <Landmark className={className} />;
      case "Code":
        return <Code className={className} />;
      case "Shield":
        return <Server className={className} />;
      default:
        return <Cpu className={className} />;
    }
  };

  const getTechIcon = (techName: string) => {
    const norm = techName.toLowerCase();
    const sz = "w-3.5 h-3.5 shrink-0";

    if (norm.includes("react") || norm.includes("typescript")) {
      return <SiReact className={`${sz} text-[#0EA5E9]`} />;
    }
    if (norm.includes("angular")) {
      return <SiAngular className={`${sz} text-[#DD0031]`} />;
    }
    if (norm.includes("php")) {
      return <SiPhp className={`${sz} text-[#777BB4]`} />;
    }
    if (norm.includes("node")) {
      return <SiNodedotjs className={`${sz} text-[#339933]`} />;
    }
    if (norm.includes("java") && !norm.includes("javascript")) {
      return <FaJava className={`${sz} text-[#ED8B00]`} />;
    }
    if (norm.includes("postgres")) {
      return <SiPostgresql className={`${sz} text-[#4169E1]`} />;
    }
    if (norm.includes("mysql")) {
      return <SiMysql className={`${sz} text-[#4479A1]`} />;
    }
    if (norm.includes("sql") || norm.includes("database") || norm.includes("nosql")) {
      return <Database className={`${sz} text-indigo-600`} />;
    }
    if (norm.includes("docker") || norm.includes("container")) {
      return <SiDocker className={`${sz} text-[#2496ED]`} />;
    }
    if (norm.includes("api") || norm.includes("rest")) {
      return <GitBranch className={`${sz} text-orange-600`} />;
    }
    if (norm.includes("workflow") || norm.includes("automation")) {
      return <Activity className={`${sz} text-indigo-600`} />;
    }
    if (norm.includes("python") || norm.includes("pandas")) {
      return <SiPython className={`${sz} text-[#3776AB]`} />;
    }
    if (norm.includes("d3") || norm.includes("recharts")) {
      return <SiD3 className={`${sz} text-[#F9A03C]`} />;
    }
    if (norm.includes("aws")) {
      return <FaAws className={`${sz} text-[#232F3E]`} />;
    }
    if (norm.includes("gcp") || norm.includes("google")) {
      return <SiGooglecloud className={`${sz} text-[#4285F4]`} />;
    }
    if (norm.includes("cloud") || norm.includes("deployment")) {
      return <Server className={`${sz} text-emerald-600`} />;
    }
    if (norm.includes("ubiquiti") || norm.includes("unifi")) {
      return <SiUbiquiti className={`${sz} text-[#0559C9]`} />;
    }
    if (norm.includes("debian") || norm.includes("ubuntu") || norm.includes("linux") || norm.includes("server")) {
      return <SiLinux className={`${sz} text-slate-800`} />;
    }
    if (norm.includes("vpn") || norm.includes("ipsec") || norm.includes("firewall")) {
      return <Lock className={`${sz} text-emerald-600`} />;
    }
    if (norm.includes("network")) {
      return <Activity className={`${sz} text-blue-600`} />;
    }

    return <Code className={`${sz} text-indigo-600`} />;
  };

  const currentPillar = servicesData.find((p) => p.id === selectedPillar) || servicesData[0];

  return (
    <section id="servicios" className="py-20 bg-slate-50 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mb-12 space-y-3">
          <span className="text-indigo-700 font-mono text-xs font-bold uppercase tracking-[0.25em] block">
            [ 01 // INGENIERÍA ESPECIALIZADA ]
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase leading-none">
            Pilares de Solución de Ingeniería
          </h2>
          <p className="max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Plataformas de gestión web a medida, modelos analíticos e interactivos de datos e infraestructura sólida para redes físicas unificadas y entornos cloud.
          </p>
        </div>

        {/* Accessible 3-Pillar Selector Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10" role="tablist" aria-label="Pilares de servicio">
          {servicesData.map((pillar) => {
            const isActive = selectedPillar === pillar.id;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="service-pillar-panel"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedPillar(pillar.id)}
                className={`p-6 border text-left transition-all duration-200 cursor-pointer relative flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  isActive
                    ? "bg-white border-indigo-600 surface-active"
                    : "bg-white/80 hover:bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                {isActive && <div aria-hidden="true" className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600" />}

                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <div
                      className={`p-3 shrink-0 transition-colors duration-200 ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                      }`}
                    >
                      {getIcon(pillar.iconName, "w-6 h-6")}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 uppercase tracking-tight leading-snug">
                        {pillar.title}
                      </h3>
                      <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-indigo-700 block mt-1">
                        {pillar.id === "gestion"
                          ? "Sistemas de Información"
                          : pillar.id === "software"
                          ? "Analítica & Gestión"
                          : "Networking & Conectividad"}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    {pillar.shortDescription}
                  </p>
                </div>

                <div className="flex items-center text-[11px] font-mono tracking-widest text-indigo-700 uppercase font-bold pt-3 border-t border-slate-100 mt-auto">
                  <span>{isActive ? "Pilar seleccionado" : "Ver detalles del pilar"}</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Detailed Expanded Inspector Panel */}
        <div
          id="service-pillar-panel"
          role="tabpanel"
          className="bg-white border border-slate-200 p-6 sm:p-10 lg:p-12 surface-elevated relative min-h-[400px] corner-brackets"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPillar}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Pillar Deep Dive */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-800 text-[10px] font-bold tracking-[0.2em] font-mono">
                    DESCRIPCIÓN DEL SERVICIO
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 uppercase tracking-tight leading-none pt-1">
                    {currentPillar.title}
                  </h3>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  {currentPillar.detailedDescription}
                </p>

                <div className="space-y-4 pt-2">
                  <h4 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center">
                    <span className="w-1.5 h-1.5 bg-indigo-600 mr-2" />
                    Alcance del Servicio y Beneficios Clave
                  </h4>
                  <ul className="space-y-3">
                    {currentPillar.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start text-xs sm:text-sm text-slate-700 font-medium">
                        <span className="bg-indigo-50 border border-indigo-100 p-1 text-indigo-600 mr-3 mt-0.5 shrink-0">
                          <Check className="w-3.5 h-3.5 text-indigo-600 stroke-[2.5px]" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Column */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-[11px] font-mono font-bold text-slate-500 tracking-[0.2em] uppercase mb-4">
                    TECNOLOGÍAS / PROTOCOLOS CLAVE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPillar.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white text-slate-700 border border-slate-200 text-[11px] font-mono py-2 px-3 tracking-wide hover:border-indigo-500 hover:text-slate-900 transition-colors cursor-default flex items-center gap-1.5 shadow-2xs font-semibold"
                      >
                        {getTechIcon(tech)}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5 space-y-2">
                  <h4 className="text-[11px] font-mono font-bold text-slate-500 tracking-[0.2em] uppercase">
                    AUDIENCIA DE IMPACTO
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {currentPillar.targetAudience === "both"
                      ? "Ideal para modernizar flujos administrativos, repositorios y control comercial, con adaptaciones para entidades públicas o privadas."
                      : currentPillar.targetAudience === "public"
                      ? "Optimizado para corporaciones, oficinas y dependencias físicas que requieran infraestructura unificada Ubiquiti y auditoría estricta de seguridad."
                      : "Pensado para entidades comerciales y de servicios que deseen aprovechar al máximo sus datos operativos con modelos estadísticos claros."}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-5 flex items-center justify-between text-[10px] font-mono tracking-widest">
                  <span className="text-slate-500 font-bold uppercase">ESTADO DE SOPORTE:</span>
                  <span className="text-indigo-700 font-bold flex items-center bg-indigo-50 px-2.5 py-1 border border-indigo-200">
                    <span className="w-1.5 h-1.5 bg-indigo-600 mr-2" />
                    ACTIVO / DISPONIBLE
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
