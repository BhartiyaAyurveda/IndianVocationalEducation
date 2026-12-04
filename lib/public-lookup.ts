import type { NextRequest } from "next/server";
import { fail, ok, parseBody, rateLimited } from "./api";
import { admitCardData, findEntryByRoll, findStudentEntry, marksheetData } from "./documents";
import { resultLookupSchema, studentLookupSchema } from "./validation";

/** Admit card: enrollment number + date of birth + year. Result: roll number + date of birth. */
export async function publicLookup(req: NextRequest, kind: "admit-card" | "result") {
  if (rateLimited(req, `lookup-${kind}`, 30)) return fail("Too many attempts. Try again in a few minutes.", 429);

  if (kind === "admit-card") {
    const { data, error } = await parseBody(req, studentLookupSchema);
    if (error) return error;
    const entryId = await findStudentEntry(data.enrollment_no, data.dob, data.year_no);
    if (!entryId) return fail("Admit card is not available. Check your details, or ask your college whether the roll number is allotted.", 404);
    const res = await admitCardData(entryId);
    return "error" in res ? fail("Admit card is not released yet. Please check again later.", 404) : ok({ document: res.data });
  }

  const { data, error } = await parseBody(req, resultLookupSchema);
  if (error) return error;
  const entryId = await findEntryByRoll(data.roll_no, data.dob);
  if (!entryId) return fail("No record found. Check the roll number and date of birth.", 404);
  const res = await marksheetData(entryId);
  if ("error" in res || !res.data.published_at) return fail("Result is not declared yet. Please check again later.", 404);
  return ok({ document: res.data });
}
