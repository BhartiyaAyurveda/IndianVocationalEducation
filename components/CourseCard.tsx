import Link from "next/link";
import { Clock, GraduationCap } from "lucide-react";
import { durationLabel, type Course } from "@/data/courses";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function CourseCard({ course: c, lang, t }: { course: Course; lang: Locale; t: Dictionary["common"] }) {
  return (
    <li>
      <Link
        href={href(lang, `/courses/${c.slug}`)}
        className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-navy/30 hover:shadow-md motion-reduce:transition-none"
      >
        <span className="self-start rounded bg-navy/5 px-2 py-0.5 text-xs font-bold tracking-wide text-maroon">
          {c.abbr}
        </span>
        <h3 className="mt-3 font-semibold leading-snug text-navy group-hover:text-maroon">{c.name[lang]}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{c.summary[lang]}</p>
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            <dt className="sr-only">{t.duration}</dt>
            <dd>{durationLabel(c.years, lang)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            <dt className="sr-only">{t.eligibility}</dt>
            <dd>{c.eligibility[lang]}</dd>
          </div>
        </dl>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-maroon">
          {t.viewDetails}
        </span>
      </Link>
    </li>
  );
}
