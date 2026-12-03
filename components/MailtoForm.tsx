"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { MailCheck, Send } from "lucide-react";
import type { Field } from "@/i18n/dictionaries/helpers";
import type { Dictionary } from "@/i18n/dictionaries/en";

const input =
  "mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink shadow-sm outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/20";

/**
 * Enquiry form without a backend: on submit it opens the visitor's email app with the
 * answers filled in, addressed to the site's contact email.
 * Swap `onSubmit` for a server action or API call once a backend exists.
 */
export function MailtoForm({
  fields,
  subject,
  to,
  t,
  courseOptions = [],
  defaults = {},
  prefill,
}: {
  fields: Field[];
  subject: string;
  to: string;
  t: Dictionary["forms"];
  courseOptions?: string[];
  defaults?: Record<string, string>;
  /** Fill `field` from the URL query `param`, mapped through `values` (e.g. ?course=adca → course name). */
  prefill?: { field: string; param: string; values: Record<string, string> };
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  // Read the query on the client so the page itself can stay static.
  useEffect(() => {
    if (!prefill) return;
    const key = new URLSearchParams(window.location.search).get(prefill.param);
    const value = key ? prefill.values[key] : undefined;
    const el = formRef.current?.elements.namedItem(prefill.field);
    if (value && el instanceof HTMLSelectElement) el.value = value;
  }, [prefill]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields
      .map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "-"}`)
      .join("\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const wide = f.type === "textarea";
          const label = (
            <label htmlFor={id} className="text-sm font-medium text-navy">
              {f.label}
              {f.required && (
                <span className="text-maroon" title={t.required}>
                  {" "}*
                </span>
              )}
            </label>
          );
          const common = { id, name: f.name, required: f.required };
          let control;
          if (f.type === "textarea") {
            control = <textarea {...common} defaultValue={defaults[f.name]} rows={4} className={input} />;
          } else if (f.type === "select") {
            const options = f.options === "courses" ? courseOptions : (f.options ?? []);
            control = (
              <select {...common} defaultValue={defaults[f.name] ?? ""} className={input}>
                <option value="" disabled>
                  {t.select}…
                </option>
                {options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            );
          } else {
            control = (
              <input
                {...common}
                defaultValue={defaults[f.name]}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : undefined}
                className={input}
              />
            );
          }
          return (
            <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
              {label}
              {control}
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-slate-500">{t.noteMailto}</p>
      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-2 rounded-md bg-maroon px-5 py-2.5 font-semibold text-white shadow hover:bg-maroon/90"
      >
        <Send className="h-4 w-4" aria-hidden="true" /> {t.submit}
      </button>

      <div role="status" aria-live="polite">
        {sent && (
          <div className="mt-5 flex gap-3 rounded-lg border border-indgreen/30 bg-green-50 p-4 text-sm">
            <MailCheck className="h-5 w-5 shrink-0 text-indgreen" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy">{t.sentTitle}</p>
              <p className="mt-1 text-slate-700">
                {t.sentText}{" "}
                <a href={`mailto:${to}`} className="font-semibold text-maroon underline">
                  {to}
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
