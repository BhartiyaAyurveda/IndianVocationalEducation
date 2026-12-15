import type { NextRequest } from "next/server";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getCollege } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadRegistration } from "@/lib/registrations";
import { registrationSchema } from "@/lib/validation";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/college/registrations/[id]">) {
  const college = await getCollege(req);
  if (!college) return unauthorized();
  const reg = await loadRegistration((await ctx.params).id, college.id);
  return reg ? ok({ registration: reg }) : fail("Not found.", 404);
}

/**
 * The college can correct a form while it is pending or after the board raised a query; saving sends it
 * back for review. The academic session stays as registered, because the enrollment number contains it.
 */
export async function PUT(req: NextRequest, ctx: RouteContext<"/api/college/registrations/[id]">) {
  const college = await getCollege(req);
  if (!college) return unauthorized();
  const { id } = await ctx.params;
  const { data, error } = await parseBody(req, registrationSchema);
  if (error) return error;

  const { data: current } = await db
    .from("student_registrations")
    .select("status, academic_session")
    .eq("id", id)
    .eq("college_id", college.id)
    .maybeSingle();
  if (!current) return fail("Not found.", 404);
  if (current.status !== "pending" && current.status !== "query")
    return fail("This application can no longer be edited. Contact the Indian Technical Vocational and Training Education Council office for corrections.", 409);

  const { error: upErr } = await db
    .from("student_registrations")
    .update({ ...data, academic_session: current.academic_session, status: "pending", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("college_id", college.id);
  if (upErr) return dbFail("registration update", upErr);
  return ok();
}
