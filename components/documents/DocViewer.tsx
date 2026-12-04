"use client";

import { useEffect, useState } from "react";

/** Toolbar (hidden on paper) + the sheets. Wrap documents in this so only they get printed. */
export function DocSheets({ children, toolbar, printLabel }: { children: React.ReactNode; toolbar?: React.ReactNode; printLabel: string }) {
  return (
    <div className="min-h-screen bg-slate-200 py-6 print:bg-white print:py-0">
      <div className="mx-auto mb-4 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-3 px-2 print:hidden">
        <div className="text-sm text-slate-700">{toolbar}</div>
        <button type="button" onClick={() => window.print()} className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white shadow hover:bg-navy-dark">
          🖨 {printLabel}
        </button>
      </div>
      <div className="doc-print-root space-y-6 overflow-x-auto print:space-y-0">{children}</div>
    </div>
  );
}

/** Loads a document from an API route and renders it. */
export function useDocument<T>(url: string) {
  const [state, setState] = useState<{ data?: T; error?: string }>({});
  useEffect(() => {
    fetch(url, { cache: "no-store" })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok || !j.ok) throw new Error(j.error ?? "Could not load the document.");
        setState({ data: (j.document ?? j.documents) as T });
      })
      .catch((e) => setState({ error: e.message }));
  }, [url]);
  return state;
}

export function DocMessage({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto mt-20 max-w-md rounded-md border border-slate-200 bg-white p-6 text-center text-sm text-slate-700 shadow">{children}</p>;
}
