import { hasSupabase } from "@/lib/config";
import { LoginForm } from "../forms";
import { logout } from "../actions";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-4xl">SANCITY HOMES Admin</h1>
      {!hasSupabase ? (
        <p className="mt-6 bg-mist p-4 text-sm">The dashboard needs a database. Add your Supabase keys to <code>.env.local</code> and run <code>supabase/schema.sql</code> (see README). There is deliberately no default password.</p>
      ) : error === "forbidden" ? (
        <form action={logout} className="mt-6"><p className="mb-4 text-sm text-red-700">This account is not authorised as an admin.</p><button className="btn btn-navy">Sign out</button></form>
      ) : <LoginForm />}
    </main>
  );
}
