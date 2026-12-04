import type { NextRequest } from "next/server";
import { z } from "zod";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { marksheetData } from "@/lib/documents";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/admin/exam-entries/[id]/marks">) {
  if (!(await getAdmin(req))) return unauthorized();
  const res = await marksheetData((await ctx.params).id);
  return "error" in res ? fail(res.error, 404) : ok({ marksheet: res.data });
}

const mark = z.union([z.null(), z.coerce.number().int().min(0).max(100)]);
const schema = z.object({
  rows: z.array(z.object({ subject_id: z.string().uuid(), theory: mark, practical: mark, ca: mark })).max(40),
});

/** Saves marks; each part is checked against that subject's maximum. Locked while the result is published. */
export async function PUT(req: NextRequest, ctx: RouteContext<"/api/admin/exam-entries/[id]/marks">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const { data: entry } = await db
    .from("exam_entries")
    .select("id, result_published_at, session:exam_sessions(course_slug, year_no)")
    .eq("id", id)
    .maybeSingle();
  if (!entry) return fail("Roll number not found.", 404);
  if (entry.result_published_at) return fail("The result is published. Unpublish it before changing marks.", 409);

  const session = entry.session as unknown as { course_slug: string; year_no: number };
  const { data: subjects } = await db
    .from("subjects")
    .select("id, code, theory_max, practical_max, ca_max")
    .eq("course_slug", session.course_slug)
    .eq("year_no", session.year_no);
  const byId = new Map((subjects ?? []).map((s) => [s.id, s]));

  for (const r of data.rows) {
    const s = byId.get(r.subject_id);
    if (!s) return fail("A subject does not belong to this course year.");
    if ((r.theory ?? 0) > s.theory_max) return fail(`${s.code}: theory is out of ${s.theory_max}.`);
    if ((r.practical ?? 0) > s.practical_max) return fail(`${s.code}: practical is out of ${s.practical_max}.`);
    if ((r.ca ?? 0) > s.ca_max) return fail(`${s.code}: CA is out of ${s.ca_max}.`);
  }

  const now = new Date().toISOString();
  const { error: upErr } = await db
    .from("marks")
    .upsert(data.rows.map((r) => ({ ...r, exam_entry_id: id, updated_at: now })), { onConflict: "exam_entry_id,subject_id" });
  if (upErr) return dbFail("marks upsert", upErr);
  return ok();
}
