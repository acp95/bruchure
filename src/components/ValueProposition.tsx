import { Cpu, FileCheck, Award } from "lucide-react";
import { valueProps } from "../data";

export default function ValueProposition() {
  return (
    <section id="propuesta" className="py-20 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="max-w-4xl mb-14 space-y-3">
          <span className="text-indigo-700 font-mono text-xs font-bold uppercase tracking-[0.25em] block">
            [ 02 // INGENIERÍA & PROPUESTA DE VALOR ]
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase leading-none">
            Ingeniería de Software de Alto Nivel
          </h2>
          <p className="max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            El verdadero valor no se limita a escribir líneas de código, sino a edificar sistemas duraderos y eficientes. Con estudios de Maestría en Ciencias de la Computación, combinamos el pragmatismo de la industria con bases sólidas de optimización y arquitectura de software.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {valueProps.map((prop, idx) => (
            <article
              key={prop.title}
              className="space-y-5 relative bg-slate-50 border border-slate-200 p-6 sm:p-8 shadow-2xs hover:border-indigo-300 transition-colors duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-indigo-50 border border-indigo-100 text-indigo-700 shrink-0">
                    {idx === 0 ? (
                      <Award className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <Cpu className="w-5 h-5" />
                    ) : (
                      <FileCheck className="w-5 h-5" />
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 uppercase tracking-tight">
                    {prop.title}
                  </h3>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  {prop.description}
                </p>
              </div>

              <div className="border-l-4 border-indigo-600 bg-white border-y border-r border-slate-200 p-4 space-y-1.5 shadow-2xs mt-6">
                <span className="text-[10px] font-mono font-bold text-indigo-700 tracking-widest block uppercase">
                  Rigor en el Desarrollo:
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {prop.scientificRigor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
