import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

const dictionaries = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  hi: () => import("./dictionaries/hi").then((m) => m.hi),
};

/** Current locale from the `[lang]` root segment. Server Components only. */
export async function getLang(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Dictionary for the current locale. Server Components only. */
export async function getDictionary() {
  return dictionaries[await getLang()]();
}

export { href, type Locale } from "./config";
