import { getCourse } from "@/data/courses";
import type { Locale } from "@/i18n/config";

export function courseName(slug: string, lang: Locale, short = false) {
  const c = getCourse(slug);
  if (!c) return slug;
  return short ? c.abbr : `${c.abbr} — ${c.name[lang]}`;
}
