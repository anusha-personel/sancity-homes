import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { getProjects, getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "RERA & Disclosures", alternates: { canonical: "/disclosures" } };

export default async function Page() {
  const [s, projects] = await Promise.all([getSettings(), getProjects()]);
  return (
    <>
      <PageHero title="RERA & Disclosures" text="Registration details for our projects." />
      <div className="container-x max-w-4xl py-14">
        <p className="whitespace-pre-line text-gray-600">{s.reraDisclosure || "Company-level disclosures have not been added yet."}</p>
        <ul className="mt-8 divide-y divide-gray-200">
          {projects.map((p) => (
            <li key={p.id} className="grid gap-1 py-4 sm:grid-cols-2">
              <Link href={`/projects/${p.slug}`} className="font-bold underline">{p.name}</Link>
              <span>{p.reraNumber || "RERA number not yet added"} {p.reraUrl && <a href={p.reraUrl} target="_blank" rel="noopener noreferrer" className="underline">Verify</a>}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
