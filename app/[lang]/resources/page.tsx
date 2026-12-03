import type { Metadata } from "next";
import { BookOpenCheck, CalendarDays, ChevronDown, FileDown, Megaphone } from "lucide-react";
import { CheckList, Section } from "@/components/Blocks";
import { PageHero, PageToc } from "@/components/PageHero";
import { getDictionary } from "@/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.resourcesPage.title, description: t.resourcesPage.intro };
}

export default async function ResourcesPage() {
  const t = await getDictionary();
  const r = t.resourcesPage;

  return (
    <>
      <PageHero title={r.title} intro={r.intro} />
      <PageToc label={t.common.onThisPage} items={r.toc} />

      <Section id="notices" title={r.noticesTitle}>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 font-serif text-lg font-black text-navy">
              <Megaphone className="h-5 w-5 text-maroon" aria-hidden="true" /> {t.updatesSection.updates}
            </h3>
            <ul className="divide-y divide-slate-200">
              {t.latestUpdates.map((u) => (
                <li key={u.title} className="flex items-center gap-3 py-3 text-sm">
                  <span className="flex-1">{u.title}</span>
                  {u.isNew && (
                    <span className="rounded bg-maroon px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {t.common.new}
                    </span>
                  )}
                  <time className="shrink-0 text-xs text-slate-500">{u.date}</time>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 font-serif text-lg font-black text-navy">
              <CalendarDays className="h-5 w-5 text-maroon" aria-hidden="true" /> {t.updatesSection.announcements}
            </h3>
            <ul className="divide-y divide-slate-200">
              {t.announcements.map((a) => (
                <li key={a.title} className="py-3 text-sm">
                  {a.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="downloads" title={r.downloadsTitle} tinted>
        {/* Files are not published yet: each row shows "Coming soon" until a PDF link is added. */}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {r.downloads.map((d) => (
            <li key={d.title} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <FileDown className="h-8 w-8 shrink-0 text-maroon" strokeWidth={1.5} aria-hidden="true" />
              <div className="flex-1">
                <p className="font-medium text-navy">{d.title}</p>
                <p className="text-xs text-slate-500">{d.type}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {t.common.comingSoon}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="guidelines" title={r.guidelinesTitle}>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {r.guidelines.map((g) => (
            <div key={g.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-serif text-lg font-black text-navy">{g.title}</h3>
              <CheckList items={g.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="learning" title={r.learningTitle} tinted>
        <p className="mt-6 flex max-w-3xl items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm">
          <BookOpenCheck className="h-7 w-7 shrink-0 text-maroon" aria-hidden="true" />
          {r.learningText}
        </p>
      </Section>

      <Section id="faqs" title={r.faqsTitle}>
        <div className="mt-8 max-w-4xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-sm">
          {r.faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-maroon transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-slate-700">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
