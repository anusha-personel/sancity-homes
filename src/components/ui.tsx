import Image from "next/image";

export function SectionHeading({ eyebrow, title, text, center = true, light = false }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-xs font-bold tracking-[0.25em] uppercase ${light ? "text-gold-light" : "text-gold-dark"}`}>{eyebrow}</p>
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {text && <p className={`mt-4 leading-relaxed ${light ? "text-gray-300" : "text-gray-600"}`}>{text}</p>}
    </div>
  );
}

export function PageHero({ title, text, image = "/samples/residences.jpg" }: { title: string; text: string; image?: string }) {
  return (
    <section className="relative isolate bg-navy text-white">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover opacity-25" />
      <div className="container-x py-20 sm:py-28">
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-gray-200">{text}</p>
      </div>
    </section>
  );
}

export function SampleBadge({ className = "" }: { className?: string }) {
  return <span className={`rounded-sm bg-gold px-2 py-0.5 text-[11px] font-bold tracking-wider text-navy uppercase ${className}`}>Sample</span>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
