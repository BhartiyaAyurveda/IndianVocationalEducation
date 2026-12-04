"use client";

import { useParams } from "next/navigation";
import { DocMessage, DocSheets, useDocument } from "@/components/documents/DocViewer";
import { Marksheet } from "@/components/documents/Marksheet";
import { usePortal } from "@/components/portal/PortalProvider";
import type { MarksheetData } from "@/lib/document-types";

export default function PrintMarksheet() {
  const { id } = useParams<{ id: string }>();
  const { t } = usePortal();
  const { data, error } = useDocument<MarksheetData>(`/api/documents/marksheet/${id}`);
  if (error) return <DocMessage>{error}</DocMessage>;
  if (!data) return <DocMessage>{t.common.loading}</DocMessage>;
  return (
    <DocSheets printLabel={t.common.print} toolbar={`${t.exams.marksheet} · ${data.roll_no}${data.published_at ? "" : ` · ${t.exams.notPublished}`}`}>
      <Marksheet d={data} />
    </DocSheets>
  );
}
