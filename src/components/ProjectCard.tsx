import Image from "next/image";
import Link from "next/link";
import { availableUnits, formatINR } from "@/lib/format";
import type { Project } from "@/lib/types";
import { SampleBadge } from "./ui";

export function ProjectCard({ project: p, detailed = false }: { project: Project; detailed?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-gray-200 bg-white text-navy shadow-sm transition-shadow hover:shadow-xl">
      <Link href={`/projects/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-sm bg-navy px-3 py-1 text-xs font-semibold text-white capitalize">{p.status}</span>
        {p.isSample && <SampleBadge className="absolute top-3 right-3" />}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl">{p.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{p.location}, {p.city} · {p.propertyType}</p>
        {detailed && (
          <>
            {p.images.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {p.images.slice(1, 4).map((src) => (
                  <span key={src} className="relative block aspect-[4/3]"><Image src={src} alt={`${p.name} view`} fill sizes="120px" className="object-cover" /></span>
                ))}
              </div>
            )}
            <p className="mt-3 text-sm"><strong>{availableUnits(p.units)}</strong> units available</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.amenities.slice(0, 4).map((a) => <li key={a} className="rounded-full bg-mist px-2.5 py-1 text-xs">{a}</li>)}
              {p.amenities.length > 4 && <li className="px-1 py-1 text-xs text-gray-500">+{p.amenities.length - 4} more</li>}
            </ul>
          </>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="block text-xs text-gray-500">Starting price{p.isSample && " (sample)"}</span>
            <span className="text-lg font-bold">{formatINR(p.priceFrom)}</span>
          </p>
          <Link href={`/projects/${p.slug}`} className="btn btn-navy">View Details<span className="sr-only"> of {p.name}</span></Link>
        </div>
      </div>
    </article>
  );
}
