import type { Metadata } from "next";
import { Clock, ShieldAlert } from "lucide-react";
import { MailtoForm } from "@/components/MailtoForm";
import { PageHero } from "@/components/PageHero";
import { contact } from "@/data/site";
import { getDictionary } from "@/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.verificationPage.title, description: t.verificationPage.intro };
}

export default async function VerificationPage() {
  const t = await getDictionary();
  const v = t.verificationPage;

  const blocks = [
    { id: "certificate", title: v.certificateTitle, text: v.certificateText, fields: v.certificateFields, subject: v.certificateSubject },
    { id: "centre", title: v.centreTitle, text: v.centreText, fields: v.centreFields, subject: v.centreSubject },
  ];

  return (
    <>
      <PageHero title={v.title} intro={v.intro} />

      <div className="container-x pt-10">
        <p className="flex items-start gap-3 rounded-xl border border-navy/15 bg-sky-50 p-4 text-sm text-navy">
          <Clock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {v.notice}
        </p>
      </div>

      <div className="grid container-x gap-10 py-10 lg:grid-cols-2">
        {blocks.map((b) => (
          <section key={b.id} id={b.id} aria-labelledby={`${b.id}-title`}>
            <h2 id={`${b.id}-title`} className="flex items-center gap-4 font-serif text-2xl font-black text-navy">
              {b.title} <span className="tricolor-line" aria-hidden="true" />
            </h2>
            <p className="mb-5 mt-2 text-slate-700">{b.text}</p>
            <MailtoForm fields={b.fields} subject={b.subject} to={contact.email} t={t.forms} />
          </section>
        ))}
      </div>

      <div className="container-x pb-14">
        <aside className="flex gap-4 rounded-xl border border-maroon/25 bg-rose-50 p-5">
          <ShieldAlert className="h-7 w-7 shrink-0 text-maroon" aria-hidden="true" />
          <div>
            <h2 className="font-semibold text-maroon">{v.alertTitle}</h2>
            <p className="mt-1 text-sm text-slate-700">{v.alertText}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
