"use client";
import { createBrowserClient } from "@supabase/ssr";
import { startTransition, useActionState, useState } from "react";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/config";
import { GALLERY_CATEGORIES, PROPERTY_TYPES, STATUSES, type Faq, type GalleryItem, type Project, type Settings, type Testimonial } from "@/lib/types";
import { login, saveContent, saveProject, type ActionState } from "./actions";

/** Submit without React clearing the form, so a validation error never loses typed work. */
const keep = (action: (f: FormData) => void) => (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  startTransition(() => action(data));
};

function Result({ state }: { state: ActionState }) {
  return <p role="status" className={`text-sm ${state.error ? "text-red-700" : "text-green-800"}`}>{state.error ?? state.ok}</p>;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form onSubmit={keep(action)} className="mt-6 space-y-4">
      <label className="block text-sm font-bold">Email<input name="email" type="email" required autoComplete="username" className="field mt-1" /></label>
      <label className="block text-sm font-bold">Password<input name="password" type="password" required autoComplete="current-password" className="field mt-1" /></label>
      <button disabled={pending} className="btn btn-navy w-full">{pending ? "Signing in…" : "Sign in"}</button>
      <Result state={state} />
    </form>
  );
}

function Uploader() {
  const [status, setStatus] = useState("");
  const [links, setLinks] = useState<string[]>([]);
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = [...(e.target.files ?? [])];
    const db = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    setStatus("Uploading…");
    for (const file of files) {
      const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
      if (error) return setStatus(`Upload failed: ${error.message}`);
      setLinks((l) => [...l, db.storage.from("media").getPublicUrl(path).data.publicUrl]);
    }
    setStatus("Uploaded. Copy each link into the field where you want it.");
  }
  return (
    <div className="border border-dashed border-gold bg-mist p-4 text-sm">
      <label className="font-bold">Upload images or brochure PDF (max 10 MB each)
        <input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" onChange={upload} className="mt-2 block w-full" /></label>
      <p role="status" className="mt-2">{status}</p>
      {links.map((l) => <input key={l} readOnly value={l} aria-label="Uploaded file link" onFocus={(e) => e.target.select()} className="field mt-2" />)}
    </div>
  );
}

function Text({ name, label, value, rows, required }: { name: string; label: string; value?: string; rows?: number; required?: boolean }) {
  return (
    <label className={`block text-sm font-bold ${rows ? "sm:col-span-2" : ""}`}>{label}
      {rows ? <textarea name={name} rows={rows} defaultValue={value} className="field mt-1 font-normal" />
        : <input name={name} defaultValue={value} required={required} className="field mt-1 font-normal" />}
    </label>
  );
}

export function ProjectForm({ project: p }: { project?: Project }) {
  const [state, action, pending] = useActionState(saveProject.bind(null, p?.id ?? null), {});
  const join = <T,>(a: T[] | undefined, f: (x: T) => unknown[]) => a?.map((x) => f(x).join(" | ")).join("\n");
  return (
    <div className="space-y-5">
      <Uploader />
      <form onSubmit={keep(action)} className="grid gap-4 sm:grid-cols-2">
        <Text name="name" label="Project name" value={p?.name} required />
        <Text name="slug" label="URL slug (e.g. azure-heights)" value={p?.slug} required />
        <Text name="location" label="Locality" value={p?.location} required />
        <Text name="city" label="City" value={p?.city} required />
        <label className="text-sm font-bold">Property type
          <select name="property_type" defaultValue={p?.propertyType} className="field mt-1">{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="text-sm font-bold">Status
          <select name="status" defaultValue={p?.status} className="field mt-1">{STATUSES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <Text name="price_from" label="Starting price in ₹ (e.g. 8500000; blank = on request)" value={p?.priceFrom?.toString()} />
        <Text name="map_query" label="Map search text or coordinates" value={p?.mapQuery} />
        <Text name="summary" label="Short summary" value={p?.summary} rows={2} />
        <Text name="description" label="Full description" value={p?.description} rows={6} />
        <Text name="units" label="Units, one per line: Name | Area | Price in ₹ | Total | Available" value={join(p?.units, (u) => [u.name, u.area, u.price ?? "", u.total, u.available])} rows={4} />
        <Text name="cover" label="Cover image link" value={p?.cover.startsWith("/samples/placeholder") ? "" : p?.cover} />
        <Text name="brochure_url" label="Brochure PDF link" value={p?.brochureUrl} />
        <Text name="images" label="Gallery image links, one per line" value={p?.images.join("\n")} rows={4} />
        <Text name="floor_plans" label="Floor plans: Label | Image link" value={join(p?.floorPlans, (f) => [f.label, f.image])} rows={3} />
        <Text name="amenities" label="Amenities, one per line" value={p?.amenities.join("\n")} rows={5} />
        <Text name="specifications" label="Specifications: Item | Detail" value={join(p?.specifications, (s) => [s.label, s.value])} rows={5} />
        <Text name="landmarks" label="Nearby landmarks: Name | Distance" value={join(p?.landmarks, (l) => [l.name, l.distance])} rows={3} />
        <Text name="rera_number" label="RERA registration number" value={p?.reraNumber} />
        <Text name="rera_url" label="RERA verification link" value={p?.reraUrl} />
        <div className="flex flex-wrap gap-5 text-sm sm:col-span-2">
          {([["published", "Published (visible to the public)", p?.published], ["featured", "Featured on home page", p?.featured], ["is_sample", "Mark as sample", p?.isSample]] as const).map(([n, l, v]) => (
            <label key={n} className="flex items-center gap-2"><input type="checkbox" name={n} defaultChecked={v} />{l}</label>
          ))}
        </div>
        <button disabled={pending} className="btn btn-navy sm:col-span-2">{pending ? "Saving…" : "Save project"}</button>
        <Result state={state} />
      </form>
    </div>
  );
}

export function ContentForm({ settings: s, testimonials, faqs, gallery }: { settings: Settings; testimonials: Testimonial[]; faqs: Faq[]; gallery: GalleryItem[] }) {
  const [state, action, pending] = useActionState(saveContent, {});
  const short: [keyof Settings, string][] = [["phone", "Phone"], ["email", "Email"], ["whatsapp", "WhatsApp number (e.g. 919876543210)"], ["hours", "Office hours"], ["mapQuery", "Office map search text"], ["heroImage", "Home hero image link"], ["facebook", "Facebook link"], ["instagram", "Instagram link"], ["youtube", "YouTube link"], ["linkedin", "LinkedIn link"], ["tagline", "Tagline"]];
  return (
    <div className="space-y-5">
      <Uploader />
      <form onSubmit={keep(action)} className="grid gap-4 sm:grid-cols-2">
        {short.map(([k, l]) => <Text key={k} name={k} label={l} value={s[k]} />)}
        <Text name="address" label="Office address" value={s.address} rows={2} />
        <Text name="subheading" label="Hero subheading" value={s.subheading} rows={2} />
        <Text name="aboutIntro" label="About introduction" value={s.aboutIntro} rows={4} />
        <Text name="reraDisclosure" label="RERA / legal disclosures" value={s.reraDisclosure} rows={4} />
        <Text name="testimonials" label="Testimonials (genuine, with permission): Name | Detail | Quote" value={testimonials.map((t) => `${t.name} | ${t.detail} | ${t.quote}`).join("\n")} rows={4} />
        <Text name="faqs" label="FAQs: Question | Answer" value={faqs.map((f) => `${f.question} | ${f.answer}`).join("\n")} rows={6} />
        <Text name="gallery" label={`Gallery: Image link | Title | Category (${GALLERY_CATEGORIES.join(", ")})`} value={gallery.map((g) => `${g.src} | ${g.title} | ${g.category}`).join("\n")} rows={6} />
        <button disabled={pending} className="btn btn-navy sm:col-span-2">{pending ? "Saving…" : "Save content"}</button>
        <Result state={state} />
      </form>
    </div>
  );
}
