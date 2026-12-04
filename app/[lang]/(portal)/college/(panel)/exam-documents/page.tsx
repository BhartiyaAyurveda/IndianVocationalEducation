"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import { Alert, Card, LinkButton, Loading, PageHeader, Pill, Table, td } from "@/components/portal/ui";

type Entry = {
  id: string;
  roll_no: string;
  year_no: number;
  result_published_at: string | null;
  exam_session_id: string;
  session: { course_slug: string; academic_session: string; exam_year_label: string };
  registration: { id: string; enrollment_no: string; candidate_name: string };
};

/** The college is the exam centre: it prints its students' admit cards and published marksheets here. */
export default function CollegeExamDocumentsPage() {
  const { lang, t, to } = usePortal();
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ entries: Entry[] }>("/api/college/exam-entries")
      .then((r) => setEntries(r.entries))
      .catch((e) => setError(e.message));
  }, []);

  const groups = new Map<string, Entry[]>();
  for (const e of entries ?? []) groups.set(e.exam_session_id, [...(groups.get(e.exam_session_id) ?? []), e]);

  return (
    <>
      <PageHeader title={t.nav.examDocs} />
      <Alert>{error}</Alert>
      {!entries ? (
        <Loading />
      ) : groups.size === 0 ? (
        <Card><p className="text-sm text-slate-500">{t.docs.noDocs}</p></Card>
      ) : (
        <div className="space-y-5">
          {[...groups.entries()].map(([sessionId, list]) => {
            const s = list[0].session;
            return (
              <Card
                key={sessionId}
                title={`${courseName(s.course_slug, lang, true)} · ${t.subjects.yearN(list[0].year_no)} · ${s.academic_session}`}
                actions={<LinkButton small tone="secondary" href={to(`/print/admit-cards/${sessionId}`)} target="_blank">{t.exams.printAll} ↗</LinkButton>}
              >
                <Table head={[t.fields.rollNo, t.fields.enrollmentNo, t.fields.candidateName, t.exams.admitCard, t.exams.result]}>
                  {list.map((e) => (
                    <tr key={e.id}>
                      <td className={`${td} font-mono text-xs`}>{e.roll_no}</td>
                      <td className={`${td} font-mono text-xs`}>{e.registration.enrollment_no}</td>
                      <td className={`${td} uppercase`}>{e.registration.candidate_name}</td>
                      <td className={td}><Link className="text-navy underline" target="_blank" href={to(`/print/admit-card/${e.id}`)}>{t.common.view} ↗</Link></td>
                      <td className={td}>
                        {e.result_published_at ? (
                          <Link className="text-navy underline" target="_blank" href={to(`/print/marksheet/${e.id}`)}>{t.exams.marksheet} ↗</Link>
                        ) : (
                          <Pill tone="slate">{t.exams.notPublished}</Pill>
                        )}
                      </td>
                    </tr>
                  ))}
                </Table>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
