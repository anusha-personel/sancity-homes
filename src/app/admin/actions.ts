"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { hasSupabase } from "@/lib/config";
import { requireAdmin, sessionClient } from "@/lib/supabase-server";
import { STATUSES } from "@/lib/types";

export type ActionState = { error?: string; ok?: string };

export async function login(_: ActionState, form: FormData): Promise<ActionState> {
  if (!hasSupabase) return { error: "Supabase is not configured." };
  const db = await sessionClient();
  // Supabase Auth applies its own sign-in rate limits.
  const { error } = await db.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
  if (error) return { error: "Email or password is incorrect, or too many attempts were made." };
  redirect("/admin");
}

export async function logout() {
  const db = await sessionClient();
  await db.auth.signOut();
  redirect("/admin/login");
}

// Only our own files or https links may be saved.
const url = z.string().trim().max(600).refine((v) => !v || v.startsWith("https://") || /^\/(?!\/)/.test(v), "Links must start with https://");
const text = (max: number) => z.string().trim().max(max);
const lines = (v: string) => v.split("\n").map((l) => l.trim()).filter(Boolean);
const pairs = (v: string) => lines(v).map((l) => l.split("|").map((x) => x.trim()));

const projectSchema = z.object({
  name: text(120).min(2, "Name is required"),
  slug: z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "URL slug: lowercase letters, numbers and hyphens only"),
  location: text(100).min(1, "Location is required"),
  city: text(100).min(1, "City is required"),
  property_type: text(40).min(1),
  status: z.enum(STATUSES),
  price_from: z.string().trim().regex(/^\d{0,12}$/, "Price must be whole rupees, digits only").transform((v) => (v ? Number(v) : null)),
  summary: text(300), description: text(8000),
  cover: url, brochure_url: url, rera_url: url, rera_number: text(100), map_query: text(200),
  images: text(20000), amenities: text(3000), specifications: text(5000), floor_plans: text(8000), landmarks: text(3000), units: text(4000),
});

export async function saveProject(id: string | null, _: ActionState, form: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues.map((i) => `${String(i.path[0])}: ${i.message}`).join(". ") };
  const d = parsed.data;

  const images = lines(d.images);
  const floorPlans = pairs(d.floor_plans).map(([label, image = ""]) => ({ label, image }));
  if (![...images, ...floorPlans.map((f) => f.image)].every((u) => u && url.safeParse(u).success))
    return { error: "Every image and floor plan needs an https:// link." };
  const units = pairs(d.units).map(([name, area = "", price = "", total = "", available = ""]) => ({
    name, area, price: price ? Number(price) : null, total: Number(total), available: Number(available),
  }));
  if (units.some((u) => ![u.total, u.available, u.price ?? 0].every((n) => Number.isInteger(n) && n >= 0) || u.available > u.total))
    return { error: "Check units: Name | Area | Price | Total | Available (digits only; available cannot exceed total)." };

  const row = {
    ...d, images, floor_plans: floorPlans, units,
    amenities: lines(d.amenities),
    specifications: pairs(d.specifications).map(([label, value = ""]) => ({ label, value })),
    landmarks: pairs(d.landmarks).map(([name, distance = ""]) => ({ name, distance })),
    featured: form.has("featured"), published: form.has("published"), is_sample: form.has("is_sample"),
  };
  const { error } = id ? await db.from("projects").update(row).eq("id", id) : await db.from("projects").insert(row);
  if (error) return { error: error.code === "23505" ? "That URL slug is already in use." : error.message };
  revalidatePath("/", "layout");
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  const { db } = await requireAdmin();
  const { error } = await db.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/", "layout");
  redirect("/admin/projects");
}

export async function setLeadState(table: "inquiries" | "site_visits", id: string, form: FormData) {
  const { db } = await requireAdmin();
  const t = z.enum(["inquiries", "site_visits"]).parse(table);
  const state = z.enum(["new", "contacted", "closed"]).parse(form.get("state"));
  const { error } = await db.from(t).update({ state }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function deleteLead(table: "inquiries" | "site_visits", id: string) {
  const { db } = await requireAdmin();
  const t = z.enum(["inquiries", "site_visits"]).parse(table);
  const { error } = await db.from(t).delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

const settingsSchema = z.object({
  phone: text(30), email: text(120), whatsapp: z.string().trim().regex(/^\d{8,15}$/, "WhatsApp: country code and number, digits only"),
  address: text(400), mapQuery: text(200), hours: text(200),
  facebook: url, instagram: url, youtube: url, linkedin: url, heroImage: url,
  tagline: text(120), subheading: text(400), aboutIntro: text(2000), reraDisclosure: text(5000),
});

export async function saveContent(_: ActionState, form: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const parsed = settingsSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues.map((i) => `${String(i.path[0])}: ${i.message}`).join(". ") };
  const get = (k: string) => pairs(String(form.get(k) ?? ""));
  const testimonials = get("testimonials").map(([name, detail = "", ...q]) => ({ name, detail, quote: q.join("|") }));
  const faqs = get("faqs").map(([question, ...a]) => ({ question, answer: a.join("|") }));
  const gallery = get("gallery").map(([src, title = "", category = ""]) => ({ src, title, category }));
  if (testimonials.some((t) => !t.quote)) return { error: "Testimonials: Name | Detail | Quote" };
  if (faqs.some((f) => !f.answer)) return { error: "FAQs: Question | Answer" };
  if (gallery.some((g) => !g.src || !url.safeParse(g.src).success)) return { error: "Gallery: https image link | Title | Category" };

  const settings = Object.fromEntries(Object.entries(parsed.data).filter(([, v]) => v !== ""));
  const { error } = await db.from("site_content").upsert([
    { key: "settings", value: settings }, { key: "testimonials", value: testimonials },
    { key: "faqs", value: faqs }, { key: "gallery", value: gallery },
  ]);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { ok: "Website content saved." };
}
