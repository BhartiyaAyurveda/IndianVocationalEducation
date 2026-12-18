import { getDictionary } from "@/i18n";
import Image from "next/image";
import { ArtImage } from "./ArtImage";
import { Counter } from "./Counter";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export async function Impact() {
  const t = await getDictionary();
  return (
    <section aria-labelledby="impact-title" className="relative isolate overflow-hidden py-16">
      <ArtImage
        desktop={{ src: "/images/bg-waves.png", width: 1672, height: 941 }}
        mobile={{ src: "/images/bg-waves-mobile.png", width: 941, height: 1672 }}
        alt=""
        className="-z-10"
      />

      <div className="relative container-x">
        <SectionHeading id="impact-title" title={t.impactSection.title} center />
        <ul className="mt-8 grid grid-cols-2 gap-y-8 rounded-xl border border-orange-100 bg-cream/90 px-4 py-8 shadow-sm backdrop-blur lg:grid-cols-4 lg:divide-x lg:divide-orange-200">
          {t.impactStats.map((s) => (
            <li key={s.label} className="flex flex-col items-center px-2 text-center">
              <Icon name={s.icon} className="h-9 w-9 text-maroon" strokeWidth={1.6} />
              <p className="mt-2 font-serif text-2xl font-black text-navy sm:text-3xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="text-sm font-medium text-slate-700">{s.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-xs text-slate-600">
          {t.impactSection.note}
        </p>

        <SectionHeading title={t.impactSection.partnersTitle} center className="mt-14" />
        {/* 2 per row on phones/tablets, all 4 in one row from lg; cards share the row's height */}
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {t.partners.map((p) => (
            <li
              key={p.name}
              className="flex min-h-28 flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:px-5 sm:py-6 2xl:min-h-32"
            >
              {p.logo ? (
                <Image
                  src={p.logo}
                  alt={`${p.name}: ${p.sub}`}
                  width={480}
                  height={240}
                  sizes="(min-width: 1024px) 240px, 45vw"
                  className="h-auto w-full max-w-60 object-contain"
                />
              ) : (
                <>
                  <span className="font-serif text-lg font-black text-navy sm:text-xl 2xl:text-2xl">{p.name}</span>
                  <span
                    lang={p.sub.match(/[ऀ-ॿ]/) ? "hi" : undefined}
                    className="font-hindi text-xs leading-snug text-slate-600 sm:text-sm"
                  >
                    {p.sub}
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
