"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import type { RegistrationListItem } from "@/components/portal/types";
import { Alert, Card, Input, LinkButton, Loading, PageHeader, StatusBadge, Table, fmtDate, td } from "@/components/portal/ui";

const STATUSES = ["", "pending", "query", "approved", "rejected"] as const;

export default function CollegeApplicationsPage() {
  const { lang, t, to } = usePortal();
  const params = useSearchParams();
  const [status, setStatus] = useState(params.get("status") ?? "");
  const [q, setQ] = useState("");
  const [regs, setRegs] = useState<RegistrationListItem[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ registrations: RegistrationListItem[] }>("/api/college/registrations")
      .then((r) => setRegs(r.registrations))
      .catch((e) => setError(e.message));
  }, []);

  const needle = q.trim().toLowerCase();
  const shown = (regs ?? []).filter(
    (r) => (!status || r.status === status) && (!needle || `${r.candidate_name} ${r.enrollment_no} ${r.father_name}`.toLowerCase().includes(needle)),
  );

  return (
    <>
      <PageHeader title={t.nav.myApplications} actions={<LinkButton href={to("/college/register")}>+ {t.nav.register}</LinkButton>} />
      <Alert>{error}</Alert>
      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${status === s ? "bg-navy text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              {s ? t.status[s] : t.common.all}
              {regs && ` (${s ? regs.filter((r) => r.status === s).length : regs.length})`}
            </button>
          ))}
          <Input className="ml-auto max-w-xs" placeholder={t.apps.searchPlaceholder} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {!regs ? (
          <Loading />
        ) : (
          <Table head={[t.fields.enrollmentNo, t.fields.candidateName, t.fields.fatherName, t.fields.course, t.fields.session, t.fields.appliedOn, t.common.status, ""]} empty={shown.length === 0}>
            {shown.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className={`${td} font-mono text-xs`}>{r.enrollment_no}</td>
                <td className={`${td} font-medium uppercase`}>{r.candidate_name}</td>
                <td className={`${td} uppercase`}>{r.father_name}</td>
                <td className={td}>{courseName(r.course_slug, lang, true)}</td>
                <td className={td}>{r.academic_session}</td>
                <td className={td}>{fmtDate(r.created_at, lang)}</td>
                <td className={td}>
                  <StatusBadge status={r.status} />
                  {!r.self_declaration_url && r.status !== "rejected" && (
                    <span className="mt-1 block text-[11px] font-semibold text-amber-700" title={t.apps.selfDeclMissing}>{t.apps.declPending}</span>
                  )}
                </td>
                <td className={td}>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <LinkButton small tone="secondary" href={to(`/print/enrollment/${r.id}`)} target="_blank" title={t.common.print}>
                      {t.apps.enrollmentForm}
                    </LinkButton>
                    <LinkButton small tone="secondary" href={to(`/college/applications/${r.id}`)}>{t.common.view}</LinkButton>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
