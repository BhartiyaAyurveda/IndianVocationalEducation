import type { NextRequest } from "next/server";
import { dbFail, ok, parseBody, unauthorized } from "@/lib/api";
import { getCollege } from "@/lib/auth";
import { db } from "@/lib/db";
import { REGISTRATION_LIST_FIELDS } from "@/lib/fields";
import { nextEnrollmentNo } from "@/lib/numbers";
import { registrationSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const college = await getCollege(req);
  if (!college) return unauthorized();
  const status = req.nextUrl.searchParams.get("status");
  let q = db
    .from("student_registrations")
    .select(REGISTRATION_LIST_FIELDS)
    .eq("college_id", college.id)
    .order("created_at", { ascending: false });
  if (status) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) return dbFail("college registrations", error);
  return ok({ registrations: data });
}

/** New student: gets an enrollment number at once (ITVTEC + centre digits + session + counter) and waits for approval. */
export async function POST(req: NextRequest) {
  const college = await getCollege(req);
  if (!college) return unauthorized();
  const { data, error } = await parseBody(req, registrationSchema);
  if (error) return error;

  try {
    const enrollment_no = await nextEnrollmentNo(college.center_code, data.academic_session);
    const { data: row, error: insErr } = await db
      .from("student_registrations")
      .insert({ ...data, college_id: college.id, enrollment_no, status: "pending" })
      .select("id, enrollment_no")
      .single();
    if (insErr) return dbFail("registration insert", insErr);
    return ok({ registration: row });
  } catch (e) {
    return dbFail("enrollment number", e as Error);
  }
}
