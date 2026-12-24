import { notFound } from "next/navigation";
import { rowToProject } from "@/lib/mapping";
import { requireAdmin } from "@/lib/supabase-server";
import { deleteProject } from "../../../actions";
import { ProjectForm } from "../../../forms";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { db } = await requireAdmin();
  const { id } = await params;
  const { data } = await db.from("projects").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <h1 className="mb-6 text-4xl">Edit project</h1>
      <ProjectForm project={rowToProject(data)} />
      <details className="mt-10">
        <summary className="cursor-pointer text-sm text-red-700">Delete this project</summary>
        <form action={deleteProject.bind(null, id)} className="mt-3"><button className="btn bg-red-700 text-white">Permanently delete</button></form>
      </details>
    </>
  );
}
