import type { NextRequest } from "next/server";
import { fail, ok, unauthorized } from "@/lib/api";
import { getAdmin, getCollege } from "@/lib/auth";
import { db } from "@/lib/db";
import type { AdmitCardData } from "@/lib/document-types";
import { admitCardData } from "@/lib/documents";

/** All admit cards of an exam session, for printing in one go (a college gets only its own students). */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/documents/admit-cards/[sessionId]">) {
  const admin = await getAdmin(req);
  const college = admin ? null : await getCollege(req);
  if (!admin && !college) return unauthorized();
  const { sessionId } = await ctx.params;

  let q = db
    .from("exam_entries")
    .select("id, registration:student_registrations!inner(college_id)")
    .eq("exam_session_id", sessionId)
    .order("roll_no");
  if (college) q = q.eq("registration.college_id", college.id);
  const { data: entries } = await q;
  if (!entries?.length) return fail("No roll numbers are allotted in this session.", 404);

  const cards: AdmitCardData[] = [];
  for (const e of entries) {
    const res = await admitCardData(e.id);
    if ("error" in res) return fail(res.error, 409);
    cards.push(res.data);
  }
  return ok({ documents: cards });
}
