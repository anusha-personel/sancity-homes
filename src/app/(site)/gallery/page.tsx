import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/ui";
import { getGallery } from "@/lib/data";
import { GALLERY_CATEGORIES } from "@/lib/types";

export const metadata: Metadata = {
  title: "Property Gallery",
  description: "Photos of SANCITY HOMES residential buildings, interiors, villas, amenities, construction progress and floor plans.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <>
      <PageHero title="Property Gallery" text="Buildings, interiors, amenities, progress and plans." image="/samples/pool.jpg" />
      <div className="container-x py-12"><Gallery items={items} categories={GALLERY_CATEGORIES} /></div>
    </>
  );
}
