"use client";

import { useParams } from "next/navigation";
import { AdmitCard } from "@/components/documents/AdmitCard";
import { DocMessage, DocSheets, useDocument } from "@/components/documents/DocViewer";
import { usePortal } from "@/components/portal/PortalProvider";
import type { AdmitCardData } from "@/lib/document-types";

export default function PrintAllAdmitCards() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { t } = usePortal();
  const { data, error } = useDocument<AdmitCardData[]>(`/api/documents/admit-cards/${sessionId}`);
  if (error) return <DocMessage>{error}</DocMessage>;
  if (!data) return <DocMessage>{t.common.loading}</DocMessage>;
  return (
    <DocSheets printLabel={t.common.print} toolbar={`${t.docs.admitCards}: ${data.length}`}>
      {data.map((d) => (
        <AdmitCard key={d.entry_id} d={d} />
      ))}
    </DocSheets>
  );
}
