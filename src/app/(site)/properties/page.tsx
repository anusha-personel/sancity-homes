import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertySearch } from "@/components/PropertySearch";
import { PageHero } from "@/components/ui";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Available Properties: Flats & Villas",
  description: "Search available apartments and villas from SANCITY HOMES by BHK, location and price.",
  alternates: { canonical: "/properties" },
};

export default async function Properties() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Properties" text="Search individual home configurations, sizes and availability." image="/samples/villa.jpg" />
      <Suspense fallback={<p className="container-x py-12">Loading properties…</p>}><PropertySearch projects={projects} /></Suspense>
    </>
  );
}
