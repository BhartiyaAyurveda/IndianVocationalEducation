"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { RegistrationForm } from "@/components/portal/RegistrationForm";
import { RegistrationView } from "@/components/portal/RegistrationView";
import type { RegistrationDetail } from "@/components/portal/types";
import { Alert, Button, LinkButton, Loading, PageHeader } from "@/components/portal/ui";

export default function CollegeApplicationPage() {
  const { id } = useParams<{ id: string }>();
  const { t, to } = usePortal();
  const [r, setR] = useState<RegistrationDetail | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = useCallback(() => {
    api<{ registration: RegistrationDetail }>(`/api/college/registrations/${id}`)
      .then((x) => setR(x.registration))
      .catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  if (error) return <Alert>{error}</Alert>;
  if (!r) return <Loading />;
  const editable = r.status === "pending" || r.status === "query";

  return (
    <>
      <PageHeader
        title={r.candidate_name.toUpperCase()}
        subtitle={<span className="font-mono">{r.enrollment_no}</span>}
        actions={
          <>
            <LinkButton tone="secondary" href={to("/college/applications")}>{t.common.back}</LinkButton>
            {editable && !editing && <Button onClick={() => setEditing(true)}>{t.apps.editForm}</Button>}
          </>
        }
      />
      {saved && <Alert tone="success">{t.common.saved}</Alert>}
      {r.status === "query" && (
        <Alert tone="warning">
          <strong>{t.apps.queryBanner}</strong>
          {r.admin_remark && <span className="mt-1 block">“{r.admin_remark}”</span>}
        </Alert>
      )}
      {r.status === "rejected" && (
        <Alert>
          <strong>{t.apps.rejectedBanner}</strong>
          {r.admin_remark && <span className="mt-1 block">“{r.admin_remark}”</span>}
        </Alert>
      )}
      {editing ? (
        <>
          <RegistrationForm
            initial={r}
            sessionLocked
            submitLabel={t.apps.update}
            onSubmit={async (data) => {
              await api(`/api/college/registrations/${id}`, { method: "PUT", body: data });
              setEditing(false);
              setSaved(true);
              load();
              window.scrollTo({ top: 0 });
            }}
          />
          <Button tone="ghost" className="mt-3" onClick={() => setEditing(false)}>{t.common.cancel}</Button>
        </>
      ) : (
        <RegistrationView r={r} />
      )}
    </>
  );
}
