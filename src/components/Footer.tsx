import { Cpu, Github, Linkedin, ExternalLink, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig, buildWhatsAppUrl } from "../config";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "Hola Porfirio, vi tu portafolio web y me gustaría consultar por tus servicios."
  );

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-center md:text-left">
          {/* Brand block */}
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-slate-900">
              <Cpu className="w-5 h-5 text-indigo-600" />
              <span className="font-display font-bold text-base uppercase tracking-tight">
                {siteConfig.fullName}
              </span>
            </div>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              Ingeniero en Informática (CIP {siteConfig.cip}) &amp; Desarrollador Full-Stack. Egresado de Maestría en Ciencias de la Computación con enfoque en Sistemas de Gestión Web, Ciencia de Datos y Redes UniFi/Cloud.
            </p>
          </div>

          {/* Direct Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-700 px-3.5 py-2 transition-colors font-semibold"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
              <span>{siteConfig.email}</span>
            </a>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub"
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 px-3.5 py-2 transition-colors font-semibold"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>

            {siteConfig.linkedinUrl && (
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de LinkedIn"
                className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-blue-400 text-slate-700 hover:text-blue-700 px-3.5 py-2 transition-colors font-semibold"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 transition-colors font-semibold"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-slate-500 gap-4">
          <p>
            © {currentYear} {siteConfig.fullName}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 uppercase tracking-wider font-semibold">
            <span>Ingeniería de Software</span>
            <span>•</span>
            <span>Alta Disponibilidad</span>
            <span>•</span>
            <span>Conectividad Ubiquiti</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
