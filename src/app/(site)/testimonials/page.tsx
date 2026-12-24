import type { Metadata } from "next";
import { Testimonials } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { getTestimonials } from "@/lib/data";

export const metadata: Metadata = { title: "Customer Testimonials", description: "Feedback from SANCITY HOMES customers.", alternates: { canonical: "/testimonials" } };

export default async function Page() {
  const items = await getTestimonials();
  return (
    <>
      <PageHero title="Testimonials" text="Experiences shared by our customers." />
      {items.length ? <Testimonials items={items} /> : <p className="container-x py-20 text-center text-gray-600">Customer feedback will be published here, with each customer's permission.</p>}
    </>
  );
}
