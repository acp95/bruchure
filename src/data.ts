import { Project, ServicePillar, ValuePoint } from "./types";

export const servicesData: ServicePillar[] = [
  {
    id: "gestion",
    title: "Sistemas de Gestión Web",
    shortDescription:
      "Plataformas web a medida para centralizar operaciones, eliminar tareas manuales y dar trazabilidad completa a tu organización.",
    detailedDescription:
      "Diseñamos aplicaciones web rápidas, seguras y fáciles de usar, adaptadas a los flujos reales de empresas e instituciones.",
    benefits: [
      "Automatización de flujos internos y aprobaciones",
      "Control de accesos por roles y auditoría completa",
      "Integración limpia con APIs externas y servicios estatales",
    ],
    techStack: ["React", "TypeScript", "Angular", "Node.js", "PHP", "PostgreSQL", "Docker"],
    targetAudience: "both",
    iconName: "FileText",
  },
  {
    id: "software",
    title: "Analítica y Software a Medida",
    shortDescription:
      "Convertimos datos operativos en tableros claros y software inteligente que respaldan decisiones rápidas y precisas.",
    detailedDescription:
      "Construimos soluciones personalizadas con arquitectura modular y visualización interactiva pensadas para crecer con tu negocio.",
    benefits: [
      "Dashboards gerenciales e indicadores en tiempo real",
      "Modelos estadísticos y automatización de reportes",
      "Arquitectura limpia, documentada y escalable",
    ],
    techStack: ["Python", "React", "D3 / Recharts", "SQL / NoSQL", "AWS / GCP"],
    targetAudience: "private",
    iconName: "Code",
  },
  {
    id: "seguridad",
    title: "Redes Ubiquiti e Infraestructura",
    shortDescription:
      "Diseño e implementación de redes corporativas UniFi, enlaces seguros entre sedes y servidores Linux/Docker de alta disponibilidad.",
    detailedDescription:
      "Garantizamos conectividad continua y segura tanto en oficinas comerciales como en sedes descentralizadas.",
    benefits: [
      "Despliegue inalámbrico unificado con equipos Ubiquiti UniFi",
      "Enlaces VPN encriptados entre oficinas y sucursales",
      "Servidores Linux containerizados con monitoreo continuo",
    ],
    techStack: ["Ubiquiti UniFi", "Docker", "Ubuntu / Debian", "IPSec VPN", "Cloud"],
    targetAudience: "public",
    iconName: "Shield",
  },
];

export const principlesData: ValuePoint[] = [
  {
    title: "Ingeniería sólida y escalable",
    description:
      "Estructuramos bases de datos y arquitecturas preparadas para crecer sin cuellos de botella ni retrabajos.",
    scientificRigor: "Evaluación continua de rendimiento y buenas prácticas.",
  },
  {
    title: "Enfoque práctico y medible",
    description:
      "Cada módulo responde a un problema operativo concreto: menos tiempos muertos, menos errores y mayor visibilidad.",
    scientificRigor: "Entregas iterativas enfocadas en impacto real.",
  },
  {
    title: "Código limpio y propiedad total",
    description:
      "Entregamos soluciones transparentes, bien documentadas y 100% propiedad del cliente, sin dependencias ocultas.",
    scientificRigor: "Respaldo profesional como Ingeniero Colegiado (CIP 326474).",
  },
];

export const projectsData: Project[] = [
  {
    id: "mercados",
    title: "Sistema de Gestión de Mercados",
    client: "Gobiernos Locales y Privados",
    category: "Recaudación y Padrón",
    serviceInterest: "gestion",
    description:
      "Plataforma integral para la administración financiera, control de puestos, recaudación de arbitrios y padrón de comerciantes en mercados municipales o privados.",
    features: [
      "Control de padrón de comerciantes y puestos",
      "Emisión y seguimiento de recibos de pago",
      "Reportes de recaudación en tiempo real",
      "Gestión de deudas, morosidad y alertas",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Docker"],
    accentColor: "#2563EB",
    badgeStyle: "text-blue-700 bg-blue-50 border-blue-200/70",
  },
  {
    id: "cementerios",
    title: "Sistema Integrado de Cementerios",
    client: "Beneficencias y Municipios",
    category: "Catastro y Registro",
    serviceInterest: "gestion",
    description:
      "Software especializado en gestión de sepelios, ubicación de nichos y pabellones, control de mantenimiento y emisión de constancias digitales.",
    features: [
      "Mapa interactivo de pabellones y nichos",
      "Registro digital de actas y constancias",
      "Facturación y control de servicios funerarios",
      "Búsqueda rápida por nombre o ubicación",
    ],
    techStack: ["Angular", "PHP", "MySQL", "TailwindCSS"],
    accentColor: "#4F46E5",
    badgeStyle: "text-indigo-700 bg-indigo-50 border-indigo-200/70",
  },
  {
    id: "citas_medicas",
    title: "Sistema de Citas Médicas y Clínicas",
    client: "Centros de Salud y Consultorios",
    category: "Salud Digital",
    serviceInterest: "software",
    description:
      "Plataforma para historias clínicas electrónicas, programación de citas por especialidad, telemedicina y control de farmacia orientada a reducir tiempos de espera.",
    features: [
      "Agenda médica interactiva por especialidad",
      "Historia clínica electrónica (HCE) estandarizada",
      "Recordatorios automáticos vía WhatsApp y correo",
      "Módulo de facturación y recetas médicas",
    ],
    techStack: ["React", "Node.js", "MongoDB", "WebRTC"],
    accentColor: "#0D9488",
    badgeStyle: "text-teal-700 bg-teal-50 border-teal-200/70",
  },
  {
    id: "transporte",
    title: "Sistema de Gestión de Transporte",
    client: "Empresas de Logística y Transporte",
    category: "Operaciones y Flotas",
    serviceInterest: "software",
    description:
      "Software para control de flotas, seguimiento de rutas, gestión de encomiendas y venta de pasajes con trazabilidad logística y financiera completa.",
    features: [
      "Venta de pasajes con selección visual de asientos",
      "Seguimiento GPS y control de rutas y manifiestos",
      "Gestión de encomiendas y trazabilidad de paquetería",
      "Mantenimiento vehicular y control de combustible",
    ],
    techStack: ["Vue.js", "Laravel", "PostgreSQL", "Google Maps API"],
    accentColor: "#D97706",
    badgeStyle: "text-amber-700 bg-amber-50 border-amber-200/70",
  },
  {
    id: "otros",
    title: "Desarrollo a Medida y Analítica",
    client: "Empresas e Instituciones",
    category: "Soluciones a Medida",
    serviceInterest: "software",
    description:
      "Sistemas diseñados desde cero según las reglas de negocio específicas de tu organización, con integraciones externas y tableros ejecutivos claros.",
    features: [
      "Arquitecturas escalables y modulares",
      "Integración con APIs (Facturación, RENIEC/SUNAT)",
      "Análisis de datos y dashboards gerenciales",
      "Soporte continuo y transferencia de código",
    ],
    techStack: ["Python", "AWS", "Docker", "TypeScript"],
    accentColor: "#334155",
    badgeStyle: "text-slate-700 bg-slate-100 border-slate-200/80",
  },
];
