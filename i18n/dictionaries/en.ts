import { ic, tone, type Field, type Link, type NavItem } from "./helpers";

export const en = {
  meta: {
    title: "IVEC | Indian Vocational Education Council",
    description:
      "A national platform for vocational education, skill development and industry-oriented training across India.",
  },

  common: {
    home: "Home",
    duration: "Duration",
    eligibility: "Eligibility",
    category: "Category",
    mode: "Mode of training",
    viewDetails: "View details",
    applyNow: "Apply Now",
    enquire: "Enquire Now",
    contactUs: "Contact Us",
    comingSoon: "Coming soon",
    new: "New",
    viewAll: "View All",
    year: "Year",
    years: "Years",
    breadcrumb: "Breadcrumb",
    onThisPage: "On this page",
  },

  topBar: {
    govtHi: "भारत सरकार",
    govtEn: "Government of India",
    skip: "Skip to Main Content",
    textSize: "Text size",
    language: "Language",
  },

  header: { homeLabel: "IVEC home" },

  nav: {
    home: "Home",
    register: "Register",
    registerLong: "Student Registration",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: [
      {
        label: "About IVEC",
        href: "/about",
        children: [
          { label: "Overview", href: "/about" },
          { label: "Vision & Mission", href: "/about#vision" },
          { label: "Governing Body", href: "/about#governance" },
        ],
      },
      {
        label: "Courses",
        href: "/courses",
        children: [
          { label: "All Courses", href: "/courses" },
          { label: "IT / Computer Courses", href: "/courses#it" },
          { label: "Vocational / ITI Courses", href: "/courses#vocational" },
          { label: "Teacher Training Courses", href: "/courses#teacher" },
          { label: "Allied & Health Courses", href: "/courses#allied" },
        ],
      },
      {
        label: "Affiliation",
        href: "/affiliation",
        children: [
          { label: "Affiliation Process", href: "/affiliation" },
          { label: "Apply for Affiliation", href: "/affiliation#apply" },
          { label: "Affiliated Centres", href: "/affiliation#centres" },
        ],
      },
      {
        label: "Student Zone",
        href: "/student-zone",
        children: [
          { label: "Admission Process", href: "/student-zone" },
          { label: "Examinations", href: "/student-zone#exams" },
          { label: "Results", href: "/student-zone#results" },
        ],
      },
      {
        label: "Verification",
        href: "/verification",
        children: [
          { label: "Certificate Verification", href: "/verification#certificate" },
          { label: "Centre Verification", href: "/verification#centre" },
        ],
      },
      {
        label: "Resources",
        href: "/resources",
        children: [
          { label: "Downloads", href: "/resources#downloads" },
          { label: "Guidelines", href: "/resources#guidelines" },
          { label: "FAQs", href: "/resources#faqs" },
        ],
      },
      { label: "Contact Us", href: "/contact" },
    ] as NavItem[],
  },

  /* ───────────── Landing page ───────────── */

  hero: {
    kicker: "IVEC",
    titleA: "Bridging Education",
    titleB: "with Employability",
    text: "A national platform for vocational education, skill development and industry-oriented training.",
    explore: "Explore Courses",
    register: "Student Registration",
  },

  heroStats: [
    { icon: ic("graduation"), value: 10, suffix: "L+", label: "Trained Learners" },
    { icon: ic("landmark"), value: 2000, suffix: "+", label: "Affiliated Centres" },
    { icon: ic("book"), value: 500, suffix: "+", label: "Vocational Courses" },
    { icon: ic("award"), value: null, suffix: "", label: "National Level", sub: "Certification & Recognition" },
  ],

  aboutSection: {
    eyebrow: "About IVEC",
    title: "Indian Vocational Education Council (IVEC)",
    text: "A national-level body committed to promoting and strengthening vocational education and training across India, with a focus on skill development, employability and inclusive growth.",
    knowMore: "Know More",
    photos: [
      { alt: "Student technician operating a machine in a training workshop", label: "Engineering & Technical" },
      { alt: "Healthcare trainee in a lab coat with a stethoscope", label: "Healthcare" },
      { alt: "Hospitality trainee chef plating a dish", label: "Hospitality" },
    ],
  },

  aboutFeatures: [
    { icon: ic("settings"), label: "Quality Skill Training", text: "Industry-aligned curriculum and trained instructors" },
    { icon: ic("users"), label: "Industry Collaboration", text: "Partnerships for internships and placements" },
    { icon: ic("badge"), label: "Recognition & Certification", text: "Nationally recognised certificates" },
    { icon: ic("chart"), label: "Employment Opportunities", text: "Career guidance and placement support" },
  ],

  programmesSection: {
    title: "Explore Our Vocational Programmes",
    text: "Choose from a wide range of industry-oriented courses across multiple sectors.",
    viewAll: "View All Courses",
  },

  programmes: [
    { icon: ic("settings"), label: "Engineering & Technical" },
    { icon: ic("laptop"), label: "IT & Digital Skills" },
    { icon: ic("heart"), label: "Healthcare & Paramedical" },
    { icon: ic("hotel"), label: "Hospitality & Tourism" },
    { icon: ic("scissors"), label: "Beauty & Wellness" },
    { icon: ic("shirt"), label: "Fashion & Apparel" },
    { icon: ic("hardhat"), label: "Construction & Infrastructure" },
    { icon: ic("car"), label: "Automotive & Manufacturing" },
    { icon: ic("leaf"), label: "Agriculture & Allied Sectors" },
  ],

  whySection: {
    title: "Why Choose IVEC?",
    text: "A trusted national platform for quality vocational education and skill development.",
    imageAlt: "IVEC campus building with the Indian flag",
  },

  whyChoose: [
    { icon: ic("book"), label: "Industry-Relevant Curriculum", text: "Courses designed with industry experts" },
    { icon: ic("award"), label: "National Level Certification", text: "Certificates recognised across India" },
    { icon: ic("network"), label: "Wide Network of Training Centres", text: "2,000+ affiliated centres nationwide" },
    { icon: ic("chart"), label: "Focus on Employability", text: "Practical training with placement support" },
  ],

  admissionSection: {
    eyebrow: "Admission Process",
    title: "Get Enrolled in 4 Simple Steps",
  },

  admissionSteps: [
    { icon: ic("user"), title: "Register", text: "Create your student account" },
    { icon: ic("search"), title: "Choose a Course", text: "Select from a wide range of programmes" },
    { icon: ic("card"), title: "Enroll & Pay", text: "Complete the enrollment process" },
    { icon: ic("award"), title: "Learn & Get Certified", text: "Receive a nationally recognized certificate" },
  ],

  updatesSection: {
    label: "Updates and announcements",
    updates: "Latest Updates",
    announcements: "Announcements",
  },

  latestUpdates: [
    { title: "Admission Open for July 2026 Session", date: "20 Nov 2026", isNew: true },
    { title: "Affiliation Application Invited for New Centres", date: "15 Nov 2026", isNew: true },
    { title: "Revised Course List for 2026–27", date: "10 Nov 2026", isNew: true },
  ],

  announcements: [
    { title: "Student Registration Portal is Now Live" },
    { title: "New Vocational Courses Added for 2026–27" },
    { title: "Inviting Applications for Training Partner Affiliation" },
  ],

  initiativesTitle: "Key Initiatives",
  initiatives: [
    { icon: ic("presentation"), title: "Skill India", text: "Strengthening the vocational ecosystem across India.", tone: tone("blue") },
    { icon: ic("book"), title: "NEP 2020", text: "Aligned with the National Education Policy 2020.", tone: tone("orange") },
    { icon: ic("users"), title: "Apprenticeship", text: "Industry-linked training for real-world exposure.", tone: tone("green") },
    { icon: ic("monitor"), title: "Digital Skills", text: "Promoting future-ready digital and emerging skills.", tone: tone("rose") },
  ],

  impactSection: {
    title: "Impact at a Glance",
    note: "*Placement support through industry partnerships and training centres.",
    partnersTitle: "Our Partners",
  },

  impactStats: [
    { icon: ic("users"), value: 10, suffix: "L+", label: "Learners Trained" },
    { icon: ic("landmark"), value: 2000, suffix: "+", label: "Affiliated Centres" },
    { icon: ic("certificate"), value: 500, suffix: "+", label: "Career-Oriented Courses" },
    { icon: ic("briefcase"), value: 80, suffix: "%+", label: "Placement Support*" },
  ],

  // Add a `logo` path (e.g. "/logos/skill-india.png") once official logo files are placed in public/logos.
  partners: [
    { name: "Skill India", sub: "कौशल भारत - कुशल भारत" },
    { name: "NSDC", sub: "National Skill Development Corporation" },
    { name: "MSDE", sub: "Ministry of Skill Development & Entrepreneurship" },
    { name: "AICTE", sub: "All India Council for Technical Education" },
  ] as { name: string; sub: string; logo?: string }[],

  footer: {
    orgName: "Indian Vocational Education Council (IVEC)",
    orgNameHi: "राष्ट्रीय व्यावसायिक शिक्षा और प्रशिक्षण परिषद",
    tagline: "(A National Council for Vocational Education and Training)",
    quickTitle: "Quick Links",
    quick: [
      { label: "About IVEC", href: "/about" },
      { label: "Courses", href: "/courses" },
      { label: "Affiliation", href: "/affiliation" },
      { label: "Student Services", href: "/student-zone" },
    ] as Link[],
    resourcesTitle: "Resources",
    resources: [
      { label: "Downloads", href: "/resources#downloads" },
      { label: "Guidelines", href: "/resources#guidelines" },
      { label: "FAQs", href: "/resources#faqs" },
      { label: "Learning Resources", href: "/resources#learning" },
    ] as Link[],
    contactTitle: "Contact Us",
    address: "New Delhi, India",
    copyright: "© 2026 Indian Vocational Education Council (IVEC). All Rights Reserved.",
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ] as Link[],
  },

  /* ───────────── Forms (no backend yet: they open the visitor's email app) ───────────── */

  forms: {
    submit: "Send via Email",
    sentTitle: "Your email app has been opened",
    sentText:
      "Please press “Send” in your email app to complete the request. If nothing opened, write to us at the email address below.",
    required: "Required",
    select: "Select",
    noteMailto:
      "Submitting opens your email app with the details filled in. Our team will reply within 2 working days.",
  },

  /* ───────────── Inner pages ───────────── */

  aboutPage: {
    title: "About IVEC",
    intro:
      "Indian Vocational Education Council (IVEC) is an autonomous organisation working to make quality vocational education and skill training accessible to every learner in India.",
    toc: [
      { label: "Who We Are", href: "#overview" },
      { label: "Vision & Mission", href: "#vision" },
      { label: "Objectives & Functions", href: "#functions" },
      { label: "How Certification Works", href: "#certification" },
      { label: "Chairman’s Message", href: "#chairman" },
      { label: "Governing Body", href: "#governance" },
    ] as Link[],
    overview: {
      eyebrow: "Who We Are",
      title: "An autonomous council for skill-based education",
      paras: [
        "IVEC designs job-oriented diploma and certificate programmes, affiliates training centres that meet its standards, conducts examinations and awards certificates that can be verified online.",
        "As an autonomous body, IVEC is governed by its own Governing Body. It sets its own curriculum, examination and certification standards, and reviews them regularly with academic and industry experts so that what students learn matches what employers need.",
        "Through a growing network of affiliated study centres, IVEC brings practical, affordable training closer to learners in towns and villages — including school pass-outs, working youth and women seeking self-employment.",
      ],
      facts: [
        { icon: ic("landmark"), label: "Autonomous Body", text: "Own governing, academic and examination bodies" },
        { icon: ic("network"), label: "Centre Network", text: "Training delivered through affiliated study centres" },
        { icon: ic("certificate"), label: "Verifiable Certificates", text: "Every certificate can be checked online" },
        { icon: ic("briefcase"), label: "Job-Oriented", text: "Practical, skill-first course design" },
      ],
    },
    vision: {
      title: "Vision & Mission",
      visionTitle: "Our Vision",
      vision:
        "A skilled, self-reliant India where every young person has access to quality vocational education that leads to dignified work and livelihood.",
      missionTitle: "Our Mission",
      mission: [
        "Offer industry-relevant, practical courses that are affordable and easy to access.",
        "Build a nationwide network of well-equipped, quality-assured training centres.",
        "Conduct fair, transparent assessments and issue certificates that can be verified.",
        "Support learners with career guidance, apprenticeship links and self-employment skills.",
        "Promote skill education among women, rural youth and under-served communities.",
      ],
    },
    functions: {
      title: "Objectives & Functions",
      text: "What IVEC does, from course design to the certificate in a student’s hand.",
      items: [
        { icon: ic("book"), title: "Curriculum Development", text: "Designing course structures, syllabi and learning outcomes with subject and industry experts." },
        { icon: ic("landmark"), title: "Affiliation of Centres", text: "Inspecting and affiliating study centres that meet infrastructure, faculty and quality norms." },
        { icon: ic("presentation"), title: "Trainer Development", text: "Orienting centre faculty on curriculum delivery, practical training and assessment." },
        { icon: ic("search"), title: "Assessment & Examination", text: "Conducting theory and practical examinations under a common, transparent process." },
        { icon: ic("certificate"), title: "Certification & Verification", text: "Issuing marksheets and certificates, with online verification for students and employers." },
        { icon: ic("briefcase"), title: "Industry & Career Linkages", text: "Connecting learners with apprenticeships, placement drives and self-employment guidance." },
      ],
    },
    certification: {
      title: "How Certification Works",
      text: "A simple, transparent path from admission to a verifiable certificate.",
      steps: [
        { title: "Enrol", text: "Take admission in a course at an IVEC-affiliated study centre." },
        { title: "Train", text: "Attend classroom and practical sessions as per the IVEC syllabus." },
        { title: "Assessment", text: "Appear for theory and practical examinations conducted by IVEC." },
        { title: "Certificate", text: "Successful candidates receive a marksheet and certificate from IVEC." },
        { title: "Verify", text: "Anyone can verify the certificate online using the enrolment number." },
      ],
    },
    chairman: {
      title: "Chairman’s Message",
      message: [
        "Skills are the most direct bridge between education and a dignified livelihood. Every year, lakhs of young people complete school without a clear path to work. IVEC exists to give them that path — through courses that are practical, affordable and close to home.",
        "Our promise to students is simple: learn real skills, be assessed fairly, and receive a certificate that you can be proud of and that anyone can verify. Our promise to our study centres is equally simple: clear standards, honest support and a partnership that grows with you.",
        "I invite every learner, parent, educator and industry partner to join us in building a skilled and self-reliant India.",
      ],
      signoff: "Chairman",
      org: "Indian Vocational Education Council",
    },
    governance: {
      title: "Governing Body",
      text: "IVEC functions through the following bodies, each with a clear responsibility.",
      items: [
        { icon: ic("landmark"), title: "Governing Council", text: "Sets policy, approves budgets and oversees the overall functioning of the Council." },
        { icon: ic("book"), title: "Academic Council", text: "Approves courses, syllabi and learning outcomes, and reviews them regularly." },
        { icon: ic("search"), title: "Examination Board", text: "Plans and conducts examinations, moderates results and safeguards their integrity." },
        { icon: ic("network"), title: "Affiliation Committee", text: "Evaluates centre applications, conducts inspections and monitors quality." },
      ],
    },
  },

  coursesPage: {
    title: "Our Courses",
    intro: "Job-oriented diploma programmes across IT, technical trades, teacher training and allied sectors.",
    jump: "Browse by category",
    courseCount: "courses",
    infoTitle: "Before you apply",
    info: [
      "Minimum eligibility for most courses is 10th pass; PGDCA requires graduation.",
      "Fees start from ₹5,000 and vary by course and study centre.",
      "Training is delivered at IVEC-affiliated study centres, with practical sessions.",
    ],
    learn: "What you will learn",
    careers: "Career opportunities",
    overview: "Course overview",
    related: "Other courses in this category",
    applyTitle: "Interested in this course?",
    applyText: "Send us an admission enquiry and we will connect you with the nearest study centre.",
    backToCourses: "All courses",
    modeValue: "Classroom + practical training at an affiliated study centre",
    certificate: "Certificate",
    certificateValue: "Diploma / marksheet issued by IVEC, verifiable online",
    feesNote: "Fees vary by study centre",
  },

  affiliationPage: {
    title: "Affiliation",
    intro:
      "Partner with IVEC to run job-oriented courses at your institute, coaching centre or training facility.",
    benefitsTitle: "Benefits of IVEC affiliation",
    benefits: [
      { icon: ic("book"), title: "Ready Curriculum", text: "Approved syllabi, course structure and teaching guidelines for every course." },
      { icon: ic("certificate"), title: "Verifiable Certificates", text: "Your students receive IVEC certificates that can be verified online." },
      { icon: ic("presentation"), title: "Trainer Orientation", text: "Orientation for your faculty on teaching and practical assessment." },
      { icon: ic("monitor"), title: "Centre Login", text: "Manage admissions, enrolments and exams through the centre portal." },
      { icon: ic("badge"), title: "Brand & Marketing Support", text: "Use of IVEC affiliated-centre identity and admission material." },
      { icon: ic("briefcase"), title: "Business Guidance", text: "Support to grow enrolments and run the centre sustainably." },
    ],
    requirementsTitle: "Basic requirements",
    requirements: [
      "A classroom of at least 200 sq. ft. with proper seating, lighting and ventilation",
      "Lab or practical area as needed for the courses applied for (e.g. computer lab, workshop)",
      "Qualified faculty for each course offered",
      "Valid identity and address proof of the centre head, and ownership or rent proof of the premises",
      "Photographs of the premises — exterior, classroom and lab",
    ],
    processTitle: "Affiliation process",
    process: [
      { title: "Apply", text: "Submit the application with centre details." },
      { title: "Documents", text: "Share the required documents and photographs." },
      { title: "Inspection", text: "Physical or online inspection of the premises." },
      { title: "Approval", text: "Affiliation letter and centre code are issued." },
      { title: "Start Admissions", text: "Get centre login and begin enrolling students." },
    ],
    applyTitle: "Apply for Affiliation",
    applyText: "Fill in your centre details and our affiliation team will contact you.",
    applySubject: "Affiliation enquiry",
    applyFields: [
      { name: "centre", label: "Centre / institute name", required: true },
      { name: "person", label: "Contact person", required: true },
      { name: "phone", label: "Mobile number", type: "tel", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "city", label: "City / district & state", required: true },
      { name: "courses", label: "Courses you want to offer", type: "textarea" },
    ] as Field[],
    centresTitle: "Affiliated Centres",
    centresText:
      "A searchable list of affiliated centres will be published here. Until then, contact us with your city or district and we will share the nearest centre, or check a centre code on the verification page.",
    centresVerify: "Verify a centre",
  },

  studentPage: {
    title: "Student Zone",
    intro: "Everything you need from admission to examination and result.",
    toc: [
      { label: "Admission Process", href: "#admission" },
      { label: "Admission Enquiry", href: "#register" },
      { label: "Examinations", href: "#exams" },
      { label: "Results", href: "#results" },
    ] as Link[],
    admissionTitle: "Admission Process",
    documentsTitle: "Documents required",
    documents: [
      "Marksheet of the last qualifying examination (10th / 12th / graduation)",
      "Aadhaar card or any government photo ID",
      "Two recent passport-size photographs",
      "Mobile number and email address",
    ],
    registerTitle: "Admission Enquiry",
    registerText: "Tell us which course you are interested in. We will connect you with a study centre near you.",
    registerSubject: "Admission enquiry",
    registerFields: [
      { name: "name", label: "Full name", required: true },
      { name: "phone", label: "Mobile number", type: "tel", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "course", label: "Course", type: "select", options: "courses", required: true },
      { name: "qualification", label: "Highest qualification", type: "select", options: ["10th", "12th", "Graduation", "Post-graduation"] },
      { name: "city", label: "City / district & state", required: true },
      { name: "message", label: "Message", type: "textarea" },
    ] as Field[],
    examsTitle: "Examinations",
    exams: [
      { title: "Exam schedule", text: "Examinations are held at the end of each semester or year, as per the course structure. Dates are announced on the Notices page and through your study centre." },
      { title: "Admit card", text: "Admit cards are issued through your study centre about 7–10 days before the examination. Carry it with a photo ID to the exam." },
      { title: "Theory & practical", text: "Each course has a theory paper and a practical / viva component. Minimum 40% in each is needed to pass." },
    ],
    resultsTitle: "Results",
    results: [
      { title: "Declaration", text: "Results are usually declared within 30–45 days of the examination and shared with your study centre." },
      { title: "Marksheet & certificate", text: "Marksheets and certificates are dispatched to the study centre for distribution to students." },
      { title: "Online verification", text: "Your certificate can be verified online with your enrolment number." },
    ],
    verifyCta: "Verify a certificate",
  },

  verificationPage: {
    title: "Verification",
    intro: "Verify an IVEC student certificate or an affiliated study centre.",
    certificateTitle: "Certificate Verification",
    certificateText: "Enter the enrolment number and date of birth printed on the marksheet or certificate.",
    certificateSubject: "Certificate verification request",
    certificateFields: [
      { name: "enrolment", label: "Enrolment / certificate number", required: true },
      { name: "dob", label: "Date of birth", type: "date", required: true },
      { name: "name", label: "Student name (as on certificate)" },
      { name: "requester", label: "Your name / organisation", required: true },
      { name: "email", label: "Your email", type: "email", required: true },
    ] as Field[],
    centreTitle: "Centre Verification",
    centreText: "Check whether a study centre is affiliated with IVEC before taking admission.",
    centreSubject: "Centre verification request",
    centreFields: [
      { name: "code", label: "Centre code", required: true },
      { name: "centre", label: "Centre name & city" },
      { name: "email", label: "Your email", type: "email", required: true },
    ] as Field[],
    notice:
      "Instant online verification is being set up. Until it goes live, requests are answered by email within 2 working days.",
    alertTitle: "Beware of fake certificates",
    alertText:
      "IVEC certificates are issued only through affiliated study centres. If anyone offers a certificate without admission, training and examination, please report it to us.",
  },

  resourcesPage: {
    title: "Resources",
    intro: "Notices, downloads, guidelines and answers to common questions.",
    toc: [
      { label: "Notices", href: "#notices" },
      { label: "Downloads", href: "#downloads" },
      { label: "Guidelines", href: "#guidelines" },
      { label: "Learning Resources", href: "#learning" },
      { label: "FAQs", href: "#faqs" },
    ] as Link[],
    noticesTitle: "Notices & Announcements",
    downloadsTitle: "Downloads",
    downloads: [
      { title: "Prospectus 2026–27", type: "PDF" },
      { title: "Admission Form", type: "PDF" },
      { title: "Centre Affiliation Form", type: "PDF" },
      { title: "Course-wise Syllabus", type: "PDF" },
      { title: "Examination Guidelines", type: "PDF" },
    ],
    guidelinesTitle: "Guidelines",
    guidelines: [
      {
        title: "For students",
        items: [
          "Take admission only at an IVEC-affiliated centre — verify the centre code first.",
          "Keep your enrolment number, fee receipts and admit card safely.",
          "Maintain at least 75% attendance to be eligible for the examination.",
          "Check notices regularly for exam dates and results.",
        ],
      },
      {
        title: "For study centres",
        items: [
          "Enrol students within the admission window announced for each session.",
          "Follow the approved syllabus and keep attendance and practical records.",
          "Display the affiliation certificate and fee details at the centre.",
          "Conduct examinations strictly as per IVEC instructions.",
        ],
      },
    ],
    learningTitle: "Learning Resources",
    learningText:
      "Course-wise study material, practice question sets and video lessons will be made available to enrolled students through the student login.",
    faqsTitle: "Frequently Asked Questions",
    faqs: [
      { q: "Who can take admission in IVEC courses?", a: "Most diploma courses need a 10th pass. PGDCA requires graduation. Check the eligibility shown on each course page." },
      { q: "Where are classes held?", a: "Classes and practical training are held at IVEC-affiliated study centres. Contact us to find a centre near you." },
      { q: "What are the fees?", a: "Fees start from ₹5,000 and vary by course and study centre. Your centre will share the exact fee structure." },
      { q: "How can I verify my certificate?", a: "Use the Certificate Verification form on the Verification page with your enrolment number and date of birth." },
      { q: "How can my institute become an IVEC study centre?", a: "Apply through the Affiliation page. Our team will guide you through documents, inspection and approval." },
      { q: "Is IVEC an autonomous body?", a: "Yes. IVEC functions as an autonomous council with its own governing, academic and examination bodies." },
    ],
  },

  contactPage: {
    title: "Contact Us",
    intro: "Questions about courses, admission, affiliation or verification? We are here to help.",
    address: "Address",
    email: "Email",
    phone: "Phone",
    hours: "Office hours",
    hoursValue: "Monday – Saturday, 10:00 AM – 5:30 PM",
    formTitle: "Send us a message",
    formSubject: "Website enquiry",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "phone", label: "Mobile number", type: "tel" },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "topic", label: "Topic", type: "select", options: ["Admission", "Affiliation", "Examination / Result", "Verification", "Other"] },
      { name: "message", label: "Message", type: "textarea", required: true },
    ] as Field[],
  },

  legal: {
    updated: "Last updated: December 2026",
    privacy: {
      title: "Privacy Policy",
      sections: [
        { h: "Information we collect", p: "When you contact us or send an enquiry, we receive the details you choose to share, such as your name, phone number, email and course of interest." },
        { h: "How we use it", p: "We use these details only to respond to your request, process admissions, affiliations and verifications, and share important updates." },
        { h: "Sharing", p: "We do not sell your information. Details may be shared with the relevant study centre to process your admission." },
        { h: "Contact", p: "For any privacy question or to ask us to delete your details, write to us at the email address given on the Contact page." },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      sections: [
        { h: "Use of this website", p: "The content of this website is for general information about IVEC, its courses and services. It may be updated without notice." },
        { h: "Courses and fees", p: "Course structure, eligibility and fees may change. The details confirmed by your study centre at the time of admission apply." },
        { h: "Certificates", p: "Certificates are issued only to candidates who complete the course and pass the examination through an affiliated study centre." },
        { h: "Intellectual property", p: "Text, logos and material on this website may not be reproduced without written permission from IVEC." },
      ],
    },
    disclaimer: {
      title: "Disclaimer",
      sections: [
        { h: "Accuracy", p: "We try to keep the information on this website accurate and up to date, but it is provided “as is”. Please confirm important details with us before acting on them." },
        { h: "External links", p: "Links to other websites are given for convenience only. IVEC is not responsible for their content." },
        { h: "Fraud warning", p: "IVEC does not issue certificates without admission, training and examination. Beware of agents promising certificates otherwise, and report them to us." },
      ],
    },
  },
};

export type Dictionary = typeof en;
