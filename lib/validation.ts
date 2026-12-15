// Request shapes shared by the forms (client) and the route handlers (server).
import { z } from "zod";
import { courses } from "@/data/courses";
import { sessionYears } from "./session-years";

const text = (min = 1, max = 200) => z.string().trim().min(min, "required").max(max, "too long");
const optionalText = (max = 200) => z.string().trim().max(max, "too long").default("");

export const courseSlug = z.string().refine((s) => courses.some((c) => c.slug === s), "unknown course");
export const academicSession = z
  .string()
  .trim()
  .refine((s) => sessionYears(s) !== null, "use the form 2023-2024");

export const GENDERS = ["Male", "Female", "Other"] as const;
export const CATEGORIES = ["General", "OBC", "SC", "ST", "EWS"] as const;
export const EDUCATION_LEVELS = ["10th", "12th", "Graduation", "Other"] as const;

export const educationRow = z.object({
  level: z.enum(EDUCATION_LEVELS),
  board: optionalText(120),
  year: z.string().trim().regex(/^(\d{4})?$/, "year as YYYY").default(""),
  percentage: z.string().trim().regex(/^(\d{1,3}(\.\d{1,2})?)?$/, "number").default(""),
});

export const registrationSchema = z.object({
  course_slug: courseSlug,
  academic_session: academicSession,
  candidate_name: text(2, 100),
  father_name: text(2, 100),
  mother_name: text(2, 100),
  dob: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "required")
    .refine((d) => {
      const y = Number(d.slice(0, 4));
      const now = new Date().getFullYear();
      return y >= now - 80 && y <= now - 12;
    }, "check the date of birth"),
  gender: z.enum(GENDERS),
  category: z.enum(CATEGORIES),
  aadhaar_no: z.string().trim().regex(/^\d{12}$/, "12 digits"),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "10-digit mobile number"),
  email: z.union([z.literal(""), z.string().trim().email("invalid email")]).default(""),
  address: text(5, 300),
  district: text(2, 80),
  state: text(2, 80),
  pincode: z.string().trim().regex(/^\d{6}$/, "6 digits"),
  education: z
    .array(educationRow)
    .max(6)
    .refine((rows) => rows.some((r) => r.level === "10th" && r.board && r.year), "10th details are required"),
  photo_url: z.string().url("upload the photo"),
  signature_url: z.string().url("upload the signature"),
  aadhaar_url: z.string().url("upload the Aadhaar card"),
  marksheet_10th_url: z.string().url("upload the 10th marksheet"),
  marksheet_12th_url: z.union([z.literal(""), z.string().url()]).default(""),
  // Signed page 2 of the enrollment form; can be added after submitting, needed before approval.
  self_declaration_url: z.union([z.literal(""), z.string().url()]).default(""),
});
export type RegistrationInput = z.infer<typeof registrationSchema>;

export const collegeSchema = z.object({
  name: text(3, 150),
  center_code: z.string().trim().regex(/^[A-Za-z0-9-]{2,20}$/, "letters, digits and - only").refine((c) => /\d/.test(c), "must contain digits"),
  address: optionalText(300),
  district: optionalText(80),
  state: optionalText(80),
  pincode: z.string().trim().regex(/^(\d{6})?$/, "6 digits").default(""),
  principal_name: optionalText(100),
  phone: z.string().trim().regex(/^(\d{10})?$/, "10 digits").default(""),
  email: z.union([z.literal(""), z.string().trim().email("invalid email")]).default(""),
});

export const subjectSchema = z
  .object({
    course_slug: courseSlug,
    year_no: z.coerce.number().int().min(1).max(6),
    code: z.string().trim().regex(/^[A-Za-z0-9-]{1,20}$/, "letters, digits and - only"),
    name: text(2, 120),
    theory_max: z.coerce.number().int().min(0).max(100),
    practical_max: z.coerce.number().int().min(0).max(100),
    ca_max: z.coerce.number().int().min(0).max(100),
    sort_order: z.coerce.number().int().min(0).max(999).default(0),
  })
  .refine((s) => s.theory_max + s.practical_max + s.ca_max === 100, "theory + practical + CA must be 100")
  .refine((s) => s.year_no <= (courses.find((c) => c.slug === s.course_slug)?.years ?? 0), "this course has fewer years");

export const examSessionSchema = z
  .object({
    course_slug: courseSlug,
    year_no: z.coerce.number().int().min(1).max(6),
    academic_session: academicSession,
    session_label: text(3, 60),
    exam_year_label: text(2, 30),
  })
  .refine((s) => s.year_no <= (courses.find((c) => c.slug === s.course_slug)?.years ?? 0), "this course has fewer years");

/** Result lookup: the roll number already identifies the year. */
export const resultLookupSchema = z.object({
  roll_no: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{6,24}$/, "check the roll number"),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date of birth"),
});

export const studentLookupSchema = z.object({
  enrollment_no: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6,20}$/, "check the enrollment number")
    // Numbers printed before the rename start with IVEC; they now live under ITVTEC.
    .transform((v) => v.replace(/^IVEC(?=\d)/, "ITVTEC")),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date of birth"),
  year_no: z.coerce.number().int().min(1).max(6),
});
