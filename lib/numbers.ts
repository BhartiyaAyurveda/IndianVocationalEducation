import { db } from "./db";
import { sessionYears } from "./session-years";

/** Last two digits of the centre code ("1001" → "01"), padded when it has fewer. */
export function centerDigits(centerCode: string): string {
  return centerCode.replace(/\D/g, "").slice(-2).padStart(2, "0");
}

/** First letter of every word in the college name: "Barnali Paramedical College" → "BPC". */
export function collegeInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w.replace(/[^A-Za-z]/g, "")[0] ?? "")
    .join("")
    .toUpperCase();
}

async function nextCounter(prefix: string): Promise<number> {
  const { data, error } = await db.rpc("next_number", { p_prefix: prefix });
  if (error || typeof data !== "number") throw new Error(`counter ${prefix}: ${error?.message}`);
  return data;
}

/** Enrollment numbers start with this. Before 2026-12-15 they started with "IVEC" (see migrations/004). */
export const ENROLLMENT_PREFIX = "ITVTEC";

/** ITVTEC + centre code (2) + session (2+2) + counter: ITVTEC01232401. */
export async function nextEnrollmentNo(centerCode: string, academicSession: string): Promise<string> {
  const years = sessionYears(academicSession);
  if (!years) throw new Error("bad session");
  const prefix = `${ENROLLMENT_PREFIX}${centerDigits(centerCode)}${years[0].slice(-2)}${years[1].slice(-2)}`;
  return prefix + String(await nextCounter(prefix)).padStart(2, "0");
}

/** College initials + session (4+2) + counter: BPC20232401. */
export async function nextRollNo(collegeName: string, academicSession: string): Promise<string> {
  const years = sessionYears(academicSession);
  if (!years) throw new Error("bad session");
  const prefix = `${collegeInitials(collegeName) || "C"}${years[0]}${years[1].slice(-2)}`;
  return prefix + String(await nextCounter(prefix)).padStart(2, "0");
}
