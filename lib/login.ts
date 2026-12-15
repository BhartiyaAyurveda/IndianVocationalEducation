import bcrypt from "bcryptjs";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimited } from "./api";
import { db } from "./db";
import { cookieOptions, signSession, type Role } from "./session-token";

const loginSchema = z.object({ username: z.string().trim().min(1).max(60), password: z.string().min(1).max(200) });

// Compared against when the username is unknown, so both cases take the same time.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

/** Shared login handler for both portals. */
export async function login(req: NextRequest, role: Role) {
  if (rateLimited(req, `login-${role}`, 10)) return fail("Too many attempts. Try again in a few minutes.", 429);
  const { data, error } = await parseBody(req, loginSchema);
  if (error) return error;

  const table = role === "admin" ? "admins" : "colleges";
  const { data: row } = await db
    .from(table)
    .select(role === "admin" ? "id, name, username, password_hash, is_active" : "id, name, password_hash, is_active")
    .eq("username", data.username.toLowerCase())
    .maybeSingle<{ id: string; name: string; username?: string; password_hash: string; is_active: boolean }>();

  const valid = await bcrypt.compare(data.password, row?.password_hash ?? DUMMY_HASH);
  if (!row || !valid) return fail("Wrong username or password.", 401);
  if (!row.is_active) return fail("This account is disabled. Contact the Indian Technical Vocational and Training Education Council office.", 403);

  const token = await signSession({ sub: row.id, role, name: row.name || row.username || "" });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(role === "admin" ? "ivec_admin" : "ivec_college", token, cookieOptions);
  return res;
}

export function logout(cookie: string) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(cookie, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
