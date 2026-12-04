"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import { recentSessions } from "@/lib/session-years";
import { INDIAN_STATES } from "@/lib/states";
import { CATEGORIES, EDUCATION_LEVELS, GENDERS, registrationSchema, type RegistrationInput } from "@/lib/validation";
import { uploadFile } from "./api";
import { usePortal } from "./PortalProvider";
import { Alert, Button, Card, Field, Input, Select, inputClass } from "./ui";

type Form = Omit<RegistrationInput, "education"> & { education: RegistrationInput["education"] };

const EMPTY: Form = {
  course_slug: "",
  academic_session: "",
  candidate_name: "",
  father_name: "",
  mother_name: "",
  dob: "",
  gender: "" as Form["gender"],
  category: "" as Form["category"],
  aadhaar_no: "",
  mobile: "",
  email: "",
  address: "",
  district: "",
  state: "",
  pincode: "",
  education: [
    { level: "10th", board: "", year: "", percentage: "" },
    { level: "12th", board: "", year: "", percentage: "" },
  ],
  photo_url: "",
  signature_url: "",
  aadhaar_url: "",
  marksheet_10th_url: "",
  marksheet_12th_url: "",
  self_declaration_url: "",
};

/**
 * The student registration form: used by a college for a new student, by a college to correct a
 * pending/queried form, and by the admin to correct any form. The academic session is locked when editing.
 */
export function RegistrationForm({
  initial,
  sessionLocked,
  submitLabel,
  onSubmit,
}: {
  initial?: Partial<Form>;
  sessionLocked?: boolean;
  submitLabel: string;
  onSubmit: (data: RegistrationInput) => Promise<void>;
}) {
  const { lang, t } = usePortal();
  const [f, setF] = useState<Form>({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [agreed, setAgreed] = useState(!!initial);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const text = (k: keyof Form, extra?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <Input value={String(f[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} aria-invalid={!!errors[k]} {...extra} />
  );
  const err = (k: string) => errors[k];

  const sessions = Array.from(new Set([...(f.academic_session ? [f.academic_session] : []), ...recentSessions(6, new Date().getFullYear())]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parsed = registrationSchema.safeParse({ ...f, education: f.education.filter((r) => r.board || r.year || r.percentage) });
    if (!parsed.success) {
      const map: Record<string, string> = {};
      for (const i of parsed.error.issues) map[String(i.path[0])] ??= i.message;
      setErrors(map);
      setError(Object.entries(map).map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`).join(" · "));
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await onSubmit(parsed.data);
    } catch (e2) {
      setError((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Card title={t.apps.courseSection}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.fields.course} error={err("course_slug")}>
            <Select
              value={f.course_slug}
              onChange={(e) => set("course_slug", e.target.value)}
              placeholder="—"
              options={courses.map((c) => ({ value: c.slug, label: `${c.abbr} — ${c.name[lang]}` }))}
            />
          </Field>
          <Field label={t.fields.session} error={err("academic_session")} hint={sessionLocked ? t.apps.sessionLocked : undefined}>
            <Select
              value={f.academic_session}
              disabled={sessionLocked}
              onChange={(e) => set("academic_session", e.target.value)}
              placeholder="—"
              options={sessions.map((s) => ({ value: s, label: s }))}
            />
          </Field>
        </div>
      </Card>

      <Card title={t.apps.personal}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t.fields.candidateName} error={err("candidate_name")}>{text("candidate_name", { className: "uppercase" })}</Field>
          <Field label={t.fields.fatherName} error={err("father_name")}>{text("father_name", { className: "uppercase" })}</Field>
          <Field label={t.fields.motherName} error={err("mother_name")}>{text("mother_name", { className: "uppercase" })}</Field>
          <Field label={t.fields.dob} error={err("dob")}>{text("dob", { type: "date" })}</Field>
          <Field label={t.fields.gender} error={err("gender")}>
            <Select value={f.gender} onChange={(e) => set("gender", e.target.value as Form["gender"])} placeholder="—" options={GENDERS.map((g) => ({ value: g, label: g }))} />
          </Field>
          <Field label={t.fields.category} error={err("category")}>
            <Select value={f.category} onChange={(e) => set("category", e.target.value as Form["category"])} placeholder="—" options={CATEGORIES.map((g) => ({ value: g, label: g }))} />
          </Field>
          <Field label={t.fields.aadhaar} error={err("aadhaar_no")}>{text("aadhaar_no", { inputMode: "numeric", maxLength: 12 })}</Field>
        </div>
      </Card>

      <Card title={t.apps.contact}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t.fields.mobile} error={err("mobile")}>{text("mobile", { inputMode: "numeric", maxLength: 10 })}</Field>
          <Field label={t.fields.email} error={err("email")}>{text("email", { type: "email" })}</Field>
          <Field label={t.fields.address} error={err("address")} className="sm:col-span-2 lg:col-span-3">{text("address")}</Field>
          <Field label={t.fields.district} error={err("district")}>{text("district")}</Field>
          <Field label={t.fields.state} error={err("state")}>
            <Select value={f.state} onChange={(e) => set("state", e.target.value)} placeholder="—" options={INDIAN_STATES.map((s) => ({ value: s, label: s }))} />
          </Field>
          <Field label={t.fields.pincode} error={err("pincode")}>{text("pincode", { inputMode: "numeric", maxLength: 6 })}</Field>
        </div>
      </Card>

      <Card title={t.apps.education}>
        {err("education") && <Alert>{err("education")}</Alert>}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-slate-600">
                <th className="pb-2 pr-2">{t.apps.level}</th>
                <th className="pb-2 pr-2">{t.apps.board}</th>
                <th className="pb-2 pr-2">{t.apps.passYear}</th>
                <th className="pb-2 pr-2">{t.apps.percent}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {f.education.map((row, i) => {
                const upd = (k: keyof typeof row, v: string) =>
                  set("education", f.education.map((r, j) => (j === i ? { ...r, [k]: v } : r)) as Form["education"]);
                return (
                  <tr key={i}>
                    <td className="py-1 pr-2">
                      <select className={inputClass} value={row.level} onChange={(e) => upd("level", e.target.value)}>
                        {EDUCATION_LEVELS.map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-1 pr-2"><Input value={row.board} onChange={(e) => upd("board", e.target.value)} /></td>
                    <td className="w-28 py-1 pr-2"><Input value={row.year} inputMode="numeric" maxLength={4} onChange={(e) => upd("year", e.target.value)} /></td>
                    <td className="w-24 py-1 pr-2"><Input value={row.percentage} inputMode="decimal" onChange={(e) => upd("percentage", e.target.value)} /></td>
                    <td className="w-10 py-1">
                      {i > 0 && (
                        <button type="button" className="px-2 text-lg text-maroon" aria-label="Remove row" onClick={() => set("education", f.education.filter((_, j) => j !== i))}>
                          ×
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {f.education.length < 6 && (
          <Button tone="ghost" small className="mt-2" onClick={() => set("education", [...f.education, { level: "Graduation", board: "", year: "", percentage: "" }])}>
            + {t.common.add}
          </Button>
        )}
      </Card>

      <Card title={t.apps.uploads}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Upload label={t.apps.photo} kind="photo" value={f.photo_url} error={err("photo_url")} onChange={(v) => set("photo_url", v)} />
          <Upload label={t.apps.signature} kind="signature" value={f.signature_url} error={err("signature_url")} onChange={(v) => set("signature_url", v)} />
          <Upload label={t.apps.aadhaarDoc} kind="document" value={f.aadhaar_url} error={err("aadhaar_url")} onChange={(v) => set("aadhaar_url", v)} />
          <Upload label={t.apps.m10} kind="document" value={f.marksheet_10th_url} error={err("marksheet_10th_url")} onChange={(v) => set("marksheet_10th_url", v)} />
          <Upload label={t.apps.m12} kind="document" value={f.marksheet_12th_url} error={err("marksheet_12th_url")} onChange={(v) => set("marksheet_12th_url", v)} />
          <Upload label={t.apps.selfDecl} hint={t.apps.selfDeclHint} kind="document" value={f.self_declaration_url} error={err("self_declaration_url")} onChange={(v) => set("self_declaration_url", v)} />
        </div>
      </Card>

      <Alert>{error}</Alert>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4" />
          {t.apps.declaration}
        </label>
        <Button type="submit" disabled={busy || !agreed}>
          {busy ? t.common.saving : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function Upload({ label, hint, kind, value, error, onChange }: { label: string; hint?: string; kind: "photo" | "signature" | "document"; value: string; error?: string; onChange: (url: string) => void }) {
  const { t } = usePortal();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const isImage = value && !value.toLowerCase().endsWith(".pdf");

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setMsg("");
    try {
      onChange(await uploadFile(file, kind));
    } catch (err) {
      setMsg((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-md border border-dashed border-slate-300 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-slate-500">{hint}</p>}
      <div className="mt-2 flex items-center gap-3">
        {value ? (
          isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <a href={value} target="_blank" rel="noreferrer"><img src={value} alt="" className={`rounded border object-cover ${kind === "signature" ? "h-10 w-28" : "h-16 w-14"}`} /></a>
          ) : (
            <a href={value} target="_blank" rel="noreferrer" className="text-sm font-semibold text-navy underline">PDF</a>
          )
        ) : null}
        <label className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-slate-50">
          {busy ? t.apps.uploading : value ? t.apps.replace : t.apps.upload}
          <input type="file" className="sr-only" disabled={busy} accept={kind === "document" ? "image/jpeg,image/png,application/pdf" : "image/jpeg,image/png"} onChange={pick} />
        </label>
      </div>
      {(msg || error) && <p className="mt-1 text-xs font-medium text-maroon">{msg || error}</p>}
    </div>
  );
}
