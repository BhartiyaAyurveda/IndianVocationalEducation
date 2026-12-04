"use client";

import { useState } from "react";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { RegistrationForm } from "@/components/portal/RegistrationForm";
import { Alert, LinkButton, PageHeader } from "@/components/portal/ui";

export default function RegisterStudentPage() {
  const { t, to } = usePortal();
  const [done, setDone] = useState<{ id: string; enrollment_no: string } | null>(null);
  const [formKey, setFormKey] = useState(0);

  if (done)
    return (
      <>
        <PageHeader title={t.nav.register} />
        <Alert tone="success">{t.apps.submitted(done.enrollment_no)}</Alert>
        <Alert tone="info">{t.apps.selfDeclHint}</Alert>
        <div className="flex flex-wrap gap-2">
          <LinkButton href={to(`/print/enrollment/${done.id}`)} target="_blank">{t.apps.enrollmentForm} ↗</LinkButton>
          <LinkButton tone="secondary" href={to(`/college/applications/${done.id}`)}>{t.common.view}</LinkButton>
          <button type="button" className="text-sm font-semibold text-navy underline" onClick={() => { setDone(null); setFormKey((k) => k + 1); }}>
            + {t.nav.register}
          </button>
        </div>
      </>
    );

  return (
    <>
      <PageHeader title={t.nav.register} />
      <RegistrationForm
        key={formKey}
        submitLabel={t.apps.submit}
        onSubmit={async (data) => {
          const r = await api<{ registration: { id: string; enrollment_no: string } }>("/api/college/registrations", { body: data });
          setDone(r.registration);
          window.scrollTo({ top: 0 });
        }}
      />
    </>
  );
}
