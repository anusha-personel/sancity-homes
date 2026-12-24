import type { Metadata } from "next";
import { InquiryForm, SiteVisitForm } from "@/components/forms";
import { PageHero } from "@/components/ui";
import { WHATSAPP_MESSAGE } from "@/lib/config";
import { getProjects, getSettings } from "@/lib/data";
import { mapEmbed, telLink, waLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact SANCITY HOMES by phone, WhatsApp, email or enquiry form, or schedule a site visit.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const [s, projects] = await Promise.all([getSettings(), getProjects()]);
  const names = projects.map((p) => p.name);
  return (
    <>
      <PageHero title="Contact Us" text="We are glad to help with your home search." />
      <div className="container-x grid gap-10 py-14 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="mb-4 text-3xl">Send an enquiry</h2>
          <InquiryForm projects={names} />
          <h2 className="mt-12 mb-4 text-3xl">Schedule a site visit</h2>
          <SiteVisitForm projects={names} />
        </div>
        <div>
          <dl className="space-y-5 bg-mist p-6 text-sm">
            <div><dt className="font-bold">Office Address</dt><dd>{s.address}</dd></div>
            <div><dt className="font-bold">Phone</dt><dd><a className="underline" href={telLink(s.phone)}>{s.phone}</a></dd></div>
            <div><dt className="font-bold">Email</dt><dd><a className="break-all underline" href={`mailto:${s.email}`}>{s.email}</a></dd></div>
            <div><dt className="font-bold">Office Hours</dt><dd>{s.hours}</dd></div>
          </dl>
          <a href={waLink(s.whatsapp, WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn mt-4 w-full bg-[#25d366] text-navy">Chat on WhatsApp</a>
          <iframe title="Office location map" src={mapEmbed(s.mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-96 w-full border-0" />
        </div>
      </div>
    </>
  );
}
