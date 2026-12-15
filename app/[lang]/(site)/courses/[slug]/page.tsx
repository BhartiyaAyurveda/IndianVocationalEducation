import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, BriefcaseBusiness, Clock, GraduationCap, Hash, Languages, Layers, MapPin } from "lucide-react";
import { CheckList } from "@/components/Blocks";
import { CourseCard } from "@/components/CourseCard";
import { PageHero } from "@/components/PageHero";
import { courses, coursesIn, durationLabel, getCategory, getCourse } from "@/data/courses";
import { getDictionary, getLang, href } from "@/i18n";

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  const lang = await getLang();
  return { title: `${course.name[lang]} (${course.abbr})`, description: course.summary[lang] };
}

export default function CoursePage({ params }: PageProps<"/[lang]/courses/[slug]">) {
  // The slug is URL data: read it inside Suspense so the rest of the route stays in the shared
  // prefetch shell and client navigations between courses stay instant.
  return (
    <Suspense fallback={<CourseSkeleton />}>
      <CourseDetails params={params} />
    </Suspense>
  );
}

/** Placeholder shaped like the course page, so nothing jumps when the content streams in. */
function CourseSkeleton() {
  const bar = "rounded bg-current opacity-15";
  return (
    <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
      <div className="bg-navy text-white">
        <div className="container-x space-y-4 py-10 sm:py-14">
          <div className={`h-4 w-48 ${bar}`} />
          <div className={`h-10 w-3/4 max-w-2xl ${bar}`} />
          <div className={`h-5 w-full max-w-3xl ${bar}`} />
        </div>
      </div>
      <div className="grid container-x gap-10 py-12 text-navy lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-16">
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-20 rounded-xl border border-slate-200 bg-white" />
          ))}
        </div>
        <div className="h-64 rounded-xl bg-navy/10" />
      </div>
    </div>
  );
}

async function CourseDetails({ params }: { params: Promise<{ slug: string }> }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const t = await getDictionary();
  const lang = await getLang();
  const p = t.coursesPage;
  const category = getCategory(course.category);
  const related = coursesIn(course.category).filter((c) => c.slug !== course.slug);

  const facts = [
    ...(course.code ? [{ icon: Hash, label: t.common.courseId, value: course.code }] : []),
    { icon: Clock, label: t.common.duration, value: durationLabel(course, lang) },
    { icon: GraduationCap, label: t.common.eligibility, value: course.eligibility[lang] },
    ...(course.medium ? [{ icon: Languages, label: t.common.language, value: course.medium[lang] }] : []),
    { icon: Layers, label: t.common.category, value: category.name[lang] },
    { icon: MapPin, label: t.common.mode, value: p.modeValue },
    { icon: Award, label: p.certificate, value: p.certificateValue },
  ];

  return (
    <>
      <PageHero
        title={`${course.name[lang]} (${course.abbr})`}
        intro={course.summary[lang]}
        trail={[{ label: p.title, href: "/courses" }]}
      />

      <div className="grid container-x gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-16">
        <div className="space-y-10">
          <dl className="grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{f.label}</dt>
                  <dd className="mt-0.5 font-medium text-navy">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <section aria-labelledby="learn-title">
            <h2 id="learn-title" className="flex items-center gap-4 font-serif text-2xl font-black text-navy">
              {p.learn} <span className="tricolor-line" aria-hidden="true" />
            </h2>
            <div className="mt-5">
              <CheckList items={course.learn[lang]} />
            </div>
          </section>

          <section aria-labelledby="careers-title">
            <h2 id="careers-title" className="flex items-center gap-4 font-serif text-2xl font-black text-navy">
              {p.careers} <span className="tricolor-line" aria-hidden="true" />
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.careers[lang].map((c) => (
                <li key={c} className="flex items-center gap-3 rounded-lg bg-cream px-4 py-3 text-navy">
                  <BriefcaseBusiness className="h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-44 lg:self-start">
          <div className="rounded-xl bg-navy p-6 text-white shadow-md">
            <h2 className="font-serif text-xl font-black">{p.applyTitle}</h2>
            <p className="mt-2 text-sm text-white/85">{p.applyText}</p>
            <Link
              href={href(lang, `/student-zone?course=${course.slug}#register`)}
              className="mt-5 flex items-center justify-center gap-2 rounded-md bg-saffron px-4 py-2.5 font-semibold hover:bg-saffron-dark"
            >
              {t.common.applyNow}
            </Link>
            <Link
              href={href(lang, "/courses")}
              className="mt-3 flex items-center justify-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            >
              {p.backToCourses}
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-cream py-12">
          <div className="container-x">
            <h2 id="related-title" className="font-serif text-2xl font-black text-navy">
              {p.related}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {related.slice(0, 3).map((c) => (
                <CourseCard key={c.slug} course={c} lang={lang} t={t.common} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
