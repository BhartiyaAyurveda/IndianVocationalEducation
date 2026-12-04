import type { NextRequest } from "next/server";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { examSessionSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const { data, error } = await db
    .from("exam_sessions")
    .select("id, course_slug, year_no, academic_session, session_label, exam_year_label, created_at, entries:exam_entries(count)")
    .order("academic_session", { ascending: false })
    .order("course_slug")
    .order("year_no");
  if (error) return dbFail("exam sessions", error);
  return ok({
    sessions: data.map(({ entries, ...s }) => ({ ...s, entry_count: (entries as unknown as { count: number }[])[0]?.count ?? 0 })),
  });
}

export async function POST(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const { data, error } = await parseBody(req, examSessionSchema);
  if (error) return error;
  const { data: row, error: insErr } = await db.from("exam_sessions").insert(data).select("id").single();
  if (insErr?.code === "23505") return fail("An exam session for this course, year and academic session already exists.", 409);
  if (insErr) return dbFail("exam session insert", insErr);
  return ok({ session: row });
}
