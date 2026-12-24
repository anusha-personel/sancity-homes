"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { STATUSES, type Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

const BUDGETS = [
  { label: "Under ₹75 Lakh", min: 0, max: 7500000 },
  { label: "₹75 Lakh to ₹1.5 Cr", min: 7500000, max: 15000000 },
  { label: "Above ₹1.5 Cr", min: 15000000, max: Infinity },
];

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const initialStatus = params.get("status") ?? "";
  const [f, setF] = useState({ q: params.get("q") ?? "", location: "", budget: "", type: "", status: initialStatus });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const unique = (values: string[]) => [...new Set(values)].sort();

  const list = projects.filter((p) => {
    const hay = [p.name, p.location, p.city, p.propertyType, ...p.units.map((u) => u.name)].join(" ").toLowerCase();
    const budget = f.budget ? BUDGETS[Number(f.budget)] : null;
    return (
      f.q.toLowerCase().split(/\s+/).every((word) => hay.includes(word)) &&
      (!f.location || `${p.location}, ${p.city}` === f.location) &&
      (!f.type || p.propertyType === f.type) &&
      (!f.status || p.status === f.status) &&
      (!budget || (p.priceFrom !== null && p.priceFrom >= budget.min && p.priceFrom < budget.max))
    );
  });

  const select = (label: string, key: "location" | "budget" | "type" | "status", options: [string, string][]) => (
    <label className="text-xs font-bold uppercase">
      {label}
      <select value={f[key]} onChange={set(key)} className="field mt-1 font-normal normal-case">
        <option value="">All</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );

  return (
    <div className="container-x py-12">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Project category">
        {["", ...STATUSES].map((s) => (
          <button key={s} type="button" aria-pressed={f.status === s} onClick={() => setF({ ...f, status: s })}
            className={`btn capitalize ${f.status === s ? "btn-navy" : "bg-mist"}`}>
            {s ? `${s} Projects` : "All Projects"}
          </button>
        ))}
      </div>
      <div className="grid gap-3 bg-mist p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-xs font-bold uppercase sm:col-span-2 lg:col-span-1">Search
          <input value={f.q} onChange={set("q")} className="field mt-1 font-normal normal-case" placeholder="Name, area, BHK" /></label>
        {select("Location", "location", unique(projects.map((p) => `${p.location}, ${p.city}`)).map((v) => [v, v]))}
        {select("Budget", "budget", BUDGETS.map((b, i) => [String(i), b.label]))}
        {select("Property Type", "type", unique(projects.map((p) => p.propertyType)).map((v) => [v, v]))}
        {select("Project Status", "status", STATUSES.map((s) => [s, s[0].toUpperCase() + s.slice(1)]))}
      </div>
      <p className="my-5 text-sm text-gray-600" role="status">{list.length} project{list.length === 1 ? "" : "s"} found</p>
      {list.length ? (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p.id} project={p} detailed />)}</div>
      ) : (
        <div className="border border-dashed border-gray-300 p-10 text-center">
          <p>{f.status === "completed" ? "No completed projects are listed yet." : "No projects match these filters."}</p>
          <button type="button" className="btn btn-navy mt-4" onClick={() => setF({ q: "", location: "", budget: "", type: "", status: "" })}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
