import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/forms";
import { Testimonials, WhyChoose } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { getProjects, getSettings, getTestimonials } from "@/lib/data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [settings, projects, testimonials] = await Promise.all([getSettings(), getProjects(), getTestimonials()]);
  const featured = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3);
  return (
    <>
      <section className="relative isolate flex min-h-[82svh] items-center bg-navy text-white">
        <Image src={settings.heroImage} alt="Luxury residence at dusk" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/75 to-navy/10" />
        <div className="container-x py-20">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-gold-light uppercase">Residential Real Estate · India</p>
          <h1 className="text-6xl tracking-wide sm:text-7xl lg:text-8xl">SANCITY HOMES</h1>
          <p className="mt-3 font-display text-3xl text-gold-light italic sm:text-4xl">{settings.tagline}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-gray-200">{settings.subheading}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="btn btn-gold">Explore Our Projects</Link>
            <Link href="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="container-x relative z-10 -mt-8">
        <form action="/properties" role="search" className="flex flex-col gap-3 rounded-sm border-t-4 border-gold bg-white p-4 shadow-xl sm:flex-row">
          <label className="flex-1"><span className="sr-only">Search by location or project</span>
            <input name="q" className="field" placeholder="Search by location, project or BHK" /></label>
          <button className="btn btn-navy">Search Properties</button>
        </form>
      </section>

      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading center={false} eyebrow="About Us" title="Homes designed around real life" />
            <p className="-mt-4 leading-relaxed text-gray-600">{settings.aboutIntro}</p>
            <Link href="/about" className="btn btn-navy mt-7">Know More About Us</Link>
          </Reveal>
          <Reveal delay={0.15} className="relative aspect-[4/3]">
            <div className="absolute -right-3 -bottom-3 h-full w-full border-2 border-gold" />
            <Image src="/samples/living.jpg" alt="Illustration of a bright living room" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our Projects" title="Featured Projects" text="Explore homes by location, type and budget." />
          {featured.length ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p, i) => <Reveal key={p.id} delay={i * 0.1}><ProjectCard project={p} /></Reveal>)}
            </div>
          ) : <p className="text-center text-gray-600">Project details will be published soon.</p>}
          <p className="mt-10 text-center"><Link href="/projects" className="btn btn-navy">View All Projects</Link></p>
        </div>
      </section>

      <WhyChoose />
      <Testimonials items={testimonials} />

      <section id="contact" className="relative isolate bg-navy py-20 text-white">
        <Image src="/samples/towers.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-15" />
        <div className="container-x grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          <SectionHeading light center={false} eyebrow="Get in Touch" title="Let's find your next home" text="Share a few details and our team will get back to you." />
          <InquiryForm projects={projects.map((p) => p.name)} />
        </div>
      </section>
    </>
  );
}
