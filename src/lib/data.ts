import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { hasSupabase, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";
import { defaultFaqs, defaultSettings, sampleGallery, sampleProjects, sampleTestimonials } from "./sample";
import { rowToProject } from "./mapping";
import type { Faq, GalleryItem, Project, Settings, Testimonial } from "./types";

// Cookie-free anonymous client, so public pages can be cached.
const db = () => createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } });

export const getProjects = cache(async (): Promise<Project[]> => {
  if (!hasSupabase) return sampleProjects;
  const { data, error } = await db().from("projects").select("*").eq("published", true).order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return data.map(rowToProject);
});

export const getProject = async (slug: string) => (await getProjects()).find((p) => p.slug === slug);

const getContent = cache(async <T,>(key: string): Promise<T | null> => {
  if (!hasSupabase) return null;
  const { data, error } = await db().from("site_content").select("value").eq("key", key).maybeSingle();
  if (error) throw new Error(`Could not load ${key}: ${error.message}`);
  return (data?.value as T) ?? null;
});

export const getSettings = async (): Promise<Settings> => ({
  ...defaultSettings,
  ...((await getContent<Partial<Settings>>("settings")) ?? {}),
});
// With a real database, sample testimonials and images are never shown.
export const getTestimonials = async () =>
  hasSupabase ? ((await getContent<Testimonial[]>("testimonials")) ?? []) : sampleTestimonials;
export const getGallery = async () =>
  hasSupabase ? ((await getContent<GalleryItem[]>("gallery")) ?? []) : sampleGallery;
export const getFaqs = async () => (await getContent<Faq[]>("faqs")) ?? defaultFaqs;
