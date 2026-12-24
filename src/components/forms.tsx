"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { todayInIndia } from "@/lib/format";
import { TIME_SLOTS } from "@/lib/validation";

type Props = { projects: string[]; defaultProject?: string };
type State = { status: "idle" | "sending" | "done" | "error"; message?: string; errors?: Record<string, string> };

function useLeadForm(endpoint: string) {
  const [state, setState] = useState<State>({ status: "idle" });
  const startedAt = useRef(0);
  const touch = () => { startedAt.current ||= Date.now(); };
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending" });
    try {
      const body = { ...Object.fromEntries(new FormData(form)), elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0 };
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json();
      if (!res.ok) return setState({ status: "error", message: json.message, errors: json.errors });
      form.reset();
      startedAt.current = 0;
      setState({ status: "done", message: json.message });
    } catch {
      setState({ status: "error", message: "We could not send your request. Please check your connection, or call or WhatsApp us." });
    }
  }
  return { state, onSubmit, touch };
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-navy" data-field={name}>
      <span className="mb-1.5 block">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs text-red-700">{error}</span>}
    </label>
  );
}

function ProjectSelect({ projects, defaultProject }: Props) {
  return (
    <select name="project" className="field" defaultValue={defaultProject ?? ""}>
      <option value="">General enquiry</option>
      {projects.map((p) => <option key={p}>{p}</option>)}
    </select>
  );
}

function Common({ state, label }: { state: State; label: string }) {
  return (
    <>
      {/* Honeypot: hidden from people, often filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
      <label className="flex gap-2 text-xs text-gray-600 sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0" />
        <span>I agree that SANCITY HOMES may contact me by phone, WhatsApp or email about this request, as described in the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</span>
      </label>
      <button type="submit" disabled={state.status === "sending"} className="btn btn-gold sm:col-span-2">
        {state.status === "sending" ? "Sending…" : label}
      </button>
      <p role="status" className={`text-sm sm:col-span-2 ${state.status === "error" ? "text-red-700" : "text-green-800"}`}>
        {state.status === "done" || state.status === "error" ? state.message : ""}
      </p>
    </>
  );
}

export function InquiryForm(props: Props) {
  const { state, onSubmit, touch } = useLeadForm("/api/inquiry");
  const e = state.errors ?? {};
  return (
    <form onSubmit={onSubmit} onFocus={touch} className="relative grid gap-4 rounded-sm bg-white p-6 shadow-xl sm:grid-cols-2 sm:p-8">
      <Field label="Full Name" name="name" error={e.name}><input name="name" required maxLength={80} autoComplete="name" className="field" /></Field>
      <Field label="Mobile Number" name="phone" error={e.phone}><input name="phone" type="tel" required maxLength={18} autoComplete="tel" placeholder="98765 43210" className="field" /></Field>
      <Field label="Email Address" name="email" error={e.email}><input name="email" type="email" required maxLength={120} autoComplete="email" className="field" /></Field>
      <Field label="Property Interested In" name="project" error={e.project}><ProjectSelect {...props} /></Field>
      <div className="sm:col-span-2"><Field label="Message" name="message" error={e.message}><textarea name="message" rows={4} maxLength={1000} className="field" /></Field></div>
      <Common state={state} label="Submit Inquiry" />
    </form>
  );
}

export function SiteVisitForm(props: Props) {
  const { state, onSubmit, touch } = useLeadForm("/api/site-visit");
  const e = state.errors ?? {};
  return (
    <form onSubmit={onSubmit} onFocus={(ev) => {
      touch();
      const date = ev.currentTarget.elements.namedItem("date") as HTMLInputElement;
      date.min = todayInIndia();
    }} className="relative grid gap-4 rounded-sm bg-white p-6 shadow-xl sm:grid-cols-2">
      <Field label="Customer Name" name="name" error={e.name}><input name="name" required maxLength={80} autoComplete="name" className="field" /></Field>
      <Field label="Mobile Number" name="phone" error={e.phone}><input name="phone" type="tel" required maxLength={18} autoComplete="tel" className="field" /></Field>
      <Field label="Preferred Date" name="date" error={e.date}><input name="date" type="date" required className="field" /></Field>
      <Field label="Preferred Time" name="time" error={e.time}>
        <select name="time" required className="field" defaultValue="">
          <option value="" disabled>Select a time</option>
          {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2"><Field label="Interested Project" name="project" error={e.project}><ProjectSelect {...props} /></Field></div>
      <Common state={state} label="Schedule Site Visit" />
    </form>
  );
}
