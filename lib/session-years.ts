/** "2023-2024" → ["2023", "2024"]; null unless it is two consecutive years. Safe for client and server. */
export function sessionYears(session: string): [string, string] | null {
  const m = session.trim().match(/^(\d{4})\s*-\s*(\d{4})$/);
  return m && Number(m[2]) === Number(m[1]) + 1 ? [m[1], m[2]] : null;
}

/** Oldest academic session offered in the portal dropdowns: 2018-2019. */
export const FIRST_SESSION_YEAR = 2018;

/** Academic sessions for dropdowns, newest first: ["2026-2027", …, "2018-2019"]. Grows by one each year. */
export function academicSessions(from = new Date().getFullYear()): string[] {
  return Array.from({ length: Math.max(1, from - FIRST_SESSION_YEAR + 1) }, (_, i) => `${from - i}-${from - i + 1}`);
}
