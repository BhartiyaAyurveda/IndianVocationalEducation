import type { NextRequest } from "next/server";
import { dbFail, ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { REGISTRATION_LIST_FIELDS } from "@/lib/fields";

const PAGE = 50;

export async function GET(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const p = req.nextUrl.searchParams;
  const page = Math.max(0, Number(p.get("page") ?? 0) || 0);
  let q = db
    .from("student_registrations")
    .select(`${REGISTRATION_LIST_FIELDS}, college:colleges(name, center_code)`, { count: "exact" })
    .order("created_at", { ascending: false })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  for (const key of ["status", "college_id", "course_slug", "academic_session"] as const) {
    const v = p.get(key);
    if (v) q = q.eq(key, v);
  }
  const search = p.get("q")?.trim().replace(/[%,()]/g, "");
  if (search) q = q.or(`candidate_name.ilike.%${search}%,enrollment_no.ilike.%${search}%,father_name.ilike.%${search}%`);
  const { data, error, count } = await q;
  if (error) return dbFail("admin registrations", error);
  return ok({ registrations: data, total: count ?? 0, pageSize: PAGE });
}
