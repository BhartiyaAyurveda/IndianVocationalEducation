"use client";

import { useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import type { RegistrationListItem } from "@/components/portal/types";
import { Alert, Card, LinkButton, Loading, PageHeader, StatCard, StatusBadge, Table, fmtDate, td } from "@/components/portal/ui";

type Stats = { colleges: number; pending: number; query: number; approved: number; sessions: number; entries: number };

export default function AdminDashboard() {
  const { lang, t, to } = usePortal();
  const [stats, setStats] = useState<Stats | null>(null);
  const [pending, setPending] = useState<RegistrationListItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api<{ stats: Stats }>("/api/admin/stats"),
      api<{ registrations: RegistrationListItem[] }>("/api/admin/registrations?status=pending"),
    ])
      .then(([s, r]) => {
        setStats(s.stats);
        setPending(r.registrations.slice(0, 10));
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <PageHeader title={t.nav.dashboard} />
      <Alert>{error}</Alert>
      {!stats ? (
        <Loading />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard label={t.dash.pending} value={stats.pending} tone="saffron" href={to("/admin/applications?status=pending")} />
            <StatCard label={t.dash.query} value={stats.query} tone="maroon" href={to("/admin/applications?status=query")} />
            <StatCard label={t.dash.approved} value={stats.approved} tone="green" href={to("/admin/applications?status=approved")} />
            <StatCard label={t.dash.colleges} value={stats.colleges} href={to("/admin/colleges")} />
            <StatCard label={t.dash.sessions} value={stats.sessions} href={to("/admin/exams")} />
            <StatCard label={t.dash.entries} value={stats.entries} href={to("/admin/exams")} />
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <Card title={t.dash.pending} className="lg:col-span-2" actions={<LinkButton small tone="secondary" href={to("/admin/applications?status=pending")}>{t.common.view}</LinkButton>}>
              <Table head={[t.fields.enrollmentNo, t.fields.candidateName, t.fields.college, t.fields.course, t.fields.appliedOn, ""]} empty={pending.length === 0}>
                {pending.map((r) => (
                  <tr key={r.id}>
                    <td className={`${td} font-mono text-xs`}>{r.enrollment_no}</td>
                    <td className={`${td} uppercase`}>{r.candidate_name}</td>
                    <td className={td}>{r.college?.center_code}</td>
                    <td className={td}>{courseName(r.course_slug, lang, true)}</td>
                    <td className={td}>{fmtDate(r.created_at, lang)}</td>
                    <td className={td}><LinkButton small tone="secondary" href={to(`/admin/applications/${r.id}`)}>{t.common.view}</LinkButton></td>
                  </tr>
                ))}
              </Table>
            </Card>
            <Card title={t.dash.quick}>
              <div className="grid gap-2">
                <LinkButton tone="secondary" href={to("/admin/colleges")}>+ {t.colleges.add}</LinkButton>
                <LinkButton tone="secondary" href={to("/admin/subjects")}>{t.nav.subjects}</LinkButton>
                <LinkButton tone="secondary" href={to("/admin/exams")}>+ {t.exams.newSession}</LinkButton>
                <LinkButton tone="secondary" href={to("/admin/applications")}>{t.nav.applications}</LinkButton>
              </div>
              <p className="mt-4 text-xs text-slate-500"><StatusBadge status="pending" /> → <StatusBadge status="approved" /></p>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
