// Course catalogue (17 courses across 4 categories). Text is kept per language.
import type { IconName } from "@/components/Icon";
import type { Locale } from "@/i18n/config";

export type CategoryId = "it" | "vocational" | "teacher" | "allied";

type L = Record<Locale, string>;
type LList = Record<Locale, string[]>;

export const categories: { id: CategoryId; icon: IconName; name: L; text: L }[] = [
  {
    id: "it",
    icon: "laptop",
    name: { en: "IT / Computer Courses", hi: "आईटी / कंप्यूटर पाठ्यक्रम" },
    text: {
      en: "Practical computer knowledge and digital skills for office, business and IT careers.",
      hi: "ऑफ़िस, व्यवसाय और आईटी करियर के लिए व्यावहारिक कंप्यूटर ज्ञान और डिजिटल कौशल।",
    },
  },
  {
    id: "vocational",
    icon: "settings",
    name: { en: "Vocational / ITI Courses", hi: "व्यावसायिक / आईटीआई पाठ्यक्रम" },
    text: {
      en: "Hands-on technical and trade skills for specific jobs and self-employment.",
      hi: "विशिष्ट नौकरियों और स्वरोज़गार के लिए व्यावहारिक तकनीकी और ट्रेड कौशल।",
    },
  },
  {
    id: "teacher",
    icon: "presentation",
    name: { en: "Teacher Training Courses", hi: "शिक्षक प्रशिक्षण पाठ्यक्रम" },
    text: {
      en: "Teaching skills, classroom management and child development for early-years educators.",
      hi: "प्रारंभिक कक्षाओं के शिक्षकों के लिए शिक्षण कौशल, कक्षा प्रबंधन और बाल विकास।",
    },
  },
  {
    id: "allied",
    icon: "heart",
    name: { en: "Allied & Health Courses", hi: "संबद्ध एवं स्वास्थ्य पाठ्यक्रम" },
    text: {
      en: "Applied science and support skills for allied and health-related sectors.",
      hi: "संबद्ध और स्वास्थ्य से जुड़े क्षेत्रों के लिए अनुप्रयुक्त विज्ञान और सहायक कौशल।",
    },
  },
];

export type Course = {
  slug: string;
  abbr: string;
  /** Official course ID, e.g. "CHM/Q1001". */
  code?: string;
  category: CategoryId;
  /** Exam years (portal subjects, admit cards). A course shorter than a year still has 1. */
  years: number;
  /** Shown as the duration instead of `years` for courses shorter than a year. */
  months?: number;
  /** Language(s) of teaching and exams. */
  medium?: L;
  eligibility: L;
  name: L;
  summary: L;
  learn: LList;
  careers: LList;
};

const TENTH: L = { en: "10th pass", hi: "10वीं उत्तीर्ण" };

export const courses: Course[] = [
  /* ── IT / Computer ── */
  {
    slug: "adca",
    abbr: "ADCA",
    category: "it",
    years: 1,
    eligibility: TENTH,
    name: { en: "Advance Diploma in Computer Application", hi: "एडवांस डिप्लोमा इन कंप्यूटर एप्लीकेशन" },
    summary: {
      en: "A complete one-year computer course covering office tools, accounting software, internet and basic programming — ideal for office and data jobs.",
      hi: "ऑफ़िस टूल्स, अकाउंटिंग सॉफ़्टवेयर, इंटरनेट और बेसिक प्रोग्रामिंग को कवर करने वाला एक वर्षीय संपूर्ण कंप्यूटर पाठ्यक्रम — ऑफ़िस और डेटा से जुड़ी नौकरियों के लिए उपयुक्त।",
    },
    learn: {
      en: ["Computer fundamentals & Windows", "MS Word, Excel & PowerPoint", "Tally / accounting with GST", "Internet, email & digital payments", "Basics of HTML and programming"],
      hi: ["कंप्यूटर की मूल बातें और विंडोज़", "एमएस वर्ड, एक्सेल और पावरपॉइंट", "टैली / जीएसटी के साथ अकाउंटिंग", "इंटरनेट, ईमेल और डिजिटल भुगतान", "एचटीएमएल और प्रोग्रामिंग की मूल बातें"],
    },
    careers: {
      en: ["Computer operator", "Data entry operator", "Office assistant", "Accounts assistant"],
      hi: ["कंप्यूटर ऑपरेटर", "डेटा एंट्री ऑपरेटर", "ऑफ़िस सहायक", "अकाउंट्स सहायक"],
    },
  },
  {
    slug: "dcs",
    abbr: "DCS",
    category: "it",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Computer Science", hi: "डिप्लोमा इन कंप्यूटर साइंस" },
    summary: {
      en: "Builds a strong base in how computers work — hardware, operating systems, programming logic and databases.",
      hi: "कंप्यूटर कैसे काम करता है, इसकी मज़बूत नींव — हार्डवेयर, ऑपरेटिंग सिस्टम, प्रोग्रामिंग लॉजिक और डेटाबेस।",
    },
    learn: {
      en: ["Computer organisation & hardware", "Operating systems", "Programming in C", "Database basics (SQL)", "Networking fundamentals"],
      hi: ["कंप्यूटर संरचना और हार्डवेयर", "ऑपरेटिंग सिस्टम", "सी में प्रोग्रामिंग", "डेटाबेस की मूल बातें (SQL)", "नेटवर्किंग की मूल बातें"],
    },
    careers: {
      en: ["Junior programmer", "IT support assistant", "Computer lab assistant", "Computer instructor"],
      hi: ["जूनियर प्रोग्रामर", "आईटी सपोर्ट सहायक", "कंप्यूटर लैब सहायक", "कंप्यूटर प्रशिक्षक"],
    },
  },
  {
    slug: "pgdca",
    abbr: "PGDCA",
    category: "it",
    years: 1,
    eligibility: { en: "Graduation in any stream", hi: "किसी भी विषय में स्नातक" },
    name: { en: "PG Diploma in Computer Applications", hi: "पीजी डिप्लोमा इन कंप्यूटर एप्लीकेशन्स" },
    summary: {
      en: "A one-year postgraduate diploma for graduates who want a career in IT — programming, databases, web and software applications.",
      hi: "आईटी में करियर चाहने वाले स्नातकों के लिए एक वर्षीय स्नातकोत्तर डिप्लोमा — प्रोग्रामिंग, डेटाबेस, वेब और सॉफ़्टवेयर एप्लीकेशन्स।",
    },
    learn: {
      en: ["Programming in C / Python", "Database management (DBMS & SQL)", "Web design (HTML, CSS, JavaScript)", "Software engineering basics", "Office automation & accounting"],
      hi: ["सी / पायथन में प्रोग्रामिंग", "डेटाबेस प्रबंधन (DBMS और SQL)", "वेब डिज़ाइन (HTML, CSS, JavaScript)", "सॉफ़्टवेयर इंजीनियरिंग की मूल बातें", "ऑफ़िस ऑटोमेशन और अकाउंटिंग"],
    },
    careers: {
      en: ["Programmer / developer", "Web designer", "System administrator", "Computer teacher"],
      hi: ["प्रोग्रामर / डेवलपर", "वेब डिज़ाइनर", "सिस्टम एडमिनिस्ट्रेटर", "कंप्यूटर शिक्षक"],
    },
  },

  /* ── Vocational / ITI ── */
  {
    slug: "iti-electrician",
    abbr: "ELECTRICIAN",
    category: "vocational",
    years: 2,
    eligibility: TENTH,
    name: { en: "ITI Trade – Diploma in Electrician", hi: "आईटीआई ट्रेड – डिप्लोमा इन इलेक्ट्रीशियन" },
    summary: {
      en: "Two-year trade training in domestic and industrial wiring, electrical machines and safe working practices.",
      hi: "घरेलू और औद्योगिक वायरिंग, विद्युत मशीनों और सुरक्षित कार्य पद्धतियों में दो वर्षीय ट्रेड प्रशिक्षण।",
    },
    learn: {
      en: ["Electrical safety & tools", "House and industrial wiring", "Motors, transformers & generators", "Measuring instruments", "Fault finding and repair"],
      hi: ["विद्युत सुरक्षा और औज़ार", "घरेलू और औद्योगिक वायरिंग", "मोटर, ट्रांसफ़ॉर्मर और जनरेटर", "मापन उपकरण", "खराबी ढूँढना और मरम्मत"],
    },
    careers: {
      en: ["Electrician", "Maintenance technician", "Wireman", "Self-employed electrical contractor"],
      hi: ["इलेक्ट्रीशियन", "मेंटेनेंस तकनीशियन", "वायरमैन", "स्व-रोज़गार विद्युत ठेकेदार"],
    },
  },
  {
    slug: "iti-plumber",
    abbr: "PLUMBER",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "ITI Trade – Plumber (Vocational Training)", hi: "आईटीआई ट्रेड – प्लंबर (व्यावसायिक प्रशिक्षण)" },
    summary: {
      en: "One-year practical training in pipe fitting, sanitary installation and water-supply systems for homes and buildings.",
      hi: "घरों और भवनों के लिए पाइप फ़िटिंग, सैनिटरी इंस्टॉलेशन और जल-आपूर्ति प्रणालियों में एक वर्षीय व्यावहारिक प्रशिक्षण।",
    },
    learn: {
      en: ["Pipes, fittings & tools", "Water supply & drainage systems", "Sanitary fixtures installation", "Leak detection and repair", "Site safety & estimation"],
      hi: ["पाइप, फ़िटिंग और औज़ार", "जल आपूर्ति और ड्रेनेज प्रणाली", "सैनिटरी फ़िक्स्चर लगाना", "लीकेज ढूँढना और मरम्मत", "साइट सुरक्षा और अनुमान"],
    },
    careers: {
      en: ["Plumber", "Plumbing supervisor", "Building maintenance staff", "Self-employed plumber"],
      hi: ["प्लंबर", "प्लंबिंग सुपरवाइज़र", "भवन रखरखाव कर्मचारी", "स्व-रोज़गार प्लंबर"],
    },
  },
  {
    slug: "iti-fitter",
    abbr: "FITTER",
    category: "vocational",
    years: 2,
    eligibility: TENTH,
    name: { en: "ITI Trade – Fitter (Vocational Training)", hi: "आईटीआई ट्रेड – फ़िटर (व्यावसायिक प्रशिक्षण)" },
    summary: {
      en: "Two-year mechanical trade covering measuring, marking, cutting, drilling and assembly of machine parts.",
      hi: "मशीन पुर्ज़ों के मापन, मार्किंग, कटिंग, ड्रिलिंग और असेंबली को कवर करने वाला दो वर्षीय यांत्रिक ट्रेड।",
    },
    learn: {
      en: ["Engineering drawing basics", "Measuring & marking tools", "Filing, drilling and threading", "Fitting & assembly", "Workshop safety"],
      hi: ["इंजीनियरिंग ड्रॉइंग की मूल बातें", "मापन और मार्किंग औज़ार", "फ़ाइलिंग, ड्रिलिंग और थ्रेडिंग", "फ़िटिंग और असेंबली", "वर्कशॉप सुरक्षा"],
    },
    careers: {
      en: ["Fitter in manufacturing units", "Maintenance fitter", "Machine assembler", "Apprentice in industry"],
      hi: ["विनिर्माण इकाइयों में फ़िटर", "मेंटेनेंस फ़िटर", "मशीन असेंबलर", "उद्योग में अप्रेंटिस"],
    },
  },
  {
    slug: "deh-1-year",
    abbr: "D.E.H.",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Electronics & Hardware", hi: "डिप्लोमा इन इलेक्ट्रॉनिक्स एंड हार्डवेयर" },
    summary: {
      en: "One-year course in electronic components, circuits and computer / mobile hardware repair.",
      hi: "इलेक्ट्रॉनिक घटकों, सर्किट और कंप्यूटर / मोबाइल हार्डवेयर मरम्मत में एक वर्षीय पाठ्यक्रम।",
    },
    learn: {
      en: ["Electronic components & soldering", "Basic circuits and power supplies", "Computer assembly & troubleshooting", "Mobile phone repair basics", "Use of multimeter and test tools"],
      hi: ["इलेक्ट्रॉनिक घटक और सोल्डरिंग", "बेसिक सर्किट और पावर सप्लाई", "कंप्यूटर असेंबली और समस्या समाधान", "मोबाइल फ़ोन मरम्मत की मूल बातें", "मल्टीमीटर और जाँच उपकरणों का उपयोग"],
    },
    careers: {
      en: ["Hardware technician", "Mobile repair technician", "Service engineer assistant", "Own repair shop"],
      hi: ["हार्डवेयर तकनीशियन", "मोबाइल मरम्मत तकनीशियन", "सर्विस इंजीनियर सहायक", "अपनी मरम्मत दुकान"],
    },
  },
  {
    slug: "deh-3-year",
    abbr: "D.E.H.",
    category: "vocational",
    years: 3,
    eligibility: TENTH,
    name: { en: "Diploma in Electronics & Hardware (3 Years)", hi: "डिप्लोमा इन इलेक्ट्रॉनिक्स एंड हार्डवेयर (3 वर्ष)" },
    summary: {
      en: "An in-depth three-year programme in electronics, digital systems, computer hardware and networking, with extended practical training.",
      hi: "इलेक्ट्रॉनिक्स, डिजिटल सिस्टम, कंप्यूटर हार्डवेयर और नेटवर्किंग में विस्तृत प्रायोगिक प्रशिक्षण के साथ तीन वर्षीय गहन कार्यक्रम।",
    },
    learn: {
      en: ["Analog & digital electronics", "Microprocessors and embedded basics", "Computer hardware & peripherals", "Networking & CCTV installation", "Project work and industry training"],
      hi: ["एनालॉग और डिजिटल इलेक्ट्रॉनिक्स", "माइक्रोप्रोसेसर और एम्बेडेड की मूल बातें", "कंप्यूटर हार्डवेयर और पेरिफ़ेरल्स", "नेटवर्किंग और सीसीटीवी इंस्टॉलेशन", "प्रोजेक्ट कार्य और उद्योग प्रशिक्षण"],
    },
    careers: {
      en: ["Electronics technician", "Network / CCTV technician", "Hardware engineer assistant", "Service centre technician"],
      hi: ["इलेक्ट्रॉनिक्स तकनीशियन", "नेटवर्क / सीसीटीवी तकनीशियन", "हार्डवेयर इंजीनियर सहायक", "सर्विस सेंटर तकनीशियन"],
    },
  },
  {
    slug: "retail-management",
    abbr: "DRM",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Retail Management", hi: "डिप्लोमा इन रिटेल मैनेजमेंट" },
    summary: {
      en: "Prepares learners for the fast-growing retail sector — store operations, customer service, sales and inventory.",
      hi: "तेज़ी से बढ़ते रिटेल क्षेत्र के लिए तैयारी — स्टोर संचालन, ग्राहक सेवा, बिक्री और इन्वेंटरी।",
    },
    learn: {
      en: ["Retail store operations", "Customer service & communication", "Sales and merchandising", "Inventory & billing (POS)", "Basics of e-commerce"],
      hi: ["रिटेल स्टोर संचालन", "ग्राहक सेवा और संवाद", "बिक्री और मर्चेंडाइज़िंग", "इन्वेंटरी और बिलिंग (POS)", "ई-कॉमर्स की मूल बातें"],
    },
    careers: {
      en: ["Sales associate", "Store supervisor", "Cashier / billing executive", "Inventory assistant"],
      hi: ["सेल्स एसोसिएट", "स्टोर सुपरवाइज़र", "कैशियर / बिलिंग एग्ज़ीक्यूटिव", "इन्वेंटरी सहायक"],
    },
  },
  {
    slug: "agriculture",
    abbr: "DA",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Agriculture", hi: "डिप्लोमा इन एग्रीकल्चर" },
    summary: {
      en: "Modern farming practices, soil and crop management, and agri-inputs — for farmers, agri-business and field jobs.",
      hi: "आधुनिक खेती, मिट्टी और फ़सल प्रबंधन तथा कृषि-आदान — किसानों, कृषि-व्यवसाय और फ़ील्ड नौकरियों के लिए।",
    },
    learn: {
      en: ["Soil science & fertilisers", "Crop production & protection", "Seeds, nursery and horticulture", "Irrigation & farm machinery", "Agri-marketing and schemes"],
      hi: ["मृदा विज्ञान और उर्वरक", "फ़सल उत्पादन और सुरक्षा", "बीज, नर्सरी और बागवानी", "सिंचाई और कृषि यंत्र", "कृषि विपणन और योजनाएँ"],
    },
    careers: {
      en: ["Agri-input dealer", "Field assistant", "Farm supervisor", "Progressive farmer / agri-entrepreneur"],
      hi: ["कृषि-आदान विक्रेता", "फ़ील्ड सहायक", "फ़ार्म सुपरवाइज़र", "प्रगतिशील किसान / कृषि उद्यमी"],
    },
  },
  {
    slug: "dairy-technology",
    abbr: "D.D.T.",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Dairy Technology", hi: "डिप्लोमा इन डेयरी टेक्नोलॉजी" },
    summary: {
      en: "Milk handling, processing and quality testing, plus making dairy products — for dairy plants and dairy entrepreneurs.",
      hi: "दूध का संग्रह, प्रसंस्करण और गुणवत्ता जाँच, तथा डेयरी उत्पाद बनाना — डेयरी प्लांट और डेयरी उद्यमियों के लिए।",
    },
    learn: {
      en: ["Milk composition & collection", "Milk testing and quality", "Pasteurisation & processing", "Making paneer, curd, ghee", "Hygiene and cattle care basics"],
      hi: ["दूध की संरचना और संग्रह", "दूध की जाँच और गुणवत्ता", "पाश्चुरीकरण और प्रसंस्करण", "पनीर, दही, घी बनाना", "स्वच्छता और पशु देखभाल की मूल बातें"],
    },
    careers: {
      en: ["Dairy plant operator", "Milk collection centre in-charge", "Quality testing assistant", "Own dairy unit"],
      hi: ["डेयरी प्लांट ऑपरेटर", "दुग्ध संग्रह केंद्र प्रभारी", "गुणवत्ता जाँच सहायक", "अपनी डेयरी इकाई"],
    },
  },
  {
    slug: "beauty-wellness",
    abbr: "DBW",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Beauty and Wellness", hi: "डिप्लोमा इन ब्यूटी एंड वेलनेस" },
    summary: {
      en: "Professional training in skin care, hair care, make-up and salon management — a strong option for self-employment.",
      hi: "त्वचा देखभाल, बालों की देखभाल, मेकअप और सैलून प्रबंधन में पेशेवर प्रशिक्षण — स्वरोज़गार के लिए एक बेहतरीन विकल्प।",
    },
    learn: {
      en: ["Skin care & facials", "Hair cutting, styling and treatments", "Make-up (bridal & party)", "Manicure, pedicure & nail art", "Salon hygiene and management"],
      hi: ["त्वचा देखभाल और फ़ेशियल", "बाल कटिंग, स्टाइलिंग और ट्रीटमेंट", "मेकअप (ब्राइडल और पार्टी)", "मैनीक्योर, पेडीक्योर और नेल आर्ट", "सैलून स्वच्छता और प्रबंधन"],
    },
    careers: {
      en: ["Beautician", "Make-up artist", "Salon / spa staff", "Own beauty parlour"],
      hi: ["ब्यूटीशियन", "मेकअप आर्टिस्ट", "सैलून / स्पा कर्मचारी", "अपना ब्यूटी पार्लर"],
    },
  },
  {
    slug: "hotel-management",
    abbr: "DHM",
    category: "vocational",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Hotel Management", hi: "डिप्लोमा इन होटल मैनेजमेंट" },
    summary: {
      en: "Covers the four core hotel departments — front office, housekeeping, food production and food & beverage service.",
      hi: "होटल के चार मुख्य विभागों को कवर करता है — फ़्रंट ऑफ़िस, हाउसकीपिंग, फ़ूड प्रोडक्शन और फ़ूड एंड बेवरेज सर्विस।",
    },
    learn: {
      en: ["Front office operations", "Housekeeping", "Food production (cookery)", "Food & beverage service", "Hygiene, grooming & communication"],
      hi: ["फ़्रंट ऑफ़िस संचालन", "हाउसकीपिंग", "फ़ूड प्रोडक्शन (पाक कला)", "फ़ूड एंड बेवरेज सर्विस", "स्वच्छता, ग्रूमिंग और संवाद"],
    },
    careers: {
      en: ["Hotel front office staff", "Commis chef", "Steward / F&B associate", "Housekeeping supervisor"],
      hi: ["होटल फ़्रंट ऑफ़िस स्टाफ़", "कमी शेफ़", "स्टीवर्ड / एफ़ एंड बी एसोसिएट", "हाउसकीपिंग सुपरवाइज़र"],
    },
  },

  {
    slug: "certificate-hotel-management",
    abbr: "CHM",
    code: "CHM/Q1001",
    category: "vocational",
    years: 1,
    months: 6,
    eligibility: { en: "10th pass (High School) or equivalent", hi: "10वीं उत्तीर्ण (हाई स्कूल) या समकक्ष" },
    medium: { en: "English, Hindi", hi: "अंग्रेज़ी, हिंदी" },
    name: { en: "Certificate in Hotel Management", hi: "सर्टिफ़िकेट इन होटल मैनेजमेंट" },
    summary: {
      en: "A six-month certificate course that introduces the hotel industry and trains you in the kitchen, food & beverage service, housekeeping and the front office.",
      hi: "छह माह का सर्टिफ़िकेट पाठ्यक्रम, जो होटल उद्योग से परिचय कराता है और किचन, फ़ूड एंड बेवरेज सर्विस, हाउसकीपिंग तथा फ़्रंट ऑफ़िस का प्रशिक्षण देता है।",
    },
    learn: {
      en: ["Introduction to Hotel Management", "Food Production and Kitchen Management", "Food and Beverage Services", "Housekeeping Management", "Front Office Operations"],
      hi: ["होटल मैनेजमेंट का परिचय", "फ़ूड प्रोडक्शन एवं किचन मैनेजमेंट", "फ़ूड एंड बेवरेज सर्विसेज़", "हाउसकीपिंग मैनेजमेंट", "फ़्रंट ऑफ़िस ऑपरेशंस"],
    },
    careers: {
      en: ["Front office assistant", "Kitchen assistant / commis", "Steward / F&B service staff", "Housekeeping attendant"],
      hi: ["फ़्रंट ऑफ़िस सहायक", "किचन सहायक / कमी", "स्टीवर्ड / एफ़ एंड बी सर्विस स्टाफ़", "हाउसकीपिंग अटेंडेंट"],
    },
  },

  /* ── Teacher Training ── */
  {
    slug: "ntt",
    abbr: "N.T.T.",
    category: "teacher",
    years: 2,
    eligibility: TENTH,
    name: { en: "Diploma in Nursery Teacher Training", hi: "डिप्लोमा इन नर्सरी टीचर ट्रेनिंग" },
    summary: {
      en: "Two-year programme that prepares teachers for nursery and pre-primary classes through play-way and activity-based methods.",
      hi: "खेल-विधि और गतिविधि-आधारित तरीकों से नर्सरी और पूर्व-प्राथमिक कक्षाओं के शिक्षक तैयार करने वाला दो वर्षीय कार्यक्रम।",
    },
    learn: {
      en: ["Child psychology & development", "Play-way and Montessori methods", "Teaching aids and activities", "Classroom management", "Health, nutrition & safety of children"],
      hi: ["बाल मनोविज्ञान और विकास", "खेल-विधि और मॉन्टेसरी पद्धति", "शिक्षण सामग्री और गतिविधियाँ", "कक्षा प्रबंधन", "बच्चों का स्वास्थ्य, पोषण और सुरक्षा"],
    },
    careers: {
      en: ["Nursery / pre-primary teacher", "Play-school teacher", "Day-care coordinator", "Own play school"],
      hi: ["नर्सरी / पूर्व-प्राथमिक शिक्षक", "प्ले-स्कूल शिक्षक", "डे-केयर समन्वयक", "अपना प्ले स्कूल"],
    },
  },
  {
    slug: "ecce",
    abbr: "E.C.C.E.",
    category: "teacher",
    years: 1,
    eligibility: TENTH,
    name: { en: "Diploma in Early Child Care Education", hi: "डिप्लोमा इन अर्ली चाइल्ड केयर एजुकेशन" },
    summary: {
      en: "One-year course on caring for and educating children from birth to eight years, in line with early-childhood education practice.",
      hi: "जन्म से आठ वर्ष तक के बच्चों की देखभाल और शिक्षा पर एक वर्षीय पाठ्यक्रम, प्रारंभिक बाल्यावस्था शिक्षा की पद्धतियों के अनुरूप।",
    },
    learn: {
      en: ["Stages of early childhood", "Learning through play", "Language & early numeracy", "Care, health and nutrition", "Working with parents"],
      hi: ["प्रारंभिक बाल्यावस्था के चरण", "खेल के माध्यम से सीखना", "भाषा और प्रारंभिक गणना", "देखभाल, स्वास्थ्य और पोषण", "अभिभावकों के साथ कार्य"],
    },
    careers: {
      en: ["Pre-school teacher", "Anganwadi / crèche worker", "Child-care assistant", "Activity centre coordinator"],
      hi: ["प्री-स्कूल शिक्षक", "आंगनवाड़ी / क्रेच कार्यकर्ता", "शिशु देखभाल सहायक", "एक्टिविटी सेंटर समन्वयक"],
    },
  },

  /* ── Allied & Health ── */
  {
    slug: "dairy-technology-2-year",
    abbr: "D.D.T.",
    category: "allied",
    years: 2,
    eligibility: TENTH,
    name: { en: "Diploma in Dairy Technology (2 Years)", hi: "डिप्लोमा इन डेयरी टेक्नोलॉजी (2 वर्ष)" },
    summary: {
      en: "An extended two-year programme in dairy science, milk microbiology, food safety and dairy plant operations, with in-plant training.",
      hi: "डेयरी विज्ञान, दुग्ध सूक्ष्मजीव विज्ञान, खाद्य सुरक्षा और डेयरी प्लांट संचालन में इन-प्लांट प्रशिक्षण के साथ दो वर्षीय विस्तृत कार्यक्रम।",
    },
    learn: {
      en: ["Dairy chemistry & microbiology", "Milk processing & packaging", "Food safety and FSSAI norms", "Dairy plant equipment", "In-plant practical training"],
      hi: ["डेयरी रसायन और सूक्ष्मजीव विज्ञान", "दूध प्रसंस्करण और पैकेजिंग", "खाद्य सुरक्षा और FSSAI मानक", "डेयरी प्लांट उपकरण", "इन-प्लांट प्रायोगिक प्रशिक्षण"],
    },
    careers: {
      en: ["Dairy plant technician", "Quality control assistant", "Food safety assistant", "Dairy entrepreneur"],
      hi: ["डेयरी प्लांट तकनीशियन", "गुणवत्ता नियंत्रण सहायक", "खाद्य सुरक्षा सहायक", "डेयरी उद्यमी"],
    },
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const coursesIn = (id: CategoryId) => courses.filter((c) => c.category === id);

export function durationLabel({ years, months }: Pick<Course, "years" | "months">, lang: Locale) {
  if (months) return lang === "hi" ? `${months} माह` : `${months} ${months === 1 ? "Month" : "Months"}`;
  if (lang === "hi") return `${years} वर्ष`;
  return `${years} ${years === 1 ? "Year" : "Years"}`;
}
