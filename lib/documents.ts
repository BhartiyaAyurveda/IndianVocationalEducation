// Gathers what each document prints. Every function returns { data, collegeId } or { error }.
import { durationLabel, getCourse } from "@/data/courses";
import { db } from "./db";
import type { AdmitCardData, DocStudent, EnrollmentFormData, MarksheetData } from "./document-types";
import { sessionSubjects, type ExamSession } from "./exams";
import { gradeFor, subjectTotal, summarize } from "./grading";
import { REGISTRATION_FIELDS } from "./registrations";

type Result<T> = { data: T; collegeId: string } | { error: string };

const COLLEGE = "college:colleges(name, center_code, address, district, state, pincode)";

export function courseLabel(slug: string): string {
  const c = getCourse(slug);
  return c ? `${c.name.en.toUpperCase()} (${c.abbr})` : slug.toUpperCase();
}

type RegRow = Record<string, unknown> & {
  college_id: string;
  course_slug: string;
  status: EnrollmentFormData["status"];
  college: DocStudent["college"];
};

function student(r: RegRow): DocStudent {
  return {
    enrollment_no: r.enrollment_no as string,
    candidate_name: r.candidate_name as string,
    father_name: r.father_name as string,
    mother_name: r.mother_name as string,
    dob: r.dob as string,
    photo_url: r.photo_url as string,
    signature_url: r.signature_url as string,
    course_label: courseLabel(r.course_slug),
    academic_session: r.academic_session as string,
    college: r.college,
  };
}

export async function enrollmentFormData(regId: string): Promise<Result<EnrollmentFormData>> {
  const { data } = await db.from("student_registrations").select(`${REGISTRATION_FIELDS}, ${COLLEGE}`).eq("id", regId).maybeSingle();
  if (!data) return { error: "Registration not found." };
  const r = data as unknown as RegRow;
  return {
    collegeId: r.college_id,
    data: {
      ...student(r),
      status: r.status,
      course_duration: durationLabel(getCourse(r.course_slug) ?? { years: 1 }, "en").toUpperCase(),
      gender: r.gender as string,
      category: r.category as string,
      aadhaar_no: r.aadhaar_no as string,
      mobile: r.mobile as string,
      email: r.email as string,
      address: r.address as string,
      district: r.district as string,
      state: r.state as string,
      pincode: r.pincode as string,
      education: r.education as EnrollmentFormData["education"],
      created_at: r.created_at as string,
    },
  };
}

async function loadEntry(entryId: string) {
  const { data } = await db
    .from("exam_entries")
    .select(
      `id, roll_no, year_no, result_published_at,
       session:exam_sessions(id, course_slug, year_no, academic_session, session_label, exam_year_label),
       registration:student_registrations(${REGISTRATION_FIELDS}, ${COLLEGE})`,
    )
    .eq("id", entryId)
    .maybeSingle();
  if (!data) return null;
  return {
    id: data.id as string,
    roll_no: data.roll_no as string,
    year_no: data.year_no as number,
    published_at: data.result_published_at as string | null,
    session: data.session as unknown as ExamSession,
    reg: data.registration as unknown as RegRow,
  };
}

export async function admitCardData(entryId: string): Promise<Result<AdmitCardData>> {
  const e = await loadEntry(entryId);
  if (!e) return { error: "Roll number not found." };
  if (e.reg.status !== "approved") return { error: "The registration is not approved." };
  const subjects = await sessionSubjects(e.session);
  if (!subjects.length) return { error: "Subjects are not set for this course year yet." };
  if (subjects.some((s) => !s.exam_date)) return { error: "The datesheet for this exam is not complete yet." };
  return {
    collegeId: e.reg.college_id,
    data: {
      ...student(e.reg),
      academic_session: e.session.academic_session,
      entry_id: e.id,
      roll_no: e.roll_no,
      year_no: e.year_no,
      exam_year_label: e.session.exam_year_label,
      subjects: subjects.map((s) => ({ code: s.code, name: s.name, exam_date: s.exam_date!, shift: s.shift! })),
    },
  };
}

export async function marksheetData(entryId: string): Promise<Result<MarksheetData>> {
  const e = await loadEntry(entryId);
  if (!e) return { error: "Roll number not found." };
  const [subjects, { data: marks }] = await Promise.all([
    sessionSubjects(e.session),
    db.from("marks").select("subject_id, theory, practical, ca").eq("exam_entry_id", e.id),
  ]);
  const byId = new Map((marks ?? []).map((m) => [m.subject_id, m]));
  const rows = subjects.map((s) => {
    const m = byId.get(s.id) ?? { theory: null, practical: null, ca: null };
    const withMarks = { ...s, theory: m.theory, practical: m.practical, ca: m.ca };
    const total = subjectTotal(withMarks);
    return {
      subject_id: s.id,
      code: s.code,
      name: s.name,
      theory_max: s.theory_max,
      practical_max: s.practical_max,
      ca_max: s.ca_max,
      theory: m.theory,
      practical: m.practical,
      ca: m.ca,
      total,
      grade: total === null ? null : gradeFor(total),
    };
  });
  const sum = summarize(rows);
  return {
    collegeId: e.reg.college_id,
    data: {
      ...student(e.reg),
      academic_session: e.session.academic_session,
      entry_id: e.id,
      roll_no: e.roll_no,
      year_no: e.year_no,
      session_label: e.session.session_label,
      exam_year_label: e.session.exam_year_label,
      subjects: rows,
      obtained: sum.obtained,
      max: sum.max,
      percent: sum.percent,
      result: sum.result,
      published_at: e.published_at,
    },
  };
}

/** Public result lookup: the exam entry with this roll number, if the date of birth matches an approved student. */
export async function findEntryByRoll(rollNo: string, dob: string): Promise<string | null> {
  const { data } = await db
    .from("exam_entries")
    .select("id, registration:student_registrations!inner(dob, status)")
    .eq("roll_no", rollNo)
    .eq("registration.dob", dob)
    .eq("registration.status", "approved")
    .maybeSingle();
  return data?.id ?? null;
}

/** Public lookup: the student's exam entry for that year, matched on enrollment number + date of birth. */
export async function findStudentEntry(enrollmentNo: string, dob: string, yearNo: number): Promise<string | null> {
  const { data: reg } = await db
    .from("student_registrations")
    .select("id")
    .eq("enrollment_no", enrollmentNo)
    .eq("dob", dob)
    .eq("status", "approved")
    .maybeSingle();
  if (!reg) return null;
  const { data: entry } = await db.from("exam_entries").select("id").eq("registration_id", reg.id).eq("year_no", yearNo).maybeSingle();
  return entry?.id ?? null;
}
