"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "./api";
import { usePortal } from "./PortalProvider";
import { Alert, Button, Field, Input } from "./ui";

export function LoginForm({ area }: { area: "admin" | "college" }) {
  const { t, to } = usePortal();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await api(`/api/${area}/login`, { body: { username: f.get("username"), password: f.get("password") } });
      router.replace(to(`/${area}`));
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy to-navy-dark px-4 py-10">
      <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="border-b-4 border-saffron bg-cream px-6 py-6 text-center">
          <Image src="/logos/logo.png" alt="Indian Technical Vocational and Training Education Council logo" width={72} height={72} className="mx-auto h-18 w-18" />
          <p className="mt-3 font-serif text-lg font-black text-navy">{t.common.council}</p>
          <p className="text-sm font-semibold text-maroon">{area === "admin" ? t.common.adminPortal : t.common.collegePortal}</p>
        </div>
        <form onSubmit={submit} className="space-y-4 px-6 py-6">
          <h1 className="text-base font-bold text-navy">{area === "admin" ? t.login.adminTitle : t.login.collegeTitle}</h1>
          <Alert>{error}</Alert>
          <Field label={t.common.username}>
            <Input name="username" required autoComplete="username" autoCapitalize="none" />
          </Field>
          <Field label={t.common.password}>
            <Input name="password" type="password" required autoComplete="current-password" />
          </Field>
          {area === "college" && <p className="text-xs text-slate-500">{t.login.collegeHint}</p>}
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? t.common.signingIn : t.common.signIn}
          </Button>
          <Link href={to("/")} className="block text-center text-xs text-slate-500 hover:underline">
            {t.common.website}
          </Link>
        </form>
      </div>
    </div>
  );
}
