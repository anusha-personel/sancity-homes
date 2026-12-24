import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { SiteVisitForm } from "@/components/forms";
import { JsonLd, SampleBadge } from "@/components/ui";
import { SITE_LIVE, SITE_URL } from "@/lib/config";
import { getProject, getProjects, getSettings } from "@/lib/data";
import { availableUnits, formatINR, mapEmbed, telLink, waLink } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  const title = `${p.name}: ${p.propertyType} in ${p.location}, ${p.city}`;
  return { title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title, description: p.summary, images: [p.cover] } };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="border-b border-gray-200 py-10"><h2 className="mb-5 text-3xl">{title}</h2>{children}</section>;
}

export default async function ProjectPage({ params }: Props) {
  const [p, all, s] = await Promise.all([getProject((await params).slug), getProjects(), getSettings()]);
  if (!p) notFound();
  return (
    <>
      <section className="relative isolate flex min-h-[55svh] items-end bg-navy text-white">
        <Image src={p.cover} alt={`${p.name} in ${p.location}`} fill preload sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        <div className="container-x py-10">
          <p className="mb-2 flex gap-2 text-sm"><span className="capitalize">{p.status}</span> · {p.propertyType} {p.isSample && <SampleBadge />}</p>
          <h1 className="text-5xl sm:text-6xl">{p.name}</h1>
          <p className="mt-2">{p.location}, {p.city}</p>
          <p className="mt-3 text-2xl font-bold text-gold-light">From {formatINR(p.priceFrom)}{p.isSample && " (sample)"}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#visit" className="btn btn-gold">Schedule Site Visit</a>
            {p.brochureUrl
              ? <a href={p.brochureUrl} download target="_blank" rel="noopener noreferrer" className="btn btn-outline">Download Brochure</a>
              : <a href={waLink(s.whatsapp, `Hello SANCITY HOMES, please send me the brochure for ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Request Brochure</a>}
          </div>
        </div>
      </section>

      <div className="container-x grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <Block title="Project Overview">
            <p className="font-semibold">{p.summary}</p>
            <p className="mt-3 leading-relaxed whitespace-pre-line text-gray-600">{p.description}</p>
          </Block>
          {p.images.length > 0 && (
            <Block title="Image Gallery"><Gallery items={p.images.map((src, i) => ({ src, title: `${p.name}, image ${i + 1}`, category: "" }))} /></Block>
          )}
          {p.specifications.length > 0 && (
            <Block title="Property Specifications">
              <dl className="divide-y divide-gray-100">{p.specifications.map((x) => <div key={x.label} className="grid grid-cols-[1fr_2fr] gap-3 py-2.5 text-sm"><dt className="font-bold">{x.label}</dt><dd>{x.value}</dd></div>)}</dl>
            </Block>
          )}
          {p.floorPlans.length > 0 && (
            <Block title="Floor Plans"><Gallery items={p.floorPlans.map((f) => ({ src: f.image, title: f.label, category: "" }))} /></Block>
          )}
          {p.amenities.length > 0 && (
            <Block title="Amenities"><ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{p.amenities.map((a) => <li key={a} className="bg-mist p-3 text-sm">{a}</li>)}</ul></Block>
          )}
          <Block title="Pricing Details">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <thead className="bg-navy text-white"><tr>{["Configuration", "Area", "Price", "Available"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
                <tbody>{p.units.map((u) => <tr key={u.name} className="border-b"><td className="p-3 font-bold">{u.name}</td><td className="p-3">{u.area}</td><td className="p-3">{formatINR(u.price)}</td><td className="p-3">{u.available} of {u.total}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-500">{p.isSample && "Sample figures. "}{availableUnits(p.units)} units available in total. Prices are indicative and exclude applicable taxes, stamp duty, registration and other charges.</p>
          </Block>
          <Block title="Location Map">
            <iframe title={`Map of ${p.mapQuery}`} src={mapEmbed(p.mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0" />
          </Block>
          {p.landmarks.length > 0 && (
            <Block title="Nearby Landmarks"><ul>{p.landmarks.map((l) => <li key={l.name} className="flex justify-between border-b border-gray-100 py-2 text-sm"><span>{l.name}</span><span className="font-bold">{l.distance}</span></li>)}</ul></Block>
          )}
          <Block title="RERA Details">
            <p className="text-sm">Registration number: <strong>{p.reraNumber || "Not yet added"}</strong></p>
            {p.reraUrl && <a href={p.reraUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline">Verify on the RERA authority website</a>}
            {s.reraDisclosure && <p className="mt-3 text-sm whitespace-pre-line text-gray-600">{s.reraDisclosure}</p>}
          </Block>
        </div>
        <aside className="py-10">
          <div id="visit" className="scroll-mt-24 lg:sticky lg:top-24">
            <h2 className="mb-4 text-3xl">Schedule Site Visit</h2>
            <SiteVisitForm projects={all.map((x) => x.name)} defaultProject={p.name} />
            <div className="mt-4 bg-navy p-6 text-white">
              <h3 className="text-2xl">Contact Sales Team</h3>
              <a href={telLink(s.phone)} className="btn btn-gold mt-4 w-full">Call {s.phone}</a>
              <a href={waLink(s.whatsapp, `Hello SANCITY HOMES, I am interested in ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-3 w-full">WhatsApp Us</a>
            </div>
          </div>
        </aside>
      </div>
      {SITE_LIVE && !p.isSample && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Residence", name: p.name, description: p.summary, url: `${SITE_URL}/projects/${p.slug}`, image: new URL(p.cover, SITE_URL).href, address: { "@type": "PostalAddress", streetAddress: p.location, addressLocality: p.city, addressCountry: "IN" } }} />
      )}
    </>
  );
}
