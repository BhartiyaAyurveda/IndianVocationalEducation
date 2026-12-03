import { getDictionary } from "@/i18n";
import { PageHero } from "./PageHero";

type Key = "privacy" | "terms" | "disclaimer";

export async function legalMetadata(key: Key) {
  const t = await getDictionary();
  return { title: t.legal[key].title };
}

/** Shared body for Privacy Policy, Terms & Conditions and Disclaimer. */
export async function LegalPage({ page }: { page: Key }) {
  const t = await getDictionary();
  const l = t.legal[page];
  return (
    <>
      <PageHero title={l.title} intro={t.legal.updated} />
      <div className="container-x py-12 lg:py-16">
        <div className="max-w-4xl space-y-8">
          {l.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-serif text-xl font-black text-navy">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-slate-700">{s.p}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
