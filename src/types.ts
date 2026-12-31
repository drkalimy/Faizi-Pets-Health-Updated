export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  recommendedFrequency: string;
  prepInstructions?: string;
  bgGradient?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  category?: string;
}

export interface DoctorInfo {
  id: number;
  name: string;
  title: string;
  image?: string;
  /** Label for the book-consultation CTA button. */
  bookingCtaLabel?: string;
  degrees: {
    abbr: string;
    full: string;
    institution: string;
  }[];
  specialties: string[];
  bio: string;
  experienceYears: number;
  consultationPhilosophy: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Emergency' | 'Vaccinations' | 'Services' | 'Boarding';
}

export interface Testimonial {
  id: string;
  name?: string;
  stars?: number;
  text?: string;
  title?: string;
  url?: string;
  reviewUrl?: string;
  reviewTime?: string;
  profileImage?: string;
  // Legacy / fallback fields
  ownerName?: string;
  petName?: string;
  petSpecies?: string;
  petAvatar?: string;
  rating?: number;
  comment?: string;
  verifiedVisit?: string;
  date?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  url: string;
  /** Optional category/caption — auto-discovered gallery images derive title from filename only. */
  category?: string;
  caption?: string;
  alt?: string;
}

export interface AppointmentFormData {
  ownerName: string;
  phone: string;
  petName: string;
  petType: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
