"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { gradeFor, summarize } from "@/lib/grading";
import type { MarksheetData } from "@/lib/document-types";
import { Alert, Button, Card, Input, LinkButton, Loading, PageHeader, Pill, Table, td } from "@/components/portal/ui";

type Row = { subject_id: string; theory: string; practical: string; ca: string };
const toNum = (v: string) => (v.trim() === "" ? null : Number(v));

export default function MarksEntryPage() {
  const { id, entryId } = useParams<{ id: string; entryId: string }>();
  const { t, to } = usePortal();
  const [m, setM] = useState<MarksheetData | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    api<{ marksheet: MarksheetData }>(`/api/admin/exam-entries/${entryId}/marks`)
      .then((r) => {
        setM(r.marksheet);
        setRows(r.marksheet.subjects.map((s) => ({ subject_id: s.subject_id, theory: s.theory?.toString() ?? "", practical: s.practical?.toString() ?? "", ca: s.ca?.toString() ?? "" })));
      })
      .catch((e) => setError(e.message));
  }, [entryId]);
  useEffect(load, [load]);

  if (!m) return error ? <Alert>{error}</Alert> : <Loading />;
  const locked = !!m.published_at;
  const live = m.subjects.map((s, i) => ({ ...s, theory: toNum(rows[i].theory), practical: toNum(rows[i].practical), ca: toNum(rows[i].ca) }));
  const sum = summarize(live);

  async function run(fn: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await fn();
      setNotice(t.common.saved);
      load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const save = () =>
    run(() =>
      api(`/api/admin/exam-entries/${entryId}/marks`, {
        method: "PUT",
        body: { rows: rows.map((r) => ({ subject_id: r.subject_id, theory: toNum(r.theory), practical: toNum(r.practical), ca: toNum(r.ca) })) },
      }),
    );

  const cell = (i: number, k: "theory" | "practical" | "ca", max: number) =>
    max === 0 ? (
      <span className="text-slate-400">—</span>
    ) : (
      <div className="flex items-center gap-1">
        <Input
          type="number"
          min={0}
          max={max}
          disabled={locked}
          value={rows[i][k]}
          aria-label={`${m.subjects[i].code} ${k}`}
          className={`w-20 ${toNum(rows[i][k]) !== null && toNum(rows[i][k])! > max ? "border-maroon" : ""}`}
          onChange={(e) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: e.target.value } : r)))}
        />
        <span className="text-xs text-slate-500">/{max}</span>
      </div>
    );

  return (
    <>
      <PageHeader
        title={`${t.exams.enterMarks}: ${m.candidate_name.toUpperCase()}`}
        subtitle={<span className="font-mono">{m.roll_no} · {m.enrollment_no} · {m.course_label}</span>}
        actions={
          <>
            <LinkButton tone="secondary" href={to(`/admin/exams/${id}`)}>{t.common.back}</LinkButton>
            <LinkButton tone="secondary" target="_blank" href={to(`/print/marksheet/${entryId}`)}>{t.exams.marksheet} ↗</LinkButton>
          </>
        }
      />
      <Alert>{error}</Alert>
      {notice && <Alert tone="success">{notice}</Alert>}
      {locked && <Alert tone="info">{t.exams.publishedLock}</Alert>}
      <Card
        title={t.exams.marksFor}
        actions={
          locked ? (
            <Button small tone="danger" disabled={busy} onClick={() => run(() => api(`/api/admin/exam-entries/${entryId}/publish`, { method: "DELETE" }))}>{t.exams.unpublish}</Button>
          ) : (
            <>
              <Button small disabled={busy} onClick={save}>{busy ? t.common.saving : t.common.save}</Button>
              <Button small tone="success" disabled={busy || m.result === "INCOMPLETE"} onClick={() => run(() => api(`/api/admin/exam-entries/${entryId}/publish`, { method: "POST" }))}>{t.exams.publish}</Button>
            </>
          )
        }
      >
        <Table head={[t.subjects.code, t.subjects.name, t.subjects.theory, t.subjects.practical, t.subjects.ca, t.exams.total, t.exams.grade]}>
          {m.subjects.map((s, i) => {
            const total = sum.totals[i];
            return (
              <tr key={s.subject_id}>
                <td className={`${td} font-mono text-xs`}>{s.code}</td>
                <td className={`${td} font-medium`}>{s.name}</td>
                <td className={td}>{cell(i, "theory", s.theory_max)}</td>
                <td className={td}>{cell(i, "practical", s.practical_max)}</td>
                <td className={td}>{cell(i, "ca", s.ca_max)}</td>
                <td className={`${td} font-semibold`}>{total ?? "—"}</td>
                <td className={td}>{total === null ? "—" : gradeFor(total)}</td>
              </tr>
            );
          })}
        </Table>
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-sm">
          <span>{t.exams.total}: <strong>{sum.obtained} / {sum.max}</strong></span>
          <span>{sum.percent}%</span>
          {sum.result === "INCOMPLETE" ? <Pill tone="amber">{t.exams.incomplete}</Pill> : <Pill tone={sum.result === "PASS" ? "green" : "red"}>{sum.result === "PASS" ? t.exams.pass : t.exams.fail}</Pill>}
          {m.published_at ? <Pill tone="green">{t.exams.published}</Pill> : <Pill tone="slate">{t.exams.notPublished}</Pill>}
        </div>
      </Card>
    </>
  );
}
