import { getDictionary } from "@/i18n";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

const tones = {
  blue: "bg-sky-50 border-sky-100",
  orange: "bg-orange-50 border-orange-100",
  green: "bg-green-50 border-green-100",
  rose: "bg-rose-50 border-rose-100",
} as const;

export async function Initiatives() {
  const t = await getDictionary();
  return (
    <section aria-labelledby="initiatives-title" className="pb-16">
      <div className="container-x">
        <SectionHeading id="initiatives-title" title={t.initiativesTitle} center />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.initiatives.map((it) => (
            <li
              key={it.title}
              className={`rounded-xl border px-6 py-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${tones[it.tone]}`}
            >
              <Icon name={it.icon} className="mx-auto h-10 w-10 text-navy" strokeWidth={1.5} />
              <h3 className="mt-3 font-serif text-lg font-black text-navy">{it.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
