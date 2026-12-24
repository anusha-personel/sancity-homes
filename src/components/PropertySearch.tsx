"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formatINR } from "@/lib/format";
import type { Project } from "@/lib/types";
import { SampleBadge } from "./ui";

export function PropertySearch({ projects }: { projects: Project[] }) {
  const [q, setQ] = useState(useSearchParams().get("q") ?? "");
  const [sort, setSort] = useState("low");
  const words = q.toLowerCase().split(/\s+/);
  const rows = projects
    .flatMap((p) => p.units.map((u) => ({ p, u })))
    .filter(({ p, u }) => {
      const hay = [p.name, p.location, p.city, p.propertyType, u.name].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    })
    .sort((a, b) => ((a.u.price ?? Infinity) - (b.u.price ?? Infinity)) * (sort === "low" ? 1 : -1));
  return (
    <div className="container-x py-12">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input aria-label="Search properties" value={q} onChange={(e) => setQ(e.target.value)} className="field flex-1" placeholder="Try “3 BHK” or “Pune”" />
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)} className="field sm:w-56">
          <option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      <ul className="space-y-3">
        {rows.map(({ p, u }) => (
          <li key={p.id + u.name} className="grid items-center gap-3 border border-gray-200 p-5 sm:grid-cols-[2fr_1fr_1fr_auto]">
            <div><h2 className="text-2xl">{u.name} {p.isSample && <SampleBadge />}</h2><p className="text-sm text-gray-600">{p.name} · {p.location}, {p.city}</p></div>
            <p className="text-sm">{u.area}<span className="block text-gray-500">{u.available > 0 ? `${u.available} available` : "Sold out"}</span></p>
            <p className="font-bold">{formatINR(u.price)}</p>
            <Link href={`/projects/${p.slug}`} className="btn btn-navy">View Details</Link>
          </li>
        ))}
      </ul>
      {!rows.length && <p className="py-10 text-center text-gray-600">No properties match your search.</p>}
    </div>
  );
}
