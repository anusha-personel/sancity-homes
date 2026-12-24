import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasSupabase, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";

export async function sessionClient() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); }
        catch { /* read-only during rendering; proxy.ts refreshes the session */ }
      },
    },
  });
}

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  if (!hasSupabase) redirect("/admin/login");
  const db = await sessionClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!data) redirect("/admin/login?error=forbidden");
  return { db, user };
}
