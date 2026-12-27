import { Github, Linkedin, ExternalLink, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig, buildWhatsAppUrl } from "../config";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "Hola Porfirio, vi tu portafolio web y me gustaría consultar por tus servicios."
  );

  return (
    <footer className="bg-[#05070B] border-t border-white/[0.08] py-10 sm:py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)] shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight uppercase">
                {siteConfig.fullName}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Ingeniero en Informática (CIP {siteConfig.cip}) y Desarrollador Full Stack. Arquitectura de software, analítica de datos y redes Ubiquiti UniFi.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium max-w-full">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-blue-500/40 text-slate-200 hover:text-blue-400 px-3.5 sm:px-4 py-2 transition-colors max-w-full"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{siteConfig.email}</span>
            </a>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 text-slate-200 hover:text-white px-4 py-2 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-blue-500/40 text-slate-200 hover:text-blue-400 px-4 py-2 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 transition-colors"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-3">
          <p>
            © {currentYear} {siteConfig.fullName}. Todos los derechos reservados.
          </p>
          <p className="font-mono">{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
