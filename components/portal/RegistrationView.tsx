"use client";

import Link from "next/link";
import { dmy } from "@/lib/document-types";
import { courseName } from "./courseName";
import { usePortal } from "./PortalProvider";
import type { RegistrationDetail } from "./types";
import { Card, Pill, StatusBadge, fmtDate } from "./ui";

/** Read-only view of a registration with documents and exam record (admin and college). */
export function RegistrationView({ r, showCollege }: { r: RegistrationDetail; showCollege?: boolean }) {
  const { lang, t, to } = usePortal();
  const row = (label: string, value: React.ReactNode) => (
    <div className="grid grid-cols-[10rem_1fr] gap-2 border-b border-slate-100 py-1.5 text-sm last:border-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-ink">{value || "—"}</dd>
    </div>
  );
  const docs: [string, string][] = [
    [t.apps.photo, r.photo_url],
    [t.apps.signature, r.signature_url],
    [t.apps.aadhaarDoc, r.aadhaar_url],
    [t.apps.m10, r.marksheet_10th_url],
    [t.apps.m12, r.marksheet_12th_url],
    [t.apps.selfDecl, r.self_declaration_url],
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="space-y-5 lg:col-span-2">
        <Card title={t.apps.personal}>
          <div className="flex gap-5">
            <dl className="flex-1">
              {row(t.fields.enrollmentNo, <span className="font-mono">{r.enrollment_no}</span>)}
              {row(t.common.status, <StatusBadge status={r.status} />)}
              {row(t.fields.candidateName, <span className="uppercase">{r.candidate_name}</span>)}
              {row(t.fields.fatherName, <span className="uppercase">{r.father_name}</span>)}
              {row(t.fields.motherName, <span className="uppercase">{r.mother_name}</span>)}
              {row(t.fields.dob, dmy(r.dob))}
              {row(t.fields.gender, r.gender)}
              {row(t.fields.category, r.category)}
              {row(t.fields.aadhaar, r.aadhaar_no)}
            </dl>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.photo_url} alt="" className="h-36 w-28 shrink-0 rounded border object-cover" />
          </div>
        </Card>
        <Card title={t.apps.contact}>
          <dl>
            {row(t.fields.mobile, r.mobile)}
            {row(t.fields.email, r.email)}
            {row(t.fields.address, `${r.address}, ${r.district}, ${r.state} - ${r.pincode}`)}
          </dl>
        </Card>
        <Card title={t.apps.education}>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-slate-500">
                <th className="pb-1">{t.apps.level}</th>
                <th className="pb-1">{t.apps.board}</th>
                <th className="pb-1">{t.apps.passYear}</th>
                <th className="pb-1">{t.apps.percent}</th>
              </tr>
            </thead>
            <tbody>
              {r.education.map((e, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="py-1.5">{e.level}</td>
                  <td>{e.board}</td>
                  <td>{e.year}</td>
                  <td>{e.percentage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div className="space-y-5">
        <Card title={t.apps.courseSection}>
          <dl>
            {row(t.fields.course, courseName(r.course_slug, lang))}
            {row(t.fields.session, r.academic_session)}
            {showCollege && r.college && row(t.fields.college, `${r.college.name} (${r.college.center_code})`)}
            {row(t.fields.appliedOn, fmtDate(r.created_at, lang))}
          </dl>
          <Link href={to(`/print/enrollment/${r.id}`)} target="_blank" className="mt-3 inline-block text-sm font-semibold text-navy underline">
            {t.apps.enrollmentForm} ↗
          </Link>
        </Card>
        <Card title={t.apps.documents}>
          <ul className="space-y-1.5 text-sm">
            {docs.filter(([, url]) => url).map(([label, url]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer" className="text-navy underline">
                  {label.split(" (")[0]}
                </a>
              </li>
            ))}
          </ul>
          {!r.self_declaration_url && <p className="mt-2 rounded bg-amber-50 px-2 py-1.5 text-xs text-amber-900">{t.apps.selfDeclMissing}</p>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.signature_url} alt="" className="mt-3 h-12 rounded border bg-white object-contain" />
        </Card>
        <Card title={t.apps.examRecord}>
          {r.entries.length === 0 ? (
            <p className="text-sm text-slate-500">{t.apps.noEntries}</p>
          ) : (
            <ul className="space-y-3 text-sm">
              {r.entries.map((e) => (
                <li key={e.id} className="rounded border border-slate-200 p-2.5">
                  <p className="font-semibold">
                    {t.subjects.yearN(e.year_no)} · <span className="font-mono">{e.roll_no}</span>
                  </p>
                  <p className="text-xs text-slate-500">{e.exam_session?.session_label}</p>
                  <div className="mt-1.5 flex flex-wrap gap-3">
                    <Link href={to(`/print/admit-card/${e.id}`)} target="_blank" className="text-navy underline">
                      {t.exams.admitCard} ↗
                    </Link>
                    {e.result_published_at ? (
                      <Link href={to(`/print/marksheet/${e.id}`)} target="_blank" className="text-navy underline">
                        {t.exams.marksheet} ↗
                      </Link>
                    ) : (
                      <Pill tone="slate">{t.exams.notPublished}</Pill>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
