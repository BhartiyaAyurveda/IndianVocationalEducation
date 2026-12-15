"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_COOKIE } from "@/i18n/config";
import type { PortalDict } from "@/i18n/portal";
import { api } from "./api";
import { usePortal } from "./PortalProvider";

type Area = "admin" | "college";
const NAV: Record<Area, { path: string; key: keyof PortalDict["nav"] }[]> = {
  admin: [
    { path: "", key: "dashboard" },
    { path: "/applications", key: "applications" },
    { path: "/colleges", key: "colleges" },
    { path: "/subjects", key: "subjects" },
    { path: "/exams", key: "exams" },
  ],
  college: [
    { path: "", key: "dashboard" },
    { path: "/register", key: "register" },
    { path: "/applications", key: "myApplications" },
    { path: "/exam-documents", key: "examDocs" },
  ],
};

/** Header + navigation of the admin and college portals (hidden when printing). */
export function PortalShell({ area, children }: { area: Area; children: React.ReactNode }) {
  const { lang, t, to } = usePortal();
  const pathname = usePathname();
  const router = useRouter();
  const [who, setWho] = useState<{ name: string; code?: string } | null>(null);

  useEffect(() => {
    api<{ admin?: { name: string; username: string }; college?: { name: string; center_code: string } }>(`/api/${area}/me`)
      .then((r) => setWho(r.admin ? { name: r.admin.name || r.admin.username } : { name: r.college!.name, code: r.college!.center_code }))
      .catch(() => {});
  }, [area]);

  const base = to(`/${area}`);
  const other = lang === "en" ? "hi" : "en";
  const switchTo = pathname.replace(/^\/(en|hi)/, `/${other}`);

  async function signOut() {
    await fetch(`/api/${area}/logout`, { method: "POST" });
    router.replace(`${base}/login`);
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-40 border-b-4 border-saffron bg-navy text-white shadow-md print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <Link href={base} className="flex items-center gap-3">
            <Image src="/logos/logo.png" alt="Indian Technical Vocational and Training Education Council logo" width={44} height={44} className="h-10 w-10 sm:h-11 sm:w-11" />
            <div className="leading-tight">
              <p className="text-xs font-black uppercase tracking-wide sm:text-sm">{t.common.council}</p>
              <p className="text-[11px] text-saffron sm:text-xs">{area === "admin" ? t.common.adminPortal : t.common.collegePortal}</p>
            </div>
          </Link>
          <div className="flex items-center gap-2 text-sm sm:gap-3">
            {who && (
              <span className="hidden max-w-md rounded bg-white/10 px-3 py-1 text-right text-xs leading-tight md:block" title={who.name}>
                <span className="block font-semibold">{who.name}</span>
                {who.code && <span className="block text-[11px] text-white/70">{who.code}</span>}
              </span>
            )}
            <Link
              href={switchTo}
              onClick={() => (document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`)}
              lang={other}
              className="rounded px-2 py-1 text-xs font-semibold hover:bg-white/10"
            >
              {other === "hi" ? "हिंदी" : "English"}
            </Link>
            <button type="button" onClick={signOut} className="rounded bg-maroon px-3 py-1.5 text-xs font-semibold hover:bg-red-900">
              {t.common.signOut}
            </button>
          </div>
        </div>
        <nav className="bg-navy-dark" aria-label={area === "admin" ? t.common.adminPortal : t.common.collegePortal}>
          <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
            {NAV[area].map((n) => {
              const target = base + n.path;
              const active = n.path === "" ? pathname === base : pathname.startsWith(target);
              return (
                <li key={n.key}>
                  <Link
                    href={target}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium ${
                      active ? "border-saffron text-white" : "border-transparent text-white/75 hover:text-white"
                    }`}
                  >
                    {t.nav[n.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 print:max-w-none print:p-0">{children}</main>
    </div>
  );
}
