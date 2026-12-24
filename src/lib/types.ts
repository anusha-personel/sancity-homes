export const STATUSES = ["ongoing", "upcoming", "completed"] as const;
export type Status = (typeof STATUSES)[number];
export const PROPERTY_TYPES = ["Apartment", "Villa", "Row House", "Plot"] as const;
export const GALLERY_CATEGORIES = [
  "Residential Buildings", "Apartment Interiors", "Villas",
  "Construction Progress", "Amenities", "Floor Plans",
] as const;

export type Unit = { name: string; area: string; price: number | null; total: number; available: number };

export type Project = {
  id: string;
  slug: string;
  name: string;
  location: string;
  city: string;
  propertyType: string;
  status: Status;
  priceFrom: number | null;
  summary: string;
  description: string;
  cover: string;
  images: string[];
  amenities: string[];
  specifications: { label: string; value: string }[];
  floorPlans: { label: string; image: string }[];
  landmarks: { name: string; distance: string }[];
  units: Unit[];
  mapQuery: string;
  brochureUrl: string;
  reraNumber: string;
  reraUrl: string;
  featured: boolean;
  published: boolean;
  isSample: boolean;
};

export type Testimonial = { name: string; detail: string; quote: string; isSample?: boolean };
export type Faq = { question: string; answer: string };
export type GalleryItem = { src: string; title: string; category: string; isSample?: boolean };

export type Settings = {
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  mapQuery: string;
  hours: string;
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  heroImage: string;
  tagline: string;
  subheading: string;
  aboutIntro: string;
  reraDisclosure: string;
};
