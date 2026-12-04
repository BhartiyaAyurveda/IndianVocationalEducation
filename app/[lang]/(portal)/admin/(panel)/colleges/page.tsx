"use client";

import { useEffect, useState } from "react";
import { api } from "@/components/portal/api";
import { usePortal } from "@/components/portal/PortalProvider";
import { INDIAN_STATES } from "@/lib/states";
import { Alert, Button, Card, Field, Input, Loading, Modal, PageHeader, Pill, Select, Table, td } from "@/components/portal/ui";

type College = {
  id: string; name: string; center_code: string; address: string; district: string; state: string; pincode: string;
  principal_name: string; phone: string; email: string; username: string; is_active: boolean;
};
type Form = Omit<College, "id" | "username" | "is_active">;
const EMPTY: Form = { name: "", center_code: "", address: "", district: "", state: "", pincode: "", principal_name: "", phone: "", email: "" };

export default function CollegesPage() {
  const { t } = usePortal();
  const [list, setList] = useState<College[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<College | "new" | null>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [creds, setCreds] = useState<{ username: string; password: string } | null>(null);

  const load = () => api<{ colleges: College[] }>("/api/admin/colleges").then((r) => setList(r.colleges)).catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  function open(c: College | "new") {
    setEditing(c);
    setFormError("");
    setForm(c === "new" ? EMPTY : { ...c });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setFormError("");
    try {
      if (editing === "new") {
        const r = await api<{ credentials: { username: string; password: string } }>("/api/admin/colleges", { body: form });
        setCreds(r.credentials);
      } else if (editing) {
        const college = Object.fromEntries(Object.entries(form).filter(([k]) => k !== "center_code"));
        await api(`/api/admin/colleges/${editing.id}`, { method: "PATCH", body: { action: "update", college } });
      }
      setEditing(null);
      load();
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function patch(c: College, body: object) {
    setError("");
    try {
      const r = await api<{ credentials?: { username: string; password: string } }>(`/api/admin/colleges/${c.id}`, { method: "PATCH", body });
      if (r.credentials) setCreds(r.credentials);
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const input = (k: keyof Form, props?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <Input value={form[k]} onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))} {...props} />
  );

  return (
    <>
      <PageHeader title={t.nav.colleges} actions={<Button onClick={() => open("new")}>+ {t.colleges.add}</Button>} />
      <Alert>{error}</Alert>
      <Card>
        {!list ? (
          <Loading />
        ) : (
          <Table head={[t.fields.centerCode, t.colleges.name, t.fields.district, t.fields.principal, t.colleges.login, t.common.status, t.common.actions]} empty={list.length === 0}>
            {list.map((c) => (
              <tr key={c.id}>
                <td className={`${td} font-mono text-xs font-semibold`}>{c.center_code}</td>
                <td className={`${td} font-medium`}>{c.name}</td>
                <td className={td}>{[c.district, c.state].filter(Boolean).join(", ")}</td>
                <td className={td}>{c.principal_name}<span className="block text-xs text-slate-500">{c.phone}</span></td>
                <td className={`${td} font-mono text-xs`}>{c.username}</td>
                <td className={td}>{c.is_active ? <Pill tone="green">{t.colleges.active}</Pill> : <Pill tone="red">{t.colleges.disabled}</Pill>}</td>
                <td className={td}>
                  <div className="flex flex-wrap gap-1.5">
                    <Button small tone="secondary" onClick={() => open(c)}>{t.common.edit}</Button>
                    <Button small tone="secondary" onClick={() => confirm(`${t.colleges.resetPassword}: ${c.name}?`) && patch(c, { action: "reset_password" })}>{t.colleges.resetPassword}</Button>
                    <Button small tone={c.is_active ? "danger" : "success"} onClick={() => patch(c, { action: "set_active", is_active: !c.is_active })}>
                      {c.is_active ? t.colleges.disable : t.colleges.enable}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!editing} wide title={editing === "new" ? t.colleges.add : t.colleges.edit} onClose={() => setEditing(null)}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Field label={t.colleges.name} className="sm:col-span-2">{input("name", { required: true })}</Field>
          <Field label={t.fields.centerCode} hint={t.colleges.codeHelp}>{input("center_code", { required: true, disabled: editing !== "new", className: "uppercase" })}</Field>
          <Field label={t.fields.principal}>{input("principal_name")}</Field>
          <Field label={t.fields.phone}>{input("phone", { inputMode: "numeric", maxLength: 10 })}</Field>
          <Field label={t.fields.email}>{input("email", { type: "email" })}</Field>
          <Field label={t.fields.address} className="sm:col-span-2">{input("address")}</Field>
          <Field label={t.fields.district}>{input("district")}</Field>
          <Field label={t.fields.state}>
            <Select value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} placeholder="—" options={INDIAN_STATES.map((s) => ({ value: s, label: s }))} />
          </Field>
          <Field label={t.fields.pincode}>{input("pincode", { inputMode: "numeric", maxLength: 6 })}</Field>
          <div className="sm:col-span-2">
            <Alert>{formError}</Alert>
            <div className="flex justify-end gap-2">
              <Button tone="secondary" onClick={() => setEditing(null)}>{t.common.cancel}</Button>
              <Button type="submit" disabled={busy}>{busy ? t.common.saving : t.common.save}</Button>
            </div>
          </div>
        </form>
      </Modal>

      <Modal open={!!creds} title={t.colleges.credentialsTitle} onClose={() => setCreds(null)}>
        <p className="mb-3 text-sm text-slate-600">{t.colleges.credentialsText}</p>
        <dl className="rounded-md border border-saffron/40 bg-cream p-4 font-mono text-sm">
          <div><dt className="inline text-slate-500">{t.common.username}: </dt><dd className="inline font-bold">{creds?.username}</dd></div>
          <div className="mt-1"><dt className="inline text-slate-500">{t.common.password}: </dt><dd className="inline font-bold">{creds?.password}</dd></div>
        </dl>
        <div className="mt-4 flex justify-end">
          <Button onClick={() => setCreds(null)}>{t.common.close}</Button>
        </div>
      </Modal>
    </>
  );
}
