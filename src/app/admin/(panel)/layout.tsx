import Link from "next/link";
import { requireAdmin } from "@/lib/supabase-server";
import { logout } from "../actions";

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="bg-navy text-white">
        <nav className="container-x flex flex-wrap items-center gap-4 py-3 text-sm">
          <strong className="mr-auto text-gold">SANCITY Admin</strong>
          {[["/admin", "Overview"], ["/admin/projects", "Projects"], ["/admin/inquiries", "Inquiries"], ["/admin/visits", "Site visits"], ["/admin/content", "Website content"], ["/", "View site"]].map(([h, l]) => <Link key={h} href={h} className="py-2 hover:text-gold-light">{l}</Link>)}
          <form action={logout}><button className="btn btn-gold">Sign out</button></form>
        </nav>
      </header>
      <main className="container-x py-8">{children}</main>
    </>
  );
}
