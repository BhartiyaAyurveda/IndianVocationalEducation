import type { NextRequest } from "next/server";
import { z } from "zod";
import { dbFail, fail, ok, parseBody, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadRegistration } from "@/lib/registrations";
import { registrationSchema } from "@/lib/validation";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/admin/registrations/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const reg = await loadRegistration((await ctx.params).id);
  return reg ? ok({ registration: reg }) : fail("Not found.", 404);
}

const patchSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve"), remark: z.string().trim().max(500).default("") }),
  z.object({ action: z.literal("reject"), remark: z.string().trim().min(3, "give a reason").max(500) }),
  z.object({ action: z.literal("query"), remark: z.string().trim().min(3, "write what needs fixing").max(500) }),
  z.object({ action: z.literal("update"), registration: registrationSchema }),
]);

/** Approve / reject / raise a query (with a remark the college sees), or correct the form directly. */
export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/admin/registrations/[id]">) {
  if (!(await getAdmin(req))) return unauthorized();
  const { id } = await ctx.params;
  const { data, error } = await parseBody(req, patchSchema);
  if (error) return error;

  const { data: current } = await db.from("student_registrations").select("status, academic_session, self_declaration_url").eq("id", id).maybeSingle();
  if (!current) return fail("Not found.", 404);

  const now = new Date().toISOString();
  let update: Record<string, unknown>;
  if (data.action === "update") {
    update = { ...data.registration, academic_session: current.academic_session, updated_at: now };
  } else {
    if (data.action === "approve" && !current.self_declaration_url)
      return fail("Upload the signed self-declaration form (page 2 of the enrollment form) before approving.", 409);
    if (data.action !== "approve" && current.status === "approved") {
      const { count } = await db.from("exam_entries").select("id", { count: "exact", head: true }).eq("registration_id", id);
      if (count) return fail("A roll number is already allotted to this student, so the approval cannot be withdrawn.", 409);
    }
    const status = { approve: "approved", reject: "rejected", query: "query" }[data.action];
    update = { status, admin_remark: data.remark, updated_at: now, approved_at: status === "approved" ? now : null };
  }
  const { error: upErr } = await db.from("student_registrations").update(update).eq("id", id);
  if (upErr) return dbFail("registration patch", upErr);
  return ok();
}
