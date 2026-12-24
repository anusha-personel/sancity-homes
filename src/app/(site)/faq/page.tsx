import type { Metadata } from "next";
import { JsonLd, PageHero } from "@/components/ui";
import { getFaqs } from "@/lib/data";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers about site visits, RERA, pricing and home loans.", alternates: { canonical: "/faq" } };

export default async function Page() {
  const faqs = await getFaqs();
  return (
    <>
      <PageHero title="FAQ" text="Common questions from home buyers." />
      <div className="container-x max-w-3xl py-14">
        {faqs.map((f) => (
          <details key={f.question} className="border-b border-gray-200 py-4">
            <summary className="cursor-pointer font-bold">{f.question}</summary>
            <p className="mt-3 text-gray-600">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
    </>
  );
}
