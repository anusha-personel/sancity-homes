"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/config";
import { telLink } from "@/lib/format";
import { Logo } from "./Logo";

export function Navbar({ phone }: { phone: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white shadow-lg">
      <div className="container-x flex h-18 items-center justify-between">
        <Link href="/" aria-label="SANCITY HOMES home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
              className={`border-b-2 py-1 text-sm ${active(n.href) ? "border-gold text-gold-light" : "border-transparent hover:text-gold-light"}`}>
              {n.label}
            </Link>
          ))}
          <a href={telLink(phone)} className="btn btn-gold">Call Now</a>
        </nav>
        <button type="button" className="h-11 w-11 text-2xl xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-x max-h-[75vh] overflow-y-auto pb-4 xl:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`block border-t border-white/10 py-3 ${active(n.href) ? "text-gold-light" : ""}`}>
              {n.label}
            </Link>
          ))}
          <a href={telLink(phone)} className="btn btn-gold mt-2 w-full">Call Now</a>
        </nav>
      )}
    </header>
  );
}
