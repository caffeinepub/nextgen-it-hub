import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  FileText,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import BillPaymentHub from "./BillPaymentHub";
import DigitalToolsTab from "./DigitalToolsTab";

// ─── Types ───────────────────────────────────────────────────────────────────

interface IDCard {
  id: number;
  title: string;
  subtitle: string;
  authority: string;
  category: string;
  icon: string;
  color: string;
  howToApply: string[];
  documentsRequired: string[];
  applicationLink: string;
}

interface GovForm {
  id: number;
  name: string;
  category: string;
  description: string;
  language: string;
  fileSize: string;
  downloadLink: string;
}

// ─── Seed Data: ID Cards ──────────────────────────────────────────────────────

const DEFAULT_ID_CARDS: IDCard[] = [
  {
    id: 1,
    title: "Aadhaar Card",
    subtitle: "Unique Identification for all Indian residents",
    authority: "UIDAI - Unique Identification Authority of India",
    category: "Aadhaar Card",
    icon: "🪪",
    color: "#1a5276",
    howToApply: [
      "Visit nearest Aadhaar Enrollment Centre",
      "Fill Aadhaar enrollment form",
      "Provide biometric data (fingerprints, iris scan, photo)",
      "Submit required documents",
      "Receive acknowledgement slip with enrollment number",
      "Download e-Aadhaar from UIDAI website after 90 days",
    ],
    documentsRequired: [
      "Proof of Identity (any one): Passport, PAN Card, Voter ID, Driving Licence",
      "Proof of Address (any one): Utility Bill, Bank Statement, Passport",
      "Date of Birth proof: Birth Certificate, School Certificate",
      "Passport size photo",
    ],
    applicationLink: "https://uidai.gov.in/en/my-aadhaar/about-my-aadhaar.html",
  },
  {
    id: 2,
    title: "PAN Card",
    subtitle: "Permanent Account Number for income tax purposes",
    authority: "Income Tax Department, Government of India",
    category: "PAN Card",
    icon: "💳",
    color: "#7d6608",
    howToApply: [
      "Visit NSDL or UTIITSL website",
      "Fill Form 49A (Indian citizens) or 49AA (foreign nationals)",
      "Upload required documents and photo",
      "Pay application fee (₹107 for Indian address, ₹1017 for foreign)",
      "Receive PAN card by post within 15-20 working days",
    ],
    documentsRequired: [
      "Identity proof: Aadhaar/Voter ID/Passport",
      "Address proof: Aadhaar/Utility Bill/Passport",
      "Date of birth proof: Birth Certificate/Matriculation Certificate",
      "Two passport size photographs",
    ],
    applicationLink:
      "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html",
  },
  {
    id: 3,
    title: "Passport",
    subtitle: "International travel document issued by Government of India",
    authority: "Ministry of External Affairs, Government of India",
    category: "Passport",
    icon: "📕",
    color: "#1b4f72",
    howToApply: [
      "Register on Passport Seva portal",
      "Fill online application form",
      "Upload documents and photo",
      "Pay fee and schedule appointment",
      "Visit Passport Seva Kendra (PSK) on appointment date",
      "Submit documents and biometrics",
      "Passport delivered within 2-3 weeks",
    ],
    documentsRequired: [
      "Proof of birth: Birth Certificate/Matriculation Certificate",
      "Proof of address: Aadhaar/Voter ID/Utility Bill",
      "Proof of identity: Aadhaar Card",
      "Old passport (if renewal)",
      "2 recent passport size photos",
    ],
    applicationLink: "https://www.passportindia.gov.in",
  },
  {
    id: 4,
    title: "Voter ID Card",
    subtitle: "Electoral Photo Identity Card for voting rights",
    authority: "Election Commission of India",
    category: "Voter ID",
    icon: "🗳️",
    color: "#145a32",
    howToApply: [
      "Visit voters.eci.gov.in or NVSP portal",
      "Fill Form 6 for new registration",
      "Upload required documents",
      "Submit online or at BLO/ERO office",
      "Voter ID issued after verification (30-45 days)",
    ],
    documentsRequired: [
      "Age proof: Birth Certificate/Aadhaar/Passport",
      "Address proof: Aadhaar/Utility Bill/Bank Passbook",
      "Recent passport size photograph",
    ],
    applicationLink: "https://voters.eci.gov.in",
  },
  {
    id: 5,
    title: "Driving Licence",
    subtitle: "Official authorization to drive motor vehicles on public roads",
    authority: "Regional Transport Office (RTO), State Government",
    category: "Driving Licence",
    icon: "🚗",
    color: "#4a235a",
    howToApply: [
      "Apply for Learner's Licence first on Parivahan portal",
      "Study traffic rules and highway code",
      "Pass Learner's Licence test at RTO",
      "Wait 30 days minimum",
      "Apply for Driving Licence test appointment",
      "Pass the driving test at RTO",
      "Licence issued within 7-10 days",
    ],
    documentsRequired: [
      "Age proof: Birth Certificate/Aadhaar",
      "Address proof: Aadhaar/Utility Bill",
      "Medical certificate (Form 1A)",
      "Learner's Licence copy",
      "Passport size photographs",
    ],
    applicationLink: "https://parivahan.gov.in/parivahan/",
  },
  {
    id: 6,
    title: "Ration Card",
    subtitle: "Essential document for subsidized food grains under PDS",
    authority: "State Food Department / FCI",
    category: "Ration Card",
    icon: "📋",
    color: "#7b241c",
    howToApply: [
      "Visit State Food Department website or local office",
      "Fill ration card application form",
      "Submit with required documents",
      "Inspector visits for verification",
      "Card issued within 30-45 days",
    ],
    documentsRequired: [
      "Proof of residence: Aadhaar/Utility Bill",
      "Family members' Aadhaar cards",
      "Bank passbook copy",
      "Income certificate (for APL/BPL classification)",
      "Passport size photos of family members",
    ],
    applicationLink: "https://nfsa.gov.in/portal/ration_card_state_portals_aa",
  },
  {
    id: 7,
    title: "Birth Certificate",
    subtitle: "Official record of birth registered with local government",
    authority: "Municipal Corporation / Gram Panchayat",
    category: "Birth Certificate",
    icon: "👶",
    color: "#1a5276",
    howToApply: [
      "Register birth within 21 days at local civil registration office",
      "Fill birth registration form",
      "Hospital provides birth report for institutional births",
      "For late registration (after 21 days): apply with additional documents",
      "Certificate issued same day or within 7 days",
    ],
    documentsRequired: [
      "Hospital birth report/discharge summary",
      "Parents' Aadhaar cards",
      "Marriage certificate of parents",
      "For late registration: Affidavit, school certificate",
    ],
    applicationLink: "https://crsorgi.gov.in",
  },
  {
    id: 8,
    title: "Death Certificate",
    subtitle: "Official record of death for legal and official purposes",
    authority: "Municipal Corporation / Gram Panchayat",
    category: "Death Certificate",
    icon: "📜",
    color: "#2c3e50",
    howToApply: [
      "Report death within 21 days at local civil registration office",
      "Hospital provides death report for hospital deaths",
      "Fill death registration form",
      "Certificate issued within 7-15 days",
    ],
    documentsRequired: [
      "Hospital death report/certificate",
      "Deceased's Aadhaar card",
      "Reporting person's ID proof",
      "For home deaths: Medical certificate",
    ],
    applicationLink: "https://crsorgi.gov.in",
  },
  {
    id: 9,
    title: "Caste Certificate",
    subtitle: "Official proof of SC/ST/OBC caste for government benefits",
    authority: "Revenue Department / District Collectorate",
    category: "Caste Certificate",
    icon: "📃",
    color: "#7d6608",
    howToApply: [
      "Visit district collectorate or CSC center",
      "Fill application for caste certificate",
      "Submit documents to Tehsildar/SDM",
      "Verification by village officer/patwari",
      "Certificate issued within 15-30 days",
    ],
    documentsRequired: [
      "Aadhaar card",
      "Residence proof",
      "Self-declaration affidavit",
      "Parents'/ancestors' caste certificate",
      "Passport size photo",
    ],
    applicationLink:
      "https://www.india.gov.in/spotlight/certificates-issued-revenue-department",
  },
  {
    id: 10,
    title: "Income Certificate",
    subtitle: "Certificate of annual family income for government schemes",
    authority: "Revenue Department / Tehsildar",
    category: "Income Certificate",
    icon: "💰",
    color: "#145a32",
    howToApply: [
      "Visit CSC center or district collectorate",
      "Fill income certificate application",
      "Submit with supporting documents",
      "Verification by Revenue Inspector/Patwari",
      "Certificate issued within 15-30 days",
    ],
    documentsRequired: [
      "Aadhaar card",
      "Self-declaration of income",
      "Employer's salary certificate (if employed)",
      "Bank statements",
      "Address proof",
    ],
    applicationLink: "https://www.india.gov.in",
  },
  {
    id: 11,
    title: "Domicile Certificate",
    subtitle: "Proof of permanent residence in a state",
    authority: "Revenue Department / District Collectorate",
    category: "Domicile Certificate",
    icon: "🏠",
    color: "#4a235a",
    howToApply: [
      "Visit SDM/Tehsil office or apply online on state portal",
      "Fill domicile certificate application",
      "Submit required documents",
      "Verification by Revenue official",
      "Certificate issued within 15-30 days",
    ],
    documentsRequired: [
      "Aadhaar card",
      "Proof of residence (utility bills/rent agreement)",
      "Date of birth proof",
      "Passport size photo",
      "Self-declaration",
    ],
    applicationLink: "https://www.india.gov.in",
  },
  {
    id: 12,
    title: "Marriage Certificate",
    subtitle:
      "Legal proof of marriage registered under Hindu/Special Marriage Act",
    authority: "Sub-Registrar Office / Municipal Corporation",
    category: "Other",
    icon: "💍",
    color: "#7b241c",
    howToApply: [
      "Apply online on state government portal or visit Sub-Registrar office",
      "Fill Form C",
      "Both spouses appear in person with witnesses",
      "Submit documents and pay fee",
      "Certificate issued same day or within 7 days",
    ],
    documentsRequired: [
      "Aadhaar cards of both spouses",
      "Marriage photos",
      "Wedding invitation card",
      "Address proof",
      "2 witnesses with ID proofs",
      "Marriage registration form",
    ],
    applicationLink: "https://www.india.gov.in",
  },
  {
    id: 13,
    title: "Property Registration",
    subtitle: "Legal registration of property transfer with government",
    authority: "Sub-Registrar Office, State Revenue Department",
    category: "Other",
    icon: "🏢",
    color: "#1b4f72",
    howToApply: [
      "Prepare sale deed/gift deed with lawyer",
      "Calculate and pay stamp duty online",
      "Book appointment on state registration portal",
      "Visit Sub-Registrar office with buyer, seller, and 2 witnesses",
      "Biometric verification and document submission",
      "Registration completed same day",
    ],
    documentsRequired: [
      "Sale/gift deed on stamp paper",
      "Previous ownership documents (7/12 extract)",
      "ID proofs of buyer and seller",
      "Passport size photos",
      "Payment proof for stamp duty",
    ],
    applicationLink: "https://www.india.gov.in",
  },
  {
    id: 14,
    title: "Trade Licence",
    subtitle: "Permission to carry out trade/business in a municipal area",
    authority: "Municipal Corporation / Panchayat",
    category: "Other",
    icon: "🏪",
    color: "#145a32",
    howToApply: [
      "Apply on Municipal Corporation portal",
      "Fill trade licence application form",
      "Submit required documents",
      "Inspector visits for verification",
      "Pay licence fee",
      "Licence issued within 15-30 days",
    ],
    documentsRequired: [
      "Identity proof",
      "Business address proof",
      "Property ownership/rental agreement",
      "Partnership deed (if applicable)",
      "Fire NOC (for certain businesses)",
      "Passport size photo",
    ],
    applicationLink: "https://www.india.gov.in",
  },
  {
    id: 15,
    title: "e-Shram Card",
    subtitle: "National Database of Unorganised Workers registration card",
    authority: "Ministry of Labour and Employment, Government of India",
    category: "Other",
    icon: "👷",
    color: "#7d6608",
    howToApply: [
      "Visit eshram.gov.in portal",
      "Register with Aadhaar-linked mobile number",
      "Fill personal and employment details",
      "OTP verification",
      "e-Shram card with UAN generated instantly",
    ],
    documentsRequired: [
      "Aadhaar card",
      "Aadhaar-linked mobile number",
      "Bank account details",
      "IFSC code",
    ],
    applicationLink: "https://eshram.gov.in",
  },
];

// ─── localStorage helpers for editable data ──────────────────────────────────

function loadIdCards(): IDCard[] {
  try {
    const saved = localStorage.getItem("govIdCards");
    if (saved) {
      const parsed = JSON.parse(saved) as IDCard[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    /* ignore */
  }
  return DEFAULT_ID_CARDS;
}

function loadGovForms(): GovForm[] {
  try {
    const saved = localStorage.getItem("govForms");
    if (saved) {
      const parsed = JSON.parse(saved) as GovForm[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    /* ignore */
  }
  return DEFAULT_GOV_FORMS;
}

// ─── Seed Data: Government Forms ──────────────────────────────────────────────

const DEFAULT_GOV_FORMS: GovForm[] = [
  {
    id: 1,
    name: "PAN Card Application Form 49A",
    category: "PAN Card",
    description:
      "Application for allotment of Permanent Account Number for Indian citizens",
    language: "English/Hindi",
    fileSize: "245 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2021-01/Form-49A.pdf",
  },
  {
    id: 2,
    name: "PAN Card Correction Form",
    category: "PAN Card",
    description:
      "Request for New PAN Card or/and Changes or Correction in PAN Data",
    language: "English/Hindi",
    fileSize: "198 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2021-01/Form_Request_For_New_PAN_Card_Or_And_Changes_Or_Correction_in_PAN_Data.pdf",
  },
  {
    id: 3,
    name: "Aadhaar Enrollment/Update Form",
    category: "Aadhaar",
    description:
      "Form for new Aadhaar enrollment or update of existing Aadhaar details",
    language: "English/Hindi/Regional",
    fileSize: "312 KB",
    downloadLink: "https://uidai.gov.in/images/UpdateRequestFormV3.pdf",
  },
  {
    id: 4,
    name: "Passport Application Form (Fresh)",
    category: "Passport",
    description: "Application form for fresh passport for Indian citizens",
    language: "English",
    fileSize: "425 KB",
    downloadLink:
      "https://www.passportindia.gov.in/AppOnlineProject/pdf/PassportApplicationForm.pdf",
  },
  {
    id: 5,
    name: "Voter Registration Form 6",
    category: "Voter ID",
    description:
      "Application for inclusion of name in electoral rolls (for new voters)",
    language: "English/Hindi",
    fileSize: "156 KB",
    downloadLink: "https://voters.eci.gov.in/download/pdf/form6.pdf",
  },
  {
    id: 6,
    name: "Driving Licence Application Form",
    category: "Driving Licence",
    description: "Application form for new driving licence or renewal",
    language: "English/Hindi",
    fileSize: "289 KB",
    downloadLink:
      "https://parivahan.gov.in/parivahan//sites/default/files/field_document_uploads/form4_0.pdf",
  },
  {
    id: 7,
    name: "ITR-1 SAHAJ (Income Tax Return)",
    category: "Income Tax",
    description:
      "Simple Income Tax Return form for salaried individuals with income up to ₹50 lakh",
    language: "English",
    fileSize: "567 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2023-05/ITR1_Sahaj_2023.pdf",
  },
  {
    id: 8,
    name: "ITR-2 (Income Tax Return)",
    category: "Income Tax",
    description:
      "Income Tax Return for individuals/HUF not having income from business/profession",
    language: "English",
    fileSize: "892 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2023-05/ITR2_2023.pdf",
  },
  {
    id: 9,
    name: "Form 15G (TDS Exemption)",
    category: "Income Tax",
    description:
      "Declaration for non-deduction of tax at source for Indian residents below 60 years",
    language: "English/Hindi",
    fileSize: "123 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2021-01/Form15G.pdf",
  },
  {
    id: 10,
    name: "Form 15H (TDS Exemption for Senior Citizens)",
    category: "Income Tax",
    description:
      "Declaration for non-deduction of tax at source for residents above 60 years",
    language: "English/Hindi",
    fileSize: "118 KB",
    downloadLink:
      "https://www.incometax.gov.in/iec/foportal/sites/default/files/2021-01/Form15H.pdf",
  },
  {
    id: 11,
    name: "Aadhaar Address Update Form",
    category: "Aadhaar",
    description: "Request form for updating address in Aadhaar database",
    language: "English/Hindi/Regional",
    fileSize: "256 KB",
    downloadLink: "https://uidai.gov.in/images/UpdateRequestFormV3.pdf",
  },
  {
    id: 12,
    name: "Voter Transfer Form 8A",
    category: "Voter ID",
    description:
      "Application for transposition/transfer of entry within constituency",
    language: "English/Hindi",
    fileSize: "142 KB",
    downloadLink: "https://voters.eci.gov.in/download/pdf/form8a.pdf",
  },
  {
    id: 13,
    name: "Voter Deletion Form 7",
    category: "Voter ID",
    description:
      "Application for objection to inclusion or seeking deletion of name from electoral rolls",
    language: "English/Hindi",
    fileSize: "138 KB",
    downloadLink: "https://voters.eci.gov.in/download/pdf/form7.pdf",
  },
  {
    id: 14,
    name: "Passport Renewal Form",
    category: "Passport",
    description: "Application form for renewal of expired passport",
    language: "English",
    fileSize: "398 KB",
    downloadLink:
      "https://www.passportindia.gov.in/AppOnlineProject/pdf/PassportRenewalForm.pdf",
  },
  {
    id: 15,
    name: "Birth Certificate Application Form",
    category: "Birth Certificate",
    description:
      "Application for registration and issuance of birth certificate",
    language: "English/Hindi/Regional",
    fileSize: "187 KB",
    downloadLink: "https://crsorgi.gov.in",
  },
  {
    id: 16,
    name: "Death Certificate Application Form",
    category: "Death Certificate",
    description:
      "Application for registration and issuance of death certificate",
    language: "English/Hindi/Regional",
    fileSize: "165 KB",
    downloadLink: "https://crsorgi.gov.in",
  },
  {
    id: 17,
    name: "Assam edistrict - Certificate Application",
    category: "Assam edistrict",
    description:
      "Application for various government certificates through Assam edistrict portal",
    language: "English/Assamese",
    fileSize: "234 KB",
    downloadLink: "https://edistrict.assam.gov.in",
  },
  {
    id: 18,
    name: "Assam Income Certificate Form",
    category: "Assam edistrict",
    description:
      "Application form for income certificate through Assam revenue department",
    language: "English/Assamese",
    fileSize: "198 KB",
    downloadLink: "https://edistrict.assam.gov.in",
  },
  {
    id: 19,
    name: "Assam Caste Certificate Form",
    category: "Assam edistrict",
    description: "Application form for SC/ST/OBC caste certificate in Assam",
    language: "English/Assamese",
    fileSize: "212 KB",
    downloadLink: "https://edistrict.assam.gov.in",
  },
  {
    id: 20,
    name: "Assam Domicile Certificate Form",
    category: "Assam edistrict",
    description:
      "Application for permanent resident/domicile certificate in Assam",
    language: "English/Assamese",
    fileSize: "189 KB",
    downloadLink: "https://edistrict.assam.gov.in",
  },
  {
    id: 21,
    name: "Assam Land Record Form (Jamabandi)",
    category: "Assam edistrict",
    description:
      "Application for land record extract (Jamabandi/Patta) in Assam",
    language: "Assamese/English",
    fileSize: "223 KB",
    downloadLink: "https://dharitri.assam.gov.in",
  },
  {
    id: 22,
    name: "Property Registration Form",
    category: "Property",
    description: "Application form for registration of property transfer",
    language: "English/Hindi",
    fileSize: "342 KB",
    downloadLink: "https://www.india.gov.in",
  },
  {
    id: 23,
    name: "Form 16 (TDS Certificate)",
    category: "Income Tax",
    description: "Certificate of tax deducted at source from salary",
    language: "English",
    fileSize: "156 KB",
    downloadLink: "https://www.incometax.gov.in",
  },
  {
    id: 24,
    name: "Form 26AS (Tax Credit Statement)",
    category: "Income Tax",
    description: "Annual tax credit statement from Income Tax Department",
    language: "English",
    fileSize: "198 KB",
    downloadLink: "https://www.incometax.gov.in",
  },
  {
    id: 25,
    name: "Bank Account Opening Form (SBI)",
    category: "Banking",
    description:
      "Application form for opening savings/current account with State Bank of India",
    language: "English/Hindi",
    fileSize: "267 KB",
    downloadLink: "https://sbi.co.in",
  },
  {
    id: 26,
    name: "PMJDY Account Opening Form",
    category: "Banking",
    description: "Pradhan Mantri Jan Dhan Yojana account opening form",
    language: "English/Hindi/Regional",
    fileSize: "178 KB",
    downloadLink: "https://pmjdy.gov.in",
  },
  {
    id: 27,
    name: "School Leaving Certificate",
    category: "Education",
    description:
      "Application for school leaving/transfer certificate from educational institution",
    language: "English/Hindi",
    fileSize: "134 KB",
    downloadLink: "https://www.india.gov.in",
  },
  {
    id: 28,
    name: "Scholarship Application Form",
    category: "Education",
    description:
      "Application form for National Scholarship Portal - various scholarship schemes",
    language: "English/Hindi",
    fileSize: "289 KB",
    downloadLink: "https://scholarships.gov.in",
  },
  {
    id: 29,
    name: "EPFO UAN Activation Form",
    category: "Banking",
    description:
      "Form for activation of Universal Account Number for provident fund",
    language: "English/Hindi",
    fileSize: "145 KB",
    downloadLink: "https://unifiedportalmem.epfindia.gov.in",
  },
  {
    id: 30,
    name: "LPG Connection Application",
    category: "Other",
    description: "Application for new domestic LPG gas connection",
    language: "English/Hindi/Regional",
    fileSize: "167 KB",
    downloadLink: "https://mylpg.in",
  },
  {
    id: 31,
    name: "Electricity Connection Application",
    category: "Other",
    description: "Application form for new domestic electricity connection",
    language: "English/Hindi/Regional",
    fileSize: "189 KB",
    downloadLink: "https://www.india.gov.in",
  },
  {
    id: 32,
    name: "Ration Card Application Form",
    category: "Ration Card",
    description:
      "Application for new ration card or addition/deletion of family members",
    language: "English/Hindi/Regional",
    fileSize: "223 KB",
    downloadLink: "https://nfsa.gov.in",
  },
  {
    id: 33,
    name: "NREGA Job Card Application",
    category: "Other",
    description:
      "Application for MGNREGA job card for rural employment guarantee",
    language: "English/Hindi/Regional",
    fileSize: "156 KB",
    downloadLink: "https://nregasp.nic.in",
  },
  {
    id: 34,
    name: "Ayushman Bharat Enrollment Form",
    category: "Health",
    description:
      "Enrollment form for Pradhan Mantri Jan Arogya Yojana health insurance",
    language: "English/Hindi/Regional",
    fileSize: "198 KB",
    downloadLink: "https://pmjay.gov.in",
  },
  {
    id: 35,
    name: "e-Shram Registration Form",
    category: "Other",
    description:
      "Registration form for National Database of Unorganised Workers",
    language: "English/Hindi",
    fileSize: "145 KB",
    downloadLink: "https://eshram.gov.in",
  },
];

const ID_CARD_CATEGORIES = [
  "All",
  "Aadhaar Card",
  "PAN Card",
  "Passport",
  "Voter ID",
  "Driving Licence",
  "Ration Card",
  "Birth Certificate",
  "Death Certificate",
  "Caste Certificate",
  "Income Certificate",
  "Domicile Certificate",
  "Other",
];
const FORM_CATEGORIES = [
  "All",
  "PAN Card",
  "Aadhaar",
  "Assam edistrict",
  "Passport",
  "Voter ID",
  "Driving Licence",
  "Income Tax",
  "Birth Certificate",
  "Property",
  "Banking",
  "Education",
];

const FORM_CAT_COLORS: Record<string, { bg: string; text: string }> = {
  "PAN Card": { bg: "rgba(125,102,8,0.15)", text: "#b8860b" },
  Aadhaar: { bg: "rgba(26,82,118,0.15)", text: "#1a5276" },
  "Assam edistrict": { bg: "rgba(20,90,50,0.15)", text: "#1a6b3c" },
  Passport: { bg: "rgba(27,79,114,0.15)", text: "#1b4f72" },
  "Voter ID": { bg: "rgba(20,90,50,0.15)", text: "#145a32" },
  "Driving Licence": { bg: "rgba(74,35,90,0.15)", text: "#4a235a" },
  "Income Tax": { bg: "rgba(123,36,28,0.15)", text: "#7b241c" },
  "Birth Certificate": { bg: "rgba(26,82,118,0.15)", text: "#1a5276" },
  "Death Certificate": { bg: "rgba(44,62,80,0.15)", text: "#2c3e50" },
  Property: { bg: "rgba(27,79,114,0.15)", text: "#1b4f72" },
  Banking: { bg: "rgba(20,90,50,0.15)", text: "#145a32" },
  Education: { bg: "rgba(125,102,8,0.15)", text: "#b8860b" },
  Health: { bg: "rgba(123,36,28,0.15)", text: "#7b241c" },
  "Ration Card": { bg: "rgba(123,36,28,0.15)", text: "#7b241c" },
  Other: { bg: "rgba(44,62,80,0.15)", text: "#2c3e50" },
};

// ─── ID Card Popup Modal ──────────────────────────────────────────────────────

function IDCardModal({ card, onClose }: { card: IDCard; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      tabIndex={-1}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
        style={{
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          background: "#fff",
        }}
      >
        {/* Modal Header */}
        <div className="relative px-7 py-6" style={{ background: card.color }}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-lg font-bold transition-all hover:scale-110"
            style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              {card.icon}
            </div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-1"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                {card.category}
              </div>
              <h2 className="font-display font-bold text-2xl text-white">
                {card.title}
              </h2>
              <p
                className="text-sm mt-0.5"
                style={{ color: "rgba(255,255,255,0.8)" }}
              >
                {card.subtitle}
              </p>
            </div>
          </div>
          <div
            className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full w-fit"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <span className="text-xs font-semibold text-white">
              🏛️ {card.authority}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* How to Apply */}
          <div>
            <h3
              className="font-bold text-base mb-3 flex items-center gap-2"
              style={{ color: "#0B1F2E" }}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold"
                style={{ background: "#D4AF37" }}
              >
                ✓
              </span>
              HOW TO APPLY
            </h3>
            <ol className="space-y-2.5">
              {card.howToApply.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 text-white"
                    style={{ background: card.color }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="text-sm leading-relaxed"
                    style={{ color: "#3d5166" }}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Documents Required */}
          <div>
            <h3
              className="font-bold text-base mb-3 flex items-center gap-2"
              style={{ color: "#0B1F2E" }}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold"
                style={{ background: "#E67E22" }}
              >
                📄
              </span>
              DOCUMENTS REQUIRED
            </h3>
            <ul className="space-y-2">
              {card.documentsRequired.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2 text-sm"
                  style={{ color: "#3d5166" }}
                >
                  <ChevronRight
                    size={14}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#D4AF37" }}
                  />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className="px-6 py-4 flex gap-3 border-t"
          style={{ borderColor: "#E6ECF2" }}
        >
          <a
            href={card.applicationLink}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="idcard.apply.button"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #E67E22, #D35400)" }}
          >
            <ExternalLink size={15} /> Apply / Official Portal
          </a>
          <a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="idcard.contact_admin.button"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all border hover:opacity-80"
            style={{ borderColor: "#D4AF37", color: "#D4AF37" }}
          >
            Contact Admin for Help
          </a>
        </div>
      </motion.div>
    </div>
  );
}

// ─── ID Card Portal View ──────────────────────────────────────────────────────

function IDCardPortal({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [selectedCard, setSelectedCard] = useState<IDCard | null>(null);
  const idCards = useMemo(() => loadIdCards(), []);

  const filtered = useMemo(() => {
    let list = idCards;
    if (activeCat !== "All")
      list = list.filter((c) => c.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.authority.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [search, activeCat, idCards]);

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold mb-6 transition-all hover:gap-3"
        style={{ color: "#D4AF37" }}
        data-ocid="idcard.back.button"
      >
        <ArrowLeft size={16} /> Back to Government Documents
      </button>
      <div className="mb-6">
        <h2
          className="font-display font-bold text-3xl mb-2"
          style={{ color: "#D4AF37" }}
        >
          🪪 Government ID Cards
        </h2>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
          Complete application guidance for all major government identity
          documents
        </p>
      </div>
      {/* Search */}
      <div className="relative max-w-lg mb-5">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "#8BA5BB" }}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ID cards (e.g. Aadhaar, PAN, Passport...)"
          data-ocid="idcard.search.input"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(212,175,55,0.3)",
            color: "#ECF0F1",
          }}
        />
      </div>
      {/* Category pills */}
      <div
        className="flex flex-wrap gap-2 mb-6"
        data-ocid="idcard.filter.pills"
      >
        {ID_CARD_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{
              background:
                activeCat === cat ? "#D4AF37" : "rgba(255,255,255,0.08)",
              color: activeCat === cat ? "#0B1F2E" : "rgba(255,255,255,0.7)",
              border:
                activeCat === cat ? "none" : "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: Math.min(i * 0.04, 0.5) }}
            data-ocid={`idcard.item.${i + 1}`}
            className="rounded-2xl overflow-hidden cursor-pointer group transition-all hover:-translate-y-1"
            style={{
              background: "#fff",
              boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
            }}
            onClick={() => setSelectedCard(card)}
          >
            <div
              className="px-5 py-4 flex items-center gap-3"
              style={{ background: card.color }}
            >
              <div className="text-3xl">{card.icon}</div>
              <div>
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-0.5"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {card.category}
                </div>
                <h3 className="font-bold text-sm text-white leading-snug">
                  {card.title}
                </h3>
              </div>
            </div>
            <div className="p-4">
              <p
                className="text-xs leading-relaxed mb-3 line-clamp-2"
                style={{ color: "#5B6776" }}
              >
                {card.subtitle}
              </p>
              <p
                className="text-[11px] font-semibold mb-3 line-clamp-1"
                style={{ color: "#0B1F2E" }}
              >
                🏛️ {card.authority}
              </p>
              <button
                type="button"
                className="w-full py-2 rounded-xl text-xs font-bold transition-all text-white"
                style={{
                  background: "linear-gradient(135deg, #E67E22, #D35400)",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCard(card);
                }}
                data-ocid={`idcard.view_guide.${i + 1}.button`}
              >
                View Guide →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Modal */}
      <AnimatePresence>
        {selectedCard && (
          <IDCardModal
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Forms Library View ───────────────────────────────────────────────────────

function FormsLibrary({ onBack }: { onBack?: () => void }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const govForms = useMemo(() => loadGovForms(), []);

  const filtered = useMemo(() => {
    let list = govForms;
    if (activeCat !== "All")
      list = list.filter((f) => f.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [search, activeCat, govForms]);

  return (
    <div>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold mb-6 transition-all hover:gap-3"
          style={{ color: "#D4AF37" }}
          data-ocid="forms.back.button"
        >
          <ArrowLeft size={16} /> Back to Government Documents
        </button>
      )}
      <div className="mb-6">
        <h2
          className="font-display font-bold text-3xl mb-2"
          style={{ color: "#D4AF37" }}
        >
          🗂 Government Forms Library
        </h2>
        <p className="text-sm mb-3" style={{ color: "rgba(255,255,255,0.65)" }}>
          Download official government PDF forms — PAN Card, Aadhaar, Assam
          edistrict services, Passport, Voter ID, Driving Licence, Income Tax,
          and more
        </p>
        <div
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium"
          style={{
            background: "rgba(212,175,55,0.12)",
            border: "1px solid rgba(212,175,55,0.25)",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          📋 These are official government PDF forms. Links redirect to official
          government portals.
        </div>
      </div>
      {/* Search */}
      <div className="relative max-w-lg mb-4">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "#8BA5BB" }}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search forms (e.g. PAN 49A, Income Certificate, ITR...)"
          data-ocid="forms.search.input"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(212,175,55,0.3)",
            color: "#ECF0F1",
          }}
        />
      </div>
      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-4" data-ocid="forms.filter.pills">
        {FORM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{
              background:
                activeCat === cat ? "#D4AF37" : "rgba(255,255,255,0.08)",
              color: activeCat === cat ? "#0B1F2E" : "rgba(255,255,255,0.7)",
              border:
                activeCat === cat ? "none" : "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      {/* Count */}
      <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
        Showing <strong style={{ color: "#D4AF37" }}>{filtered.length}</strong>{" "}
        of <strong style={{ color: "#E67E22" }}>500,000+</strong> forms
      </p>
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((form, i) => {
          const colors = FORM_CAT_COLORS[form.category] ?? {
            bg: "rgba(44,62,80,0.15)",
            text: "#2c3e50",
          };
          return (
            <motion.div
              key={form.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.4) }}
              data-ocid={`forms.item.${i + 1}`}
              className="rounded-2xl p-4 flex flex-col gap-3"
              style={{ background: "#fff" }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background: colors.bg }}
                >
                  📄
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mb-1"
                    style={{ background: colors.bg, color: colors.text }}
                  >
                    {form.category}
                  </span>
                  <h3
                    className="font-bold text-sm leading-snug line-clamp-2"
                    style={{ color: "#0B1F2E" }}
                  >
                    {form.name}
                  </h3>
                </div>
              </div>
              <p
                className="text-xs leading-relaxed line-clamp-2 flex-1"
                style={{ color: "#5B6776" }}
              >
                {form.description}
              </p>
              <p className="text-[11px]" style={{ color: "#95A5A6" }}>
                📋 {form.language} • {form.fileSize}
              </p>
              <div className="flex gap-2 mt-1">
                <a
                  href={form.downloadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`forms.download.${i + 1}.button`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #E67E22, #D35400)",
                  }}
                >
                  Download PDF ↗
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Admit Card Tab ───────────────────────────────────────────────────────────

const DEFAULT_ADMIT_CATEGORIES = [
  "Education",
  "Exam",
  "Other Government Exam",
  "Upcoming Admit Card",
];

function AdmitCardTab() {
  const heroTitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("admitCardHeroTitle")) ||
    "Admit Card";
  const heroSubtitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("admitCardHeroSubtitle")) ||
    "Download your admit cards for exams and recruitments";
  const categoriesRaw =
    (typeof window !== "undefined" &&
      localStorage.getItem("admitCardNavCategories")) ||
    null;
  const categories: string[] = categoriesRaw
    ? (JSON.parse(categoriesRaw) as string[])
    : DEFAULT_ADMIT_CATEGORIES;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div>
      {/* Hero */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">🎓</span>
          <div>
            <h2
              className="font-display font-bold text-3xl"
              style={{ color: "#D4AF37" }}
            >
              {heroTitle}
            </h2>
            <p
              className="text-sm mt-0.5"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              {heroSubtitle}
            </p>
          </div>
        </div>
      </div>
      {/* Nav line */}
      <div
        className="flex overflow-x-auto scrollbar-none gap-1 mb-6 pb-1"
        style={{ borderBottom: "1px solid rgba(212,175,55,0.2)" }}
        data-ocid="admitcard.nav.bar"
      >
        {categories.map((cat, idx) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveIdx(idx)}
            data-ocid={`admitcard.nav.${idx}.tab`}
            className="px-4 py-2 rounded-t-xl text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0"
            style={{
              background:
                activeIdx === idx ? "rgba(212,175,55,0.15)" : "transparent",
              color: activeIdx === idx ? "#D4AF37" : "rgba(255,255,255,0.6)",
              borderBottom:
                activeIdx === idx
                  ? "2px solid #D4AF37"
                  : "2px solid transparent",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex items-center justify-center py-12">
        <div
          className="text-center p-8 rounded-2xl max-w-md"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          <div className="text-5xl mb-4">📋</div>
          <h3 className="font-bold text-lg mb-2" style={{ color: "#ECF0F1" }}>
            {categories[activeIdx]}
          </h3>
          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            No admit cards available yet for{" "}
            <strong style={{ color: "#D4AF37" }}>
              {categories[activeIdx]}
            </strong>
            . Check back soon or contact administration for latest
            notifications.
          </p>
          <a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:opacity-90 inline-block"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #FFD700)",
              color: "#0B1F2E",
            }}
          >
            Contact for Updates
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Government Documents Main Tab ───────────────────────────────────────────

type GovDocView = "main" | "idcards" | "forms";

function GovDocumentsTab() {
  const [view, setView] = useState<GovDocView>("main");
  const cscLoginUrl =
    (typeof window !== "undefined" && localStorage.getItem("cscLoginUrl")) ||
    "https://www.csc.gov.in/";
  const cscVleRegisterUrl =
    (typeof window !== "undefined" &&
      localStorage.getItem("cscVleRegisterUrl")) ||
    "https://register.csc.gov.in/";

  if (view === "idcards")
    return <IDCardPortal onBack={() => setView("main")} />;
  if (view === "forms") return <FormsLibrary onBack={() => setView("main")} />;

  return (
    <div>
      {/* CSC Services Bar */}
      <div
        className="flex flex-wrap gap-3 mb-8 items-center"
        data-ocid="documents.csc.section"
      >
        <div
          className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider"
          style={{ background: "rgba(40,116,240,0.15)", color: "#5B9BF0" }}
        >
          🏛️ CSC Government Services
        </div>
        <a
          href={cscLoginUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="documents.csc_login.button"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
          style={{
            background: "#2874F0",
            boxShadow: "0 2px 12px rgba(40,116,240,0.3)",
          }}
        >
          🏛️ CSC Login
        </a>
        <a
          href={cscVleRegisterUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="documents.csc_register.button"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
          style={{
            background: "#388E3C",
            boxShadow: "0 2px 12px rgba(56,142,60,0.3)",
          }}
        >
          📋 CSC VLE Register
        </a>
      </div>

      {/* Two main action cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* ID Card Button */}
        <motion.button
          type="button"
          data-ocid="documents.id_card_portal.button"
          onClick={() => setView("idcards")}
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="relative overflow-hidden rounded-2xl text-left p-8 cursor-pointer transition-all"
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #b8860b 100%)",
            boxShadow: "0 8px 32px rgba(212,175,55,0.4)",
          }}
        >
          <div className="text-5xl mb-4">🪪</div>
          <h3 className="font-display font-bold text-2xl text-white mb-2">
            Government Documents ID Card
          </h3>
          <p className="text-white/80 text-sm leading-relaxed mb-4">
            500,000+ ID card apply guidance — Aadhaar, PAN, Passport, Voter ID,
            Driving Licence and more
          </p>
          <div className="flex items-center gap-2 text-white/90 font-bold text-sm">
            View All ID Cards <span className="text-lg">→</span>
          </div>
          <div
            className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full opacity-15"
            style={{ background: "rgba(255,255,255,0.4)" }}
            aria-hidden
          />
        </motion.button>

        {/* Forms Library Button */}
        <motion.button
          type="button"
          data-ocid="documents.forms_library.button"
          onClick={() => setView("forms")}
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="relative overflow-hidden rounded-2xl text-left p-8 cursor-pointer transition-all"
          style={{
            background: "linear-gradient(135deg, #E67E22 0%, #D35400 100%)",
            boxShadow: "0 8px 32px rgba(230,126,34,0.4)",
          }}
        >
          <div className="text-5xl mb-4">🗂</div>
          <h3 className="font-display font-bold text-2xl text-white mb-2">
            Government Form Library
          </h3>
          <p className="text-white/80 text-sm leading-relaxed mb-4">
            500,000+ pre-uploaded forms — Central Government, State Government,
            Assam edistrict, and more
          </p>
          <div className="flex items-center gap-2 text-white/90 font-bold text-sm">
            Browse All Forms <span className="text-lg">→</span>
          </div>
          <div
            className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full opacity-15"
            style={{ background: "rgba(255,255,255,0.4)" }}
            aria-hidden
          />
        </motion.button>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: "🪪",
            label: "15+ ID Document Types",
            sub: "Complete application guidance",
          },
          {
            icon: "📄",
            label: "500,000+ Government Forms",
            sub: "Central & State Government",
          },
          {
            icon: "🛠️",
            label: "Digital Tools Available",
            sub: "PDF, photo & file converters",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className="text-sm font-bold" style={{ color: "#ECF0F1" }}>
                {item.label}
              </p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Special Services Tab ─────────────────────────────────────────────────────

interface SpecialService {
  id: string;
  name: string;
  icon: string;
  description: string;
  applyLink: string;
  guidance: string;
  heroTitle: string;
  heroSubtitle: string;
}

const DEFAULT_SPECIAL_SERVICES: SpecialService[] = [
  {
    id: "udyam",
    name: "Udyam Registration",
    icon: "🏭",
    description:
      "MSME Udyam Registration Certificate — without OTP. Register your business under MSME Act.",
    applyLink: "/udyam-registration",
    guidance:
      "Fill details online, get certificate instantly without OTP verification.",
    heroTitle: "Manash PC World - NextGen Udyam Registration",
    heroSubtitle: "Without OTP User Collect Certificate",
  },
  {
    id: "fassai",
    name: "FASSAI Registration",
    icon: "🍽️",
    description:
      "FSSAI Food License Registration for your food business — fast and simple process.",
    applyLink: "/fassai-registration",
    guidance:
      "Apply for your FSSAI food safety license. Basic, State, and Central license available.",
    heroTitle: "Manash PC World - NextGen FASSAI Registration",
    heroSubtitle: "Get Your Food License Fast & Easy",
  },
];

function loadSpecialServices(): SpecialService[] {
  try {
    const saved = localStorage.getItem("specialServicesCards");
    if (saved) {
      const parsed = JSON.parse(saved) as SpecialService[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    // ignore
  }
  return DEFAULT_SPECIAL_SERVICES;
}

function ServiceCard({
  service,
  index,
}: {
  service: SpecialService;
  index: number;
}) {
  const [guidanceOpen, setGuidanceOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.06, 0.5) }}
      data-ocid={`special.service.${service.id}.card`}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "#fff",
        boxShadow: "0 2px 20px rgba(0,0,0,0.13)",
      }}
    >
      {/* Card Header */}
      <div
        className="px-5 py-5 flex items-center gap-4"
        style={{
          background: "linear-gradient(135deg, #0B1F2E 0%, #1a3a54 100%)",
          borderBottom: "2px solid rgba(212,175,55,0.35)",
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
          style={{ background: "rgba(212,175,55,0.15)" }}
        >
          {service.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="font-bold text-base leading-snug"
            style={{ color: "#D4AF37" }}
          >
            {service.name}
          </h3>
          <p
            className="text-xs mt-1 line-clamp-2 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {service.description}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Guidance toggle */}
        <button
          type="button"
          data-ocid={`special.service.${service.id}.guidance.toggle`}
          onClick={() => setGuidanceOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
          style={{
            background: guidanceOpen
              ? "rgba(212,175,55,0.12)"
              : "rgba(212,175,55,0.07)",
            border: "1px solid rgba(212,175,55,0.25)",
            color: "#D4AF37",
          }}
        >
          <span>📋 View Guidance</span>
          {guidanceOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <AnimatePresence>
          {guidanceOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div
                className="px-4 py-3 rounded-xl text-xs leading-relaxed"
                style={{
                  background: "rgba(212,175,55,0.06)",
                  border: "1px solid rgba(212,175,55,0.18)",
                  color: "#5B6776",
                }}
              >
                {service.guidance}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          <a
            href={service.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`special.service.${service.id}.apply.link`}
            onClick={(e) => {
              e.preventDefault();
              window.open(service.applyLink, "_blank");
            }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #E67E22, #D35400)",
            }}
          >
            <ExternalLink size={13} /> Apply Now
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function SpecialServicesTab() {
  const [search, setSearch] = useState("");
  const services = useMemo(() => loadSpecialServices(), []);

  const filtered = useMemo(() => {
    if (!search.trim()) return services;
    const q = search.toLowerCase();
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q),
    );
  }, [search, services]);

  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative rounded-2xl overflow-hidden mb-8 px-6 sm:px-10 py-10"
        style={{
          background:
            "linear-gradient(135deg, #0B1F2E 0%, #0d2640 60%, #132e48 100%)",
          border: "1px solid rgba(212,175,55,0.25)",
        }}
      >
        {/* Decorative background glow */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
          aria-hidden
        />
        <div className="relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{
              background: "rgba(212,175,55,0.12)",
              color: "#D4AF37",
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          >
            ⭐ Special Services
          </div>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl mb-3"
            style={{
              color: "#D4AF37",
              textShadow: "0 2px 20px rgba(212,175,55,0.3)",
            }}
          >
            Manash PC World
          </h2>
          <p
            className="text-base sm:text-lg font-medium"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Project NextGen — A Digital Revolution
          </p>
          <p
            className="text-sm mt-2 max-w-xl"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Quick, professional registration and certificate services — apply
            online, get results fast.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-lg mb-6">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "#8BA5BB" }}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services (e.g. Udyam, FSSAI, GST...)"
          data-ocid="special.services.search.input"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(212,175,55,0.3)",
            color: "#ECF0F1",
          }}
        />
      </div>

      {/* Service Count */}
      <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
        Showing <strong style={{ color: "#D4AF37" }}>{filtered.length}</strong>{" "}
        service{filtered.length !== 1 ? "s" : ""}
        {search.trim() ? ` for "${search}"` : ""}
      </p>

      {/* Service Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      ) : (
        <div
          className="flex items-center justify-center py-16"
          data-ocid="special.services.empty.state"
        >
          <div
            className="text-center p-8 rounded-2xl max-w-sm"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <div className="text-5xl mb-4">🔍</div>
            <h3
              className="font-bold text-base mb-2"
              style={{ color: "#ECF0F1" }}
            >
              No services found
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Try a different search term, or clear the search to see all
              services.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 px-5 py-2 rounded-full text-sm font-bold transition-all hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                color: "#0B1F2E",
              }}
            >
              Clear Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Bill Hub Landing Card ─────────────────────────────────────────────────────

function BillHubLanding({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl w-full max-w-2xl text-center"
        style={{
          background: "linear-gradient(135deg, #5f259f 0%, #003087 100%)",
          boxShadow: "0 12px 48px rgba(95,37,159,0.5)",
        }}
      >
        {/* Decorative orb */}
        <div
          className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          }}
          aria-hidden
        />
        <div
          className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #ffffff 0%, transparent 70%)",
          }}
          aria-hidden
        />

        <div className="relative z-10 p-10">
          <div className="text-7xl mb-5">💳</div>
          <h2 className="font-black text-3xl text-white mb-3">
            All in One Bill Payment Hub
          </h2>
          <p
            className="text-base font-medium mb-2"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Mobile Recharge • DTH • WiFi • Electricity Bills
          </p>
          <p
            className="text-sm mb-8 max-w-md mx-auto"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Pay all your bills in one place. Get instant cashback with every
            transaction. Promo codes available!
          </p>

          {/* Feature tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              "📱 Mobile",
              "📡 DTH",
              "🌐 WiFi",
              "⚡ Electricity",
              "🎁 Cashback",
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="px-10 py-4 rounded-2xl text-base font-black text-white transition-all hover:-translate-y-1"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.1) 100%)",
              border: "2px solid rgba(255,255,255,0.4)",
              boxShadow: "0 4px 20px rgba(0,212,255,0.3)",
            }}
            data-ocid="billhub.open.button"
          >
            🚀 Open Bill Hub
          </button>

          <p
            className="text-xs mt-4"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            ⚡ Demo / Simulation Mode — Safe to explore
          </p>
        </div>
      </motion.div>

      {/* Info cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full max-w-2xl">
        {[
          {
            icon: "🎁",
            title: "Promo Codes",
            sub: "RECHARGE10 · SAVE20 · CASHBACK15",
          },
          {
            icon: "💰",
            title: "Instant Cashback",
            sub: "Every recharge earns wallet cashback",
          },
          {
            icon: "🔒",
            title: "Secure Wallet",
            sub: "RBI-guideline backed demo wallet",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(95,37,159,0.3)",
            }}
          >
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className="text-sm font-bold" style={{ color: "#ECF0F1" }}>
                {item.title}
              </p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main DocumentHub Component ───────────────────────────────────────────────

type DocTab = "govt" | "forms" | "tools" | "admitcard" | "special" | "billhub";

export default function DocumentHub() {
  const [activeTab, setActiveTab] = useState<DocTab>("govt");
  const [showBillHub, setShowBillHub] = useState(false);

  const docsHeroTitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteDocsHeroTitle")) ||
    "Government Documents Portal";
  const docsHeroSubtitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteDocsHeroSubtitle")) ||
    "Your complete guide to government IDs, forms, and document services";

  const tabs: { id: DocTab; label: string; icon: string }[] = [
    { id: "govt", label: "Government Documents", icon: "🏛️" },
    { id: "forms", label: "Forms Library", icon: "🗂" },
    { id: "tools", label: "Digital Tools", icon: "🛠️" },
    { id: "admitcard", label: "Admit Card", icon: "🎓" },
    { id: "special", label: "Special Services", icon: "⭐" },
    { id: "billhub", label: "Bill Payment Hub", icon: "💳" },
  ];

  return (
    <section
      id="documents"
      className="min-h-screen py-12"
      style={{ background: "#0B1F2E" }}
      data-ocid="documents.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
            style={{
              background: "rgba(212,175,55,0.12)",
              color: "#D4AF37",
              border: "1px solid rgba(212,175,55,0.25)",
            }}
          >
            📋 Document Services Portal
          </div>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl mb-3"
            style={{
              color: "#D4AF37",
              textShadow: "0 2px 20px rgba(212,175,55,0.3)",
            }}
          >
            {docsHeroTitle}
          </h1>
          <p
            className="text-base max-w-2xl"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {docsHeroSubtitle}
          </p>
        </motion.div>

        {/* Navigation Line */}
        <div
          className="flex overflow-x-auto scrollbar-none mb-8"
          style={{ borderBottom: "2px solid rgba(212,175,55,0.25)" }}
          data-ocid="documents.tabs"
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              data-ocid={`documents.${tab.id}.tab`}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0"
              style={{
                color:
                  activeTab === tab.id ? "#D4AF37" : "rgba(255,255,255,0.55)",
                borderBottom:
                  activeTab === tab.id
                    ? "2px solid #D4AF37"
                    : "2px solid transparent",
                marginBottom: "-2px",
                background: "transparent",
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "govt" && <GovDocumentsTab />}
            {activeTab === "forms" && <FormsLibrary />}
            {activeTab === "tools" && (
              <div
                className="rounded-2xl overflow-hidden"
                style={{ background: "#fff" }}
              >
                <div className="p-6">
                  <DigitalToolsTab />
                </div>
              </div>
            )}
            {activeTab === "admitcard" && <AdmitCardTab />}
            {activeTab === "special" && <SpecialServicesTab />}
            {activeTab === "billhub" && (
              <BillHubLanding onOpen={() => setShowBillHub(true)} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Bill Payment Hub window */}
      {showBillHub && <BillPaymentHub onClose={() => setShowBillHub(false)} />}
    </section>
  );
}
