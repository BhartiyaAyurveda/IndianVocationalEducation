"use client";

import { useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import type { RegistrationListItem } from "@/components/portal/types";
import { Alert, Card, LinkButton, Loading, PageHeader, StatCard, StatusBadge, Table, td } from "@/components/portal/ui";

export default function CollegeDashboard() {
  const { lang, t, to } = usePortal();
  const [regs, setRegs] = useState<RegistrationListItem[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ registrations: RegistrationListItem[] }>("/api/college/registrations")
      .then((r) => setRegs(r.registrations))
      .catch((e) => setError(e.message));
  }, []);

  const n = (s: string) => regs?.filter((r) => r.status === s).length ?? 0;
  return (
    <>
      <PageHeader
        title={t.nav.dashboard}
        actions={<LinkButton href={to("/college/register")}>+ {t.nav.register}</LinkButton>}
      />
      <Alert>{error}</Alert>
      {!regs ? (
        <Loading />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label={t.dash.total} value={regs.length} href={to("/college/applications")} />
            <StatCard label={t.dash.pending} value={n("pending")} tone="saffron" href={to("/college/applications?status=pending")} />
            <StatCard label={t.dash.query} value={n("query")} tone="maroon" href={to("/college/applications?status=query")} />
            <StatCard label={t.dash.approved} value={n("approved")} tone="green" href={to("/college/applications?status=approved")} />
          </div>
          {n("query") > 0 && (
            <div className="mt-5">
              <Alert tone="warning">{t.apps.queryBanner}</Alert>
            </div>
          )}
          <Card title={t.nav.myApplications} className="mt-5">
            <Table head={[t.fields.enrollmentNo, t.fields.candidateName, t.fields.course, t.common.status, ""]} empty={regs.length === 0}>
              {regs.slice(0, 8).map((r) => (
                <tr key={r.id}>
                  <td className={`${td} font-mono text-xs`}>{r.enrollment_no}</td>
                  <td className={`${td} uppercase`}>{r.candidate_name}</td>
                  <td className={td}>{courseName(r.course_slug, lang, true)}</td>
                  <td className={td}><StatusBadge status={r.status} /></td>
                  <td className={td}><LinkButton small tone="secondary" href={to(`/college/applications/${r.id}`)}>{t.common.view}</LinkButton></td>
                </tr>
              ))}
            </Table>
          </Card>
        </>
      )}
    </>
  );
}
