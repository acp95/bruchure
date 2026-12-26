import { useState } from "react";
import { Landmark, Building2, ArrowRight, ThumbsUp, Sparkles } from "lucide-react";
import { projectDiagnostics } from "../data";
import { ContactPrefill } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface InteractiveEstimatorProps {
  onApplyDiagnostic: (prefill: Omit<ContactPrefill, "timestamp">) => void;
}

const publicGoals = [
  {
    id: "pub_1",
    serviceInterest: "gestion" as const,
    text: "Optimizar los procesos de recaudación y auditoría tributaria para reducir errores administrativos.",
  },
  {
    id: "pub_2",
    serviceInterest: "seguridad" as const,
    text: "Diseñar e interconectar sedes u oficinas descentralizadas usando enlaces inalámbricos Ubiquiti estables.",
  },
  {
    id: "pub_3",
    serviceInterest: "gestion" as const,
    text: "Habilitar un portal institucional seguro y amigable para facilitar la transparencia de información.",
  },
];

const privateGoals = [
  {
    id: "priv_1",
    serviceInterest: "gestion" as const,
    text: "Construir software personalizado para centralizar ventas, inventarios y facturación electrónica.",
  },
  {
    id: "priv_2",
    serviceInterest: "software" as const,
    text: "Habilitar tableros visuales interactivos que agrupen datos comerciales para tomar mejores decisiones.",
  },
  {
    id: "priv_3",
    serviceInterest: "seguridad" as const,
    text: "Establecer un sistema de red local e inalámbrica de alta concurrencia que evite caídas de conexión.",
  },
];

export default function InteractiveEstimator({ onApplyDiagnostic }: InteractiveEstimatorProps) {
  const [selectedType, setSelectedType] = useState<"public" | "private" | "idle">("idle");
  const [selectedGoal, setSelectedGoal] = useState<string>("");

  const handleSelectType = (type: "public" | "private") => {
    setSelectedType(type);
    setSelectedGoal("");
  };

  const currentGoals = selectedType === "public" ? publicGoals : privateGoals;
  const activeDiagnostic = selectedType === "public" ? projectDiagnostics[0] : projectDiagnostics[1];

  const handleApplyDiagnostic = () => {
    const goalObj = currentGoals.find((g) => g.id === selectedGoal);
    if (!goalObj || selectedType === "idle") return;

    onApplyDiagnostic({
      entityType: selectedType === "public" ? "municipio" : "empresa",
      serviceInterest: goalObj.serviceInterest,
      sourceLabel: `Autodiagnóstico (${selectedType === "public" ? "Sector Público" : "Empresa Privada"})`,
      message: `Hola Porfirio, completé el autodiagnóstico en tu web. Represento a una entidad del sector ${
        selectedType === "public" ? "Público (Municipalidad / Institución)" : "Privado (Empresa Comercial)"
      }. Nuestro objetivo principal es: "${goalObj.text}". Me interesa agendar una consultoría para evaluar viabilidad técnica y plazos.`,
    });
  };

  return (
    <section id="diagnostico" className="py-20 bg-slate-50 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-12 space-y-3">
          <span className="text-indigo-700 font-mono text-xs font-bold uppercase tracking-[0.25em] block">
            [ 04 // DIAGNÓSTICO INTERACTIVO ]
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase leading-none">
            Viabilidad Tecnológica
          </h2>
          <p className="max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Identifica el enfoque técnico óptimo para tu organización. Selecciona tus prioridades operativas y obtén una propuesta inicial lista para enviar a consultoría.
          </p>
        </div>

        {/* Diagnostic Wizard Card */}
        <div className="bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 surface-elevated max-w-4xl mx-auto corner-brackets">
          {/* Step 1: Organization Type */}
          <div className="space-y-6">
            <h3 className="text-slate-900 font-display font-bold text-base sm:text-lg uppercase tracking-tight flex items-center space-x-3">
              <span className="bg-indigo-600 text-white w-7 h-7 flex items-center justify-center text-xs font-mono font-bold shadow-sm">
                1
              </span>
              <span>Identifique su naturaleza organizacional:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                aria-pressed={selectedType === "public"}
                onClick={() => handleSelectType("public")}
                className={`p-6 border text-left flex items-start space-x-4 transition-all duration-200 cursor-pointer relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  selectedType === "public"
                    ? "bg-indigo-50/70 border-indigo-600 text-slate-900 shadow-md"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                <div
                  className={`p-3 shrink-0 transition-colors duration-200 ${
                    selectedType === "public"
                      ? "bg-indigo-600 text-white"
                      : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  }`}
                >
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-slate-900 uppercase tracking-tight">
                    Gestión Pública e Instituciones
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2 font-medium">
                    Optimización de flujos internos, transparencia administrativa y redes unificadas Ubiquiti para oficinas o sedes descentralizadas.
                  </p>
                </div>
              </button>

              <button
                type="button"
                aria-pressed={selectedType === "private"}
                onClick={() => handleSelectType("private")}
                className={`p-6 border text-left flex items-start space-x-4 transition-all duration-200 cursor-pointer relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  selectedType === "private"
                    ? "bg-indigo-50/70 border-indigo-600 text-slate-900 shadow-md"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                <div
                  className={`p-3 shrink-0 transition-colors duration-200 ${
                    selectedType === "private"
                      ? "bg-indigo-600 text-white"
                      : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  }`}
                >
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-slate-900 uppercase tracking-tight">
                    Empresa Comercial o PyME
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2 font-medium">
                    Automatización de ventas e inventarios, software a medida y tableros analíticos para optimizar operaciones y recursos.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Step 2: Operational Goal */}
          <AnimatePresence>
            {selectedType !== "idle" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-10 pt-10 border-t border-slate-200 space-y-6 overflow-hidden"
              >
                <h3 className="text-slate-900 font-display font-bold text-base sm:text-lg uppercase tracking-tight flex items-center space-x-3">
                  <span className="bg-indigo-600 text-white w-7 h-7 flex items-center justify-center text-xs font-mono font-bold shadow-sm">
                    2
                  </span>
                  <span>Seleccione su prioridad operativa crítica:</span>
                </h3>

                <div className="space-y-3" role="radiogroup" aria-label="Prioridad operativa">
                  {currentGoals.map((goal) => {
                    const isSelected = selectedGoal === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedGoal(goal.id)}
                        className={`w-full p-4 border text-left flex items-center space-x-4 transition-all duration-200 cursor-pointer text-xs sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                          isSelected
                            ? "bg-indigo-50/70 border-indigo-600 text-slate-900 font-semibold"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected ? "border-indigo-600 bg-indigo-600" : "border-slate-400 bg-white"
                          }`}
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{goal.text}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step 3: Recommendation Panel */}
          <AnimatePresence>
            {selectedGoal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="mt-10 pt-10 border-t border-slate-200 overflow-hidden"
              >
                <div className="bg-indigo-50/60 border border-indigo-200 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center space-x-2 text-indigo-700 font-mono">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span className="text-[11px] uppercase font-bold tracking-[0.2em]">
                      RECOMENDACIÓN TÉCNICA GENERADA
                    </span>
                  </div>

                  <div>
                    <h4 className="text-slate-900 font-display font-bold text-xl sm:text-2xl uppercase tracking-tight">
                      {activeDiagnostic.title}
                    </h4>
                    <p className="text-[11px] font-mono text-indigo-700 uppercase font-bold mt-2 tracking-wider bg-white inline-block px-2.5 py-1 border border-indigo-200">
                      ENFOQUE: {activeDiagnostic.accent}
                    </p>
                  </div>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                    {activeDiagnostic.recommendation}
                  </p>

                  <div className="space-y-3 pt-1">
                    <span className="text-[11px] font-mono font-bold text-slate-600 block uppercase tracking-widest">
                      BENEFICIOS CLAVE DEL PLAN:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeDiagnostic.benefits.map((b, i) => (
                        <div
                          key={i}
                          className="bg-white border border-slate-200 p-3.5 flex items-center space-x-3 shadow-2xs"
                        >
                          <ThumbsUp className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span className="text-xs text-slate-800 font-semibold">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-indigo-200/70 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
                    <p className="text-xs text-slate-600 leading-relaxed max-w-md font-medium">
                      Al aplicar este diagnóstico, precargaremos automáticamente tu objetivo y área de servicio en el formulario de contacto.
                    </p>
                    <button
                      type="button"
                      onClick={handleApplyDiagnostic}
                      className="w-full lg:w-auto bg-slate-900 hover:bg-indigo-600 text-white font-mono text-xs font-bold uppercase tracking-[0.18em] py-4 px-7 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
                    >
                      <span>Cargar Diagnóstico y Contactar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
