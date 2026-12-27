import { Github, Linkedin, ExternalLink, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig, buildWhatsAppUrl } from "../config";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "Hola Porfirio, vi tu portafolio web y me gustaría consultar por tus servicios."
  );

  return (
    <footer className="bg-white border-t border-slate-200/80 py-12 text-slate-600">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-display font-bold text-xs flex items-center justify-center">
                PC
              </span>
              <span className="font-display font-bold text-base text-slate-950 tracking-tight">
                {siteConfig.fullName}
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              Ingeniero en Informática (CIP {siteConfig.cip}) y Desarrollador Full Stack. Sistemas de gestión web, analítica de datos y redes Ubiquiti UniFi.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 border border-slate-200/80 hover:border-blue-300 text-slate-700 hover:text-blue-600 px-4 py-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{siteConfig.email}</span>
            </a>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 border border-slate-200/80 hover:border-slate-300 text-slate-700 hover:text-slate-950 px-4 py-2 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 border border-slate-200/80 hover:border-blue-300 text-slate-700 hover:text-blue-700 px-4 py-2 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 transition-colors"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-slate-200/70 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3">
          <p>
            © {currentYear} {siteConfig.fullName}. Todos los derechos reservados.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
