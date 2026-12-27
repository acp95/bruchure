import { Check, Layers, BarChart3, Shield, Award, Cpu, FileCheck } from "lucide-react";
import { motion } from "motion/react";
import { servicesData, principlesData } from "../data";

export default function ServicesSection() {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "FileText":
        return <Layers className="w-5 h-5" />;
      case "Code":
        return <BarChart3 className="w-5 h-5" />;
      case "Shield":
        return <Shield className="w-5 h-5" />;
      default:
        return <Cpu className="w-5 h-5" />;
    }
  };

  const getPrincipleIcon = (idx: number) => {
    if (idx === 0) return <Cpu className="w-4 h-4 text-blue-600" />;
    if (idx === 1) return <Award className="w-4 h-4 text-blue-600" />;
    return <FileCheck className="w-4 h-4 text-blue-600" />;
  };

  return (
    <section id="servicios" className="py-24 bg-slate-50/80 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-sm font-semibold text-blue-600">Servicios</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-950 tracking-[-0.025em] leading-tight">
            Tecnología diseñada alrededor de tu operación.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Desde plataformas administrativas y analítica de datos hasta redes corporativas listas para alta demanda.
          </p>
        </div>

        {/* 3 Clean Scannable Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {servicesData.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-3xl card-soft card-soft-hover p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  {getServiceIcon(pillar.iconName)}
                </div>

                <h3 className="font-display font-bold text-xl text-slate-950 tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {pillar.shortDescription}
                </p>

                <ul className="space-y-3 mb-7">
                  {pillar.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[2.5px]" />
                      </span>
                      <span className="leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap gap-1.5">
                {pillar.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Integrated Compact Engineering Principles Strip */}
        <div className="mt-16 pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8">
          {principlesData.map((item, idx) => (
            <div key={item.title} className="space-y-2">
              <div className="inline-flex items-center gap-2 text-slate-950 font-display font-semibold text-base">
                {getPrincipleIcon(idx)}
                <span>{item.title}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
