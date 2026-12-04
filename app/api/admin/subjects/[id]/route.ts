import type { NextRequest } from "next/server";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { subjectSchema } from "@/lib/validation";
import { SUBJECT_FIELDS } from "@/lib/fields";

export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/admin/subjects/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { data, error } = await parseBody(req, subjectSchema);
  if (error) return error;
  const { data: row, error: upErr } = await db
    .from("subjects")
    .update({ ...data, code: data.code.toUpperCase() })
    .eq("id", id)
    .select(SUBJECT_FIELDS)
    .maybeSingle();
  if (upErr?.code === "23505") return fail("This subject code already exists in the course.", 409);
  if (upErr) return dbFail("subject update", upErr);
  if (!row) return fail("Subject not found.", 404);
  return ok({ subject: row });
}

/** Refused once marks exist for the subject, so published results never lose a row. */
export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/subjects/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { error } = await db.from("subjects").delete().eq("id", id);
  if (error?.code === "23503") return fail("Marks have been entered for this subject, so it cannot be deleted.", 409);
  if (error) return dbFail("subject delete", error);
  return ok();
}
