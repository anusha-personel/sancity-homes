import Link from "next/link";
import { requireAdmin } from "@/lib/supabase-server";

export default async function Overview() {
  const { db } = await requireAdmin();
  const count = async (table: string, fresh = false) => {
    let q = db.from(table).select("*", { count: "exact", head: true });
    if (fresh) q = q.eq("state", "new");
    return (await q).count ?? 0;
  };
  const cards = [
    ["Projects", await count("projects"), "/admin/projects"],
    ["New inquiries", await count("inquiries", true), "/admin/inquiries"],
    ["New site visit requests", await count("site_visits", true), "/admin/visits"],
  ] as const;
  return (
    <>
      <h1 className="text-4xl">Overview</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map(([label, n, href]) => <Link key={href} href={href} className="border-t-4 border-gold bg-mist p-6"><span className="block text-4xl font-bold">{n}</span>{label}</Link>)}
      </div>
    </>
  );
}
