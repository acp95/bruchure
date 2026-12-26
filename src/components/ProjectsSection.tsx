import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { projectsData } from "../data";
import { ContactPrefill, Project } from "../types";
import ProjectPreview from "./ProjectPreview";

interface ProjectsSectionProps {
  onSelectProject: (prefill: Omit<ContactPrefill, "timestamp">) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const handleRequestDemo = (project: Project) => {
    const isPublic = project.id === "mercados" || project.id === "cementerios";
    onSelectProject({
      entityType: isPublic ? "municipio" : "empresa",
      serviceInterest: project.serviceInterest,
      sourceLabel: project.title,
      message: `Hola Porfirio, estoy interesado en conocer una demo y alcances técnicos del "${project.title}" para nuestra organización (${project.client}). Me gustaría coordinar una sesión informativa.`,
    });
  };

  return (
    <section id="soluciones" className="py-20 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Consistent Architectural Header */}
        <div className="max-w-4xl mb-16 space-y-3">
          <span className="text-indigo-700 font-mono text-xs font-bold uppercase tracking-[0.25em] block">
            [ 03 // CASOS DE ÉXITO & SOLUCIONES ]
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase leading-none">
            Sistemas que Transforman Organizaciones
          </h2>
          <p className="max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Plataformas de software robustas y adaptables desarrolladas para resolver procesos críticos de gestión tanto en instituciones públicas como en empresas privadas.
          </p>
        </div>

        <div className="space-y-20">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45 }}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-12 items-center pb-16 border-b border-slate-200 last:border-b-0 last:pb-0`}
              >
                {/* Bespoke UI Preview Side */}
                <div className="w-full lg:w-1/2">
                  <ProjectPreview project={project} />
                </div>

                {/* Details Side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider border ${project.badgeStyle}`}
                      >
                        {project.category}
                      </span>
                      <span className="inline-flex px-3 py-1 text-[11px] font-mono font-semibold text-slate-600 bg-slate-100 border border-slate-200">
                        {project.client}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight uppercase">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                      {project.description}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-[0.2em]">
                      Capacidades Principales
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-slate-700 text-xs sm:text-sm font-medium">
                          <span className="bg-indigo-50 border border-indigo-100 p-0.5 text-indigo-600 mr-2.5 mt-0.5 shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.5px]" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Action */}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-1 text-[11px] font-mono font-semibold bg-slate-50 text-slate-700 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRequestDemo(project)}
                      className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white font-mono text-[11px] font-bold uppercase tracking-widest px-5 py-3 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      <span>Solicitar demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
