import type { NextRequest } from "next/server";
import { dbFail, fail, ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

/** Takes a roll number back — only while no marks are entered. (Its number is not reused.) */
export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/exam-entries/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { count } = await db.from("marks").select("subject_id", { count: "exact", head: true }).eq("exam_entry_id", id);
  if (count) return fail("Marks are already entered for this roll number, so it cannot be withdrawn.", 409);
  const { error } = await db.from("exam_entries").delete().eq("id", id);
  if (error) return dbFail("unallot", error);
  return ok();
}
