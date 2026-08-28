import type { ElementType } from "react";

// ─── Services Section Types ──────────────────────────────────────────────────

export interface ServiceCategory {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  price: string;
  features: string[];
  tag: string;
}

// ─── Gallery Section Types ───────────────────────────────────────────────────

export interface GalleryCategory {
  id: string;
  label: string;
}

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  image: string;
}

// ─── Doctor Section Types ────────────────────────────────────────────────────

export interface DoctorItem {
  name: string;
  role: string;
  education: string;
  stats: string;
  image: string;
}

// ─── Testimonials Section Types ──────────────────────────────────────────────

export interface TestimonialItem {
  name: string;
  age: string;
  service: string;
  content: string;
  rating: number;
}

// ─── Technology Section Types ────────────────────────────────────────────────

export interface TechnologyItem {
  icon: ElementType;
  title: string;
  origin: string;
  desc: string;
}

// ─── FAQ Section Types ───────────────────────────────────────────────────────

export interface FaqItem {
  q: string;
  a: string;
}
