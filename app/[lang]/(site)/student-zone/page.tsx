import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { CheckList, Section } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { MailtoForm } from "@/components/MailtoForm";
import { PageHero, PageToc } from "@/components/PageHero";
import { courseOptions } from "@/data/courseOptions";
import { contact } from "@/data/site";
import { getDictionary, getLang, href } from "@/i18n";
import { portalDictionaries } from "@/i18n/portal";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.studentPage.title, description: t.studentPage.intro };
}

function InfoCards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-3">
      {items.map((i) => (
        <li key={i.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-navy">{i.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function StudentZonePage() {
  const t = await getDictionary();
  const lang = await getLang();
  const s = t.studentPage;
  const { options, bySlug } = courseOptions(lang);

  return (
    <>
      <PageHero title={s.title} intro={s.intro} />
      <PageToc label={t.common.onThisPage} items={s.toc} />

      <Section id="admission" title={s.admissionTitle}>
        <ol className="mt-8 grid gap-x-6 gap-y-8 pt-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.admissionSteps.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-slate-200 bg-white px-5 pb-5 pt-7 text-center shadow-sm">
              <span className="absolute -top-3.5 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-maroon text-sm font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Icon name={step.icon} className="mx-auto h-8 w-8 text-maroon" strokeWidth={1.6} />
              <p className="mt-2 font-semibold text-navy">{step.title}</p>
              <p className="mt-1 text-sm text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-xl border border-navy/15 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 font-semibold text-navy">
            <Download className="h-5 w-5 text-maroon" aria-hidden="true" /> {portalDictionaries[lang].docs.formsTitle}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{portalDictionaries[lang].docs.formsText}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              ["/forms/ivec-student-enrollment-form.pdf", portalDictionaries[lang].docs.blankEnrollment],
              ["/forms/ivec-self-declaration-form.pdf", portalDictionaries[lang].docs.blankDeclaration],
            ].map(([file, label]) => (
              <a
                key={file}
                href={file}
                download
                className="inline-flex items-center gap-2 rounded-md bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon/90"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-saffron/30 bg-cream p-6">
          <h3 className="flex items-center gap-2 font-semibold text-navy">
            <FileText className="h-5 w-5 text-maroon" aria-hidden="true" /> {s.documentsTitle}
          </h3>
          <div className="mt-4">
            <CheckList items={s.documents} />
          </div>
        </div>
      </Section>

      <Section id="register" title={s.registerTitle} text={s.registerText} tinted>
        <div className="mt-8 max-w-3xl">
          <MailtoForm
            fields={s.registerFields}
            subject={s.registerSubject}
            to={contact.email}
            t={t.forms}
            courseOptions={options}
            prefill={{ field: "course", param: "course", values: bySlug }}
          />
        </div>
      </Section>

      <Section id="exams" title={s.examsTitle}>
        <InfoCards items={s.exams} />
        <Link href={href(lang, "/admit-card")} className="mt-8 inline-flex items-center gap-2 rounded-md bg-maroon px-5 py-2 text-sm font-semibold text-white hover:bg-maroon/90">
          {portalDictionaries[lang].lookup.admitTitle}
        </Link>
      </Section>

      <Section id="results" title={s.resultsTitle} tinted>
        <InfoCards items={s.results} />
        <Link href={href(lang, "/result")} className="mt-8 mr-3 inline-flex items-center gap-2 rounded-md bg-maroon px-5 py-2 text-sm font-semibold text-white hover:bg-maroon/90">
          {portalDictionaries[lang].lookup.resultTitle}
        </Link>
      </Section>
    </>
  );
}
