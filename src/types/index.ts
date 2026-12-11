import type { ReactNode } from "react";

export type ThemeMode = "light" | "dark";

export interface AppState {
  theme: ThemeMode;
  mobileMenuOpen: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
}

export type ServiceIconName = "Activity" | "Bone" | "Brain" | "HeartPulse" | "Sparkles" | "Zap";

export type FacilityIconName = "Dumbbell" | "ShieldCheck" | "Stethoscope" | "Waves";

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  iconName: ServiceIconName;
  highlights: string[];
}

export interface ApproachItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface Physiotherapist {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  specialization: string;
  bio: string;
  image: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName: FacilityIconName;
}

export interface Testimonial {
  id: string;
  name: string;
  condition: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface SearchSectionItem {
  id: string;
  label: string;
  category: string;
  to: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  enquiryType: "appointment" | "general";
  service: string;
  preferredDate: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export interface ServiceCardProps {
  service: ServiceItem;
  detailed?: boolean;
}

export interface TeamCardProps {
  member: Physiotherapist;
  showBio?: boolean;
}

export interface CtaBannerProps {
  title?: string;
  description?: string;
}

export interface CardSpotlightProps {
  children: ReactNode;
  className?: string;
}

export interface PageTransitionProps {
  children: ReactNode;
  routeKey: string;
}

export interface PageBannerProps {
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsGridProps {
  stats: StatItem[];
  columns?: 2 | 4;
}

export interface ApproachesSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  columns?: 2 | 4;
}
