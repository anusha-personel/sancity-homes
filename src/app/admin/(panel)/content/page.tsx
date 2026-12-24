import { getFaqs, getGallery, getSettings, getTestimonials } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase-server";
import { ContentForm } from "../../forms";

export default async function Content() {
  await requireAdmin();
  const [settings, testimonials, faqs, gallery] = await Promise.all([getSettings(), getTestimonials(), getFaqs(), getGallery()]);
  return <><h1 className="mb-6 text-4xl">Website content</h1><ContentForm settings={settings} testimonials={testimonials} faqs={faqs} gallery={gallery} /></>;
}
