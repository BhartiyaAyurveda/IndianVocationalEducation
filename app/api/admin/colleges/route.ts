import bcrypt from "bcryptjs";
import type { NextRequest } from "next/server";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { COLLEGE_FIELDS } from "@/lib/fields";
import { newPassword } from "@/lib/password";
import { collegeSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const { data, error } = await db.from("colleges").select(COLLEGE_FIELDS).order("created_at", { ascending: false });
  if (error) return dbFail("colleges list", error);
  return ok({ colleges: data });
}

/** Creates a college with a login. The username is the centre code; the password is returned once. */
export async function POST(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const { data, error } = await parseBody(req, collegeSchema);
  if (error) return error;

  const username = data.center_code.toLowerCase();
  const password = newPassword();
  const { data: row, error: insErr } = await db
    .from("colleges")
    .insert({ ...data, center_code: data.center_code.toUpperCase(), username, password_hash: await bcrypt.hash(password, 10) })
    .select(COLLEGE_FIELDS)
    .single();
  if (insErr?.code === "23505") return fail("A college with this centre code already exists.", 409);
  if (insErr) return dbFail("college insert", insErr);
  return ok({ college: row, credentials: { username, password } });
}
