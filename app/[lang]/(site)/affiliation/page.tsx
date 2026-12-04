import type { Metadata } from "next";
import Link from "next/link";
import { MapPinned } from "lucide-react";
import { CardGrid, CheckList, IconCard, Section, Steps } from "@/components/Blocks";
import { MailtoForm } from "@/components/MailtoForm";
import { PageHero } from "@/components/PageHero";
import { contact } from "@/data/site";
import { getDictionary, getLang, href } from "@/i18n";
import { portalDictionaries } from "@/i18n/portal";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.affiliationPage.title, description: t.affiliationPage.intro };
}

export default async function AffiliationPage() {
  const t = await getDictionary();
  const lang = await getLang();
  const a = t.affiliationPage;

  return (
    <>
      <PageHero title={a.title} intro={a.intro} />

      <Section id="benefits" title={a.benefitsTitle}>
        <CardGrid>
          {a.benefits.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </CardGrid>
      </Section>

      <Section id="process" title={a.processTitle} tinted>
        <Steps steps={a.process} />
      </Section>

      <Section id="requirements" title={a.requirementsTitle}>
        <div className="mt-6 max-w-3xl">
          <CheckList items={a.requirements} />
        </div>
      </Section>

      <Section id="apply" title={a.applyTitle} text={a.applyText} tinted>
        <div className="mt-8 max-w-3xl">
          <Link
            href={href(lang, "/print/affiliation-form")}
            className="mb-6 inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2 text-sm font-semibold text-white hover:bg-navy-dark"
          >
            {portalDictionaries[lang].docs.affiliationForm}
          </Link>
          <MailtoForm fields={a.applyFields} subject={a.applySubject} to={contact.email} t={t.forms} />
        </div>
      </Section>

      <Section id="centres" title={a.centresTitle}>
        <div className="mt-6 flex max-w-3xl gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <MapPinned className="h-8 w-8 shrink-0 text-maroon" aria-hidden="true" />
          <div>
            <p className="text-slate-700">{a.centresText}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={href(lang, "/contact")}
                className="inline-flex items-center gap-2 rounded-md border-2 border-navy px-4 py-1.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                {t.common.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
