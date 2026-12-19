import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { contact } from "@/data/site";
import { getDictionary, getLang, href, type Locale } from "@/i18n";
import { Logo } from "./Header";

function LinkList({ lang, title, items }: { lang: Locale; title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-white/80">
        {items.map((l) => (
          <li key={l.href}>
            <Link href={href(lang, l.href)} className="inline-flex items-center gap-1 hover:text-saffron">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Footer() {
  const t = await getDictionary();
  const lang = await getLang();
  const f = t.footer;
  return (
    <footer id="contact" className="bg-navy-dark text-white">
      <div aria-hidden="true" className="flex h-1">
        <span className="flex-1 bg-saffron" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-indgreen" />
      </div>

      <div className="grid container-x gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:divide-x lg:divide-white/15 lg:*:px-6 lg:[&>*:first-child]:pl-0">
        <div className="flex gap-4">
          <Logo className="h-16" />
          <div>
            <p lang="en" className="font-serif text-lg font-black leading-snug">{f.orgName}</p>
            <p lang="hi" className="mt-1 font-hindi text-sm text-white/85">
              {f.orgNameHi}
            </p>
            <p className="mt-1 text-xs text-white/60">{f.tagline}</p>
          </div>
        </div>

        <LinkList lang={lang} title={f.quickTitle} items={f.quick} />
        <LinkList lang={lang} title={f.resourcesTitle} items={f.resources} />

        <div>
          <h2 className="font-semibold">{f.contactTitle}</h2>
          <address className="mt-3 space-y-3 text-sm not-italic text-white/80">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" /> {f.address}
            </p>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-saffron">
              <Mail className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" /> {contact.email}
            </a>
            <a href={`mailto:${contact.verificationEmail}`} className="flex items-center gap-2 hover:text-saffron">
              <Mail className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" /> {contact.verificationEmail}
            </a>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" /> {contact.phone}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="flex container-x flex-col gap-2 py-4 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{f.copyright}</p>
          <ul className="flex gap-4">
            {f.legal.map((l) => (
              <li key={l.href}>
                <Link href={href(lang, l.href)} className="hover:text-saffron">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
