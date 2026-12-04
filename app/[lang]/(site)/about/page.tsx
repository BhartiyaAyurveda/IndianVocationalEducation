import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Quote, Target } from "lucide-react";
import { CardGrid, CheckList, IconCard, Section, Steps } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { PageHero, PageToc } from "@/components/PageHero";
import { getDictionary } from "@/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.aboutPage.title, description: t.aboutPage.intro };
}

export default async function AboutPage() {
  const t = await getDictionary();
  const a = t.aboutPage;

  return (
    <>
      <PageHero title={a.title} intro={a.intro} />
      <PageToc label={t.common.onThisPage} items={a.toc} />

      {/* Who we are */}
      <section id="overview" aria-labelledby="overview-title" className="py-14 lg:py-20">
        <div className="grid container-x items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-maroon">
              {a.overview.eyebrow} <span className="tricolor-line" aria-hidden="true" />
            </p>
            <h2 id="overview-title" className="mt-2 font-serif text-2xl font-black leading-snug text-navy sm:text-3xl">
              {a.overview.title}
            </h2>
            <div className="mt-5 space-y-4 text-slate-700 sm:text-lg lg:text-base 2xl:text-lg">
              {a.overview.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl shadow-md">
            <Image
              src="/images/campus.png"
              alt={t.whySection.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-12 grid container-x grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {a.overview.facts.map((f) => (
            <li
              key={f.label}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm sm:px-5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon/10">
                <Icon name={f.icon} className="h-6 w-6 text-maroon" strokeWidth={1.7} />
              </span>
              <p className="mt-3 font-semibold text-navy">{f.label}</p>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Vision & mission */}
      <section id="vision" aria-labelledby="vision-title" className="bg-cream py-14">
        <div className="container-x">
          <h2 id="vision-title" className="flex items-center gap-4 font-serif text-2xl font-black text-navy sm:text-3xl">
            {a.vision.title} <span className="tricolor-line" aria-hidden="true" />
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <div className="rounded-xl bg-navy p-6 text-white shadow-md sm:p-8">
              <Eye className="h-9 w-9 text-saffron" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-black">{a.vision.visionTitle}</h3>
              <p className="mt-3 text-white/90 sm:text-lg">{a.vision.vision}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <Target className="h-9 w-9 text-maroon" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-black text-navy">{a.vision.missionTitle}</h3>
              <div className="mt-4">
                <CheckList items={a.vision.mission} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="functions" title={a.functions.title} text={a.functions.text}>
        <CardGrid>
          {a.functions.items.map((f) => (
            <IconCard key={f.title} {...f} />
          ))}
        </CardGrid>
      </Section>

      <Section id="certification" title={a.certification.title} text={a.certification.text} tinted>
        <Steps steps={a.certification.steps} />
      </Section>

      {/* Chairman's message */}
      <section id="chairman" aria-labelledby="chairman-title" className="py-14 lg:py-20">
        <div className="container-x">
          <h2 id="chairman-title" className="flex items-center gap-4 font-serif text-2xl font-black text-navy sm:text-3xl">
            {a.chairman.title} <span className="tricolor-line" aria-hidden="true" />
          </h2>
          <figure className="relative mt-8 overflow-hidden rounded-2xl border border-saffron/30 bg-cream p-6 shadow-sm sm:p-10">
            <Quote className="absolute right-6 top-6 h-16 w-16 text-saffron/25" aria-hidden="true" />
            <blockquote className="relative max-w-4xl space-y-4 text-slate-800 sm:text-lg">
              {a.chairman.message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-6 border-t border-saffron/30 pt-4">
              <p className="font-serif text-lg font-black text-navy">{a.chairman.signoff}</p>
              <p className="text-sm text-slate-600">{a.chairman.org}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <Section id="governance" title={a.governance.title} text={a.governance.text} tinted>
        <CardGrid cols={2}>
          {a.governance.items.map((g) => (
            <IconCard key={g.title} {...g} />
          ))}
        </CardGrid>
      </Section>
    </>
  );
}
