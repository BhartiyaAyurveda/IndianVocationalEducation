import type { NextRequest } from "next/server";
import { dbFail, fail, ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { marksheetData } from "@/lib/documents";

export async function POST(req: NextRequest, ctx: RouteContext<"/api/admin/exam-entries/[id]/publish">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const res = await marksheetData(id);
  if ("error" in res) return fail(res.error, 404);
  if (res.data.result === "INCOMPLETE") return fail("Enter marks for every subject before publishing.");
  const { error } = await db.from("exam_entries").update({ result_published_at: new Date().toISOString() }).eq("id", id);
  if (error) return dbFail("publish", error);
  return ok();
}

export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/exam-entries/[id]/publish">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { error } = await db.from("exam_entries").update({ result_published_at: null }).eq("id", (await ctx.params).id);
  if (error) return dbFail("unpublish", error);
  return ok();
}
