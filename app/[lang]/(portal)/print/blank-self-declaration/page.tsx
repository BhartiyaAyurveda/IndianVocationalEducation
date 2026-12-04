"use client";

import { BlankSelfDeclaration } from "@/components/documents/BlankForms";
import { DocSheets } from "@/components/documents/DocViewer";
import { usePortal } from "@/components/portal/PortalProvider";

export default function Page() {
  const { t } = usePortal();
  return (
    <DocSheets printLabel={t.common.print} toolbar={<a href="/forms/ivec-self-declaration-form.pdf" download className="font-semibold text-navy underline">PDF</a>}>
      <BlankSelfDeclaration />
    </DocSheets>
  );
}
