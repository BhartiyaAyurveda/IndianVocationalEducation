import type { NextRequest } from "next/server";
import { fail, ok, unauthorized } from "./api";
import { getAdmin, getCollege } from "./auth";

/** Admins see every document; a college only its own students'. */
export async function serveDocument<T>(
  req: NextRequest,
  load: () => Promise<{ data: T; collegeId: string } | { error: string }>,
  collegeMay: (data: T) => string | null = () => null,
) {
  const admin = await getAdmin(req);
  const college = admin ? null : await getCollege(req);
  if (!admin && !college) return unauthorized();
  const res = await load();
  if ("error" in res) return fail(res.error, 404);
  if (college) {
    if (res.collegeId !== college.id) return fail("Not found.", 404);
    const blocked = collegeMay(res.data);
    if (blocked) return fail(blocked, 403);
  }
  return ok({ document: res.data });
}
