"use client";

import { useEffect, useState } from "react";
import { courses, getCourse } from "@/data/courses";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { Alert, Button, Card, Field, Input, Loading, Modal, PageHeader, Select, Table, td } from "@/components/portal/ui";

type Subject = { id: string; course_slug: string; year_no: number; code: string; name: string; theory_max: number; practical_max: number; ca_max: number; sort_order: number };
type Form = Omit<Subject, "id">;

export default function SubjectsPage() {
  const { lang, t } = usePortal();
  const [course, setCourse] = useState(courses[0].slug);
  const [list, setList] = useState<Subject[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Subject | "new" | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const c = getCourse(course)!;

  const load = () => {
    api<{ subjects: Subject[] }>(`/api/admin/subjects?course=${course}`).then((r) => setList(r.subjects)).catch((e) => setError(e.message));
  };
  useEffect(load, [course]);

  function open(s: Subject | "new", year = 1) {
    setEditing(s);
    setFormError("");
    const nextOrder = (list?.filter((x) => x.year_no === year).length ?? 0) + 1;
    setForm(s === "new" ? { course_slug: course, year_no: year, code: "", name: "", theory_max: 60, practical_max: 20, ca_max: 20, sort_order: nextOrder } : { ...s });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setBusy(true);
    setFormError("");
    try {
      if (editing === "new") await api("/api/admin/subjects", { body: form });
      else if (editing) await api(`/api/admin/subjects/${editing.id}`, { method: "PATCH", body: form });
      setEditing(null);
      load();
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(s: Subject) {
    if (!confirm(`${t.common.delete}: ${s.code} ${s.name}?`)) return;
    try {
      await api(`/api/admin/subjects/${s.id}`, { method: "DELETE" });
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const num = (k: "theory_max" | "practical_max" | "ca_max" | "sort_order") => (
    <Input type="number" min={0} max={k === "sort_order" ? 999 : 100} value={form?.[k] ?? 0} onChange={(e) => setForm((f) => f && { ...f, [k]: Number(e.target.value) })} />
  );
  const total = form ? form.theory_max + form.practical_max + form.ca_max : 0;

  return (
    <>
      <PageHeader title={t.nav.subjects} subtitle={t.subjects.totalRule} />
      <Alert>{error}</Alert>
      <Card className="mb-5">
        <Field label={t.subjects.pickCourse}>
          <Select value={course} onChange={(e) => { setList(null); setCourse(e.target.value); }} options={courses.map((x) => ({ value: x.slug, label: `${x.abbr} — ${x.name[lang]} (${t.subjects.years(x.years)})` }))} />
        </Field>
      </Card>
      {!list ? (
        <Loading />
      ) : (
        <div className="space-y-5">
          {Array.from({ length: c.years }, (_, i) => i + 1).map((year) => {
            const rows = list.filter((s) => s.year_no === year);
            return (
              <Card key={year} title={`${c.abbr} · ${t.subjects.yearN(year)}`} actions={<Button small onClick={() => open("new", year)}>+ {t.subjects.add}</Button>}>
                <Table head={[t.subjects.order, t.subjects.code, t.subjects.name, t.subjects.theory, t.subjects.practical, t.subjects.ca, t.subjects.max, ""]} empty={rows.length === 0}>
                  {rows.map((s) => (
                    <tr key={s.id}>
                      <td className={td}>{s.sort_order}</td>
                      <td className={`${td} font-mono text-xs font-semibold`}>{s.code}</td>
                      <td className={`${td} font-medium`}>{s.name}</td>
                      <td className={td}>{s.theory_max}</td>
                      <td className={td}>{s.practical_max}</td>
                      <td className={td}>{s.ca_max}</td>
                      <td className={`${td} font-semibold`}>100</td>
                      <td className={td}>
                        <div className="flex gap-1.5">
                          <Button small tone="secondary" onClick={() => open(s)}>{t.common.edit}</Button>
                          <Button small tone="danger" onClick={() => remove(s)}>{t.common.delete}</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </Table>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!editing} title={`${c.abbr} · ${t.subjects.yearN(form?.year_no ?? 1)} · ${editing === "new" ? t.subjects.add : t.common.edit}`} onClose={() => setEditing(null)}>
        {form && (
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-4">
            <Field label={t.subjects.code} className="sm:col-span-1">
              <Input required value={form.code} className="uppercase" onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </Field>
            <Field label={t.subjects.name} className="sm:col-span-3">
              <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field label={t.subjects.theory}>{num("theory_max")}</Field>
            <Field label={t.subjects.practical}>{num("practical_max")}</Field>
            <Field label={t.subjects.ca}>{num("ca_max")}</Field>
            <Field label={t.subjects.order}>{num("sort_order")}</Field>
            <p className={`text-sm sm:col-span-4 ${total === 100 ? "text-green-700" : "text-maroon"}`}>
              {t.subjects.max}: {total} / 100
            </p>
            <div className="sm:col-span-4">
              <Alert>{formError}</Alert>
              <div className="flex justify-end gap-2">
                <Button tone="secondary" onClick={() => setEditing(null)}>{t.common.cancel}</Button>
                <Button type="submit" disabled={busy || total !== 100}>{busy ? t.common.saving : t.common.save}</Button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
