import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLang, href } from "@/i18n";

/** Council logo (round seal, transparent PNG). Size it with a height class; it stays square. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logos/logo.png"
      alt="Indian Technical Vocational and Training Education Council logo"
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
        <Link href={href(lang)} aria-label={t.header.homeLabel} className="flex min-w-0 items-center gap-2 sm:gap-3">
          {/* State Emblem of India, with its motto, left of the council seal */}
          <span className="flex shrink-0 flex-col items-center">
            <Image
              src="/logos/emblem-nav.webp"
              alt="State Emblem of India"
              width={128}
              height={200}
              priority
              className="h-11 w-auto sm:h-13"
            />
            <span lang="hi" className="font-hindi text-[8px] leading-none text-slate-700 sm:text-[9px]">
              सत्यमेव जयते
            </span>
          </span>
          <span aria-hidden="true" className="h-12 w-px shrink-0 bg-slate-300 sm:h-14" />
          <Logo className="h-14 sm:h-16" />
          <div className="min-w-0 leading-tight">
            <p lang="hi" className="font-hindi text-[13px] font-bold text-maroon sm:text-lg">
              भारतीय तकनीकी व्यावसायिक एवं प्रशिक्षण शिक्षा परिषद
            </p>
            <p lang="en" className="font-serif text-sm font-black text-navy sm:text-xl">
              Indian Technical Vocational and Training Education Council
            </p>
            <p lang="en" className="hidden text-xs text-slate-600 sm:block">
              (An Autonomous Body for Vocational Education and Training)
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
