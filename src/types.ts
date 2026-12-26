export type EntityType = "empresa" | "municipio" | "particular";
export type ServiceInterest = "gestion" | "software" | "seguridad" | "consultoria";

export interface ServicePillar {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  benefits: string[];
  techStack: string[];
  targetAudience: "public" | "private" | "both";
  iconName: string;
}

export interface ValuePoint {
  title: string;
  description: string;
  scientificRigor: string;
}

export interface ContactPrefill {
  entityType?: EntityType;
  serviceInterest?: ServiceInterest;
  message: string;
  sourceLabel?: string;
  timestamp: number;
}

export interface Project {
  id: "mercados" | "cementerios" | "citas_medicas" | "transporte" | "otros";
  title: string;
  client: string;
  category: string;
  serviceInterest: ServiceInterest;
  description: string;
  features: string[];
  techStack: string[];
  accentColor: string;
  badgeStyle: string;
}
