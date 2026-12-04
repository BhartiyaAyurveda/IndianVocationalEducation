"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { courses } from "@/data/courses";
import { api } from "@/components/portal/api";
import { courseName } from "@/components/portal/courseName";
import { usePortal } from "@/components/portal/PortalProvider";
import type { RegistrationListItem } from "@/components/portal/types";
import { Alert, Button, Card, Input, LinkButton, Loading, PageHeader, Select, StatusBadge, Table, fmtDate, td } from "@/components/portal/ui";

const STATUSES = ["", "pending", "query", "approved", "rejected"] as const;

export default function AdminApplicationsPage() {
  const { lang, t, to } = usePortal();
  const params = useSearchParams();
  const [filters, setFilters] = useState({ status: params.get("status") ?? "pending", college_id: "", course_slug: "", q: "" });
  const [page, setPage] = useState(0);
  const [data, setData] = useState<{ registrations: RegistrationListItem[]; total: number; pageSize: number } | null>(null);
  const [colleges, setColleges] = useState<{ id: string; name: string; center_code: string }[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api<{ colleges: { id: string; name: string; center_code: string }[] }>("/api/admin/colleges").then((r) => setColleges(r.colleges)).catch(() => {});
  }, []);

  useEffect(() => {
    const qs = new URLSearchParams({ page: String(page) });
    for (const [k, v] of Object.entries(filters)) if (v) qs.set(k, v);
    api<{ registrations: RegistrationListItem[]; total: number; pageSize: number }>(`/api/admin/registrations?${qs}`)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [filters, page]);

  const goPage = (p: number) => {
    setData(null);
    setPage(p);
  };
  const setFilter = (k: keyof typeof filters, v: string) => {
    setData(null);
    setPage(0);
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <>
      <PageHeader title={t.nav.applications} />
      <Alert>{error}</Alert>
      <Card>
        <div className="mb-3 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter("status", s)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${filters.status === s ? "bg-navy text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              {s ? t.status[s] : t.common.all}
            </button>
          ))}
        </div>
        <form
          className="mb-4 grid gap-2 sm:grid-cols-[1fr_1fr_1.5fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            setFilter("q", search);
          }}
        >
          <Select value={filters.college_id} onChange={(e) => setFilter("college_id", e.target.value)} placeholder={`${t.fields.college}: ${t.common.all}`} options={colleges.map((c) => ({ value: c.id, label: `${c.center_code} — ${c.name}` }))} />
          <Select value={filters.course_slug} onChange={(e) => setFilter("course_slug", e.target.value)} placeholder={`${t.fields.course}: ${t.common.all}`} options={courses.map((c) => ({ value: c.slug, label: `${c.abbr} — ${c.name[lang]}` }))} />
          <Input placeholder={t.apps.searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} />
          <Button type="submit">{t.common.search}</Button>
        </form>
        {!data ? (
          <Loading />
        ) : (
          <>
            <Table head={[t.fields.enrollmentNo, t.fields.candidateName, t.fields.fatherName, t.fields.college, t.fields.course, t.fields.session, t.fields.appliedOn, t.common.status, ""]} empty={data.registrations.length === 0}>
              {data.registrations.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className={`${td} font-mono text-xs`}>{r.enrollment_no}</td>
                  <td className={`${td} font-medium uppercase`}>{r.candidate_name}</td>
                  <td className={`${td} uppercase`}>{r.father_name}</td>
                  <td className={td} title={r.college?.name}>{r.college?.center_code}</td>
                  <td className={td}>{courseName(r.course_slug, lang, true)}</td>
                  <td className={td}>{r.academic_session}</td>
                  <td className={td}>{fmtDate(r.created_at, lang)}</td>
                  <td className={td}><StatusBadge status={r.status} /></td>
                  <td className={td}><LinkButton small tone="secondary" href={to(`/admin/applications/${r.id}`)}>{t.common.view}</LinkButton></td>
                </tr>
              ))}
            </Table>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
              <span>{data.total}</span>
              <div className="flex items-center gap-2">
                <Button small tone="secondary" disabled={page === 0} onClick={() => goPage(page - 1)}>{t.common.prev}</Button>
                <span>{t.common.page} {page + 1} {t.common.of} {pages}</span>
                <Button small tone="secondary" disabled={page + 1 >= pages} onClick={() => goPage(page + 1)}>{t.common.next}</Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </>
  );
}
