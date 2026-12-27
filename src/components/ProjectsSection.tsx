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
      message: `Hola Porfirio, estoy interesado en ver una demo y conocer los alcances del "${project.title}" para nuestra organización (${project.client}). Me gustaría coordinar una breve reunión.`,
    });
  };

  return (
    <section id="soluciones" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-3">
          <p className="text-sm font-semibold text-blue-600">Proyectos y soluciones</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-950 tracking-[-0.025em] leading-tight">
            Sistemas diseñados para resolver operaciones reales.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Plataformas adaptables construidas para instituciones públicas, centros de salud y empresas privadas.
          </p>
        </div>

        <div className="space-y-20">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45 }}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-10 lg:gap-12 items-center pb-16 border-b border-slate-200/70 last:border-b-0 last:pb-0`}
              >
                {/* Soft Light Preview */}
                <div className="w-full lg:w-1/2">
                  <ProjectPreview project={project} />
                </div>

                {/* Details */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${project.badgeStyle}`}
                    >
                      {project.category}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-slate-100">
                      {project.client}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3px]" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRequestDemo(project)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-medium px-5 py-2.5 transition-colors cursor-pointer shrink-0"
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
