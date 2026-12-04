import type { NextRequest } from "next/server";
import { dbFail, fail, ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadExamSession, sessionSubjects } from "@/lib/exams";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const session = await loadExamSession((await ctx.params).id);
  if (!session) return fail("Exam session not found.", 404);
  return ok({ session, subjects: await sessionSubjects(session) });
}

/** Only while no roll numbers are allotted in it. */
export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { error } = await db.from("exam_sessions").delete().eq("id", id);
  if (error?.code === "23503") return fail("Roll numbers are allotted in this session, so it cannot be deleted.", 409);
  if (error) return dbFail("exam session delete", error);
  return ok();
}
