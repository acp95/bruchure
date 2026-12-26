import { ServicePillar } from "./types";

export const servicesData: ServicePillar[] = [
  {
    id: "gestion",
    title: "Sistemas de Gestión Web",
    shortDescription: "Aplicaciones y plataformas web a la medida diseñadas para simplificar sus procesos internos, optimizar flujos de trabajo e integrar sistemas administrativos modernos.",
    detailedDescription: "Creamos herramientas de software que adaptan la tecnología al ritmo de su organización, no al revés. Centralizamos sus bases de datos, eliminamos procesos manuales y diseñamos paneles visuales interactivos para que lidere su negocio u oficina gubernamental con decisiones respaldadas por información real y en tiempo real. Máxima seguridad, facilidad de uso e integraciones limpias de extremo a extremo.",
    benefits: [
      "Automatización inteligente de flujos internos con un impacto inmediato en la productividad diaria.",
      "Digitalización y trazabilidad integral para flujos rápidos de aprobación documental.",
      "Sistemas seguros y auditables bajo esquemas de firmas digitales y control granular de accesos.",
      "Arquitecturas modernas preparadas para conectarse con servicios del Estado u otras API del sector empresarial."
    ],
    techStack: ["React & TypeScript", "Angular", "PHP", "Node.js (Express)", "Java", "PostgreSQL", "MySQL", "Docker", "RESTful APIs", "Workflow Automation"],
    targetAudience: "both",
    iconName: "FileText"
  },
  {
    id: "software",
    title: "Ciencia de Datos & Software a Medida",
    shortDescription: "Traducimos datos complejos en decisiones sencillas a través de modelos predictivos avanzados, análisis de datos interactivo y software inteligente.",
    detailedDescription: "Cada negocio se rige bajo reglas únicas. Por ello, diseñamos e implementamos modelos analíticos personalizados y soluciones de software hechas a la medida, apoyadas en el rigor matemático de la ciencia de la computación. Transformamos algoritmos sofisticados en herramientas prácticas de negocio que le permitirán anticipar escenarios y automatizar análisis de alta complejidad.",
    benefits: [
      "Modelado estadístico y predictivo diseñado para optimizar el rendimiento y detectar oportunidades clave.",
      "Visualizaciones de datos fluidas e interactivas usando librerías líderes como D3.js y Recharts.",
      "Código fuente limpio, estructurado de manera modular y completamente preparado para escalar a largo plazo.",
      "Soluciones confiables y validadas con altos estándares de precisión en el procesamiento y modelado de datos."
    ],
    techStack: ["Python (Pandas/Scikit-Learn)", "React & TypeScript", "D3 / Recharts", "SQL / NoSQL Databases", "Cloud Platforms (AWS/GCP)"],
    targetAudience: "private",
    iconName: "Code"
  },
  {
    id: "seguridad",
    title: "Infraestructura de Redes & Cloud",
    shortDescription: "Diseño e implementación de redes unificadas Ubiquiti para alto tráfico y servidores locales o virtuales de alta disponibilidad.",
    detailedDescription: "Diseñamos y desplegamos infraestructuras de comunicación estables y seguras preparadas para el crecimiento constante. Con tecnología Ubiquiti UniFi, logramos cobertura inalámbrica integral, establecemos canales seguros de comunicación encriptada (VPN) entre sedes físicas o nubes de almacenamiento, y optimizamos la virtualización de servidores Linux usando contenedores Docker estables y de bajo consumo.",
    benefits: [
      "Planificación y despliegue de redes corporativas fluidas y de gran cobertura con equipos Ubiquiti.",
      "Enlaces encriptados seguros para interconectar oficinas comerciales o sedes gubernamentales de forma confidencial.",
      "Configuración y administración de entornos sobre sistemas operativos robustos tipo Debian y Ubuntu.",
      "Seguimiento y auditoría de tráfico para predecir saturaciones y mantener la continuidad del servicio las 24 horas."
    ],
    techStack: ["Ubiquiti UniFi", "Docker Containers", "Debian/Ubuntu Server", "IPSec VPNs", "Network Automation", "Cloud Deployment"],
    targetAudience: "public",
    iconName: "Shield"
  }
];

export const valueProps = [
  {
    title: "Alta Ingeniería & Maestría en CS",
    description: "Diseñamos sistemas de software robustos bajo estándares de nivel enterprise. Gracias a una formación avanzada con estudios de Maestría en Ciencias de la Computación, estructuramos arquitecturas altamente eficientes, seguras y preparadas para la escalabilidad.",
    scientificRigor: "No dejamos el rendimiento al azar. Cada base de datos y componente se somete a rigurosas evaluaciones de eficiencia de carga y rendimiento, asegurando un funcionamiento veloz ante escenarios reales de alta demanda tecnológica."
  },
  {
    title: "Optimización & Automatización Logística",
    description: "Desarrollamos algoritmos a la medida y workflows de automatización para resolver de forma inteligente problemas de distribución de recursos, control de flotas logísticas y asignación de tareas críticas.",
    scientificRigor: "Diseñamos modelos automatizados que permiten hallar soluciones eficientes ante rutas de transporte complejas y programaciones de horarios exigentes, reduciendo tiempos de procesamiento y costos operativos en tu organización."
  },
  {
    title: "Código Limpio y Propiedad del Cliente",
    description: "Creemos firmemente en soluciones de software transparentes, libres de dependencias y de propiedad directa del cliente. Entregamos arquitecturas modulares y legibles bajo el respaldo de un Ingeniero de Sistemas e Informática Colegiado.",
    scientificRigor: "Separamos responsabilidades lógicas e implementamos patrones de código sencillos de auditar, lo cual minimiza drásticamente los costos de soporte preventivo y facilita la evolución del sistema a largo plazo."
  }
];

export const projectDiagnostics = [
  {
    id: "muni",
    title: "Enfoque para Gestión Pública e Instituciones",
    subtitle: "Soluciones de transparencia administrativa, simplificación de atención al usuario e interconexión de sedes físicas.",
    recommendation: "Se propone el desarrollo de un Sistema de Administración Web a la medida con módulos para la toma de decisiones, complementado con la centralización de infraestructura Ubiquiti para unificar el enlace inalámbrico de las sedes externas.",
    accent: "Portales de Gestión y Redes Críticas",
    benefits: ["Transparencia y control", "Interconexión inalámbrica robusta", "Trazabilidad de flujos de trabajo"]
  },
  {
    id: "pyme",
    title: "Enfoque Corporativo, Ciencia de Datos o Infraestructura",
    subtitle: "Desarrollo de software centrado en alta concurrencia transaccional, automatización comercial y tableros interactivos de datos.",
    recommendation: "Es recomendable desplegar una plataforma robusta React-TypeScript conectada con arquitecturas de nube eficientes (como contenedores dockerizados sobre Linux), vinculando tableros analíticos en tiempo real para un control minucioso de sus operaciones comerciales.",
    accent: "Ciencia de Datos y Plataformas Escalables",
    benefits: ["Auditoría continua de procesos", "Decisiones guiadas por analítica", "Escalabilidad de bases de datos"]
  }
];

export const projectsData: import('./types').Project[] = [
  {
    id: "mercados",
    title: "Sistema de Gestión de Mercados",
    client: "Gobiernos Locales y Privados",
    category: "Recaudación y Padrón",
    serviceInterest: "gestion",
    description: "Plataforma integral para la administración financiera, control de puestos, recaudación de arbitrios y gestión de comerciantes. Digitaliza y transparenta la operación diaria de mercados municipales o privados.",
    features: [
      "Control de padrón de comerciantes y puestos",
      "Emisión y seguimiento de recibos de pago",
      "Reportes de recaudación en tiempo real",
      "Gestión de deudas, morosidad y alertas"
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Docker"],
    accentColor: "#2563EB",
    badgeStyle: "text-blue-700 bg-blue-50 border-blue-200"
  },
  {
    id: "cementerios",
    title: "Sistema Integrado de Cementerios",
    client: "Beneficencias y Municipios",
    category: "Catastro y Registro",
    serviceInterest: "gestion",
    description: "Software especializado en la gestión de sepelios, ubicación exacta de nichos y pabellones, control de pagos por mantenimiento y emisión de constancias. Moderniza el archivo histórico y facilita la búsqueda ciudadana.",
    features: [
      "Mapa interactivo de pabellones y nichos",
      "Registro digital de actas y constancias",
      "Facturación y control de servicios funerarios",
      "Búsqueda rápida por nombre o ubicación"
    ],
    techStack: ["Angular", "PHP", "MySQL", "TailwindCSS"],
    accentColor: "#4F46E5",
    badgeStyle: "text-indigo-700 bg-indigo-50 border-indigo-200"
  },
  {
    id: "citas_medicas",
    title: "Sistema de Citas Médicas y Clínicas",
    client: "Centros de Salud y Consultorios",
    category: "Salud Digital",
    serviceInterest: "software",
    description: "Plataforma para la gestión integral de historias clínicas electrónicas, programación de citas por especialidad, telemedicina y control de farmacia. Optimiza el flujo de atención y reduce tiempos de espera.",
    features: [
      "Agenda médica interactiva por especialidad",
      "Historia clínica electrónica (HCE) estandarizada",
      "Recordatorios automáticos vía WhatsApp y correo",
      "Módulo de facturación y recetas médicas"
    ],
    techStack: ["React", "Node.js", "MongoDB", "WebRTC"],
    accentColor: "#0D9488",
    badgeStyle: "text-teal-700 bg-teal-50 border-teal-200"
  },
  {
    id: "transporte",
    title: "Sistema de Gestión de Transporte",
    client: "Empresas de Logística y Transporte",
    category: "Operaciones y Flotas",
    serviceInterest: "software",
    description: "Software diseñado para el control de flotas, seguimiento de rutas, gestión de encomiendas y venta de pasajes. Ofrece trazabilidad completa sobre las operaciones logísticas y financieras.",
    features: [
      "Venta de pasajes con selección visual de asientos",
      "Seguimiento GPS y control de rutas y manifiestos",
      "Gestión de encomiendas y trazabilidad de paquetería",
      "Mantenimiento vehicular y control de combustible"
    ],
    techStack: ["Vue.js", "Laravel", "PostgreSQL", "Google Maps API"],
    accentColor: "#D97706",
    badgeStyle: "text-amber-800 bg-amber-50 border-amber-200"
  },
  {
    id: "otros",
    title: "Desarrollo a Medida y Analítica",
    client: "Empresas e Instituciones",
    category: "Arquitectura Enterprise",
    serviceInterest: "software",
    description: "Sistemas diseñados desde cero según las reglas de negocio específicas de tu organización, priorizando alta disponibilidad, seguridad auditable y tableros ejecutivos para toma de decisiones.",
    features: [
      "Arquitecturas escalables y modulares",
      "Integración con APIs externas (Facturación, RENIEC/SUNAT)",
      "Análisis de datos y dashboards gerenciales",
      "Soporte continuo y transferencia de código"
    ],
    techStack: ["Python", "AWS", "Docker", "TypeScript"],
    accentColor: "#334155",
    badgeStyle: "text-slate-800 bg-slate-100 border-slate-300"
  }
];
