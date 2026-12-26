export const siteConfig = {
  fullName: "Porfirio Antonio Cerna Pérez",
  shortName: "Porfirio Cerna",
  title: "Ingeniero en Informática",
  cip: "326474",
  location: "Lima, Perú",
  schedule: "Lunes a Viernes (09:00 - 18:00 PET / UTC-5)",
  email: "1995cerna@gmail.com",
  githubUrl: (import.meta.env.VITE_GITHUB_URL as string | undefined)?.trim() || "https://github.com/acp95",
  linkedinUrl: (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() || "",
  whatsappNumber: ((import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || "").replace(/\D/g, ""),
  formspreeEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || "",
  web3FormsKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || "",
} as const;

export function buildWhatsAppUrl(text: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
