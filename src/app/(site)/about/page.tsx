import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { WhyChoose } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about SANCITY HOMES: our vision, mission, values and commitment to home buyers.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Integrity", "We say what we can deliver, and put important terms in writing."],
  ["Quality", "We treat materials, workmanship and safety as essentials."],
  ["Respect", "Every family's needs, budget and time deserve attention."],
  ["Responsibility", "We aim to plan communities that are practical and mindful of resources."],
];
const commitments = [
  "Share clear information on pricing, specifications and applicable approvals.",
  "Keep buyers informed about construction progress.",
  "Respond to questions and concerns promptly and courteously.",
  "Handle your personal information with care.",
];

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <PageHero title="About SANCITY HOMES" text={s.tagline} />
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal>
          <SectionHeading center={false} eyebrow="Company Overview" title="Building with care" />
          <p className="-mt-4 leading-relaxed text-gray-600">{s.aboutIntro}</p>
        </Reveal>
        <div className="relative aspect-[4/3]"><Image src="/samples/villa.jpg" alt="Illustration of a modern villa" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
      </section>
      <section className="bg-mist py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[["Our Vision", "To be a trusted name in residential real estate, known for homes that stay comfortable and dependable for years."],
            ["Our Mission", "To plan and build well-designed homes, communicate openly and support every customer from enquiry to handover."]].map(([t, d]) => (
            <Reveal key={t}><div className="h-full border-t-4 border-gold bg-white p-8"><h2 className="text-3xl">{t}</h2><p className="mt-3 text-gray-600">{d}</p></div></Reveal>
          ))}
        </div>
      </section>
      <section className="container-x py-20">
        <SectionHeading eyebrow="What Guides Us" title="Our Values" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d]) => <div key={t} className="border border-gray-200 p-6"><h3 className="text-2xl">{t}</h3><p className="mt-2 text-sm text-gray-600">{d}</p></div>)}
        </div>
      </section>
      <section className="bg-mist py-20">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="For Home Buyers" title="Our Commitment to Customers" />
          <ul className="space-y-3">{commitments.map((c) => <li key={c} className="flex gap-3 bg-white p-4"><span className="text-gold-dark">✓</span>{c}</li>)}</ul>
        </div>
      </section>
      <WhyChoose />
    </>
  );
}
