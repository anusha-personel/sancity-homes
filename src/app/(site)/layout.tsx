import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { FloatingActions } from "@/components/FloatingActions";
import { hasSupabase, SITE_LIVE, SITE_NAME, SITE_URL } from "@/lib/config";
import { getSettings } from "@/lib/data";
import { JsonLd } from "@/components/ui";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <a href="#main" className="btn btn-gold sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100]">Skip to content</a>
      {(!SITE_LIVE || !hasSupabase) && (
        <p className="bg-gold px-4 py-1.5 text-center text-xs font-semibold text-navy">
          Preview website. Items marked “Sample” are placeholders, not real offers.
        </p>
      )}
      <Navbar phone={s.phone} />
      <main id="main">{children}</main>
      <Footer settings={s} />
      <FloatingActions phone={s.phone} whatsapp={s.whatsapp} />
      {SITE_LIVE && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "RealEstateAgent", name: SITE_NAME, url: SITE_URL, telephone: s.phone, email: s.email, address: s.address }} />
      )}
    </>
  );
}
