// Local application types — these are used throughout the frontend
// since the backend canister interface is minimal (empty backendInterface).
// All data is managed via localStorage and seed data fallbacks.

// ---- Enums ----

export enum ProductCategory {
  laptops = "laptops",
  desktops = "desktops",
  networking = "networking",
  accessories = "accessories",
  software = "software",
  repairs = "repairs",
  printing = "printing",
  other = "other",
}

export enum JobSector {
  government = "government",
  privateSector = "privateSector",
  featured = "featured",
  urgent = "urgent",
}

export enum DocumentCategory {
  aadhaar = "aadhaar",
  pan = "pan",
  passport = "passport",
  voter = "voter",
  driving = "driving",
  birth = "birth",
  income = "income",
  caste = "caste",
  domicile = "domicile",
  land = "land",
  bank = "bank",
  ration = "ration",
  insurance = "insurance",
  employment = "employment",
  education = "education",
  gst = "gst",
  other = "other",
}

export enum SongStyle {
  bihu = "bihu",
  romantic = "romantic",
  modern = "modern",
  folk = "folk",
  devotional = "devotional",
  patriotic = "patriotic",
  sad = "sad",
  dance = "dance",
  classical = "classical",
  children = "children",
}

export enum SongLanguage {
  assamese = "assamese",
  hindi = "hindi",
  bengali = "bengali",
  bodo = "bodo",
  nepali = "nepali",
  mixed = "mixed",
}

export enum UserRole {
  admin = "admin",
  user = "user",
}

// ---- Interfaces ----

export interface Product {
  id: bigint;
  title: string;
  description: string;
  specs: string[];
  category: ProductCategory;
  price: bigint;
  inStock: boolean;
  imageUrl?: string;
  brand?: string;
  discount?: number;
  rating?: number;
  reviewCount?: number;
  badge?: string;
}

export interface Job {
  id: bigint;
  title: string;
  organization: string;
  location: string;
  sector: JobSector;
  salary: bigint;
  eligibility: string;
  applicationDeadline: bigint;
  postedDate: bigint;
  applyLink: string;
  description: string;
  // Optional extended fields
  postName?: string;
  postDescription?: string;
  qualification?: string;
  startDate?: string;
  lastDate?: string;
  payScale?: string;
  totalPosts?: number;
  isFeatured?: boolean;
  isUrgent?: boolean;
}

export interface DocumentCard {
  id: bigint;
  title: string;
  description: string;
  category: DocumentCategory;
  requirements: string[];
  steps: string[];
  officialLink: string;
  processingTime: bigint;
}

export interface Song {
  id: bigint;
  title: string;
  album: string;
  movie: string;
  year: bigint;
  style: SongStyle;
  language: SongLanguage;
  youtubeId: string;
  duration: string;
}

export interface CartItem {
  productId: bigint;
  quantity: bigint;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  announcementBanner: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
}

export interface UserProfile {
  id: string;
  role: UserRole;
  displayName: string;
}
