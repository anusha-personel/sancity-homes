import Link from "next/link";
import { availableUnits, formatINR } from "@/lib/format";
import { rowToProject } from "@/lib/mapping";
import { requireAdmin } from "@/lib/supabase-server";

export default async function Projects() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from("projects").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (
    <>
      <div className="flex items-center justify-between"><h1 className="text-4xl">Projects</h1><Link href="/admin/projects/new" className="btn btn-gold">Add project</Link></div>
      <ul className="mt-6 divide-y">
        {data.map(rowToProject).map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 py-4">
            <div className="mr-auto"><strong>{p.name}</strong><p className="text-sm text-gray-600 capitalize">{p.status} · {formatINR(p.priceFrom)} · {availableUnits(p.units)} available · {p.published ? "Published" : "Draft"}</p></div>
            <Link href={`/admin/projects/${p.id}`} className="btn btn-navy">Edit</Link>
          </li>
        ))}
      </ul>
      {!data.length && <p className="mt-6 text-gray-600">No projects yet. Add your first one.</p>}
    </>
  );
}
