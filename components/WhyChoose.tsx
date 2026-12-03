import { getDictionary } from "@/i18n";
import { ArtImage } from "./ArtImage";
import { Icon } from "./Icon";

export async function WhyChoose() {
  const t = await getDictionary();
  return (
    <section aria-labelledby="why-title" className="py-16 lg:py-20">
      {/*
        Side by side (lg+), the photo stretches to the text column's height so neither side
        leaves empty space. Between 1024 and 1535px that column is tall and narrow, so the
        portrait photo is shown there; the landscape one is used on tablets and wide screens.
      */}
      <div className="grid container-x items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-stretch">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]">
          <ArtImage
            desktop={{ src: "/images/campus.png", width: 1586, height: 992 }}
            mobile={{ src: "/images/campus-mobile.png", width: 1086, height: 1448 }}
            desktopMedia="(min-width: 640px) and (max-width: 1023.98px), (min-width: 1536px)"
            alt={t.whySection.imageAlt}
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>

        <div className="lg:self-center">
          <h2 id="why-title" className="flex items-center gap-4 font-serif text-2xl font-black text-navy sm:text-3xl">
            {t.whySection.title} <span className="tricolor-line" aria-hidden="true" />
          </h2>
          <p className="mt-3 text-slate-700 sm:text-lg lg:text-base 2xl:text-lg">
            {t.whySection.text}
          </p>

          {/* 2×2 cards; centred with the icon on top so they read differently from the About cards */}
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {t.whyChoose.map((w) => (
              <li
                key={w.label}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:px-5 sm:py-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-saffron/15">
                  <Icon name={w.icon} className="h-6 w-6 text-maroon" strokeWidth={1.7} />
                </span>
                <p className="mt-3 text-sm font-semibold leading-snug text-navy sm:text-base">{w.label}</p>
                <p className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
