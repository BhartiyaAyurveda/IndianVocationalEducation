import { db } from "./db";
import { SUBJECT_FIELDS } from "./fields";

export type ExamSession = {
  id: string;
  course_slug: string;
  year_no: number;
  academic_session: string;
  session_label: string;
  exam_year_label: string;
};

export async function loadExamSession(id: string): Promise<ExamSession | null> {
  const { data } = await db
    .from("exam_sessions")
    .select("id, course_slug, year_no, academic_session, session_label, exam_year_label")
    .eq("id", id)
    .maybeSingle();
  return data;
}

/** Subjects of the session's course and year, each with its datesheet slot (if set). */
export async function sessionSubjects(session: ExamSession) {
  const [{ data: subjects }, { data: slots }] = await Promise.all([
    db
      .from("subjects")
      .select(SUBJECT_FIELDS)
      .eq("course_slug", session.course_slug)
      .eq("year_no", session.year_no)
      .order("sort_order")
      .order("code"),
    db.from("datesheet_entries").select("subject_id, exam_date, shift").eq("exam_session_id", session.id),
  ]);
  const bySubject = new Map((slots ?? []).map((s) => [s.subject_id, s]));
  return (subjects ?? []).map((s) => ({
    ...s,
    exam_date: bySubject.get(s.id)?.exam_date ?? null,
    shift: bySubject.get(s.id)?.shift ?? null,
  }));
}
