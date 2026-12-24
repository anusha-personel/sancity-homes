import Link from "next/link";
import { NAV } from "@/lib/config";
import { telLink } from "@/lib/format";
import type { Settings } from "@/lib/types";
import { Logo } from "./Logo";

export function Footer({ settings: s }: { settings: Settings }) {
  const socials = (["facebook", "instagram", "youtube", "linkedin"] as const).map((k) => [k, s[k]] as const);
  return (
    <footer className="bg-navy pt-16 pb-28 text-sm text-gray-300 sm:pb-10">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="text-white">
          <Logo />
          <p className="mt-4 text-gray-300">{s.tagline}</p>
        </div>
        <div>
          <h3 className="mb-3 text-xl text-white">Explore</h3>
          {NAV.map((n) => <Link key={n.href} href={n.href} className="block py-1 hover:text-gold-light">{n.label}</Link>)}
        </div>
        <div>
          <h3 className="mb-3 text-xl text-white">Information</h3>
          {[["/faq", "FAQ"], ["/disclosures", "RERA & Disclosures"], ["/privacy-policy", "Privacy Policy"], ["/terms", "Terms and Conditions"]].map(([h, l]) => (
            <Link key={h} href={h} className="block py-1 hover:text-gold-light">{l}</Link>
          ))}
        </div>
        <div>
          <h3 className="mb-3 text-xl text-white">Contact</h3>
          <p>{s.address}</p>
          <a href={telLink(s.phone)} className="mt-2 block hover:text-gold-light">{s.phone}</a>
          <a href={`mailto:${s.email}`} className="block break-all hover:text-gold-light">{s.email}</a>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socials.map(([name, url]) => (
              <li key={name} className="capitalize">
                {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">{name}</a>
                  : <span className="text-gray-500" title="Add this link in Admin > Website content">{name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-x mt-10 border-t border-white/10 pt-6 text-xs text-gray-400">
        © {new Date().getFullYear()} SANCITY HOMES. Images and details may be indicative. Verify all project information and RERA registration before booking.
      </p>
    </footer>
  );
}
