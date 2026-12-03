import { ArrowRight, ClipboardList } from "lucide-react";
import { getDictionary } from "@/i18n";
import { Icon } from "./Icon";

export async function AdmissionSteps() {
  const t = await getDictionary();
  const admissionSteps = t.admissionSteps;
  return (
    <section id="admission" aria-labelledby="admission-title" className="container-x">
      <div className="flex flex-col gap-6 rounded-xl border border-saffron/30 bg-cream p-5 shadow-sm lg:flex-row lg:items-center">
        <div className="flex items-center gap-4 lg:w-60 lg:shrink-0">
          <ClipboardList className="h-12 w-12 shrink-0 text-maroon" strokeWidth={1.4} aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-maroon">{t.admissionSection.eyebrow}</p>
            <h2 id="admission-title" className="font-serif text-2xl font-black leading-tight text-maroon">
              {t.admissionSection.title}
            </h2>
          </div>
        </div>

        <ol className="grid flex-1 gap-x-3 gap-y-6 pt-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-9 lg:pt-0">
          {admissionSteps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-lg bg-white px-4 pb-4 pt-6 text-center shadow-sm"
            >
              <span className="absolute -top-3 left-4 flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-xs font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Icon name={s.icon} className="mx-auto h-7 w-7 text-maroon" strokeWidth={1.6} />
              <p className="mt-2 font-semibold text-maroon">{s.title}</p>
              <p className="mt-1 text-xs text-slate-600">{s.text}</p>
              {i < admissionSteps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-7 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-navy lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
