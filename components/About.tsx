import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

// Collage cells: `cell` is a marker class the grid watches (via :has) to grow the hovered photo.
const photos = [
  {
    src: "/images/student-technician.png",
    cell: "cell-a row-span-2",
    pos: "object-center",
    sizes: "(min-width: 1024px) 30vw, 60vw",
  },
  {
    src: "/images/student-healthcare.png",
    cell: "cell-b",
    pos: "object-[center_20%]",
    sizes: "(min-width: 1024px) 22vw, 45vw",
  },
  {
    src: "/images/student-chef.png",
    cell: "cell-c",
    pos: "object-[center_25%]",
    sizes: "(min-width: 1024px) 22vw, 45vw",
  },
];

/*
  Hovering a photo re-weights the grid tracks so that photo grows and the others shrink.
  Tracks stay in `fr` units so browsers can animate between them.
*/
const bentoGrid = [
  // The photos are 3:4 portraits. A 2:1 column split at a 9:8 overall ratio makes every cell
  // (one full-height, two half-height) close to 3:4, so the photos show whole at rest on any screen.
  // Side by side (lg+), if the text is taller the collage grows to match it; cells then get
  // narrower than 3:4, so only the photo's sides are trimmed, never the heads.
  // (w-full pins the width, so a taller min-height can't widen the collage via the ratio.)
  "grid w-full aspect-[9/8] lg:min-h-full grid-cols-[2fr_1fr] grid-rows-[1fr_1fr] gap-3 sm:gap-4",
  "transition-[grid-template-columns,grid-template-rows] duration-500 ease-out motion-reduce:transition-none",
  "has-[.cell-a:hover]:grid-cols-[2.5fr_1fr]",
  "has-[.cell-b:hover]:grid-cols-[1.5fr_1fr] has-[.cell-b:hover]:grid-rows-[1.5fr_1fr]",
  "has-[.cell-c:hover]:grid-cols-[1.5fr_1fr] has-[.cell-c:hover]:grid-rows-[1fr_1.5fr]",
].join(" ");

export async function About() {
  const t = await getDictionary();
  const lang = await getLang();
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 lg:py-20">
      <div className="grid container-x items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-12 min-[120rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        {/* Photo collage: one large photo + two stacked */}
        <div>
          <div className={bentoGrid}>
            {photos.map((p, i) => (
              <figure
                key={p.src}
                className={`group/cell relative overflow-hidden rounded-2xl bg-slate-100 shadow-md ${p.cell}`}
              >
                <Image
                  src={p.src}
                  alt={t.aboutSection.photos[i].alt}
                  fill
                  sizes={p.sizes}
                  className={`object-cover ${p.pos} transition-transform duration-700 ease-out group-hover/cell:scale-105 motion-reduce:transition-none`}
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy shadow-sm backdrop-blur">
                  {t.aboutSection.photos[i].label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="lg:self-center">
          <SectionHeading id="about-title" eyebrow={t.aboutSection.eyebrow} title={t.aboutSection.title} />
          <p className="mt-4 text-slate-700 sm:text-lg lg:text-base 2xl:text-lg">
            {t.aboutSection.text}
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.aboutFeatures.map((f) => (
              <li
                key={f.label}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-navy/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/5">
                  <Icon name={f.icon} className="h-5 w-5 text-navy" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-semibold leading-snug text-navy">{f.label}</p>
                  <p className="mt-1 text-sm leading-snug text-slate-600">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href={href(lang, "/about")}
            className="mt-8 inline-flex items-center gap-2 rounded-md border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
          >
            {t.aboutSection.knowMore}
          </Link>
        </div>
      </div>
    </section>
  );
}
