import type { NextRequest } from "next/server";
import { z } from "zod";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadExamSession, type ExamSession } from "@/lib/exams";
import { summarize } from "@/lib/grading";
import { nextRollNo } from "@/lib/numbers";

type Reg = { id: string; enrollment_no: string; candidate_name: string; father_name: string; academic_session: string; college: { name: string } | null };
const REG_FIELDS = "id, enrollment_no, candidate_name, father_name, academic_session, college:colleges(name)";

/**
 * Students who can be given a roll number in this session: approved, same course, no roll number
 * for this year yet. Year 1 needs the same academic session; later years need last year's roll number.
 */
async function eligible(session: ExamSession): Promise<Reg[]> {
  const { data: taken } = await db.from("exam_entries").select("registration_id").eq("year_no", session.year_no);
  const takenIds = new Set((taken ?? []).map((t) => t.registration_id));

  let regs: Reg[] = [];
  if (session.year_no === 1) {
    const { data } = await db
      .from("student_registrations")
      .select(REG_FIELDS)
      .eq("status", "approved")
      .eq("course_slug", session.course_slug)
      .eq("academic_session", session.academic_session)
      .order("enrollment_no");
    regs = (data ?? []) as unknown as Reg[];
  } else {
    const { data } = await db
      .from("exam_entries")
      .select(`registration:student_registrations!inner(${REG_FIELDS}, status, course_slug)`)
      .eq("year_no", session.year_no - 1)
      .eq("registration.course_slug", session.course_slug)
      .eq("registration.status", "approved");
    regs = (data ?? []).map((d) => d.registration as unknown as Reg).sort((a, b) => a.enrollment_no.localeCompare(b.enrollment_no));
  }
  return regs.filter((r) => !takenIds.has(r.id));
}

export async function GET(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]/candidates">) {
  if (!(await getAdmin(req))) return unauthorized();
  const session = await loadExamSession((await ctx.params).id);
  if (!session) return fail("Exam session not found.", 404);

  const [{ data: entries, error }, { data: subjects }, pending] = await Promise.all([
    db
      .from("exam_entries")
      .select(`id, roll_no, result_published_at, registration:student_registrations(${REG_FIELDS}), marks(theory, practical, ca, subject_id)`)
      .eq("exam_session_id", session.id)
      .order("roll_no"),
    db.from("subjects").select("id, theory_max, practical_max, ca_max").eq("course_slug", session.course_slug).eq("year_no", session.year_no),
    eligible(session),
  ]);
  if (error) return dbFail("session entries", error);

  const subs = subjects ?? [];
  const allotted = (entries ?? []).map(({ marks, ...e }) => {
    const byId = new Map(marks.map((m) => [m.subject_id, m]));
    const s = summarize(subs.map((sub) => ({ ...sub, ...(byId.get(sub.id) ?? { theory: null, practical: null, ca: null }) })));
    return { ...e, result: s.result, percent: s.percent, marks_entered: marks.length };
  });
  return ok({ allotted, eligible: pending, subject_count: subs.length });
}

/** Allots roll numbers (college initials + session + counter) to the chosen eligible students. */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/admin/exam-sessions/[id]/candidates">) {
  if (!(await getAdmin(req))) return unauthorized();
  const session = await loadExamSession((await ctx.params).id);
  if (!session) return fail("Exam session not found.", 404);
  const { data, error } = await parseBody(req, z.object({ registration_ids: z.array(z.string().uuid()).min(1).max(500) }));
  if (error) return error;

  const allowed = new Map((await eligible(session)).map((r) => [r.id, r]));
  let allotted = 0;
  for (const id of data.registration_ids) {
    const reg = allowed.get(id);
    if (!reg) continue;
    try {
      const roll_no = await nextRollNo(reg.college?.name ?? "", session.academic_session);
      const { error: insErr } = await db
        .from("exam_entries")
        .insert({ registration_id: id, exam_session_id: session.id, year_no: session.year_no, roll_no });
      if (insErr && insErr.code !== "23505") return dbFail("allot", insErr);
      if (!insErr) allotted += 1;
    } catch (e) {
      return dbFail("roll number", e as Error);
    }
  }
  return ok({ allotted, skipped: data.registration_ids.length - allotted });
}
