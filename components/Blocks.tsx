import { CircleCheck } from "lucide-react";
import { Icon, type IconName } from "./Icon";

/** Numbered horizontal process (stacks on phones), in the style of the landing page admission steps. */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol
      className="mt-8 grid gap-x-4 gap-y-8 pt-3 sm:grid-cols-2 lg:grid-cols-(--cols)"
      style={{ "--cols": `repeat(${steps.length}, minmax(0, 1fr))` } as React.CSSProperties}
    >
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-xl border border-slate-200 bg-white px-5 pb-5 pt-7 shadow-sm">
          <span className="absolute -top-3.5 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-maroon text-sm font-bold text-white">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="font-semibold text-navy">{s.title}</p>
          <p className="mt-1 text-sm text-slate-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Section wrapper used across inner pages: anchor id, heading and optional intro. */
export function Section({
  id,
  title,
  text,
  tinted = false,
  children,
}: {
  id?: string;
  title: string;
  text?: string;
  tinted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`py-14 ${tinted ? "bg-cream" : ""}`}>
      <div className="container-x">
        <h2 id={id ? `${id}-title` : undefined} className="flex items-center gap-4 font-serif text-2xl font-black text-navy sm:text-3xl">
          {title} <span className="tricolor-line" aria-hidden="true" />
        </h2>
        {text && <p className="mt-3 max-w-3xl text-slate-700 sm:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}

/** Icon cards grid (functions, benefits, governance…). */
export function CardGrid({ children, cols = 3 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  const lg = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[cols];
  return <ul className={`mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 ${lg}`}>{children}</ul>;
}

/** One card in a CardGrid: icon badge, title and text. */
export function IconCard({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md motion-reduce:transition-none">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-saffron/15">
        <Icon name={icon} className="h-6 w-6 text-maroon" strokeWidth={1.7} />
      </span>
      <div>
        <h3 className="font-semibold leading-snug text-navy">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
      </div>
    </li>
  );
}

/** Bulleted list with check marks. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 text-slate-700">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-indgreen" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
