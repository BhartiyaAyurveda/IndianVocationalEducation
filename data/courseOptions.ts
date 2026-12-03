import type { Locale } from "@/i18n/config";
import { courses, durationLabel } from "./courses";

/** Course choices for enquiry forms, plus a slug → label map for ?course= prefill. */
export function courseOptions(lang: Locale) {
  const label = (c: (typeof courses)[number]) => `${c.name[lang]} (${c.abbr}) – ${durationLabel(c.years, lang)}`;
  return {
    options: courses.map(label),
    bySlug: Object.fromEntries(courses.map((c) => [c.slug, label(c)])),
  };
}
