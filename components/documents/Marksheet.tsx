import { GRADE_SCALE, PASS_PERCENT } from "@/lib/grading";
import { dmy, yearLabel, type MarksheetData } from "@/lib/document-types";
import { A4, Box, DocTitle, Letterhead, Pair, Photo, SignLine, centre } from "./DocFrame";

const n = (v: number | null, max: number) => (max === 0 ? "—" : (v ?? "—"));

export function Marksheet({ d }: { d: MarksheetData }) {
  const pass = d.result === "PASS";
  const stamp = !d.published_at ? "PREVIEW" : undefined;
  return (
    <A4 stamp={stamp}>
      <Letterhead />
      <DocTitle boxed sub={`SESSION: ${d.session_label} • ${d.exam_year_label} (${yearLabel(d.year_no)})`}>
        STATEMENT OF MARKS / <span lang="hi" className="font-hindi">अंक तालिका</span>
      </DocTitle>

      <Box title="Candidate & Examination Particulars">
        <div className="flex gap-4">
          <div className="grid flex-1 grid-cols-2 gap-x-4">
            <Pair label="Candidate Name" value={d.candidate_name} />
            <Pair label="Roll Number" value={d.roll_no} mono />
            <Pair label="Father's Name" value={d.father_name} />
            <Pair label="Enrollment No." value={d.enrollment_no} mono />
            <Pair label="Mother's Name" value={d.mother_name} />
            <Pair label="Date of Birth" value={dmy(d.dob)} />
            <Pair label="Course Name" value={d.course_label} wide />
            <Pair label="Institution / Centre" value={centre(d.college)} wide />
          </div>
          <Photo src={d.photo_url} />
        </div>
      </Box>

      <table className="mt-3 w-full border-collapse text-[10.5px]">
        <thead>
          <tr className="bg-slate-100 text-[10px] uppercase tracking-wide text-navy">
            {["Code", "Subject Name", "Max", "Theory", "Practical", "CA", "Total", "Grade"].map((h, i) => (
              <th key={h} className={`border border-slate-300 px-2 py-1.5 ${i === 1 ? "text-left" : "text-center"}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {d.subjects.map((s) => (
            <tr key={s.subject_id} className="bg-white/70">
              <td className="border border-slate-300 px-2 py-1.5 text-center font-mono font-bold">{s.code}</td>
              <td className="border border-slate-300 px-2 py-1.5 font-bold uppercase">{s.name}</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center">100</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center">{n(s.theory, s.theory_max)}</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center">{n(s.practical, s.practical_max)}</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center">{n(s.ca, s.ca_max)}</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center font-bold">{s.total ?? "—"}</td>
              <td className={`border border-slate-300 px-2 py-1.5 text-center font-bold ${s.grade === "F" ? "text-maroon" : "text-indgreen"}`}>{s.grade ?? "—"}</td>
            </tr>
          ))}
          <tr className="bg-slate-100 font-bold">
            <td colSpan={2} className="border border-slate-300 px-2 py-2 text-right uppercase">
              Grand Total / <span lang="hi" className="font-hindi">कुल प्राप्तांक</span>:
            </td>
            <td className="border border-slate-300 px-2 py-2 text-center">{d.max}</td>
            <td colSpan={3} className="border border-slate-300 px-2 py-2 text-center text-[9.5px] font-semibold text-slate-500">Combined Total</td>
            <td className="border border-slate-300 px-2 py-2 text-center">{d.obtained}</td>
            <td className="border border-slate-300 px-2 py-2 text-center">{d.result === "INCOMPLETE" ? "—" : d.result}</td>
          </tr>
        </tbody>
      </table>

      <Box className="flex items-center justify-between">
        <div className="flex gap-8 text-[12px]">
          <span>Total Marks: <strong className="font-mono">{d.obtained} / {d.max}</strong></span>
          <span>Percentage: <strong className="font-mono">{d.percent.toFixed(2)}%</strong></span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
          FINAL RESULT:
          <span className={`rounded border-2 px-4 py-1 text-[14px] font-black ${pass ? "border-green-300 bg-green-50 text-indgreen" : d.result === "FAIL" ? "border-red-300 bg-red-50 text-maroon" : "border-amber-300 bg-amber-50 text-amber-700"}`}>
            {d.result === "INCOMPLETE" ? "INCOMPLETE" : pass ? <>PASS / <span lang="hi" className="font-hindi">उत्तीर्ण</span> ✓</> : <>FAIL / <span lang="hi" className="font-hindi">अनुत्तीर्ण</span></>}
          </span>
        </div>
      </Box>

      <Box className="text-[9.5px]">
        <p className="mb-1 font-bold uppercase text-navy">Grading Scale &amp; Passing Criteria:</p>
        <div className="grid grid-cols-4 gap-x-4 gap-y-0.5">
          {GRADE_SCALE.map((g, i) => (
            <span key={g.grade}>
              <strong>{g.grade}</strong>: {g.grade === "F" ? `Below ${GRADE_SCALE[i - 1].min}%` : `${g.min}% - ${i === 0 ? 100 : GRADE_SCALE[i - 1].min - 1}%`} ({g.en})
            </span>
          ))}
          <strong>Min. Pass Marks: {PASS_PERCENT}% combined</strong>
        </div>
      </Box>

      <div className="mt-auto flex items-end justify-between pt-6">
        <div className="text-[10px] text-slate-600">{d.published_at && <>Date of Declaration: <strong>{dmy(d.published_at)}</strong></>}</div>
        <SignLine label={<>Secretary / <span lang="hi" className="font-hindi">सचिव</span></>} sub="Indian Technical Vocational and Training Education Council" align="right" />
      </div>
    </A4>
  );
}
