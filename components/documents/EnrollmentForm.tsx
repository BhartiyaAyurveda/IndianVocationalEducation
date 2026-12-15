import { dmy, type EnrollmentFormData } from "@/lib/document-types";
import { A4, Box, DocTitle, Letterhead, Pair, Photo, SignLine, centre } from "./DocFrame";

const STATUS = { pending: "PENDING APPROVAL", query: "QUERY RAISED", approved: "APPROVED", rejected: "REJECTED" };

export function EnrollmentForm({ d }: { d: EnrollmentFormData }) {
  const masked = `XXXX XXXX ${d.aadhaar_no.slice(-4)}`;
  return (
    <>
    <A4 stamp={d.status === "rejected" ? "REJECTED" : undefined}>
      <Letterhead />
      <DocTitle boxed sub={`ACADEMIC SESSION ${d.academic_session}`}>
        STUDENT ENROLLMENT FORM / <span lang="hi" className="font-hindi">छात्र नामांकन प्रपत्र</span>
      </DocTitle>

      <div className="mt-3 flex justify-between rounded-md border border-saffron/50 bg-cream/80 px-3.5 py-2 text-[11px]">
        <span>Enrollment No.: <strong className="font-mono text-[12px]">{d.enrollment_no}</strong></span>
        <span>Date of Application: <strong>{dmy(d.created_at)}</strong></span>
        <span>Status: <strong className={d.status === "approved" ? "text-indgreen" : "text-maroon"}>{STATUS[d.status]}</strong></span>
      </div>

      <Box title="1. Course & Institute Details">
        <div className="grid grid-cols-2 gap-x-4">
          <Pair label="Course Name" value={d.course_label} wide />
          <Pair label="Duration" value={`${d.course_years} YEAR${d.course_years > 1 ? "S" : ""}`} />
          <Pair label="Academic Session" value={d.academic_session} />
          <Pair label="Institute / Centre" value={centre(d.college)} wide />
        </div>
      </Box>

      <Box title="2. Personal Details">
        <div className="flex gap-4">
          <div className="grid flex-1 grid-cols-1 content-start">
            <Pair label="Candidate Name" value={d.candidate_name} />
            <Pair label="Father's Name" value={d.father_name} />
            <Pair label="Mother's Name" value={d.mother_name} />
            <div className="grid grid-cols-2 gap-x-4">
              <Pair label="Date of Birth" value={dmy(d.dob)} />
              <Pair label="Gender" value={d.gender} />
              <Pair label="Category" value={d.category} />
              <Pair label="Aadhaar No." value={masked} mono />
            </div>
          </div>
          <Photo src={d.photo_url} />
        </div>
      </Box>

      <Box title="3. Contact Details">
        <div className="grid grid-cols-2 gap-x-4">
          <Pair label="Mobile" value={d.mobile} mono />
          <Pair label="Email" value={<span className="normal-case">{d.email || "—"}</span>} />
          <Pair label="Address" value={d.address} wide />
          <Pair label="District" value={d.district} />
          <Pair label="State" value={d.state} />
          <Pair label="Pincode" value={d.pincode} mono />
        </div>
      </Box>

      <Box title="4. Educational Qualifications">
        <table className="w-full border-collapse text-[10.5px]">
          <thead>
            <tr className="bg-slate-100 text-[10px] uppercase text-navy">
              {["S.No.", "Examination", "Board / University", "Year of Passing", "Percentage"].map((h) => (
                <th key={h} className="border border-slate-300 px-2 py-1 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.education.map((e, i) => (
              <tr key={i}>
                <td className="border border-slate-300 px-2 py-1">{i + 1}</td>
                <td className="border border-slate-300 px-2 py-1 font-semibold">{e.level}</td>
                <td className="border border-slate-300 px-2 py-1 uppercase">{e.board}</td>
                <td className="border border-slate-300 px-2 py-1">{e.year}</td>
                <td className="border border-slate-300 px-2 py-1">{e.percentage && `${e.percentage}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Box title="5. Declaration">
        <p className="text-[9.5px]">
          I hereby declare that all the information furnished above is true and correct to the best of my knowledge. I understand that my enrollment is
          provisional and subject to verification of documents by the Indian Technical Vocational and Training Education Council, and may be cancelled if any information is found false.
        </p>
        <p lang="hi" className="mt-1 font-hindi text-[9.5px]">
          मैं घोषणा करता/करती हूँ कि ऊपर दी गई सभी जानकारी मेरी जानकारी के अनुसार सत्य एवं सही है। मैं समझता/समझती हूँ कि मेरा नामांकन अनंतिम है और दस्तावेज़ों के सत्यापन के अधीन है।
        </p>
      </Box>

      <div className="mt-auto flex items-end justify-between pt-4">
        <SignLine label="Signature of Candidate" image={d.signature_url} />
        <SignLine label="Date" align="center" sub={dmy(d.created_at)} />
        <SignLine label="Principal Signature and Seal" align="right" />
      </div>
      <p className="mt-2 text-right text-[9px] text-slate-500">Page 1 of 2</p>
    </A4>
    <SelfDeclaration d={d} />
    </>
  );
}

/** The five self-declaration points, [English, Hindi]. Shared with the blank form. */
export const DECLARATION_POINTS: [string, string][] = [
  ["All the information given in my enrollment form and all documents submitted by me are true, correct and genuine.", "मेरे नामांकन प्रपत्र में दी गई सभी जानकारी और मेरे द्वारा जमा किए गए सभी दस्तावेज़ सत्य, सही और वास्तविक हैं।"],
  ["I fulfil the eligibility conditions of the course and my educational certificates are issued by recognised boards / universities.", "मैं पाठ्यक्रम की पात्रता शर्तें पूरी करता/करती हूँ और मेरे शैक्षिक प्रमाणपत्र मान्यता प्राप्त बोर्ड / विश्वविद्यालय द्वारा जारी किए गए हैं।"],
  ["I am not enrolled in any other regular course at the same time that conflicts with this course.", "मैं इसी समय किसी अन्य ऐसे नियमित पाठ्यक्रम में नामांकित नहीं हूँ जो इस पाठ्यक्रम से टकराता हो।"],
  ["I will attend classes and practical training regularly, maintain at least 75% attendance, and follow the rules of my institute and of the Indian Technical Vocational and Training Education Council.", "मैं कक्षाओं और प्रायोगिक प्रशिक्षण में नियमित रूप से उपस्थित रहूँगा/रहूँगी, कम से कम 75% उपस्थिति बनाए रखूँगा/रखूँगी, तथा संस्थान और भारतीय तकनीकी व्यावसायिक एवं प्रशिक्षण शिक्षा परिषद के नियमों का पालन करूँगा/करूँगी।"],
  ["If any information or document is found false at any stage, my enrollment, examination and result may be cancelled, and I alone will be responsible for it.", "यदि किसी भी स्तर पर कोई जानकारी या दस्तावेज़ गलत पाया जाता है, तो मेरा नामांकन, परीक्षा और परिणाम निरस्त किया जा सकता है, जिसके लिए मैं स्वयं उत्तरदायी रहूँगा/रहूँगी।"],
];

const B = ({ children }: { children: React.ReactNode }) => <strong className="uppercase">{children}</strong>;

/** Page 2: self-declaration with the student's details filled in; signed by hand and uploaded by the college. */
function SelfDeclaration({ d }: { d: EnrollmentFormData }) {
  const masked = `XXXX XXXX ${d.aadhaar_no.slice(-4)}`;
  const rel = d.gender === "Male" ? "son" : d.gender === "Female" ? "daughter" : "son / daughter";
  const relHi = d.gender === "Male" ? "पुत्र" : d.gender === "Female" ? "पुत्री" : "पुत्र / पुत्री";
  const addr = `${d.address}, ${d.district}, ${d.state} - ${d.pincode}`;
  return (
    <A4 stamp={d.status === "rejected" ? "REJECTED" : undefined}>
      <Letterhead />
      <DocTitle boxed sub={`ENROLLMENT NO. ${d.enrollment_no} • ACADEMIC SESSION ${d.academic_session}`}>
        SELF DECLARATION / <span lang="hi" className="font-hindi">स्व-घोषणा पत्र</span>
      </DocTitle>

      <Box>
        <p className="text-[11px] leading-relaxed">
          I, <B>{d.candidate_name}</B>, {rel} of <B>{d.father_name}</B>, date of birth <B>{dmy(d.dob)}</B>, Aadhaar No. <B>{masked}</B>, resident of{" "}
          <B>{addr}</B>, enrolled in <B>{d.course_label}</B> at <B>{centre(d.college)}</B>, do hereby solemnly declare that:
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[10.5px]">
          {DECLARATION_POINTS.map(([en]) => <li key={en}>{en}</li>)}
        </ol>
      </Box>

      <Box>
        <p lang="hi" className="font-hindi text-[11px] leading-relaxed">
          मैं, <B>{d.candidate_name}</B>, {relHi} <B>{d.father_name}</B>, जन्म तिथि <B>{dmy(d.dob)}</B>, निवासी <B>{addr}</B>, सत्यनिष्ठा से घोषणा करता/करती हूँ कि:
        </p>
        <ol lang="hi" className="mt-2 list-decimal space-y-1 pl-5 font-hindi text-[10.5px]">
          {DECLARATION_POINTS.map(([en, hi]) => <li key={en}>{hi}</li>)}
        </ol>
      </Box>

      <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-1 text-[11px]">
        <span>Place / स्थान: ____________________</span>
        <span className="text-right">Date / दिनांक: ____________________</span>
      </div>

      <div className="mt-auto flex items-end justify-between pt-6">
        <SignLine label={<>Signature of Candidate / <span lang="hi" className="font-hindi">अभ्यर्थी के हस्ताक्षर</span></>} sub={d.candidate_name.toUpperCase()} />
        <SignLine label={<>Signature of Parent / Guardian / <span lang="hi" className="font-hindi">अभिभावक</span></>} align="right" />
      </div>

      <section className="mt-5 rounded-md border border-dashed border-slate-400 px-3.5 py-2.5">
        <h2 className="mb-1 text-[11px] font-bold uppercase text-maroon">Verified by the Institute / <span lang="hi" className="font-hindi">संस्थान द्वारा सत्यापित</span></h2>
        <p className="text-[10px] text-slate-600">Certified that the above candidate signed this declaration in my presence and the documents were verified with the originals.</p>
        <div className="mt-10 flex justify-between">
          <SignLine label="Date" />
          <SignLine label="Principal Signature and Seal" align="right" />
        </div>
      </section>
      <p className="mt-2 text-right text-[9px] text-slate-500">Page 2 of 2</p>
    </A4>
  );
}
