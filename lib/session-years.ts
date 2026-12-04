/** "2023-2024" → ["2023", "2024"]; null unless it is two consecutive years. Safe for client and server. */
export function sessionYears(session: string): [string, string] | null {
  const m = session.trim().match(/^(\d{4})\s*-\s*(\d{4})$/);
  return m && Number(m[2]) === Number(m[1]) + 1 ? [m[1], m[2]] : null;
}

/** Recent academic sessions for dropdowns, newest first: ["2026-2027", "2025-2026", …]. */
export function recentSessions(count = 6, from = new Date().getFullYear()): string[] {
  return Array.from({ length: count }, (_, i) => `${from - i}-${from - i + 1}`);
}
