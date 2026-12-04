"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { RegistrationForm } from "@/components/portal/RegistrationForm";
import { RegistrationView } from "@/components/portal/RegistrationView";
import type { RegistrationDetail } from "@/components/portal/types";
import { Alert, Button, Card, Field, LinkButton, Loading, Modal, PageHeader, inputClass } from "@/components/portal/ui";

type Action = "approve" | "reject" | "query";

export default function AdminApplicationPage() {
  const { id } = useParams<{ id: string }>();
  const { t, to } = usePortal();
  const [r, setR] = useState<RegistrationDetail | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [action, setAction] = useState<Action | null>(null);
  const [remark, setRemark] = useState("");
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);

  const load = useCallback(() => {
    api<{ registration: RegistrationDetail }>(`/api/admin/registrations/${id}`)
      .then((x) => setR(x.registration))
      .catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function decide() {
    if (!action) return;
    setBusy(true);
    setError("");
    try {
      await api(`/api/admin/registrations/${id}`, { method: "PATCH", body: { action, remark } });
      setNotice(t.common.saved);
      setAction(null);
      setRemark("");
      load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (!r) return error ? <Alert>{error}</Alert> : <Loading />;
  const labels: Record<Action, string> = { approve: t.apps.approve, reject: t.apps.reject, query: t.apps.raiseQuery };

  return (
    <>
      <PageHeader
        title={r.candidate_name.toUpperCase()}
        subtitle={<span className="font-mono">{r.enrollment_no}</span>}
        actions={
          <>
            <LinkButton tone="secondary" href={to("/admin/applications")}>{t.common.back}</LinkButton>
            {!editing && <Button tone="secondary" onClick={() => setEditing(true)}>{t.apps.editForm}</Button>}
          </>
        }
      />
      <Alert>{error}</Alert>
      {notice && <Alert tone="success">{notice}</Alert>}

      {!editing && (
        <Card title={t.apps.decisionTitle} className="mb-5">
          {r.admin_remark && (
            <p className="mb-3 text-sm text-slate-700">
              <span className="font-semibold">{t.fields.remark}:</span> “{r.admin_remark}”
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {r.status !== "approved" && <Button tone="success" onClick={() => setAction("approve")}>✓ {t.apps.approve}</Button>}
            {r.status !== "query" && <Button tone="secondary" onClick={() => setAction("query")}>? {t.apps.raiseQuery}</Button>}
            {r.status !== "rejected" && <Button tone="danger" onClick={() => setAction("reject")}>✕ {t.apps.reject}</Button>}
          </div>
        </Card>
      )}

      {editing ? (
        <>
          <RegistrationForm
            initial={r}
            sessionLocked
            submitLabel={t.common.save}
            onSubmit={async (data) => {
              await api(`/api/admin/registrations/${id}`, { method: "PATCH", body: { action: "update", registration: data } });
              setEditing(false);
              setNotice(t.common.saved);
              load();
              window.scrollTo({ top: 0 });
            }}
          />
          <Button tone="ghost" className="mt-3" onClick={() => setEditing(false)}>{t.common.cancel}</Button>
        </>
      ) : (
        <RegistrationView r={r} showCollege />
      )}

      <Modal open={!!action} title={action ? labels[action] : ""} onClose={() => setAction(null)}>
        <Field label={t.fields.remark} hint={t.apps.remarkHelp}>
          <textarea className={inputClass} rows={3} value={remark} onChange={(e) => setRemark(e.target.value)} />
        </Field>
        <div className="mt-4 flex justify-end gap-2">
          <Button tone="secondary" onClick={() => setAction(null)}>{t.common.cancel}</Button>
          <Button tone={action === "reject" ? "danger" : action === "approve" ? "success" : "primary"} disabled={busy} onClick={decide}>
            {busy ? t.common.saving : action ? labels[action] : ""}
          </Button>
        </div>
      </Modal>
    </>
  );
}
