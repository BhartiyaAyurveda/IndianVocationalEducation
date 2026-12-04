import { dmy, yearLabel, type AdmitCardData } from "@/lib/document-types";
import { A4, Box, DocTitle, Letterhead, Pair, Photo, SignLine, centre } from "./DocFrame";

const RULES_EN = [
  "Only BLACK or BLUE ballpoint pens are permitted in the exam hall. Mobile phones, calculators and other electronic devices are strictly prohibited.",
  "Admission to the examination is purely provisional. Candidature may be cancelled in case of any misconduct or incorrect information.",
  "Candidates must bring a printed copy of this Admit Card along with a valid Govt. Photo Identity Proof (Aadhaar Card, PAN Card, Voter ID, Driving Licence).",
  "No candidate will be admitted after 15 minutes from the start of the examination.",
];
const RULES_HI = [
  "परीक्षा हॉल में केवल काले या नीले बॉल पेन की अनुमति है। मोबाइल फोन, कैलकुलेटर या अन्य इलेक्ट्रॉनिक उपकरण लाना सख्त मना है।",
  "परीक्षा में प्रवेश पूर्णतः अनंतिम है। किसी भी प्रकार के दुर्व्यवहार या गलत जानकारी पाए जाने पर अभ्यर्थिता रद्द की जा सकती है।",
  "प्रवेश पत्र के साथ अभ्यर्थी को अपना वैध सरकारी फोटो पहचान पत्र (आधार कार्ड, पैन कार्ड, वोटर आईडी, ड्राइविंग लाइसेंस आदि) लाना अनिवार्य है।",
  "परीक्षा शुरू होने के 15 मिनट बाद किसी भी अभ्यर्थी को प्रवेश की अनुमति नहीं दी जाएगी।",
];

export function AdmitCard({ d }: { d: AdmitCardData }) {
  return (
    <A4>
      <Letterhead />
      <DocTitle>
        EXAMINATION HALL TICKET (SESSION {d.academic_session} ({yearLabel(d.year_no)}))
        <span lang="hi" className="mt-0.5 block font-hindi text-[12px] text-maroon">प्रवेश पत्र</span>
      </DocTitle>

      <Box title="Candidate & Examination Details">
        <div className="flex gap-4">
          <div className="grid flex-1 grid-cols-2 gap-x-4">
            <Pair label="Candidate Name" value={d.candidate_name} />
            <Pair label="Roll Number" value={d.roll_no} mono />
            <Pair label="Father's Name" value={d.father_name} />
            <Pair label="Enrollment No." value={d.enrollment_no} mono />
            <Pair label="Date of Birth" value={dmy(d.dob)} />
            <Pair label="Exam Year / Term" value={d.exam_year_label} />
            <Pair label="Course Name" value={d.course_label} wide />
            <Pair label="Exam Centre" value={centre(d.college)} wide />
          </div>
          <Photo src={d.photo_url} />
        </div>
      </Box>

      <table className="mt-3 w-full border-collapse overflow-hidden rounded-md text-[10.5px]">
        <thead>
          <tr className="bg-slate-100 text-[10px] uppercase tracking-wide text-navy">
            <th className="w-[13mm] border border-slate-300 px-2 py-1.5">S.No.</th>
            <th className="border border-slate-300 px-2 py-1.5 text-left">Subject Name</th>
            <th className="w-[30mm] border border-slate-300 px-2 py-1.5">Date of Exam</th>
            <th className="w-[48mm] border border-slate-300 px-2 py-1.5">Shift / Timing</th>
          </tr>
        </thead>
        <tbody>
          {d.subjects.map((s, i) => (
            <tr key={s.code} className="bg-white/70">
              <td className="border border-slate-300 px-2 py-1.5 text-center">{i + 1}</td>
              <td className="border border-slate-300 px-2 py-1.5 font-bold uppercase">{s.name} ({s.code})</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center font-semibold">{dmy(s.exam_date)}</td>
              <td className="border border-slate-300 px-2 py-1.5 text-center">{s.shift}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Box title={<>Important Instructions for Candidate / <span lang="hi" className="font-hindi">महत्वपूर्ण निर्देश</span></>}>
        <ol className="list-decimal space-y-0.5 pl-4 text-[9.5px]">
          {RULES_EN.map((r) => <li key={r}>{r}</li>)}
        </ol>
        <ol lang="hi" className="mt-1.5 list-decimal space-y-0.5 border-t border-dashed border-slate-300 pl-4 pt-1.5 font-hindi text-[9.5px]">
          {RULES_HI.map((r) => <li key={r}>{r}</li>)}
        </ol>
      </Box>

      <div className="mt-auto flex items-end justify-between pt-6">
        <SignLine label="Signature of Student" sub="(Sign in presence of Invigilator)" />
        <SignLine label="Principal Signature and Seal" align="right" />
      </div>
    </A4>
  );
}
