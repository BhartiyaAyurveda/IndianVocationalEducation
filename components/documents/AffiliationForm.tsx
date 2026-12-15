import { A4, Box, DocTitle, Letterhead, Line, Tick } from "./DocFrame";


/** Blank college/institute affiliation application form (two A4 pages), filled in by hand. */
export function AffiliationForm() {
  return (
    <>
      <A4>
        <Letterhead />
        <DocTitle boxed sub={<span lang="hi" className="font-hindi">महाविद्यालय / संस्थान संबद्धता आवेदन पत्र</span>}>
          COLLEGE / INSTITUTE AFFILIATION APPLICATION FORM
        </DocTitle>
        <p className="mt-3 rounded border-l-4 border-saffron bg-cream px-3 py-1.5 text-[10px]">
          Please fill this form in <strong>BLOCK CAPITAL LETTERS</strong> and return it with the documents listed on Page 2 to the Indian Technical Vocational and Training Education Council office, together with your
          contact details for correspondence.
        </p>

        <Box title="1. Institute / Applicant Details">
          <Line label="Name of Institute (English):" />
          <Line label="Name of Institute (Hindi):" />
          <Line label="Registered Under (Act / Society / Trust):" />
          <div className="grid grid-cols-2 gap-6"><Line label="Registration No.:" /><Line label="Date of Regn.:" /></div>
          <Line label="Year of Establishment:" className="w-1/2" />
        </Box>
        <Box title="2. Postal Address">
          <Line label="Complete Address:" />
          <Line label="" />
          <div className="grid grid-cols-3 gap-6"><Line label="District:" /><Line label="State:" /><Line label="Pincode:" /></div>
        </Box>
        <Box title="3. Contact Details">
          <Line label="Name of Director / Principal:" />
          <Line label="Designation:" />
          <div className="grid grid-cols-2 gap-6"><Line label="Mobile Number(s):" /><Line label="Email:" /></div>
          <Line label="Website (if any):" />
        </Box>
        <Box title="4. Courses for which Affiliation is Sought">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 text-left text-navy">
                <th className="w-[13mm] border border-slate-300 px-2 py-1">S.No.</th>
                <th className="border border-slate-300 px-2 py-1">Course Name</th>
                <th className="w-[35mm] border border-slate-300 px-2 py-1">Duration</th>
                <th className="w-[30mm] border border-slate-300 px-2 py-1">Seats Sought</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="h-[7.5mm]">
                  <td className="border border-slate-300 px-2">{i}</td>
                  <td className="border border-slate-300" />
                  <td className="border border-slate-300" />
                  <td className="border border-slate-300" />
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <Box title="5. Infrastructure Available (Tick all that apply)">
          <div className="grid grid-cols-3">
            {["Classrooms", "Library", "Laboratory / Workshop", "Computer Lab", "Hostel (Boys / Girls)", "Principal's Office", "Washrooms", "Drinking Water", "Fire / Building Safety"].map((x) => <Tick key={x} label={x} />)}
          </div>
        </Box>
        <Box title="6. Existing Affiliation / Recognition (if any)">
          <Line label="Council / Board / University Name & Regd. No.:" />
        </Box>
      </A4>

      <A4>
        <Letterhead />
        <Box title="7. Documents Enclosed (Tick all that are attached)">
          <div className="grid grid-cols-2">
            {[
              "Society / Trust / Company Registration Certificate (copy)",
              "PAN Card of the Institute (copy)",
              "Address Proof (electricity bill / rent / lease agreement)",
              "Photographs of Infrastructure (min. 4)",
              "Fire / Building Safety NOC (if applicable)",
              "Aadhaar / ID Proof of Director / Principal",
              "Passport-size Photo of Director / Principal",
              "Cancelled Cheque / Bank Account Proof",
            ].map((x) => <Tick key={x} label={x} />)}
          </div>
        </Box>
        <Box title="8. Declaration">
          <p>
            I / We, the undersigned, hereby declare that the information furnished above is true and correct to the best of my / our knowledge. I / We understand
            that affiliation granted by the Indian Technical Vocational and Training Education Council is subject to verification of the above particulars and continued compliance with
            the Council&apos;s norms, and may be withdrawn in case of any false information or violation.
          </p>
          <div className="mt-14 grid grid-cols-3 gap-8 text-center font-bold text-navy">
            <span className="border-t border-slate-500 pt-1">Signature of Authorized Signatory</span>
            <span className="border-t border-slate-500 pt-1">Institute Seal</span>
            <span className="border-t border-slate-500 pt-1">Date</span>
          </div>
        </Box>
        <section className="mt-4 rounded-md border border-dashed border-maroon/60 bg-red-50/40 px-3.5 py-2.5">
          <h2 className="mb-1 font-bold text-maroon">
            FOR OFFICE USE ONLY / <span lang="hi" className="font-hindi">कार्यालय उपयोग हेतु</span>
          </h2>
          <div className="grid grid-cols-2 gap-x-6"><Line label="Application No.:" /><Line label="Date Received:" /><Line label="Verified By:" /><Line label="Inspection Date:" /></div>
          <Line label="Remarks:" />
          <div className="flex items-end gap-5 py-1">
            <span className="font-semibold text-slate-700">Decision:</span>
            <Tick label="Approved" /><Tick label="Rejected" /><Tick label="Pending" />
            <Line label="Centre Code:" className="flex-1" />
          </div>
        </section>
        <Box title="9. Notes for the Applicant">
          <ul className="space-y-0.5">
            <li>– Keep one photocopy of this filled form and all enclosures for your own records before sending.</li>
            <li>– Submission of this form does not guarantee affiliation; it will be reviewed and verified by the Council.</li>
            <li>– The Council may seek additional documents or conduct a physical inspection before taking a decision.</li>
            <li>– Incomplete applications or applications without the required enclosures may be returned unprocessed.</li>
            <li>– For queries, contact the Indian Technical Vocational and Training Education Council office using the details on the Council’s website.</li>
          </ul>
        </Box>
      </A4>
    </>
  );
}
