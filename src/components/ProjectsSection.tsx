import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { projectsData } from "../data";
import { ContactPrefill, Project } from "../types";
import ProjectPreview from "./ProjectPreview";
import TechBadge from "./TechBadge";

interface ProjectsSectionProps {
  onSelectProject: (prefill: Omit<ContactPrefill, "timestamp">) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(projectsData[0].id);

  const handleRequestDemo = (project: Project) => {
    const isPublic = project.id === "mercados" || project.id === "cementerios";
    onSelectProject({
      entityType: isPublic ? "municipio" : "empresa",
      serviceInterest: project.serviceInterest,
      sourceLabel: project.title,
      message: `Hola Porfirio, estoy interesado en ver una demo y conocer los alcances del "${project.title}" para nuestra organización (${project.client}). Me gustaría coordinar una breve reunión.`,
    });
  };

  return (
    <section id="soluciones" className="py-16 sm:py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-blue-400">
              01 / Portafolio y Sistemas
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-tight">
              Soluciones construidas para producción.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Selecciona cualquier sistema para explorar su arquitectura, módulos clave y vista previa operativa.
          </p>
        </div>

        {/* Full-Width Numbered Horizontal Rows */}
        <div className="space-y-3">
          {projectsData.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const isOpen = expandedId === project.id;

            return (
              <div
                key={project.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#0B101D] border-blue-500/40 shadow-[0_24px_65px_-25px_rgba(37,99,235,0.28)]"
                    : "bg-[#0A0E18]/80 border-white/[0.08] hover:border-white/20 hover:bg-[#0D1322]"
                }`}
              >
                {/* Row Header Trigger — single clean alignment across mobile, tablet & desktop */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`project-panel-${project.id}`}
                  onClick={() => setExpandedId(isOpen ? "" : project.id)}
                  className="w-full px-4 sm:px-6 lg:px-7 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-500"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-5 min-w-0 flex-1">
                    <span
                      className={`font-mono text-xs sm:text-sm font-semibold shrink-0 mt-1 sm:mt-0 transition-colors ${
                        isOpen ? "text-blue-400" : "text-slate-500"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col xl:flex-row xl:items-baseline gap-y-0.5 xl:gap-x-3">
                        <h3 className="font-display font-bold text-sm sm:text-base lg:text-lg text-white uppercase tracking-tight leading-snug">
                          {project.title}
                        </h3>
                        <span className="text-slate-500 hidden xl:inline">—</span>
                        <span className="text-xs sm:text-sm text-slate-400 truncate">
                          {project.category} · {project.client}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden lg:flex items-center gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <TechBadge key={tech} name={tech} size="sm" />
                      ))}
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "bg-blue-600 border-blue-500 text-white rotate-180"
                          : "bg-white/[0.04] border-white/10 text-slate-400"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {/* Expandable Editorial Detail & Dark UI Preview */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`project-panel-${project.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-white/[0.07]"
                    >
                      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                        {/* Left Details */}
                        <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0">
                          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            {project.description}
                          </p>

                          <div className="space-y-3">
                            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-blue-400">
                              Capacidades clave
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                              {project.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                                  <span className="mt-0.5 w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                                    <Check className="w-2.5 h-2.5 stroke-[3px]" />
                                  </span>
                                  <span className="leading-snug">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-1.5">
                              {project.techStack.map((tech) => (
                                <TechBadge key={tech} name={tech} size="sm" />
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRequestDemo(project)}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-5 py-3 sm:py-2.5 transition-all cursor-pointer cobalt-glow-btn shrink-0"
                            >
                              <span>Solicitar demo</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Right Dark Studio Preview */}
                        <div className="lg:col-span-6 min-w-0">
                          <ProjectPreview project={project} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
