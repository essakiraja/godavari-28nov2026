export interface NavLink {
  label: string;
  href: string;
}

export interface HeroData {
  badge: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage: string;
}

export interface HighlightCategory {
  id: string;
  label: string;
}

export interface HighlightItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  featured?: boolean;
}

export interface StoryBlock {
  id: string;
  headline: string;
  body: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location?: string;
  rating: number;
}

export interface StatItem {
  label: string;
  value: string;
  icon?: string;
}

export interface ReservationFormData {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  email: string;
  occasion?: string;
  notes?: string;
}

export interface OpeningHours {
  day: string;
  hours: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface FooterData {
  tagline: string;
  contact: ContactInfo;
  openingHours: OpeningHours[];
  socialLinks: SocialLink[];
  newsletterPlaceholder: string;
}

export interface SiteData {
  siteName: string;
  tagline: string;
  logo: string;
  favicon: string;
  navLinks: NavLink[];
  hero: HeroData;
  highlightCategories: HighlightCategory[];
  highlights: HighlightItem[];
  story: StoryBlock[];
  testimonials: Testimonial[];
  stats: StatItem[];
  reservation: {
    headline: string;
    subheadline: string;
    openingHours: OpeningHours[];
    contact: ContactInfo;
  };
  footer: FooterData;
}