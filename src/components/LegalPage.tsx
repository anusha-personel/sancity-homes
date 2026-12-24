import { PageHero } from "./ui";

export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <PageHero title={title} text="SANCITY HOMES" />
      <div className="container-x max-w-3xl py-14">
        <p className="border-l-4 border-gold bg-mist p-4 text-sm font-semibold">Template draft. Have a qualified lawyer review and complete this page before the website goes live.</p>
        {sections.map(([h, body]) => <section key={h} className="mt-8"><h2 className="text-2xl">{h}</h2><p className="mt-2 leading-relaxed text-gray-600">{body}</p></section>)}
      </div>
    </>
  );
}
