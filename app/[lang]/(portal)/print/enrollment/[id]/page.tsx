"use client";

import { useParams } from "next/navigation";
import { DocMessage, DocSheets, useDocument } from "@/components/documents/DocViewer";
import { EnrollmentForm } from "@/components/documents/EnrollmentForm";
import { usePortal } from "@/components/portal/PortalProvider";
import type { EnrollmentFormData } from "@/lib/document-types";

export default function PrintEnrollmentForm() {
  const { id } = useParams<{ id: string }>();
  const { t } = usePortal();
  const { data, error } = useDocument<EnrollmentFormData>(`/api/documents/enrollment/${id}`);
  if (error) return <DocMessage>{error}</DocMessage>;
  if (!data) return <DocMessage>{t.common.loading}</DocMessage>;
  return (
    <DocSheets printLabel={t.common.print} toolbar={`${t.apps.enrollmentForm} · ${data.enrollment_no}`}>
      <EnrollmentForm d={data} />
    </DocSheets>
  );
}
