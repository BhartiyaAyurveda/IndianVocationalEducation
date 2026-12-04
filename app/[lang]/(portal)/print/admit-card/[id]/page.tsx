"use client";

import { useParams } from "next/navigation";
import { AdmitCard } from "@/components/documents/AdmitCard";
import { DocMessage, DocSheets, useDocument } from "@/components/documents/DocViewer";
import { usePortal } from "@/components/portal/PortalProvider";
import type { AdmitCardData } from "@/lib/document-types";

export default function PrintAdmitCard() {
  const { id } = useParams<{ id: string }>();
  const { t } = usePortal();
  const { data, error } = useDocument<AdmitCardData>(`/api/documents/admit-card/${id}`);
  if (error) return <DocMessage>{error}</DocMessage>;
  if (!data) return <DocMessage>{t.common.loading}</DocMessage>;
  return (
    <DocSheets printLabel={t.common.print} toolbar={`${t.exams.admitCard} · ${data.roll_no}`}>
      <AdmitCard d={data} />
    </DocSheets>
  );
}
