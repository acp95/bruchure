import { useState, useEffect, useRef, FormEvent } from "react";
import {
  Mail,
  Calendar,
  Send,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ChevronDown,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ContactPrefill, EntityType, ServiceInterest } from "../types";
import { siteConfig, buildMailtoUrl, buildWhatsAppUrl } from "../config";
import { motion, AnimatePresence } from "motion/react";

interface ContactCTAProps {
  prefill: ContactPrefill | null;
}

const ENTITY_LABELS: Record<EntityType, string> = {
  empresa: "Empresa Privada",
  municipio: "Municipio / Entidad Pública",
  particular: "Consultor / Particular",
};

const SERVICE_LABELS: Record<ServiceInterest, string> = {
  gestion: "Plataformas y Sistemas de Gestión Web",
  software: "Ciencia de Datos & Software a la Medida",
  seguridad: "Infraestructura de Redes & Servidores (Ubiquiti)",
  consultoria: "Consultoría Estratégica / Sesión de Viabilidad",
};

interface SubmittedPayload {
  subject: string;
  body: string;
  mailtoUrl: string;
  whatsappUrl: string | null;
  deliveryMode: "api" | "mailto";
}

export default function ContactCTA({ prefill }: ContactCTAProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [entityName, setEntityName] = useState("");
  const [entityType, setEntityType] = useState<EntityType>("empresa");
  const [serviceInterest, setServiceInterest] = useState<ServiceInterest>("consultoria");
  const [message, setMessage] = useState("");
  const [prefillSource, setPrefillSource] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<SubmittedPayload | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Sync prefill from ProjectsSection or InteractiveEstimator cleanly via React state
  useEffect(() => {
    if (!prefill) return;
    if (prefill.entityType) setEntityType(prefill.entityType);
    if (prefill.serviceInterest) setServiceInterest(prefill.serviceInterest);
    setMessage(prefill.message);
    setPrefillSource(prefill.sourceLabel || null);
    setSubmittedPayload(null);
    setSubmitError(null);

    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
    return () => clearTimeout(timer);
  }, [prefill]);

  const buildFormattedSummary = () => {
    const subject = `[Consulta Web] ${SERVICE_LABELS[serviceInterest]} — ${name}`;
    const body = [
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Institución / Empresa: ${entityName || "No especificada"}`,
      `Tipo de Entidad: ${ENTITY_LABELS[entityType]}`,
      `Servicio de Interés: ${SERVICE_LABELS[serviceInterest]}`,
      "",
      "Mensaje:",
      message,
    ].join("\n");

    return {
      subject,
      body,
      mailtoUrl: buildMailtoUrl(subject, body),
      whatsappUrl: buildWhatsAppUrl(`Hola Porfirio, te escribo desde tu portafolio web.\n\n${body}`),
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const formatted = buildFormattedSummary();

    try {
      if (siteConfig.formspreeEndpoint) {
        const res = await fetch(siteConfig.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            entityName,
            entityType: ENTITY_LABELS[entityType],
            serviceInterest: SERVICE_LABELS[serviceInterest],
            message,
            _subject: formatted.subject,
          }),
        });

        if (!res.ok) {
          throw new Error("No se pudo enviar el formulario a través del servidor.");
        }

        setSubmittedPayload({ ...formatted, deliveryMode: "api" });
        setName("");
        setEmail("");
        setEntityName("");
        setMessage("");
        setPrefillSource(null);
      } else if (siteConfig.web3FormsKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: siteConfig.web3FormsKey,
            subject: formatted.subject,
            from_name: name,
            email,
            message: formatted.body,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "No se pudo completar el envío.");
        }

        setSubmittedPayload({ ...formatted, deliveryMode: "api" });
        setName("");
        setEmail("");
        setEntityName("");
        setMessage("");
        setPrefillSource(null);
      } else {
        // Static-site zero-config delivery: launch real mailto client + provide copy/WhatsApp options
        window.location.href = formatted.mailtoUrl;
        setSubmittedPayload({ ...formatted, deliveryMode: "mailto" });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `${err.message} Puedes enviar tu mensaje directamente a ${siteConfig.email}.`
          : `Ocurrió un error al enviar. Puedes escribir directamente a ${siteConfig.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hola Porfirio, me gustaría agendar una consultoría tecnológica para mi organización."
  );

  return (
    <section id="contacto" className="py-20 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-indigo-700 font-mono text-xs font-bold uppercase tracking-[0.25em] block">
                [ 05 // CONVERSACIÓN DIRECTA ]
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase leading-none">
                Conversemos sobre su idea
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                ¿Busca optimizar los procesos de su organización con software a medida, implementar tableros analíticos o desplegar una red Ubiquiti unificada? Agendemos una llamada para evaluar viabilidad técnica y ruta de implementación.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start space-x-4 bg-slate-50 p-4 border border-slate-200 hover:border-indigo-400 transition-colors duration-200 group"
              >
                <div className="p-3 bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-slate-600 text-[10px] font-bold font-mono tracking-widest uppercase mb-1">
                    EMAIL DIRECTO DE INGENIERÍA
                  </h3>
                  <p className="text-slate-900 group-hover:text-indigo-700 text-sm font-bold break-all transition-colors">
                    {siteConfig.email}
                  </p>
                  <span className="text-[11px] text-slate-500 font-mono block mt-1">
                    Respuesta garantizada en menos de 24 horas
                  </span>
                </div>
              </a>

              {directWhatsAppUrl && (
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-4 bg-emerald-50/60 p-4 border border-emerald-200 hover:border-emerald-400 transition-colors duration-200 group"
                >
                  <div className="p-3 bg-emerald-600 text-white shrink-0">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-emerald-800 text-[10px] font-bold font-mono tracking-widest uppercase mb-1">
                      ATENCIÓN DIRECTA POR WHATSAPP
                    </h3>
                    <p className="text-slate-900 group-hover:text-emerald-700 text-sm font-bold inline-flex items-center gap-1.5">
                      <span>Iniciar conversación inmediata</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </p>
                    <span className="text-[11px] text-slate-600 font-mono block mt-1">
                      Ideal para coordinar demos o consultas rápidas
                    </span>
                  </div>
                </a>
              )}

              <div className="flex items-start space-x-4 bg-slate-50 p-4 border border-slate-200">
                <div className="p-3 bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-slate-600 text-[10px] font-bold font-mono tracking-widest uppercase mb-1">
                    CONSULTORÍA ESTRATÉGICA
                  </h3>
                  <p className="text-slate-900 text-sm font-bold">{siteConfig.schedule}</p>
                  <span className="text-[11px] text-slate-500 font-mono block mt-1">
                    Reuniones virtuales vía Google Meet o Zoom
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-slate-50 p-4 border border-slate-200">
                <div className="p-3 bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-slate-600 text-[10px] font-bold font-mono tracking-widest uppercase mb-1">
                    GARANTÍA DE CONFIDENCIALIDAD
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed mt-1 font-medium">
                    Todo acceso, diagnóstico o documentación técnica compartida se maneja bajo estrictos Acuerdos de No Divulgación (NDA).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Fixed lg:col-span-7 */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 p-6 sm:p-10 surface-elevated relative corner-brackets">
              <AnimatePresence mode="wait">
                {!submittedPayload ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="pb-4 border-b border-slate-200 mb-4">
                      <h3 className="text-slate-900 font-display font-bold text-xl uppercase tracking-tight">
                        Agendar Sesión Informativa
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 font-mono">
                        Complete los detalles y le responderemos en menos de 24 horas.
                      </p>
                    </div>

                    {prefillSource && (
                      <div className="bg-indigo-50 border border-indigo-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-indigo-900">
                        <span className="font-mono font-semibold">
                          Consulta precargada desde: <strong>{prefillSource}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setPrefillSource(null)}
                          className="text-indigo-700 hover:text-indigo-900 font-mono text-[10px] uppercase font-bold underline cursor-pointer shrink-0"
                        >
                          Ocultar
                        </button>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5 text-xs text-rose-800 font-medium"
                      >
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="name"
                          className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                        >
                          Nombre Completo *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="p. ej. Ing. Carlos Mendoza"
                          className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all font-sans font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                        >
                          Correo de Contacto *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ejemplo@entidad.gob.pe"
                          className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all font-sans font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="entityName"
                          className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                        >
                          Institución / Empresa
                        </label>
                        <input
                          id="entityName"
                          name="entityName"
                          type="text"
                          value={entityName}
                          onChange={(e) => setEntityName(e.target.value)}
                          placeholder="Municipalidad o Razón Social"
                          className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all font-sans font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="entityType"
                          className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                        >
                          Tipo de Entidad
                        </label>
                        <div className="relative">
                          <select
                            id="entityType"
                            name="entityType"
                            value={entityType}
                            onChange={(e) => setEntityType(e.target.value as EntityType)}
                            className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 pr-10 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all appearance-none font-sans cursor-pointer font-medium"
                          >
                            <option value="empresa">{ENTITY_LABELS.empresa}</option>
                            <option value="municipio">{ENTITY_LABELS.municipio}</option>
                            <option value="particular">{ENTITY_LABELS.particular}</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="serviceInterest"
                        className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                      >
                        Pilar de Servicio de Interés
                      </label>
                      <div className="relative">
                        <select
                          id="serviceInterest"
                          name="serviceInterest"
                          value={serviceInterest}
                          onChange={(e) => setServiceInterest(e.target.value as ServiceInterest)}
                          className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 pr-10 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all appearance-none font-sans cursor-pointer font-medium"
                        >
                          <option value="gestion">{SERVICE_LABELS.gestion}</option>
                          <option value="software">{SERVICE_LABELS.software}</option>
                          <option value="seguridad">{SERVICE_LABELS.seguridad}</option>
                          <option value="consultoria">{SERVICE_LABELS.consultoria}</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="message"
                        className="text-[10px] text-slate-600 font-mono uppercase tracking-widest block font-bold"
                      >
                        Foco de la Consulta / Mensaje *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos brevemente qué buscas lograr: optimizar recaudación, desarrollar un sistema web, interconectar sedes o implementar analítica de datos."
                        className="w-full bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 transition-all font-sans resize-y font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-slate-900 hover:bg-indigo-600 disabled:bg-slate-300 text-white font-mono text-xs font-bold uppercase tracking-[0.2em] py-4 transition-colors duration-200 flex items-center justify-center space-x-2.5 cursor-pointer shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>Enviando consulta...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>
                            {siteConfig.formspreeEndpoint || siteConfig.web3FormsKey
                              ? "Enviar Consulta"
                              : "Preparar y Enviar por Correo"}
                          </span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="py-8 px-4 text-center space-y-6 flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="bg-indigo-50 border border-indigo-200 p-4 text-indigo-600">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>

                    <div className="space-y-2 max-w-lg mx-auto">
                      <h3 className="text-2xl font-display font-bold text-slate-900 uppercase tracking-tight">
                        {submittedPayload.deliveryMode === "api"
                          ? "Consulta Enviada"
                          : "Correo Preparado para Envío"}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        {submittedPayload.deliveryMode === "api"
                          ? `Tu consulta fue enviada correctamente a ${siteConfig.email}. Nos pondremos en contacto en menos de 24 horas.`
                          : `Abrimos tu aplicación de correo con el mensaje prellenado para ${siteConfig.email}. Si no se abrió automáticamente, usa cualquiera de los accesos directos abajo.`}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 w-full max-w-md">
                      {submittedPayload.deliveryMode === "mailto" && (
                        <a
                          href={submittedPayload.mailtoUrl}
                          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Abrir correo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? "Copiado" : "Copiar resumen"}</span>
                      </button>

                      {submittedPayload.whatsappUrl && (
                        <a
                          href={submittedPayload.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          <span>Enviar por WhatsApp</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="text-xs font-mono text-indigo-700 hover:text-slate-900 underline font-bold transition-colors cursor-pointer pt-2"
                    >
                      [ Editar o enviar otra consulta ]
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
