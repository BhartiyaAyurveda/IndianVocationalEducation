import type { RegistrationInput } from "@/lib/validation";

export type Status = "pending" | "query" | "approved" | "rejected";

export type RegistrationListItem = {
  id: string;
  enrollment_no: string;
  candidate_name: string;
  father_name: string;
  course_slug: string;
  academic_session: string;
  status: Status;
  created_at: string;
  college_id: string;
  self_declaration_url: string;
  college?: { name: string; center_code: string } | null;
};

export type RegistrationDetail = RegistrationInput & {
  id: string;
  college_id: string;
  enrollment_no: string;
  status: Status;
  admin_remark: string;
  created_at: string;
  updated_at: string;
  approved_at: string | null;
  college: { name: string; center_code: string; district: string; state: string } | null;
  entries: {
    id: string;
    year_no: number;
    roll_no: string;
    result_published_at: string | null;
    exam_session: { session_label: string; exam_year_label: string; academic_session: string } | null;
  }[];
};
