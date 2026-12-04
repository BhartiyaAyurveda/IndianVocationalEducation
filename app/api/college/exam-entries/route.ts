import type { NextRequest } from "next/server";
import { dbFail, ok, unauthorized } from "@/lib/api";
import { getCollege } from "@/lib/auth";
import { db } from "@/lib/db";

/** The college's students who have roll numbers, with links to admit cards and published results. */
export async function GET(req: NextRequest) {
  const college = await getCollege(req);
  if (!college) return unauthorized();
  const { data, error } = await db
    .from("exam_entries")
    .select(
      "id, roll_no, year_no, result_published_at, exam_session_id, session:exam_sessions(course_slug, academic_session, exam_year_label), registration:student_registrations!inner(id, enrollment_no, candidate_name, college_id)",
    )
    .eq("registration.college_id", college.id)
    .order("roll_no");
  if (error) return dbFail("college entries", error);
  return ok({ entries: data });
}
