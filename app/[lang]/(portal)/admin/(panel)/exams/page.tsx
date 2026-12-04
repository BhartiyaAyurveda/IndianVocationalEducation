"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { courses, getCourse } from "@/data/courses";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import { recentSessions, sessionYears } from "@/lib/session-years";
import { Alert, Button, Card, Field, Input, LinkButton, Loading, Modal, PageHeader, Select, Table, td } from "@/components/portal/ui";

type Session = { id: string; course_slug: string; year_no: number; academic_session: string; session_label: string; exam_year_label: string; entry_count: number };

export default function ExamsPage() {
  const { lang, t, to } = usePortal();
  const router = useRouter();
  const [list, setList] = useState<Session[] | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ course_slug: "", year_no: "1", academic_session: "", session_label: "", exam_year_label: "" });
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    api<{ sessions: Session[] }>("/api/admin/exam-sessions").then((r) => setList(r.sessions)).catch((e) => setError(e.message));
  }, []);

  // Suggest the printed labels from the academic session; the admin can change them.
  function setSession(s: string) {
    const y = sessionYears(s);
    setForm((f) => ({ ...f, academic_session: s, session_label: y ? `MAR ${y[0]} TO APR ${y[1]}` : f.session_label, exam_year_label: y ? y[1] : f.exam_year_label }));
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setFormError("");
    try {
      const r = await api<{ session: { id: string } }>("/api/admin/exam-sessions", { body: form });
      router.push(to(`/admin/exams/${r.session.id}`));
    } catch (err) {
      setFormError((err as Error).message);
      setBusy(false);
    }
  }

  const years = getCourse(form.course_slug)?.years ?? 1;
  const shown = (list ?? []).filter((s) => !filter || s.course_slug === filter);

  return (
    <>
      <PageHeader title={t.nav.exams} actions={<Button onClick={() => setOpen(true)}>+ {t.exams.newSession}</Button>} />
      <Alert>{error}</Alert>
      <Card>
        <div className="mb-4 max-w-sm">
          <Select value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`${t.fields.course}: ${t.common.all}`} options={courses.map((c) => ({ value: c.slug, label: `${c.abbr} — ${c.name[lang]}` }))} />
        </div>
        {!list ? (
          <Loading />
        ) : (
          <Table head={[t.fields.course, t.exams.yearOfCourse, t.fields.session, t.exams.sessionLabel, t.exams.examYear, t.exams.students, ""]} empty={shown.length === 0}>
            {shown.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className={`${td} font-medium`}>{courseName(s.course_slug, lang)}</td>
                <td className={td}>{t.subjects.yearN(s.year_no)}</td>
                <td className={td}>{s.academic_session}</td>
                <td className={td}>{s.session_label}</td>
                <td className={td}>{s.exam_year_label}</td>
                <td className={td}>{s.entry_count}</td>
                <td className={td}><LinkButton small href={to(`/admin/exams/${s.id}`)}>{t.exams.open}</LinkButton></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={open} title={t.exams.newSession} onClose={() => setOpen(false)}>
        <form onSubmit={create} className="grid gap-4 sm:grid-cols-2">
          <Field label={t.fields.course} className="sm:col-span-2">
            <Select required value={form.course_slug} onChange={(e) => setForm({ ...form, course_slug: e.target.value, year_no: "1" })} placeholder="—" options={courses.map((c) => ({ value: c.slug, label: `${c.abbr} — ${c.name[lang]}` }))} />
          </Field>
          <Field label={t.exams.yearOfCourse}>
            <Select value={form.year_no} onChange={(e) => setForm({ ...form, year_no: e.target.value })} options={Array.from({ length: years }, (_, i) => ({ value: String(i + 1), label: t.subjects.yearN(i + 1) }))} />
          </Field>
          <Field label={t.fields.session}>
            <Select required value={form.academic_session} onChange={(e) => setSession(e.target.value)} placeholder="—" options={recentSessions(6, new Date().getFullYear()).map((s) => ({ value: s, label: s }))} />
          </Field>
          <Field label={t.exams.sessionLabel} hint={t.exams.sessionLabelHint}>
            <Input required value={form.session_label} className="uppercase" onChange={(e) => setForm({ ...form, session_label: e.target.value.toUpperCase() })} />
          </Field>
          <Field label={t.exams.examYear} hint={t.exams.examYearHint}>
            <Input required value={form.exam_year_label} onChange={(e) => setForm({ ...form, exam_year_label: e.target.value })} />
          </Field>
          <div className="sm:col-span-2">
            <Alert>{formError}</Alert>
            <div className="flex justify-end gap-2">
              <Button tone="secondary" onClick={() => setOpen(false)}>{t.common.cancel}</Button>
              <Button type="submit" disabled={busy}>{busy ? t.common.saving : t.common.save}</Button>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
}
