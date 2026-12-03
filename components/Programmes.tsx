import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";
import { Icon } from "./Icon";

export async function Programmes() {
  const t = await getDictionary();
  const lang = await getLang();
  return (
    <section id="programmes" aria-labelledby="programmes-title" className="container-x">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-cream shadow-sm">
        <div className="flex flex-col gap-4 bg-navy px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="programmes-title" className="font-serif text-2xl font-black">
              {t.programmesSection.title}
            </h2>
            <p className="mt-1 text-sm text-white/80">
              {t.programmesSection.text}
            </p>
          </div>
          <Link
            href={href(lang, "/courses")}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-cream sm:self-auto"
          >
            {t.programmesSection.viewAll}
          </Link>
        </div>

        <ul className="grid grid-cols-3 lg:grid-cols-9">
          {t.programmes.map((p) => (
            <li key={p.label}>
              <Link
                href={href(lang, "/courses")}
                className="group flex h-full flex-col items-center gap-2 px-2 py-5 text-center transition hover:bg-white"
              >
                <Icon
                  name={p.icon}
                  className="h-8 w-8 text-maroon transition group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <span className="text-xs font-medium text-navy sm:text-sm">{p.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
