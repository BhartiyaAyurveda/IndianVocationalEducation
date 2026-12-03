"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, House, Menu, UserPlus, X } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Stickiness lives in SiteHeader, which pins this navbar together with the logo header.
export function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const navItems = t.items;
  const register = href(lang, "/student-zone#register");

  return (
    <nav aria-label="Main" className="bg-navy text-white">
      <div className="flex container-x items-center justify-between">
        <Link href={href(lang)} aria-label={t.home} className="flex h-12 shrink-0 items-center pr-4 hover:text-saffron">
          <House className="h-5 w-5" />
        </Link>

        {/* Desktop menu: links spread evenly across the space between the home icon and the button */}
        <ul className="hidden flex-1 items-center justify-between lg:mr-4 lg:flex xl:mr-8">

          {navItems.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={href(lang, item.href)}
                className="flex items-center gap-1 px-2.5 py-3.5 text-sm font-medium hover:bg-white/10 xl:px-3.5"
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
              </Link>
              {item.children && (
                <ul className="invisible absolute left-0 top-full min-w-52 translate-y-1 rounded-b-md border-t-2 border-saffron bg-white py-2 text-sm text-ink opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={href(lang, c.href)} className="block px-4 py-2 hover:bg-cream hover:text-maroon">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <Link
          href={register}
          className="hidden items-center gap-2 rounded-md bg-saffron px-4 py-2 text-sm font-semibold hover:bg-saffron-dark lg:flex"
        >
          <UserPlus className="h-4 w-4" />
          <span className="xl:hidden">{t.register}</span>
          <span className="hidden xl:inline">{t.registerLong}</span>
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.closeMenu : t.openMenu}
          className="p-3 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="max-h-[75vh] overflow-y-auto border-t border-white/10 bg-navy lg:hidden">
          <ul className="px-4 py-2">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                      aria-expanded={expanded === item.href}
                      className="flex w-full items-center justify-between py-3 text-left font-medium"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition ${expanded === item.href ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expanded === item.href && (
                      <ul className="pb-2 pl-4 text-sm text-white/80">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={href(lang, c.href)} onClick={() => setOpen(false)} className="block py-2">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={href(lang, item.href)} onClick={() => setOpen(false)} className="block py-3 font-medium">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="px-4 pb-4">
            <Link
              href={register}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-md bg-saffron py-3 font-semibold"
            >
              <UserPlus className="h-4 w-4" />
              {t.registerLong}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
