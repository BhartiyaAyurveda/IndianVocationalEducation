import type { NextRequest } from "next/server";
import { db } from "./db";
import { ADMIN_COOKIE, COLLEGE_COOKIE, readSession } from "./session-token";

export type AdminUser = { id: string; username: string; name: string };
export type CollegeUser = { id: string; name: string; center_code: string };

/** The signed-in admin, re-checked against the database so a deactivated account stops working at once. */
export async function getAdmin(req: NextRequest): Promise<AdminUser | null> {
  const s = await readSession(req.cookies.get(ADMIN_COOKIE)?.value, "admin");
  if (!s) return null;
  const { data } = await db.from("admins").select("id, username, name, is_active").eq("id", s.sub).maybeSingle();
  return data?.is_active ? { id: data.id, username: data.username, name: data.name } : null;
}

/** The signed-in college, re-checked against the database. */
export async function getCollege(req: NextRequest): Promise<CollegeUser | null> {
  const s = await readSession(req.cookies.get(COLLEGE_COOKIE)?.value, "college");
  if (!s) return null;
  const { data } = await db.from("colleges").select("id, name, center_code, is_active").eq("id", s.sub).maybeSingle();
  return data?.is_active ? { id: data.id, name: data.name, center_code: data.center_code } : null;
}
