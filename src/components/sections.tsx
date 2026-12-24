import type { Testimonial } from "@/lib/types";
import { Reveal } from "./Reveal";
import { SampleBadge, SectionHeading } from "./ui";

const reasons = [
  ["Quality Construction", "Careful attention to materials, workmanship and site supervision."],
  ["Modern Architecture", "Contemporary elevations and layouts designed for light and airflow."],
  ["Customer-Centric Approach", "We listen first, then help you find a home that suits your family."],
  ["Transparent Communication", "Clear, written information on pricing, specifications and timelines."],
  ["Thoughtful Planning", "Practical floor plans, usable open spaces and everyday convenience."],
  ["Reliable Support", "A team to guide you through site visits, paperwork and handover."],
];

export function WhyChoose() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="container-x">
        <SectionHeading light eyebrow="Our Promise" title="Why Choose SANCITY HOMES?" />
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([title, text], i) => (
            <div key={title} className="bg-navy">
              <Reveal delay={(i % 3) * 0.1} className="h-full p-8">
                <span className="font-display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section id="testimonials" className="bg-mist py-20">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name + i} delay={(i % 3) * 0.1}>
              <figure className="h-full rounded-sm border-t-4 border-gold bg-white p-7 shadow-sm">
                {t.isSample && <SampleBadge />}
                <blockquote className="mt-3 font-display text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm"><strong className="block">{t.name}</strong><span className="text-gray-500">{t.detail}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
