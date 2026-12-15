// Shared A4 page, letterhead and building blocks of the printed documents.
import { collegeLine, type DocCollege } from "@/lib/document-types";

export const ORG = {
  en: "INDIAN TECHNICAL VOCATIONAL AND TRAINING EDUCATION COUNCIL",
  hi: "भारतीय तकनीकी व्यावसायिक एवं प्रशिक्षण शिक्षा परिषद",
  tagline: "(A National Council for Vocational Education and Training)",
};
const LOGO = "/logos/logo-512.png";

/** One A4 sheet with the faint logo watermark. `stamp` adds a diagonal word (e.g. PREVIEW). */
export function A4({ children, stamp }: { children: React.ReactNode; stamp?: string }) {
  return (
    <article className="doc-sheet relative mx-auto box-border flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white px-[11mm] py-[9mm] text-[10.5px] leading-snug text-[#1e2a3b] shadow-lg print:shadow-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-[52%] w-[120mm] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]" />
      {stamp && (
        <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] whitespace-nowrap text-[64px] font-black tracking-[0.2em] text-maroon/15">
          {stamp}
        </span>
      )}
      <div className="relative flex flex-1 flex-col">{children}</div>
    </article>
  );
}

export function Letterhead() {
  return (
    <header className="flex items-center gap-4 border-b-[3px] border-maroon pb-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} alt="Indian Technical Vocational and Training Education Council" className="h-[22mm] w-[22mm] shrink-0" />
      <div className="flex-1 text-center">
        <p className="font-serif text-[18px] font-black leading-[1.2] tracking-wide text-navy">{ORG.en}</p>
        <p lang="hi" className="font-hindi text-[15px] font-bold text-maroon">{ORG.hi}</p>
        <p className="mt-0.5 text-[10px] text-slate-600">{ORG.tagline}</p>
      </div>
      <div className="w-[22mm] shrink-0" />
    </header>
  );
}

export function DocTitle({ children, sub, boxed }: { children: React.ReactNode; sub?: React.ReactNode; boxed?: boolean }) {
  return (
    <div className="mt-3 text-center">
      <h1 className={boxed ? "inline-block rounded bg-navy px-6 py-1.5 text-[14px] font-bold tracking-wider text-white" : "text-[14px] font-bold tracking-wider text-navy"}>{children}</h1>
      {sub && <p className="mt-1 text-[10.5px] font-semibold tracking-wide text-slate-600">{sub}</p>}
    </div>
  );
}

export function Box({ title, children, className = "" }: { title?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`mt-3 rounded-md border border-slate-300 bg-white/80 px-3.5 py-2.5 ${className}`}>
      {title && <h2 className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-maroon">{title}</h2>}
      {children}
    </section>
  );
}

/** "Label : VALUE" rows like the templates. */
export function Pair({ label, value, mono, wide }: { label: string; value: React.ReactNode; mono?: boolean; wide?: boolean }) {
  return (
    <div className={`grid grid-cols-[30mm_auto_1fr] gap-x-1 py-[1.5px] ${wide ? "col-span-2" : ""}`}>
      <span className="text-slate-600">{label}</span>
      <span>:</span>
      <span className={`font-bold uppercase ${mono ? "font-mono tracking-tight" : ""}`}>{value}</span>
    </div>
  );
}

export function Photo({ src }: { src: string }) {
  return (
    <div className="h-[36mm] w-[29mm] shrink-0 rounded border border-slate-400 bg-slate-50 p-[1mm]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt="" className="h-full w-full object-cover" />}
    </div>
  );
}

export function centre(c: DocCollege) {
  return collegeLine(c).toUpperCase();
}

export function SignLine({ label, sub, image, align = "left" }: { label: React.ReactNode; sub?: string; image?: string; align?: "left" | "right" | "center" }) {
  return (
    <div className={`w-[58mm] text-center ${align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""}`}>
      <div className="flex h-[14mm] items-end justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image && <img src={image} alt="" className="max-h-[13mm] max-w-[50mm] object-contain" />}
      </div>
      <div className="border-t border-slate-500 pt-1 font-bold text-navy">{label}</div>
      {sub && <div className="text-[9.5px] text-slate-500">{sub}</div>}
    </div>
  );
}

/** "Label: ________" write-in line for blank forms. */
export const Line = ({ label, className = "" }: { label: React.ReactNode; className?: string }) => (
  <div className={`flex items-end gap-2 py-[5px] ${className}`}>
    <span className="shrink-0 font-semibold text-slate-700">{label}</span>
    <span className="flex-1 border-b border-dashed border-slate-500" />
  </div>
);

/** Empty tick box with a label. */
export const Tick = ({ label }: { label: React.ReactNode }) => (
  <span className="flex items-center gap-1.5 py-0.5">
    <span className="inline-block h-3 w-3 shrink-0 border border-slate-500" /> {label}
  </span>
);
