import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { PageHero } from "@/components/ui";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Residential Projects",
  description: "Browse ongoing, upcoming and completed residential projects by SANCITY HOMES. Filter by location, budget and property type.",
  alternates: { canonical: "/projects" },
};

export default async function Projects() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Our Projects" text="Ongoing, upcoming and completed residential developments." image="/samples/towers.jpg" />
      <Suspense fallback={<p className="container-x py-12">Loading projects…</p>}>
        <ProjectExplorer projects={projects} />
      </Suspense>
    </>
  );
}
