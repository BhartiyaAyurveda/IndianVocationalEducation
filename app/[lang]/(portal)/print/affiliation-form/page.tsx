"use client";

import { AffiliationForm } from "@/components/documents/AffiliationForm";
import { DocSheets } from "@/components/documents/DocViewer";
import { usePortal } from "@/components/portal/PortalProvider";

export default function AffiliationFormPage() {
  const { t } = usePortal();
  return (
    <DocSheets printLabel={t.common.print} toolbar={<a href="/forms/ivec-affiliation-application-form.pdf" download className="font-semibold text-navy underline">PDF</a>}>
      <AffiliationForm />
    </DocSheets>
  );
}
