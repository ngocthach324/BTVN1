export interface ServiceGalleryItem {
  url: string;
  title: string;
  desc: string;
}

export interface ServiceBenefit {
  title: string;
  desc: string;
  iconName: string;
}

export interface ServiceClinicalStep {
  step: number;
  title: string;
  desc: string;
  time: string;
}

export interface ServiceComparison {
  feature: string;
  serene: string;
  traditional: string;
}

export interface ServiceDoctor {
  name: string;
  role: string;
  exp: string;
  quote: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  heroTagline: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  warranty: string;
  heroImage: string;
  pricingTab: "veneer" | "ortho" | "implant" | "general";
  galleryImages: ServiceGalleryItem[];
  keyBenefits: ServiceBenefit[];
  clinicalSteps: ServiceClinicalStep[];
  comparison: ServiceComparison[];
  doctorInCharge: ServiceDoctor;
  faqs: ServiceFaq[];
}
