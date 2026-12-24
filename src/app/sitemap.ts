import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { getProjects } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/projects", "/properties", "/gallery", "/testimonials", "/contact", "/faq", "/disclosures", "/privacy-policy", "/terms"];
  const projects = (await getProjects()).filter((p) => !p.isSample).map((p) => `/projects/${p.slug}`);
  return [...pages, ...projects].map((path) => ({ url: `${SITE_URL}${path}` }));
}
