import { requireAdmin } from "@/lib/supabase-server";
import { deleteLead, setLeadState } from "./actions";

const PAGE = 50;

export async function LeadList({ table, title, page }: { table: "inquiries" | "site_visits"; title: string; page: number }) {
  const { db } = await requireAdmin();
  const from = (page - 1) * PAGE;
  const { data, error } = await db.from(table).select("*").order("created_at", { ascending: false }).range(from, from + PAGE - 1);
  if (error) throw new Error(error.message);
  const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
  return (
    <>
      <h1 className="text-4xl">{title}</h1>
      <ul className="mt-6 space-y-3">
        {data.map((r) => (
          <li key={r.id} className="border border-gray-200 p-4 text-sm">
            <p><strong>{r.name}</strong> · <a className="underline" href={`tel:${r.phone}`}>{r.phone}</a> {r.email && <>· <a className="underline" href={`mailto:${r.email}`}>{r.email}</a></>}</p>
            <p>{r.project || "General enquiry"}{r.preferred_date && ` · Visit: ${r.preferred_date}, ${r.preferred_time}`}</p>
            {r.message && <p className="mt-1 whitespace-pre-line text-gray-600">{r.message}</p>}
            <p className="mt-1 text-xs text-gray-500">Received {when.format(new Date(r.created_at))} IST · Status: {r.state}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <form action={setLeadState.bind(null, table, r.id)} className="flex gap-2">
                <select name="state" defaultValue={r.state} aria-label="Lead status" className="field w-36"><option>new</option><option>contacted</option><option>closed</option></select>
                <button className="btn btn-navy">Update</button>
              </form>
              <details><summary className="cursor-pointer text-red-700">Delete</summary><form action={deleteLead.bind(null, table, r.id)}><button className="btn bg-red-700 text-white">Confirm delete</button></form></details>
            </div>
          </li>
        ))}
      </ul>
      {!data.length && <p className="mt-6 text-gray-600">Nothing here yet.</p>}
      <p className="mt-6 flex gap-4">
        {page > 1 && <a className="underline" href={`?page=${page - 1}`}>Newer</a>}
        {data.length === PAGE && <a className="underline" href={`?page=${page + 1}`}>Older</a>}
      </p>
    </>
  );
}
