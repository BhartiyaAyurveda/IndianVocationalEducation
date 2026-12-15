// Data printed on the three documents. Built on the server (lib/documents.ts), rendered by components/documents.

export type DocCollege = {
  name: string;
  center_code: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
};

export type DocStudent = {
  enrollment_no: string;
  candidate_name: string;
  father_name: string;
  mother_name: string;
  dob: string; // YYYY-MM-DD
  photo_url: string;
  signature_url: string;
  course_label: string; // "ADVANCE DIPLOMA IN COMPUTER APPLICATION (ADCA)"
  academic_session: string; // "2023-2024"
  college: DocCollege;
};

export type EnrollmentFormData = DocStudent & {
  status: "pending" | "query" | "approved" | "rejected";
  course_duration: string; // "1 YEAR", "6 MONTHS"
  gender: string;
  category: string;
  aadhaar_no: string;
  mobile: string;
  email: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  education: { level: string; board: string; year: string; percentage: string }[];
  created_at: string;
};

export type AdmitCardData = DocStudent & {
  entry_id: string;
  roll_no: string;
  year_no: number;
  exam_year_label: string;
  subjects: { code: string; name: string; exam_date: string; shift: string }[];
};

export type MarksheetSubject = {
  subject_id: string;
  code: string;
  name: string;
  theory_max: number;
  practical_max: number;
  ca_max: number;
  theory: number | null;
  practical: number | null;
  ca: number | null;
  total: number | null;
  grade: string | null;
};

export type MarksheetData = DocStudent & {
  entry_id: string;
  roll_no: string;
  year_no: number;
  session_label: string;
  exam_year_label: string;
  subjects: MarksheetSubject[];
  obtained: number;
  max: number;
  percent: number;
  result: "PASS" | "FAIL" | "INCOMPLETE";
  published_at: string | null;
};

/** "2024-03-01" → "01-03-2024" */
export function dmy(iso: string | null | undefined): string {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}-${m}-${y}`;
}

/** "1ST YEAR", "2ND YEAR", "3RD YEAR" */
export function yearLabel(n: number): string {
  const suffix = n === 1 ? "ST" : n === 2 ? "ND" : n === 3 ? "RD" : "TH";
  return `${n}${suffix} YEAR`;
}

export function collegeLine(c: DocCollege): string {
  const place = [c.district, c.state].filter(Boolean).join(", ");
  return `${c.name}${place ? `, ${place}` : ""}${c.pincode ? ` - ${c.pincode}` : ""} (CODE: ${c.center_code})`;
}
