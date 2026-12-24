import type { Project } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const rowToProject = (r: any): Project => ({
  id: r.id, slug: r.slug, name: r.name, location: r.location, city: r.city,
  propertyType: r.property_type, status: r.status,
  priceFrom: r.price_from === null ? null : Number(r.price_from),
  summary: r.summary, description: r.description,
  cover: r.cover || "/samples/placeholder.jpg", images: r.images, amenities: r.amenities,
  specifications: r.specifications, floorPlans: r.floor_plans, landmarks: r.landmarks, units: r.units,
  mapQuery: r.map_query || `${r.location}, ${r.city}`, brochureUrl: r.brochure_url,
  reraNumber: r.rera_number, reraUrl: r.rera_url,
  featured: r.featured, published: r.published, isSample: r.is_sample,
});
