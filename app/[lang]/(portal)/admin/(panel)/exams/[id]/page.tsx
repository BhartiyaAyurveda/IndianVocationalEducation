"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import { Alert, Button, Card, Input, LinkButton, Loading, PageHeader, Pill, Select, Table, td } from "@/components/portal/ui";

type Session = { id: string; course_slug: string; year_no: number; academic_session: string; session_label: string; exam_year_label: string };
type Subject = { id: string; code: string; name: string; exam_date: string | null; shift: string | null };
type Reg = { id: string; enrollment_no: string; candidate_name: string; father_name: string; college: { name: string } | null };
type Entry = { id: string; roll_no: string; result_published_at: string | null; registration: Reg; result: "PASS" | "FAIL" | "INCOMPLETE"; percent: number; marks_entered: number };
type Tab = "datesheet" | "roll" | "results";

// Printed on the admit card as written.
const SHIFTS = ["Morning (10:00 AM - 01:00 PM)", "Evening (02:00 PM - 05:00 PM)"];

export default function ExamSessionPage() {
  const { id } = useParams<{ id: string }>();
  const { lang, t, to } = usePortal();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("datesheet");
  const [session, setSession] = useState<Session | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [cands, setCands] = useState<{ allotted: Entry[]; eligible: Reg[]; subject_count: number } | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadSession = useCallback(() => {
    api<{ session: Session; subjects: Subject[] }>(`/api/admin/exam-sessions/${id}`)
      .then((r) => {
        setSession(r.session);
        setSubjects(r.subjects);
      })
      .catch((e) => setError(e.message));
  }, [id]);
  const loadCands = useCallback(() => {
    api<{ allotted: Entry[]; eligible: Reg[]; subject_count: number }>(`/api/admin/exam-sessions/${id}/candidates`)
      .then(setCands)
      .catch((e) => setError(e.message));
  }, [id]);
  useEffect(() => {
    loadSession();
    loadCands();
  }, [loadSession, loadCands]);

  if (!session) return error ? <Alert>{error}</Alert> : <Loading />;
  const datesheetDone = subjects.length > 0 && subjects.every((s) => s.exam_date);

  async function removeSession() {
    if (!confirm(t.common.confirm)) return;
    try {
      await api(`/api/admin/exam-sessions/${id}`, { method: "DELETE" });
      router.push(to("/admin/exams"));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const tabs: [Tab, string][] = [
    ["datesheet", t.exams.datesheet],
    ["roll", t.exams.rollAdmit],
    ["results", t.exams.results],
  ];

  return (
    <>
      <PageHeader
        title={`${courseName(session.course_slug, lang, true)} · ${t.subjects.yearN(session.year_no)} · ${session.academic_session}`}
        subtitle={`${courseName(session.course_slug, lang)} — ${session.session_label} · ${session.exam_year_label}`}
        actions={
          <>
            <LinkButton tone="secondary" href={to("/admin/exams")}>{t.common.back}</LinkButton>
            {cands?.allotted.length === 0 && <Button tone="danger" onClick={removeSession}>{t.exams.deleteSession}</Button>}
          </>
        }
      />
      <div className="mb-5 flex gap-1 border-b border-slate-300">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setTab(k);
              setNotice("");
              setError("");
            }}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold ${tab === k ? "border-saffron text-navy" : "border-transparent text-slate-500 hover:text-navy"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <Alert>{error}</Alert>
      {notice && <Alert tone="success">{notice}</Alert>}

      {tab === "datesheet" && <Datesheet sessionId={id} subjects={subjects} onSaved={() => { setNotice(t.common.saved); loadSession(); }} onError={setError} />}

      {tab === "roll" && cands && (
        <RollNumbers
          session={session}
          cands={cands}
          datesheetDone={datesheetDone}
          onChange={(msg) => {
            setNotice(msg);
            loadCands();
          }}
          onError={setError}
        />
      )}

      {tab === "results" && cands && (
        <Card
          title={t.exams.results}
          actions={
            <Button
              tone="success"
              small
              onClick={async () => {
                try {
                  const r = await api<{ published: number; incomplete: number }>(`/api/admin/exam-sessions/${id}/publish`, { method: "POST" });
                  setNotice(t.exams.publishResult(r.published, r.incomplete));
                  loadCands();
                } catch (e) {
                  setError((e as Error).message);
                }
              }}
            >
              {t.exams.publishAll}
            </Button>
          }
        >
          <Table head={[t.fields.rollNo, t.fields.candidateName, t.fields.college, t.exams.marksFor, t.exams.result, t.common.status, ""]} empty={cands.allotted.length === 0}>
            {cands.allotted.map((e) => (
              <tr key={e.id}>
                <td className={`${td} font-mono text-xs`}>{e.roll_no}</td>
                <td className={`${td} uppercase`}>{e.registration.candidate_name}</td>
                <td className={td}>{e.registration.college?.name}</td>
                <td className={td}>{e.marks_entered}/{cands.subject_count}</td>
                <td className={td}>
                  {e.result === "INCOMPLETE" ? <Pill tone="amber">{t.exams.incomplete}</Pill> : <Pill tone={e.result === "PASS" ? "green" : "red"}>{e.result === "PASS" ? t.exams.pass : t.exams.fail} · {e.percent}%</Pill>}
                </td>
                <td className={td}>{e.result_published_at ? <Pill tone="green">{t.exams.published}</Pill> : <Pill tone="slate">{t.exams.notPublished}</Pill>}</td>
                <td className={td}>
                  <div className="flex gap-1.5">
                    <LinkButton small href={to(`/admin/exams/${id}/marks/${e.id}`)}>{t.exams.enterMarks}</LinkButton>
                    <LinkButton small tone="secondary" target="_blank" href={to(`/print/marksheet/${e.id}`)}>{t.exams.marksheet} ↗</LinkButton>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      )}
    </>
  );
}

function Datesheet({ sessionId, subjects, onSaved, onError }: { sessionId: string; subjects: Subject[]; onSaved: () => void; onError: (m: string) => void }) {
  const { t, to } = usePortal();
  // Edits keyed by subject id; a subject without an edit shows its saved slot (or blank + default shift).
  const [edits, setEdits] = useState<Record<string, { exam_date: string; shift: string }>>({});
  const slot = (s: Subject) => edits[s.id] ?? { exam_date: s.exam_date ?? "", shift: s.shift ?? t.exams.defaultShift };
  const edit = (s: Subject, patch: Partial<{ exam_date: string; shift: string }>) => setEdits((e) => ({ ...e, [s.id]: { ...slot(s), ...patch } }));
  const [busy, setBusy] = useState(false);

  if (!subjects.length)
    return (
      <Alert tone="warning">
        {t.exams.noSubjects} <Link href={to("/admin/subjects")} className="font-semibold underline">{t.nav.subjects}</Link>
      </Alert>
    );

  async function save() {
    setBusy(true);
    onError("");
    try {
      await api(`/api/admin/exam-sessions/${sessionId}/datesheet`, { method: "PUT", body: { rows: subjects.map((s) => ({ subject_id: s.id, ...slot(s) })).filter((r) => r.exam_date) } });
      setEdits({});
      onSaved();
    } catch (e) {
      onError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card title={t.exams.datesheet} actions={<Button small disabled={busy} onClick={save}>{busy ? t.common.saving : t.exams.saveDatesheet}</Button>}>
      <Table head={["#", t.subjects.code, t.subjects.name, t.exams.examDate, t.exams.shift]}>
        {subjects.map((s, i) => (
          <tr key={s.id}>
            <td className={td}>{i + 1}</td>
            <td className={`${td} font-mono text-xs`}>{s.code}</td>
            <td className={`${td} font-medium`}>{s.name}</td>
            <td className={`${td} w-44`}>
              <Input type="date" value={slot(s).exam_date} onChange={(e) => edit(s, { exam_date: e.target.value })} />
            </td>
            <td className={`${td} w-72`}>
              <Select
                value={slot(s).shift}
                onChange={(e) => edit(s, { shift: e.target.value })}
                options={[...new Set([...SHIFTS, slot(s).shift])].map((v) => ({ value: v, label: v }))}
              />
            </td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function RollNumbers({
  session,
  cands,
  datesheetDone,
  onChange,
  onError,
}: {
  session: Session;
  cands: { allotted: Entry[]; eligible: Reg[] };
  datesheetDone: boolean;
  onChange: (msg: string) => void;
  onError: (m: string) => void;
}) {
  const { t, to } = usePortal();
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);

  async function allot() {
    setBusy(true);
    onError("");
    try {
      const r = await api<{ allotted: number; skipped: number }>(`/api/admin/exam-sessions/${session.id}/candidates`, { body: { registration_ids: [...picked] } });
      setPicked(new Set());
      onChange(t.exams.allotResult(r.allotted, r.skipped));
    } catch (e) {
      onError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function unallot(e: Entry) {
    if (!confirm(`${t.exams.unallot}: ${e.roll_no}?`)) return;
    try {
      await api(`/api/admin/exam-entries/${e.id}`, { method: "DELETE" });
      onChange(t.common.saved);
    } catch (err) {
      onError((err as Error).message);
    }
  }

  const all = cands.eligible.length > 0 && picked.size === cands.eligible.length;
  return (
    <div className="space-y-5">
      <Card title={`${t.exams.eligible} (${cands.eligible.length})`} actions={<Button small disabled={busy || picked.size === 0} onClick={allot}>{t.exams.allotSelected} ({picked.size})</Button>}>
        <p className="mb-3 text-xs text-slate-500">{t.exams.eligibleHint(session.year_no)}</p>
        <Table
          head={[
            <input key="all" type="checkbox" aria-label={t.exams.selectAll} checked={all} onChange={() => setPicked(all ? new Set() : new Set(cands.eligible.map((r) => r.id)))} />,
            t.fields.enrollmentNo,
            t.fields.candidateName,
            t.fields.fatherName,
            t.fields.college,
          ]}
          empty={cands.eligible.length === 0}
        >
          {cands.eligible.map((r) => (
            <tr key={r.id}>
              <td className={td}>
                <input
                  type="checkbox"
                  checked={picked.has(r.id)}
                  onChange={() => {
                    const n = new Set(picked);
                    if (n.has(r.id)) n.delete(r.id);
                    else n.add(r.id);
                    setPicked(n);
                  }}
                />
              </td>
              <td className={`${td} font-mono text-xs`}>{r.enrollment_no}</td>
              <td className={`${td} uppercase`}>{r.candidate_name}</td>
              <td className={`${td} uppercase`}>{r.father_name}</td>
              <td className={td}>{r.college?.name}</td>
            </tr>
          ))}
        </Table>
      </Card>

      <Card
        title={`${t.exams.allotted} (${cands.allotted.length})`}
        actions={cands.allotted.length > 0 && datesheetDone && <LinkButton small tone="secondary" target="_blank" href={to(`/print/admit-cards/${session.id}`)}>{t.exams.printAll} ↗</LinkButton>}
      >
        {!datesheetDone && cands.allotted.length > 0 && <Alert tone="warning">{t.exams.datesheet}: {t.exams.incomplete}</Alert>}
        <Table head={[t.fields.rollNo, t.fields.enrollmentNo, t.fields.candidateName, t.fields.college, ""]} empty={cands.allotted.length === 0}>
          {cands.allotted.map((e) => (
            <tr key={e.id}>
              <td className={`${td} font-mono text-xs font-semibold`}>{e.roll_no}</td>
              <td className={`${td} font-mono text-xs`}>{e.registration.enrollment_no}</td>
              <td className={`${td} uppercase`}>{e.registration.candidate_name}</td>
              <td className={td}>{e.registration.college?.name}</td>
              <td className={td}>
                <div className="flex gap-1.5">
                  {datesheetDone && <LinkButton small tone="secondary" target="_blank" href={to(`/print/admit-card/${e.id}`)}>{t.exams.admitCard} ↗</LinkButton>}
                  {e.marks_entered === 0 && <Button small tone="ghost" onClick={() => unallot(e)}>{t.exams.unallot}</Button>}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
