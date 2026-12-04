import type { NextRequest } from "next/server";
import { dbFail, fail, ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadExamSession } from "@/lib/exams";
import { summarize } from "@/lib/grading";

/** Publishes every result in the session whose marks are complete; incomplete ones are left out and counted. */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]/publish">) {
  if (!(await getAdmin(req))) return unauthorized();
  const session = await loadExamSession((await ctx.params).id);
  if (!session) return fail("Exam session not found.", 404);

  const [{ data: entries, error }, { data: subjects }] = await Promise.all([
    db.from("exam_entries").select("id, marks(theory, practical, ca, subject_id)").eq("exam_session_id", session.id).is("result_published_at", null),
    db.from("subjects").select("id, theory_max, practical_max, ca_max").eq("course_slug", session.course_slug).eq("year_no", session.year_no),
  ]);
  if (error) return dbFail("publish list", error);

  const ready = (entries ?? []).filter((e) => {
    const byId = new Map(e.marks.map((m) => [m.subject_id, m]));
    return summarize((subjects ?? []).map((s) => ({ ...s, ...(byId.get(s.id) ?? { theory: null, practical: null, ca: null }) }))).complete;
  });
  if (ready.length) {
    const { error: upErr } = await db
      .from("exam_entries")
      .update({ result_published_at: new Date().toISOString() })
      .in("id", ready.map((e) => e.id));
    if (upErr) return dbFail("publish all", upErr);
  }
  return ok({ published: ready.length, incomplete: (entries?.length ?? 0) - ready.length });
}
