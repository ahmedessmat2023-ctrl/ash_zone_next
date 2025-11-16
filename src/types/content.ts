export interface HeroStat {
  label: string;
  value: string;
}

export interface HeroData {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stats: HeroStat[];
}

export interface WorkItem {
  img: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  results: string;
  location?: string;
}

export interface Service {
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  image: string;
}

export interface ClientTestimonial {
  name: string;
  logo: string;
  testimonial: string;
  person: string;
  role: string;
}

export interface ProcessStage {
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface GalleryImage {
  src: string;
  label: string;
  location: string;
}

export interface StudioPrinciple {
  title: string;
  description: string;
}

export interface StudioStat {
  label: string;
  value: string;
}

export interface StudioData {
  headline: string;
  body: string;
  principles: StudioPrinciple[];
  stats: StudioStat[];
}

export interface AgencyData {
  hero: HeroData;
  work: WorkItem[];
  clients: ClientTestimonial[];
  process: ProcessStage[];
  services: Service[];
  gallery: GalleryImage[];
  studio: StudioData;
}
