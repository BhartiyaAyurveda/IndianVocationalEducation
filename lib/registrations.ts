import { db } from "./db";

export const REGISTRATION_FIELDS =
  "id, college_id, course_slug, academic_session, enrollment_no, status, admin_remark, candidate_name, father_name, mother_name, dob, gender, category, aadhaar_no, mobile, email, address, district, state, pincode, education, photo_url, signature_url, aadhaar_url, marksheet_10th_url, marksheet_12th_url, self_declaration_url, created_at, updated_at, approved_at";

/** A registration with its college and its exam entries (roll numbers, results), for the detail pages. */
export async function loadRegistration(id: string, collegeId?: string) {
  let q = db
    .from("student_registrations")
    .select(`${REGISTRATION_FIELDS}, college:colleges(name, center_code, district, state)`)
    .eq("id", id);
  if (collegeId) q = q.eq("college_id", collegeId);
  const { data, error } = await q.maybeSingle();
  if (error || !data) return null;
  const { data: entries } = await db
    .from("exam_entries")
    .select("id, year_no, roll_no, result_published_at, exam_session:exam_sessions(session_label, exam_year_label, academic_session)")
    .eq("registration_id", id)
    .order("year_no");
  return { ...data, entries: entries ?? [] };
}
