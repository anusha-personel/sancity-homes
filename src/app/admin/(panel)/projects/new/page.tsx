import { requireAdmin } from "@/lib/supabase-server";
import { ProjectForm } from "../../../forms";

export default async function NewProject() {
  await requireAdmin();
  return <><h1 className="mb-6 text-4xl">Add project</h1><ProjectForm /></>;
}
