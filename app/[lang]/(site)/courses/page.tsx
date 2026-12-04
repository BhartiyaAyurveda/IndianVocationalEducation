import type { Metadata } from "next";
import { Info } from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { categories, coursesIn } from "@/data/courses";
import { getDictionary, getLang } from "@/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.coursesPage.title, description: t.coursesPage.intro };
}

export default async function CoursesPage() {
  const t = await getDictionary();
  const lang = await getLang();
  const p = t.coursesPage;

  return (
    <>
      <PageHero title={p.title} intro={p.intro} />

      {/* Category jump links */}
      <nav aria-label={p.jump} className="border-b border-slate-200 bg-cream">
        <ul className="grid container-x grid-cols-2 gap-3 py-5 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="flex h-full items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:border-maroon hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-maroon/10">
                  <Icon name={c.icon} className="h-5 w-5 text-maroon" strokeWidth={1.7} />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-navy">{c.name[lang]}</span>
                  <span className="text-xs text-slate-500">
                    {coursesIn(c.id).length} {p.courseCount}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x pt-10">
        <aside className="flex gap-4 rounded-xl border border-saffron/30 bg-white p-5 shadow-sm">
          <Info className="h-6 w-6 shrink-0 text-saffron" aria-hidden="true" />
          <div>
            <h2 className="font-semibold text-navy">{p.infoTitle}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {p.info.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {categories.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          aria-labelledby={`${c.id}-title`}
          className={`py-12 ${i % 2 === 1 ? "bg-cream" : ""}`}
        >
          <div className="container-x">
            <div className="flex items-start gap-4">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy sm:flex">
                <Icon name={c.icon} className="h-6 w-6 text-white" strokeWidth={1.7} />
              </span>
              <div>
                <h2 id={`${c.id}-title`} className="font-serif text-2xl font-black text-navy sm:text-3xl">
                  {c.name[lang]}
                </h2>
                <p className="mt-1 text-slate-700">{c.text[lang]}</p>
              </div>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {coursesIn(c.id).map((course) => (
                <CourseCard key={course.slug} course={course} lang={lang} t={t.common} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
