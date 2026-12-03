// Shared by proxy.ts (edge) and the app: keep this file free of server-only imports.

export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie that remembers the visitor's language choice (set by the हिंदी / English switch). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** Prefix an internal path with the locale: href("hi", "/about#vision") → "/hi/about#vision". */
export function href(lang: Locale, path = "/") {
  if (path.startsWith("#")) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}
