import type { NextRequest } from "next/server";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { SUBJECT_FIELDS } from "@/lib/fields";
import { subjectSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const course = req.nextUrl.searchParams.get("course");
  let q = db.from("subjects").select(SUBJECT_FIELDS).order("year_no").order("sort_order").order("code");
  if (course) q = q.eq("course_slug", course);
  const { data, error } = await q;
  if (error) return dbFail("subjects list", error);
  return ok({ subjects: data });
}

export async function POST(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const { data, error } = await parseBody(req, subjectSchema);
  if (error) return error;
  const { data: row, error: insErr } = await db
    .from("subjects")
    .insert({ ...data, code: data.code.toUpperCase() })
    .select(SUBJECT_FIELDS)
    .single();
  if (insErr?.code === "23505") return fail("This subject code already exists in the course.", 409);
  if (insErr) return dbFail("subject insert", insErr);
  return ok({ subject: row });
}
