import { UserPlus } from "lucide-react";
import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";
import { ArtImage } from "./ArtImage";
import { Counter } from "./Counter";
import { Icon } from "./Icon";

function TricolorSwoosh() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-20 w-2/3 md:bottom-14 md:w-2/5"
    >
      <path d="M0 40 C150 30 300 70 600 120 L0 120 Z" fill="#f28c28" opacity="0.9" />
      <path d="M0 62 C160 52 320 88 600 120 L0 120 Z" fill="#ffffff" />
      <path d="M0 82 C170 74 340 102 600 120 L0 120 Z" fill="#138808" opacity="0.9" />
    </svg>
  );
}

export async function Hero() {
  const t = await getDictionary();
  const lang = await getLang();
  return (
    <section aria-labelledby="hero-title" className="relative">
      {/*
        Mobile (<md): the portrait campus scene keeps its natural ratio (height = 1.777 × width). Its top
        ~42% fades into white (baked into the PNG), and it is pushed 6vw below the hero's edge. The scene
        comes in 43% down the image: 0.57 × 1.777 × 100vw ≈ 102vw above the image bottom, i.e. 96vw above
        the hero bottom. The text block reserves that much bottom padding (+1.5rem), so the people
        always stay below the buttons, at any phone width or text size.
        Desktop: the landscape campus scene (art in its right half; left 40% and top 15% fade into white,
        baked into the PNG) is pinned bottom-right at its natural aspect ratio, so the people stay in view.
        The hero's min-height tracks the image's height (width ÷ 1.78) so its top is never clipped;
        widths are capped in px so they don't grow with the root font size.
        The image always bleeds to the window's right edge.
        lg+: the hero fills the first screen below the header (≈10.8rem), clamped to 620–820px, so on
        tall screens the stat cards just peek above the fold; on short ones they come on scroll.
        xl+: the image may take up to 80% of the width (the emblem sits in its right half, clear of
        the text). The image's width follows that height (× 1672/941), so a
        taller hero means a bigger emblem, still never taller than the hero.
      */}
      <div className="relative overflow-hidden md:min-h-[max(520px,min(37.2vw,650px))] lg:flex lg:min-h-(--hero-h) lg:items-center lg:[--hero-h:clamp(620px,calc(100svh-10.8rem),820px)]">
        <ArtImage
          desktop={{ src: "/images/hero-campus.png", width: 1672, height: 941 }}
          mobile={{ src: "/images/hero-campus-mobile.png", width: 941, height: 1672 }}
          alt=""
          eager
          fill={false}
          sizes="(min-width: 1280px) min(80vw, 1350px), (min-width: 1024px) min(72vw, 1350px), (min-width: 768px) 60vw, 100vw"
          className="absolute object-bottom max-md:inset-x-0 max-md:bottom-[-6vw] max-md:h-auto max-md:w-full md:bottom-0 md:right-0 md:h-auto md:w-[60%] lg:w-[min(72%,1350px,calc(var(--hero-h)*1.777))] xl:w-[min(80%,1350px,calc(var(--hero-h)*1.777))]"
        />
        <TricolorSwoosh />

        <div className="relative container-x w-full pb-24 pt-10 max-md:pb-[calc(96vw+1.5rem)] md:pt-16 lg:pt-8">
          <div className="max-w-xl md:max-w-2xl">
            <p className="flex items-center gap-3 font-serif text-xl font-black text-navy">
              {t.hero.kicker} <span className="tricolor-line" />
            </p>
            <h1
              id="hero-title"
              className="mt-3 font-serif text-4xl font-black leading-tight text-navy sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]"
            >
              {t.hero.titleA} <span className="md:block">{t.hero.titleB}</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-slate-700 sm:text-lg xl:mt-5 xl:max-w-lg xl:text-xl">
              {t.hero.text}
            </p>
            {/* Phones: equal full-width buttons, stacked; side by side from sm */}
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap xl:mt-9 xl:gap-4">
              <Link
                href={href(lang, "/courses")}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-maroon px-5 py-3 font-semibold text-white shadow hover:bg-maroon/90 xl:px-7 xl:py-3.5 xl:text-lg"
              >
                {t.hero.explore}
              </Link>
              <Link
                href={href(lang, "/student-zone#register")}
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-navy bg-white/80 px-5 py-2.5 font-semibold text-navy backdrop-blur hover:bg-navy hover:text-white xl:px-7 xl:py-3 xl:text-lg"
              >
                <UserPlus className="h-4 w-4" /> {t.hero.register}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards, slightly overlapping the bottom of the hero */}
      <div className="container-x relative z-10 -mt-10">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {t.heroStats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-4 sm:p-5 lg:gap-3 lg:px-4 2xl:gap-4 2xl:px-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon/10 sm:h-12 sm:w-12">
                <Icon name={s.icon} className="h-6 w-6 text-maroon" strokeWidth={1.7} />
              </span>
              <div className="leading-tight">
                {s.value === null ? (
                  // Text title instead of a number: a size smaller so it stays on one line like the others
                  <p className="font-serif text-xl font-black text-navy lg:text-[1.3rem] xl:whitespace-nowrap">
                    {s.label}
                  </p>
                ) : (
                  <p className="font-serif text-xl font-black text-navy sm:text-2xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                )}
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">{"sub" in s ? s.sub : s.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
