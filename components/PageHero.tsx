import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getDictionary, getLang, href } from "@/i18n";

/** Title band at the top of every inner page, with a breadcrumb trail back to Home. */
export async function PageHero({
  title,
  intro,
  trail = [],
}: {
  title: string;
  intro?: string;
  /** Crumbs between Home and the current page. */
  trail?: { label: string; href: string }[];
}) {
  const t = await getDictionary();
  const lang = await getLang();

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Soft saffron / green glows echo the tricolour without competing with the title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_100%_0%,rgb(242_140_40/0.22),transparent),radial-gradient(30rem_16rem_at_0%_100%,rgb(19_136_8/0.18),transparent)]"
      />
      <div className="relative container-x py-10 sm:py-14">
        <nav aria-label={t.common.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1 text-xs text-white/75 sm:text-sm">
            <li>
              <Link href={href(lang)} className="hover:text-saffron">
                {t.common.home}
              </Link>
            </li>
            {trail.map((c) => (
              <li key={c.href} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <Link href={href(lang, c.href)} className="hover:text-saffron">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="text-white">
                {title}
              </span>
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 max-w-4xl font-serif text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">{title}</h1>
        <span className="tricolor-line mt-4" aria-hidden="true" />
        {intro && <p className="mt-4 max-w-3xl text-white/85 sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}

/** Row of in-page jump links shown under the page hero. */
export function PageToc({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  return (
    <nav aria-label={label} className="border-b border-slate-200 bg-cream">
      <ul className="flex container-x gap-2 overflow-x-auto py-3 text-sm">
        {items.map((i) => (
          <li key={i.href} className="shrink-0">
            <a
              href={i.href}
              className="inline-block rounded-full border border-navy/15 bg-white px-4 py-1.5 font-medium text-navy hover:border-maroon hover:text-maroon"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
