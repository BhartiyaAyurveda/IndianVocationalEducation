"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import type { Locale } from "@/i18n/config";
import { portalDictionaries } from "@/i18n/portal";
import type { AdmitCardData, MarksheetData } from "@/lib/document-types";
import { AdmitCard } from "./AdmitCard";
import { DocSheets } from "./DocViewer";
import { Marksheet } from "./Marksheet";

const maxYears = Math.max(...courses.map((c) => c.years));
const input = "w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

/** Public admit card / result lookup by enrollment number + date of birth. */
export function StudentLookup({ kind, lang }: { kind: "admit-card" | "result"; lang: Locale }) {
  const t = portalDictionaries[lang];
  const [doc, setDoc] = useState<AdmitCardData | MarksheetData | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/public/${kind}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(
          kind === "result"
            ? { roll_no: f.get("roll_no"), dob: f.get("dob") }
            : { enrollment_no: f.get("enrollment_no"), dob: f.get("dob"), year_no: f.get("year_no") },
        ),
      });
      const j = await res.json();
      if (!res.ok || !j.ok) throw new Error(j.error ?? "Not found.");
      setDoc(j.document);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (doc)
    return (
      <div>
        <div className="container-x print:hidden">
          <button type="button" onClick={() => setDoc(null)} className="mt-4 text-sm font-semibold text-navy underline">
            {t.lookup.another}
          </button>
        </div>
        <DocSheets printLabel={t.common.print}>
          {kind === "admit-card" ? <AdmitCard d={doc as AdmitCardData} /> : <Marksheet d={doc as MarksheetData} />}
        </DocSheets>
      </div>
    );

  return (
    <div className="container-x py-10">
      <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">{kind === "admit-card" ? t.lookup.admitIntro : t.lookup.resultIntro}</p>
        {error && <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
        {kind === "result" ? (
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-600">{t.fields.rollNo}</span>
            <input name="roll_no" required className={`${input} font-mono uppercase`} placeholder="BPC20232401" autoComplete="off" />
          </label>
        ) : (
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-600">{t.fields.enrollmentNo}</span>
            <input name="enrollment_no" required className={`${input} font-mono uppercase`} placeholder="ITVTEC01232401" autoComplete="off" />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-600">{t.fields.dob}</span>
          <input name="dob" type="date" required className={input} />
        </label>
        {kind === "admit-card" && (
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-600">{t.common.year}</span>
          <select name="year_no" className={input} defaultValue="1">
            {Array.from({ length: maxYears }, (_, i) => (
              <option key={i} value={i + 1}>{t.subjects.yearN(i + 1)}</option>
            ))}
          </select>
        </label>
        )}
        <button type="submit" disabled={busy} className="w-full rounded-md bg-maroon px-4 py-2.5 font-semibold text-white hover:bg-red-900 disabled:opacity-60">
          {busy ? t.common.loading : t.lookup.show}
        </button>
      </form>
    </div>
  );
}
