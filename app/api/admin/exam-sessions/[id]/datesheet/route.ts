import type { NextRequest } from "next/server";
import { z } from "zod";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadExamSession, sessionSubjects } from "@/lib/exams";

const schema = z.object({
  rows: z
    .array(
      z.object({
        subject_id: z.string().uuid(),
        exam_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date required"),
        shift: z.string().trim().min(2, "shift required").max(60),
      }),
    )
    .max(40),
});

/** Saves the whole datesheet of a session at once (rows left out are cleared). */
export async function PUT(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]/datesheet">) {
  if (!(await getAdmin(req))) return unauthorized();
  const session = await loadExamSession((await ctx.params).id);
  if (!session) return fail("Exam session not found.", 404);
  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const valid = new Set((await sessionSubjects(session)).map((s) => s.id));
  if (data.rows.some((r) => !valid.has(r.subject_id))) return fail("A subject does not belong to this course year.");

  const { error: delErr } = await db.from("datesheet_entries").delete().eq("exam_session_id", session.id);
  if (delErr) return dbFail("datesheet clear", delErr);
  if (data.rows.length) {
    const { error: insErr } = await db
      .from("datesheet_entries")
      .insert(data.rows.map((r) => ({ ...r, exam_session_id: session.id })));
    if (insErr) return dbFail("datesheet insert", insErr);
  }
  return ok();
}
