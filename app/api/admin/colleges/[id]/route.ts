import bcrypt from "bcryptjs";
import type { NextRequest } from "next/server";
import { z } from "zod";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { newPassword } from "@/lib/password";
import { collegeSchema } from "@/lib/validation";
import { COLLEGE_FIELDS } from "@/lib/fields";

const patchSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("update"), college: collegeSchema.omit({ center_code: true }) }),
  z.object({ action: z.literal("set_active"), is_active: z.boolean() }),
  z.object({ action: z.literal("reset_password") }),
]);

/** Edit details, enable/disable the login, or issue a new password. The centre code never changes, since numbers are built from it. */
export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/admin/colleges/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { data, error } = await parseBody(req, patchSchema);
  if (error) return error;

  let update: Record<string, unknown>;
  let password: string | undefined;
  if (data.action === "update") update = data.college;
  else if (data.action === "set_active") update = { is_active: data.is_active };
  else {
    password = newPassword();
    update = { password_hash: await bcrypt.hash(password, 10) };
  }

  const { data: row, error: upErr } = await db.from("colleges").update(update).eq("id", id).select(COLLEGE_FIELDS).maybeSingle();
  if (upErr) return dbFail("college update", upErr);
  if (!row) return fail("College not found.", 404);
  return ok({ college: row, ...(password ? { credentials: { username: row.username, password } } : {}) });
}
