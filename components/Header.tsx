import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";

/** IVEC logo (round seal, transparent PNG). Size it with a height class; it stays square. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logos/ivec-logo.png"
      alt="IVEC logo"
      width={160}
      height={160}
      priority
      className={`aspect-square w-auto shrink-0 ${className}`}
    />
  );
}

/** Logo header. Stays the same size while stuck to the top (see SiteHeader). */
export async function Header() {
  const t = await getDictionary();
  const lang = await getLang();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex container-x items-center justify-between gap-4 py-3">
        <Link href={href(lang)} aria-label={t.header.homeLabel} className="flex items-center gap-3">
          <Logo className="h-14 sm:h-16" />
          <div className="leading-tight">
            <p lang="hi" className="font-hindi text-sm font-bold text-maroon sm:text-lg">
              राष्ट्रीय व्यावसायिक शिक्षा और प्रशिक्षण परिषद
            </p>
            <p lang="en" className="font-serif text-base font-black text-navy sm:text-xl">
              Indian Vocational Education Council
            </p>
            <p lang="en" className="hidden text-xs text-slate-600 sm:block">
              (A National Council for Vocational Education and Training)
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <div className="text-right leading-tight">
            <p className="font-serif text-lg font-black text-navy">Skill India</p>
            <p lang="hi" className="font-hindi text-xs text-slate-600">
              कौशल भारत - कुशल भारत
            </p>
          </div>
          <span className="h-10 w-px bg-slate-200" />
          <div className="leading-tight">
            <p className="font-serif text-2xl font-black text-saffron">75</p>
            <p className="text-xs font-semibold text-indgreen">Azadi Ka Amrit Mahotsav</p>
          </div>
        </div>
      </div>
    </header>
  );
}
