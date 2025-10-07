// Tipos para os componentes da aplicação

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  anchor: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  anchor?: string;
  submenu?: MenuSubItem[];
}

export interface MenuSubItem {
  id: string;
  name: string;
  anchor: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  emoji: string;
  bgColor: string;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  bgColor: string;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  emoji: string;
  bgColor: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterSection {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface SkincareProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  benefits: string[];
  category: "serum" | "kit" | "tratamento";
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface ContactInfo {
  whatsapp: string;
  instagram: string;
  instagramUrl: string;
  facebook?: string;
  facebookUrl?: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface SocialMediaItem {
  platform: string;
  handle: string;
  url: string;
  icon: string;
  color: string;
  primary: boolean;
}

export interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

export interface ContactData {
  contact: ContactInfo;
  businessHours: BusinessHours;
  socialMedia: SocialMediaItem[];
}

export interface PerfumeNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Perfume {
  id: string;
  name: string;
  description: string;
  image: string;
  notes: PerfumeNotes;
  category: string;
  intensity: "suave" | "moderada" | "intensa";
  occasion: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface PerfumariaSection {
  title: string;
  subtitle: string;
  products: Perfume[];
}

export interface PerfumariaData {
  title: string;
  subtitle: string;
  description: string;
  sections: {
    feminino: PerfumariaSection;
    masculino: PerfumariaSection;
  };
}

export interface MakeupProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  finish: string;
  coverage: string;
  duration: string;
  features: string[];
  shades: string[];
  skinType: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface MakeupCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface MakeupTip {
  title: string;
  description: string;
}

export interface MakeupData {
  title: string;
  subtitle: string;
  description: string;
  products: MakeupProduct[];
  categories: MakeupCategory[];
  tips: MakeupTip[];
}

export interface HairCareProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  hairType: string[];
  mainBenefit: string;
  keyIngredients: string[];
  benefits: string[];
  category: string;
  line: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface HairType {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface HairCareTip {
  title: string;
  description: string;
}

export interface HairCareData {
  title: string;
  subtitle: string;
  description: string;
  products: HairCareProduct[];
  hairTypes: HairType[];
  tips: HairCareTip[];
}
