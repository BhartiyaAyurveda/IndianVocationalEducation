"use client";

import { createContext, use } from "react";
import type { Locale } from "@/i18n/config";
import { portalDictionaries, type PortalDict } from "@/i18n/portal";

const Ctx = createContext<{ lang: Locale; t: PortalDict } | null>(null);

export function PortalProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return <Ctx value={{ lang, t: portalDictionaries[lang] }}>{children}</Ctx>;
}

/** Current language, its portal text, and a helper that prefixes paths with the language. */
export function usePortal() {
  const v = use(Ctx);
  if (!v) throw new Error("usePortal outside PortalProvider");
  return { ...v, to: (path: string) => `/${v.lang}${path}` };
}
