import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { MailtoForm } from "@/components/MailtoForm";
import { PageHero } from "@/components/PageHero";
import { contact } from "@/data/site";
import { getDictionary } from "@/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.contactPage.title, description: t.contactPage.intro };
}

export default async function ContactPage() {
  const t = await getDictionary();
  const c = t.contactPage;

  const details = [
    { icon: MapPin, label: c.address, value: t.footer.address },
    { icon: Mail, label: c.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: c.phone, value: contact.phone },
    { icon: Clock, label: c.hours, value: c.hoursValue },
  ];

  return (
    <>
      <PageHero title={c.title} intro={c.intro} />

      <div className="grid container-x gap-10 py-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:py-16">
        <ul className="space-y-3">
          {details.map((d) => (
            <li key={d.label} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/15">
                <d.icon className="h-5 w-5 text-maroon" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{d.label}</p>
                {d.href ? (
                  <a href={d.href} className="mt-0.5 block break-all font-medium text-navy hover:text-maroon">
                    {d.value}
                  </a>
                ) : (
                  <p className="mt-0.5 font-medium text-navy">{d.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="form-title">
          <h2 id="form-title" className="mb-5 flex items-center gap-4 font-serif text-2xl font-black text-navy">
            {c.formTitle} <span className="tricolor-line" aria-hidden="true" />
          </h2>
          <MailtoForm fields={c.fields} subject={c.formSubject} to={contact.email} t={t.forms} />
        </section>
      </div>
    </>
  );
}
