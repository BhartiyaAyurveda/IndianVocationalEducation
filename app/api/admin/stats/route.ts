import type { NextRequest } from "next/server";
import { ok, unauthorized } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const count = async (table: string, filter?: [string, string]) => {
  let q = db.from(table).select("*", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  return (await q).count ?? 0;
};

export async function GET(req: NextRequest) {
  if (!(await getAdmin(req))) return unauthorized();
  const [colleges, pending, query, approved, sessions, entries] = await Promise.all([
    count("colleges"),
    count("student_registrations", ["status", "pending"]),
    count("student_registrations", ["status", "query"]),
    count("student_registrations", ["status", "approved"]),
    count("exam_sessions"),
    count("exam_entries"),
  ]);
  return ok({ stats: { colleges, pending, query, approved, sessions, entries } });
}
