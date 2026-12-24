import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE_LIVE, SITE_NAME, SITE_URL } from "@/lib/config";

const description =
  "SANCITY HOMES: residential apartments and villas in India. Explore projects, floor plans and prices, and schedule a site visit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Residential Apartments & Villas in India`, template: `%s | ${SITE_NAME}` },
  description,
  keywords: ["SANCITY HOMES", "flats for sale in India", "residential projects", "villas", "2 BHK", "3 BHK", "property developer"],
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", images: ["/samples/hero.jpg"] },
  robots: SITE_LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b1b33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
