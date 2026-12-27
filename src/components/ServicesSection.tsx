import { Check, Layers, BarChart3, Shield, Award, Cpu, FileCheck } from "lucide-react";
import { motion } from "motion/react";
import { servicesData, principlesData } from "../data";
import TechBadge from "./TechBadge";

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
    if (idx === 0) return <Cpu className="w-4 h-4 text-blue-400 shrink-0" />;
    if (idx === 1) return <Award className="w-4 h-4 text-blue-400 shrink-0" />;
    return <FileCheck className="w-4 h-4 text-blue-400 shrink-0" />;
  };

  return (
    <section id="servicios" className="py-16 sm:py-24 relative border-t border-white/[0.06] bg-[#080B13]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[360px] sm:w-[680px] h-[220px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-blue-400">
              02 / Servicios e Infraestructura
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-tight">
              Ingeniería integral de extremo a extremo.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Desde plataformas administrativas y tableros analíticos hasta redes corporativas Ubiquiti preparadas para alta demanda.
          </p>
        </div>

        {/* 3 Dark Studio Cards — 1 col mobile, balanced 2+1 on tablet, 3 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesData.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`rounded-2xl studio-card studio-card-hover p-6 sm:p-8 flex flex-col justify-between ${
                index === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5 sm:mb-6">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                    {getServiceIcon(pillar.iconName)}
                  </div>
                  <span className="font-mono text-xs text-slate-500 font-semibold">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {pillar.shortDescription}
                </p>

                <ul className="space-y-3 mb-7">
                  {pillar.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3px]" />
                      </span>
                      <span className="leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                {pillar.techStack.map((tech) => (
                  <TechBadge key={tech} name={tech} size="sm" />
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Dark Engineering Principles Strip */}
        <div className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {principlesData.map((item, idx) => (
            <div key={item.title} className="space-y-2">
              <div className="inline-flex items-center gap-2.5 text-white font-display font-semibold text-base">
                {getPrincipleIcon(idx)}
                <span>{item.title}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
