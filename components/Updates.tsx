import { CalendarDays, ChevronRight, Megaphone } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";

function Panel({
  id,
  icon,
  title,
  more,
  moreHref,
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  more: string;
  moreHref: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between border-b-2 border-slate-200 pb-2">
        <h2 id={id} className="flex items-center gap-2 font-serif text-lg font-black text-navy">
          {icon}
          {title}
        </h2>
        <Link href={moreHref} className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-maroon">
          {more}
        </Link>
      </div>
      <ul className="divide-y divide-slate-200" aria-labelledby={id}>
        {children}
      </ul>
    </div>
  );
}

export async function Updates() {
  const t = await getDictionary();
  const lang = await getLang();
  const notices = href(lang, "/resources#notices");
  return (
    <section id="resources" aria-label={t.updatesSection.label} className="py-14">
      <div className="grid container-x gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-slate-200">
        <div className="md:pr-8">
          <Panel id="updates-title" title={t.updatesSection.updates} more={t.common.viewAll} moreHref={notices} icon={<Megaphone className="h-5 w-5 text-maroon" aria-hidden="true" />}>
            {t.latestUpdates.map((u) => (
              <li key={u.title}>
                <Link href={notices} className="flex items-center gap-2 py-3 text-sm hover:text-maroon">
                  <ChevronRight className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <span className="flex-1">{u.title}</span>
                  {u.isNew && (
                    <span className="rounded bg-maroon px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {t.common.new}
                    </span>
                  )}
                  <time className="w-20 shrink-0 text-right text-xs text-slate-500">{u.date}</time>
                </Link>
              </li>
            ))}
          </Panel>
        </div>
        <div className="md:pl-8">
          <Panel id="announcements-title" title={t.updatesSection.announcements} more={t.common.viewAll} moreHref={notices} icon={<CalendarDays className="h-5 w-5 text-maroon" aria-hidden="true" />}>
            {t.announcements.map((a) => (
              <li key={a.title}>
                <Link href={notices} className="flex items-center gap-2 py-3 text-sm hover:text-maroon">
                  <ChevronRight className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  {a.title}
                </Link>
              </li>
            ))}
          </Panel>
        </div>
      </div>
    </section>
  );
}
