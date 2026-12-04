"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePortal } from "./PortalProvider";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

type Tone = "primary" | "secondary" | "danger" | "success" | "ghost";
const tones: Record<Tone, string> = {
  primary: "bg-navy text-white hover:bg-navy-dark",
  secondary: "border border-slate-300 bg-white text-navy hover:bg-slate-50",
  danger: "bg-maroon text-white hover:bg-red-900",
  success: "bg-indgreen text-white hover:bg-green-800",
  ghost: "text-navy hover:bg-slate-100",
};
const btn = (tone: Tone, small?: boolean) =>
  cx(
    "inline-flex items-center justify-center gap-1.5 rounded-md font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    small ? "px-2.5 py-1 text-xs" : "px-4 py-2 text-sm",
    tones[tone],
  );

export function Button({
  tone = "primary",
  small,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; small?: boolean }) {
  return <button type="button" {...props} className={cx(btn(tone, small), className)} />;
}

export function LinkButton({ tone = "primary", small, className, ...props }: React.ComponentProps<typeof Link> & { tone?: Tone; small?: boolean }) {
  return <Link {...props} className={cx(btn(tone, small), className)} />;
}

export const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-ink shadow-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20 disabled:bg-slate-100";

export function Field({ label, hint, error, children, className }: { label: string; hint?: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cx("block", className)}>
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-medium text-maroon">{error}</span>}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx(inputClass, props.className)} />;
}

export function Select({ options, placeholder, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[]; placeholder?: string }) {
  return (
    <select {...props} className={cx(inputClass, props.className)}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Card({ title, actions, children, className }: { title?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cx("rounded-lg border border-slate-200 bg-white shadow-sm", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          {title && <h2 className="text-sm font-bold uppercase tracking-wide text-navy">{title}</h2>}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-serif text-2xl font-black text-navy">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Alert({ tone = "error", children }: { tone?: "error" | "success" | "info" | "warning"; children: React.ReactNode }) {
  if (!children) return null;
  const c = {
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-green-200 bg-green-50 text-green-800",
    info: "border-sky-200 bg-sky-50 text-sky-900",
    warning: "border-amber-200 bg-amber-50 text-amber-900",
  }[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("mb-4 rounded-md border px-4 py-3 text-sm", c)}>
      {children}
    </div>
  );
}

export function StatusBadge({ status }: { status: "pending" | "query" | "approved" | "rejected" }) {
  const { t } = usePortal();
  const c = {
    pending: "bg-amber-100 text-amber-800",
    query: "bg-sky-100 text-sky-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  }[status];
  return <span className={cx("inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold", c)}>{t.status[status]}</span>;
}

export function Pill({ tone, children }: { tone: "green" | "red" | "amber" | "slate"; children: React.ReactNode }) {
  const c = { green: "bg-green-100 text-green-800", red: "bg-red-100 text-red-800", amber: "bg-amber-100 text-amber-800", slate: "bg-slate-100 text-slate-700" }[tone];
  return <span className={cx("inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold", c)}>{children}</span>;
}

export function Table({ head, children, empty }: { head: React.ReactNode[]; children: React.ReactNode; empty?: boolean }) {
  const { t } = usePortal();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            {head.map((h, i) => (
              <th key={i} className="px-3 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {empty ? (
            <tr>
              <td colSpan={head.length} className="px-3 py-8 text-center text-slate-500">
                {t.common.none}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
}

export const td = "px-3 py-2.5 align-middle";

export function Modal({ open, title, onClose, children, wide }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className={cx("m-auto w-[calc(100%-2rem)] rounded-lg p-0 shadow-xl backdrop:bg-slate-900/50", wide ? "max-w-3xl" : "max-w-lg")}
    >
      <div className="flex items-center justify-between border-b border-slate-200 bg-navy px-5 py-3 text-white">
        <h2 className="font-semibold">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded px-2 text-xl leading-none hover:bg-white/10">
          ×
        </button>
      </div>
      <div className="max-h-[75vh] overflow-y-auto p-5">{open && children}</div>
    </dialog>
  );
}

export function Loading() {
  const { t } = usePortal();
  return <p className="py-10 text-center text-sm text-slate-500">{t.common.loading}</p>;
}

export function StatCard({ label, value, href, tone = "navy" }: { label: string; value: number | string; href?: string; tone?: "navy" | "maroon" | "saffron" | "green" }) {
  const border = { navy: "border-l-navy", maroon: "border-l-maroon", saffron: "border-l-saffron", green: "border-l-indgreen" }[tone];
  const body = (
    <div className={cx("rounded-lg border border-l-4 border-slate-200 bg-white p-4 shadow-sm transition-shadow", border, href && "hover:shadow-md")}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-serif text-3xl font-black text-navy">{value}</p>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

export function fmtDate(iso: string | null | undefined, lang: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
