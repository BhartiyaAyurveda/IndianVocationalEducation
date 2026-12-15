// Blank, hand-filled versions of the enrollment form and self-declaration (Student Zone downloads).
// The student fills them and hands them to the college, which then enters the details in the college portal.
import { A4, Box, DocTitle, Letterhead, Line, SignLine, Tick } from "./DocFrame";
import { DECLARATION_POINTS } from "./EnrollmentForm";

const Hi = ({ children }: { children: React.ReactNode }) => (
  <span lang="hi" className="font-hindi font-normal text-slate-500">
    {children}
  </span>
);

export function BlankEnrollmentForm() {
  return (
    <A4>
      <Letterhead />
      <DocTitle boxed sub="Fill in BLOCK CAPITAL LETTERS and submit to your college with the documents listed below">
        STUDENT ENROLLMENT FORM / <span lang="hi" className="font-hindi">छात्र नामांकन प्रपत्र</span>
      </DocTitle>

      <div className="mt-2.5 grid grid-cols-2 gap-x-6 rounded-md border border-saffron/50 bg-cream/80 px-3.5 py-1">
        <Line label="Enrollment No. (office use):" />
        <Line label="Academic Session:" />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <Box title={<>1. Course &amp; Institute <Hi>/ पाठ्यक्रम एवं संस्थान</Hi></>}>
            <Line label="Course Name:" />
            <Line label="Institute / Centre Name & Code:" />
          </Box>
          <Box title={<>2. Personal Details <Hi>/ व्यक्तिगत विवरण</Hi></>}>
            <Line label="Candidate Name:" />
            <Line label="Father's Name:" />
            <Line label="Mother's Name:" />
            <div className="grid grid-cols-2 gap-x-6">
              <Line label="Date of Birth:" />
              <Line label="Aadhaar No.:" />
            </div>
          </Box>
        </div>
        <div className="mt-3 flex h-[38mm] w-[30mm] shrink-0 items-center justify-center self-start rounded border border-dashed border-slate-500 p-2 text-center text-[9px] text-slate-500">
          Affix recent passport-size photograph
        </div>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-5 px-1">
        <span className="font-semibold text-slate-700">Gender:</span>
        <Tick label="Male" /> <Tick label="Female" /> <Tick label="Other" />
        <span className="ml-4 font-semibold text-slate-700">Category:</span>
        {["General", "OBC", "SC", "ST", "EWS"].map((c) => (
          <Tick key={c} label={c} />
        ))}
      </div>

      <Box title={<>3. Contact Details <Hi>/ संपर्क विवरण</Hi></>}>
        <div className="grid grid-cols-2 gap-x-6">
          <Line label="Mobile:" />
          <Line label="Email:" />
        </div>
        <Line label="Address:" />
        <div className="grid grid-cols-3 gap-x-6">
          <Line label="District:" />
          <Line label="State:" />
          <Line label="Pincode:" />
        </div>
      </Box>

      <Box title={<>4. Educational Qualifications <Hi>/ शैक्षिक योग्यता</Hi></>}>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100 text-left text-[10px] uppercase text-navy">
              {["Examination", "Board / University", "Year of Passing", "Percentage"].map((h) => (
                <th key={h} className="border border-slate-300 px-2 py-1">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["10th", "12th", "Graduation / Other"].map((l) => (
              <tr key={l} className="h-[7mm]">
                <td className="w-[38mm] border border-slate-300 px-2 font-semibold">{l}</td>
                <td className="border border-slate-300" />
                <td className="w-[30mm] border border-slate-300" />
                <td className="w-[26mm] border border-slate-300" />
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Box title={<>5. Documents to Attach <Hi>/ संलग्न दस्तावेज़</Hi></>}>
        <div className="grid grid-cols-3">
          {["2 passport-size photographs", "Aadhaar card (copy)", "10th marksheet (copy)", "12th marksheet (copy, if any)", "Signed self-declaration form", "Signature specimen"].map((x) => (
            <Tick key={x} label={x} />
          ))}
        </div>
      </Box>

      <Box title={<>6. Declaration <Hi>/ घोषणा</Hi></>}>
        <p className="text-[9.5px]">
          I hereby declare that all the information furnished above is true and correct to the best of my knowledge. I understand that my enrollment is provisional
          and subject to verification of documents by the Indian Technical Vocational and Training Education Council.
        </p>
      </Box>

      <div className="mt-auto flex items-end justify-between pt-3">
        <SignLine label="Signature of Candidate" />
        <SignLine label="Date" align="center" />
        <SignLine label="Principal Signature and Seal" align="right" />
      </div>
    </A4>
  );
}

export function BlankSelfDeclaration() {
  return (
    <A4>
      <Letterhead />
      <DocTitle boxed sub="Fill in, sign and submit to your college with the enrollment form">
        SELF DECLARATION / <span lang="hi" className="font-hindi">स्व-घोषणा पत्र</span>
      </DocTitle>

      <Box>
        <p className="text-[11px] leading-[2.1]">
          I, ________________________________, son / daughter of ________________________________, date of birth ______________, Aadhaar No.
          ______________________, resident of ______________________________________________________________________________, seeking admission
          in the course ______________________________________ at ____________________________________________ (institute), do hereby solemnly declare that:
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[10.5px]">
          {DECLARATION_POINTS.map(([en]) => (
            <li key={en}>{en}</li>
          ))}
        </ol>
      </Box>

      <Box>
        <p lang="hi" className="font-hindi text-[11px] leading-[2.1]">
          मैं, ________________________________, पुत्र / पुत्री ________________________________, जन्म तिथि ______________, निवासी
          ______________________________________________________________________, सत्यनिष्ठा से घोषणा करता/करती हूँ कि:
        </p>
        <ol lang="hi" className="mt-2 list-decimal space-y-1 pl-5 font-hindi text-[10.5px]">
          {DECLARATION_POINTS.map(([en, hi]) => (
            <li key={en}>{hi}</li>
          ))}
        </ol>
      </Box>

      <div className="mt-5 grid grid-cols-2 gap-x-10 text-[11px]">
        <span>Place / स्थान: ____________________</span>
        <span className="text-right">Date / दिनांक: ____________________</span>
      </div>

      <div className="mt-auto flex items-end justify-between pt-6">
        <SignLine label={<>Signature of Candidate / <span lang="hi" className="font-hindi">अभ्यर्थी के हस्ताक्षर</span></>} />
        <SignLine label={<>Signature of Parent / Guardian / <span lang="hi" className="font-hindi">अभिभावक</span></>} align="right" />
      </div>

      <section className="mt-5 rounded-md border border-dashed border-slate-400 px-3.5 py-2.5">
        <h2 className="mb-1 text-[11px] font-bold uppercase text-maroon">
          Verified by the Institute / <span lang="hi" className="font-hindi">संस्थान द्वारा सत्यापित</span>
        </h2>
        <p className="text-[10px] text-slate-600">Certified that the above candidate signed this declaration in my presence and the documents were verified with the originals.</p>
        <div className="mt-10 flex justify-between">
          <SignLine label="Date" />
          <SignLine label="Principal Signature and Seal" align="right" />
        </div>
      </section>
    </A4>
  );
}
