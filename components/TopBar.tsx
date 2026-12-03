"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Multipliers on top of the screen-based root font size (see `--text-scale` in globals.css).
const SIZES = { "A-": "0.875", A: "1", "A+": "1.125" } as const;
type Size = keyof typeof SIZES;

/** The same page in another language: /en/courses/adca → /hi/courses/adca. */
function switchPath(pathname: string, to: Locale) {
  return pathname.replace(/^\/(en|hi)(?=\/|$)/, `/${to}`) || `/${to}`;
}

function remember(to: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
}

export function TopBar({ lang, t }: { lang: Locale; t: Dictionary["topBar"] }) {
  const [size, setSize] = useState<Size>("A");
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.setProperty("--text-scale", SIZES[size]);
  }, [size]);

  const langLink = (to: Locale) =>
    `hover:underline ${lang === to ? "font-semibold" : ""}`;

  return (
    <div className="bg-navy-dark text-[11px] text-white/90 sm:text-xs">
      <div className="flex container-x items-center justify-between gap-3 py-1.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex h-3 w-5 flex-col overflow-hidden rounded-[2px]">
            <span className="flex-1 bg-saffron" />
            <span className="flex-1 bg-white" />
            <span className="flex-1 bg-indgreen" />
          </span>
          <span lang="hi" className="font-hindi">{t.govtHi}</span>
          <span className="opacity-50">|</span>
          <span lang="en">{t.govtEn}</span>
        </div>

        <div className="flex items-center gap-3">
          <a href="#main" className="hidden hover:underline md:inline">
            {t.skip}
          </a>
          <span className="hidden opacity-40 md:inline">|</span>
          <div className="flex items-center gap-1" role="group" aria-label={t.textSize}>
            {(Object.keys(SIZES) as Size[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`rounded px-1 hover:bg-white/10 ${size === s ? "font-bold text-saffron" : ""}`}
              >
                {s}
              </button>
            ))}
          </div>
          <span className="opacity-40">|</span>
          <Link
            href={switchPath(pathname, "hi")}
            hrefLang="hi"
            lang="hi"
            aria-current={lang === "hi" ? "true" : undefined}
            onClick={() => remember("hi")}
            className={`font-hindi ${langLink("hi")}`}
          >
            हिंदी
          </Link>
          <span className="opacity-40">|</span>
          <Link
            href={switchPath(pathname, "en")}
            hrefLang="en"
            lang="en"
            aria-current={lang === "en" ? "true" : undefined}
            onClick={() => remember("en")}
            className={langLink("en")}
          >
            English
          </Link>
        </div>
      </div>
    </div>
  );
}
