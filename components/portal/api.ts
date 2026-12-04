"use client";

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/**
 * JSON fetch for the portals. Throws ApiError with the server's message; on 401 sends the user
 * to the login page of the portal they are in.
 */
export async function api<T = Record<string, unknown>>(url: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(url, {
    method: init?.method ?? (init?.body ? "POST" : "GET"),
    headers: init?.body ? { "content-type": "application/json" } : undefined,
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({ ok: false, error: "Unexpected server response." }));
  if (res.status === 401 && typeof window !== "undefined") {
    const m = window.location.pathname.match(/^\/(en|hi)\/(admin|college)(\/|$)/);
    // A full navigation is intended here: the session is gone, so nothing on the page is worth keeping.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (m && !window.location.pathname.endsWith("/login")) window.location.href = `/${m[1]}/${m[2]}/login`;
  }
  if (!res.ok || json.ok === false) throw new ApiError(json.error ?? "Request failed.", res.status);
  return json as T;
}

export async function uploadFile(file: File, kind: "photo" | "signature" | "document"): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  form.append("kind", kind);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  const json = await res.json().catch(() => ({ ok: false, error: "Upload failed." }));
  if (!res.ok || !json.ok) throw new ApiError(json.error ?? "Upload failed.", res.status);
  return json.url as string;
}
