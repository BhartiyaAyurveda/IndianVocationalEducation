// Marks rules: every subject is out of 100 (theory + practical + CA); pass = 40% of the grand total.

export const PASS_PERCENT = 40;

export const GRADE_SCALE = [
  { grade: "A+", min: 90, en: "Outstanding" },
  { grade: "A", min: 80, en: "Excellent" },
  { grade: "B+", min: 70, en: "Very Good" },
  { grade: "B", min: 60, en: "Good" },
  { grade: "C", min: 50, en: "Average" },
  { grade: "D", min: 40, en: "Pass" },
  { grade: "F", min: 0, en: "Fail" },
] as const;

export function gradeFor(percent: number): string {
  return GRADE_SCALE.find((g) => percent >= g.min)!.grade;
}

export type SubjectMarks = {
  theory_max: number;
  practical_max: number;
  ca_max: number;
  theory: number | null;
  practical: number | null;
  ca: number | null;
};

/** A part with max 0 counts as 0; otherwise a missing part means the subject is not complete. */
export function subjectTotal(m: SubjectMarks): number | null {
  const parts: [number | null, number][] = [
    [m.theory, m.theory_max],
    [m.practical, m.practical_max],
    [m.ca, m.ca_max],
  ];
  let sum = 0;
  for (const [v, max] of parts) {
    if (max === 0) continue;
    if (v === null || v === undefined) return null;
    sum += v;
  }
  return sum;
}

export function summarize(subjects: SubjectMarks[]) {
  const totals = subjects.map(subjectTotal);
  const complete = subjects.length > 0 && totals.every((t) => t !== null);
  const obtained = totals.reduce<number>((a, t) => a + (t ?? 0), 0);
  const max = subjects.length * 100;
  const percent = max ? Math.round((obtained / max) * 10000) / 100 : 0;
  const result: "PASS" | "FAIL" | "INCOMPLETE" = !complete ? "INCOMPLETE" : percent >= PASS_PERCENT ? "PASS" : "FAIL";
  return { totals, complete, obtained, max, percent, result };
}
