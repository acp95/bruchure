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
  gestion: "Sistemas de Gestión Web",
  software: "Analítica y Software a Medida",
  seguridad: "Redes Ubiquiti e Infraestructura",
  consultoria: "Consultoría y Evaluación Técnica",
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
          throw new Error("No se pudo enviar el formulario en este momento.");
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
        window.location.href = formatted.mailtoUrl;
        setSubmittedPayload({ ...formatted, deliveryMode: "mailto" });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `${err.message} Puedes escribir directamente a ${siteConfig.email}.`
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
    <section id="contacto" className="py-16 sm:py-24 relative border-t border-white/[0.06] bg-[#06080D] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[320px] sm:w-[520px] h-[240px] sm:h-[300px] rounded-full bg-blue-600/12 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 min-w-0">
            <div className="space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-blue-400">
                03 / Contacto Directo
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em] leading-tight">
                Iniciemos tu próximo proyecto.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Cuéntame qué proceso deseas modernizar o qué arquitectura necesitas implementar. Evaluamos la viabilidad técnica y trazamos una hoja de ruta clara.
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-4 rounded-2xl studio-card hover:border-blue-500/40 p-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Correo directo</p>
                  <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors break-all mt-0.5">
                    {siteConfig.email}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Respuesta en menos de 24 horas</p>
                </div>
              </a>

              {directWhatsAppUrl && (
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl studio-card hover:border-emerald-500/40 p-4 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">WhatsApp directo</p>
                    <p className="text-sm font-semibold text-white group-hover:text-emerald-300 inline-flex items-center gap-1.5 mt-0.5">
                      <span>Iniciar conversación</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">Ideal para coordinar demos rápidas</p>
                  </div>
                </a>
              )}

              <div className="flex items-start gap-4 rounded-2xl studio-card p-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Horario de atención</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{siteConfig.schedule}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Reuniones vía Google Meet o Zoom</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl studio-card p-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Confidencialidad</p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Toda información técnica o diagnóstico compartido se maneja bajo acuerdos de confidencialidad (NDA).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Studio Form Card */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl studio-card p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {!submittedPayload ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="space-y-1 pb-3 border-b border-white/[0.08]">
                      <h3 className="font-display font-bold text-xl text-white tracking-tight">
                        Agendar sesión informativa
                      </h3>
                      <p className="text-sm text-slate-400">
                        Completa los datos y coordinaremos una reunión técnica breve.
                      </p>
                    </div>

                    {prefillSource && (
                      <div className="rounded-xl bg-blue-500/15 border border-blue-400/30 px-4 py-3 flex items-center justify-between gap-2 text-xs text-blue-200">
                        <span>
                          Consulta precargada desde: <strong className="text-white">{prefillSource}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setPrefillSource(null)}
                          className="text-blue-300 hover:text-white font-medium underline cursor-pointer shrink-0"
                        >
                          Ocultar
                        </button>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 flex items-start gap-2.5 text-xs text-rose-200"
                      >
                        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-medium text-slate-300 block">
                          Nombre completo *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Carlos Mendoza"
                          className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white placeholder:text-slate-500 py-3 px-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-medium text-slate-300 block">
                          Correo electrónico *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nombre@organizacion.pe"
                          className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white placeholder:text-slate-500 py-3 px-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="entityName" className="text-xs font-medium text-slate-300 block">
                          Empresa o institución
                        </label>
                        <input
                          id="entityName"
                          name="entityName"
                          type="text"
                          value={entityName}
                          onChange={(e) => setEntityName(e.target.value)}
                          placeholder="Razón social o municipalidad"
                          className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white placeholder:text-slate-500 py-3 px-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="entityType" className="text-xs font-medium text-slate-300 block">
                          Tipo de entidad
                        </label>
                        <div className="relative">
                          <select
                            id="entityType"
                            name="entityType"
                            value={entityType}
                            onChange={(e) => setEntityType(e.target.value as EntityType)}
                            className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white py-3 px-4 pr-10 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all appearance-none cursor-pointer"
                          >
                            <option value="empresa" className="bg-[#0B101B]">
                              {ENTITY_LABELS.empresa}
                            </option>
                            <option value="municipio" className="bg-[#0B101B]">
                              {ENTITY_LABELS.municipio}
                            </option>
                            <option value="particular" className="bg-[#0B101B]">
                              {ENTITY_LABELS.particular}
                            </option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="serviceInterest" className="text-xs font-medium text-slate-300 block">
                        Servicio de interés
                      </label>
                      <div className="relative">
                        <select
                          id="serviceInterest"
                          name="serviceInterest"
                          value={serviceInterest}
                          onChange={(e) => setServiceInterest(e.target.value as ServiceInterest)}
                          className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white py-3 px-4 pr-10 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all appearance-none cursor-pointer"
                        >
                          <option value="gestion" className="bg-[#0B101B]">
                            {SERVICE_LABELS.gestion}
                          </option>
                          <option value="software" className="bg-[#0B101B]">
                            {SERVICE_LABELS.software}
                          </option>
                          <option value="seguridad" className="bg-[#0B101B]">
                            {SERVICE_LABELS.seguridad}
                          </option>
                          <option value="consultoria" className="bg-[#0B101B]">
                            {SERVICE_LABELS.consultoria}
                          </option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-medium text-slate-300 block">
                        Detalle de la consulta *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntame brevemente qué necesitas resolver y qué plazos manejas."
                        className="w-full rounded-xl bg-[#070A12] border border-white/10 text-white placeholder:text-slate-500 py-3 px-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25 transition-all resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white text-sm font-semibold py-3.5 px-6 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer cobalt-glow-btn"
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
                              ? "Enviar consulta"
                              : "Preparar y enviar por correo"}
                          </span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="py-8 px-2 text-center space-y-6 flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2 max-w-md mx-auto">
                      <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                        {submittedPayload.deliveryMode === "api"
                          ? "Consulta enviada"
                          : "Correo listo para enviar"}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {submittedPayload.deliveryMode === "api"
                          ? `Tu consulta llegó correctamente a ${siteConfig.email}. Te responderé en menos de 24 horas.`
                          : `Abrimos tu aplicación de correo con el mensaje prellenado para ${siteConfig.email}. Si no se abrió, usa cualquiera de los botones abajo.`}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 w-full">
                      {submittedPayload.deliveryMode === "mailto" && (
                        <a
                          href={submittedPayload.mailtoUrl}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Abrir correo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-5 py-2.5 transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? "Copiado" : "Copiar resumen"}</span>
                      </button>

                      {submittedPayload.whatsappUrl && (
                        <a
                          href={submittedPayload.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 transition-colors"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          <span>Enviar por WhatsApp</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="text-sm font-medium text-blue-400 hover:text-white transition-colors cursor-pointer pt-1"
                    >
                      Enviar otra consulta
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
