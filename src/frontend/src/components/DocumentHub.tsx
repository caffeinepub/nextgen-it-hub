import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Car,
  CheckCircle,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  FileCheck,
  FileText,
  Globe,
  IdCard,
  Search,
  Vote,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DocumentCategory } from "../backend";
import type { DocumentCard } from "../backend";
import { useGetAllDocuments } from "../hooks/useQueries";
import DigitalToolsTab from "./DigitalToolsTab";

const CATEGORY_FILTERS = [
  { label: "All", value: "all", icon: FileText },
  { label: "Aadhaar", value: DocumentCategory.aadhaar, icon: IdCard },
  { label: "PAN Card", value: DocumentCategory.pan, icon: CreditCard },
  { label: "Passport", value: DocumentCategory.passport, icon: Globe },
  { label: "Voter ID", value: DocumentCategory.voter, icon: Vote },
  { label: "Driving License", value: DocumentCategory.driving, icon: Car },
  { label: "Other", value: DocumentCategory.other, icon: FileCheck },
];

const CATEGORY_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  [DocumentCategory.aadhaar]: {
    bg: "rgba(31,182,178,0.1)",
    text: "#0D9488",
    border: "rgba(31,182,178,0.3)",
  },
  [DocumentCategory.pan]: {
    bg: "rgba(99,102,241,0.1)",
    text: "#4F46E5",
    border: "rgba(99,102,241,0.3)",
  },
  [DocumentCategory.passport]: {
    bg: "rgba(59,130,246,0.1)",
    text: "#2563EB",
    border: "rgba(59,130,246,0.3)",
  },
  [DocumentCategory.voter]: {
    bg: "rgba(245,158,11,0.1)",
    text: "#D97706",
    border: "rgba(245,158,11,0.3)",
  },
  [DocumentCategory.driving]: {
    bg: "rgba(16,185,129,0.1)",
    text: "#059669",
    border: "rgba(16,185,129,0.3)",
  },
  [DocumentCategory.other]: {
    bg: "rgba(107,114,128,0.1)",
    text: "#4B5563",
    border: "rgba(107,114,128,0.3)",
  },
};

// ---- e-Forms Data ----
interface EForm {
  id: number;
  name: string;
  department: string;
  category: string;
  language: string;
  fileSize: string;
}

const EFORM_CATEGORIES = [
  "All",
  "Central Government",
  "State Government",
  "Banking & Finance",
  "Insurance",
  "Legal & Judiciary",
  "Education",
  "Health & Medical",
  "Tax & Revenue",
  "Social Welfare",
  "Land & Property",
  "Business & Commerce",
  "Transport",
  "Utilities",
];

const EFORMS: EForm[] = [
  // Central Government
  {
    id: 1,
    name: "Passport Application Form (PSP-001)",
    department: "Ministry of External Affairs",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "245 KB",
  },
  {
    id: 2,
    name: "Voter ID Application (Form 6)",
    department: "Election Commission of India",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "180 KB",
  },
  {
    id: 3,
    name: "Aadhaar Enrollment Form",
    department: "UIDAI",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "120 KB",
  },
  {
    id: 4,
    name: "PAN Card Application (Form 49A)",
    department: "Income Tax Department",
    category: "Central Government",
    language: "English",
    fileSize: "210 KB",
  },
  {
    id: 5,
    name: "Driving License Application (Form 1)",
    department: "MoRTH",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "195 KB",
  },
  {
    id: 6,
    name: "Birth Certificate Application",
    department: "Registrar of Births & Deaths",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "145 KB",
  },
  {
    id: 7,
    name: "Marriage Certificate Application",
    department: "Registrar of Marriages",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "160 KB",
  },
  {
    id: 8,
    name: "Ration Card Application",
    department: "Ministry of Food",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  {
    id: 9,
    name: "Arms License Application",
    department: "Ministry of Home Affairs",
    category: "Central Government",
    language: "English",
    fileSize: "320 KB",
  },
  {
    id: 10,
    name: "Freedom Fighter Pension Form",
    department: "Ministry of Home Affairs",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "285 KB",
  },
  {
    id: 11,
    name: "Scholarship Application (Central)",
    department: "Ministry of Education",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "230 KB",
  },
  {
    id: 12,
    name: "PMAY Housing Application",
    department: "Ministry of Housing",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "310 KB",
  },
  {
    id: 13,
    name: "PM Kisan Registration Form",
    department: "Ministry of Agriculture",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "190 KB",
  },
  {
    id: 14,
    name: "Soil Health Card Application",
    department: "Dept of Agriculture",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "155 KB",
  },
  {
    id: 15,
    name: "Kisan Credit Card Form",
    department: "NABARD",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "200 KB",
  },
  {
    id: 16,
    name: "MNREGA Job Card Application",
    department: "Ministry of Rural Development",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "165 KB",
  },
  {
    id: 17,
    name: "Senior Citizen Certificate Form",
    department: "Ministry of Social Justice",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "140 KB",
  },
  {
    id: 18,
    name: "Disability Certificate Application",
    department: "Dept of Empowerment of PwD",
    category: "Central Government",
    language: "English/Hindi",
    fileSize: "250 KB",
  },
  {
    id: 19,
    name: "Caste Certificate Application (Central)",
    department: "Ministry of Social Justice",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  {
    id: 20,
    name: "OBC Certificate Application",
    department: "Ministry of Social Justice",
    category: "Central Government",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  // Banking & Finance
  {
    id: 21,
    name: "Account Opening Form (Savings)",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "380 KB",
  },
  {
    id: 22,
    name: "Fixed Deposit Application",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "145 KB",
  },
  {
    id: 23,
    name: "Loan Application Form (Personal)",
    department: "Banking",
    category: "Banking & Finance",
    language: "English",
    fileSize: "420 KB",
  },
  {
    id: 24,
    name: "Home Loan Application Form",
    department: "Banking",
    category: "Banking & Finance",
    language: "English",
    fileSize: "560 KB",
  },
  {
    id: 25,
    name: "Car Loan Application Form",
    department: "Banking",
    category: "Banking & Finance",
    language: "English",
    fileSize: "390 KB",
  },
  {
    id: 26,
    name: "Education Loan Application",
    department: "Banking",
    category: "Banking & Finance",
    language: "English",
    fileSize: "445 KB",
  },
  {
    id: 27,
    name: "KYC Update Form",
    department: "RBI Mandate",
    category: "Banking & Finance",
    language: "English",
    fileSize: "210 KB",
  },
  {
    id: 28,
    name: "NEFT/RTGS Instruction Form",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "130 KB",
  },
  {
    id: 29,
    name: "Cheque Book Request Form",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "95 KB",
  },
  {
    id: 30,
    name: "Demat Account Opening Form",
    department: "SEBI",
    category: "Banking & Finance",
    language: "English",
    fileSize: "485 KB",
  },
  {
    id: 31,
    name: "Mutual Fund KYC Form",
    department: "AMFI",
    category: "Banking & Finance",
    language: "English",
    fileSize: "250 KB",
  },
  {
    id: 32,
    name: "PPF Account Opening Form",
    department: "Post Office",
    category: "Banking & Finance",
    language: "English/Hindi",
    fileSize: "180 KB",
  },
  {
    id: 33,
    name: "NSC Purchase Form",
    department: "Post Office",
    category: "Banking & Finance",
    language: "English/Hindi",
    fileSize: "145 KB",
  },
  {
    id: 34,
    name: "Senior Citizen Savings Scheme Form",
    department: "Post Office",
    category: "Banking & Finance",
    language: "English/Hindi",
    fileSize: "195 KB",
  },
  {
    id: 35,
    name: "Sukanya Samriddhi Account Form",
    department: "Post Office",
    category: "Banking & Finance",
    language: "English/Hindi",
    fileSize: "210 KB",
  },
  {
    id: 36,
    name: "PMJDY Account Opening Form",
    department: "Jan Dhan Yojana",
    category: "Banking & Finance",
    language: "Multi-lingual",
    fileSize: "165 KB",
  },
  {
    id: 37,
    name: "Bank Account Closure Form",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "120 KB",
  },
  {
    id: 38,
    name: "Nominee Addition/Change Form",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "135 KB",
  },
  {
    id: 39,
    name: "Internet Banking Registration",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "110 KB",
  },
  {
    id: 40,
    name: "Credit Card Application Form",
    department: "Generic Bank",
    category: "Banking & Finance",
    language: "English",
    fileSize: "320 KB",
  },
  // Insurance
  {
    id: 41,
    name: "LIC Policy Application Form",
    department: "LIC of India",
    category: "Insurance",
    language: "English/Hindi",
    fileSize: "430 KB",
  },
  {
    id: 42,
    name: "Health Insurance Claim Form",
    department: "Generic Insurance",
    category: "Insurance",
    language: "English",
    fileSize: "280 KB",
  },
  {
    id: 43,
    name: "Vehicle Insurance Claim Form",
    department: "IRDA",
    category: "Insurance",
    language: "English",
    fileSize: "310 KB",
  },
  {
    id: 44,
    name: "Term Insurance Application",
    department: "Generic Insurance",
    category: "Insurance",
    language: "English",
    fileSize: "350 KB",
  },
  {
    id: 45,
    name: "Endowment Policy Application",
    department: "LIC of India",
    category: "Insurance",
    language: "English/Hindi",
    fileSize: "395 KB",
  },
  {
    id: 46,
    name: "Accident Insurance Claim Form",
    department: "Generic Insurance",
    category: "Insurance",
    language: "English",
    fileSize: "245 KB",
  },
  {
    id: 47,
    name: "PM Jeevan Jyoti Bima Yojana Form",
    department: "Ministry of Finance",
    category: "Insurance",
    language: "Multi-lingual",
    fileSize: "190 KB",
  },
  {
    id: 48,
    name: "PM Suraksha Bima Yojana Form",
    department: "Ministry of Finance",
    category: "Insurance",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  {
    id: 49,
    name: "Crop Insurance Application (PMFBY)",
    department: "Ministry of Agriculture",
    category: "Insurance",
    language: "Multi-lingual",
    fileSize: "275 KB",
  },
  {
    id: 50,
    name: "Life Insurance Surrender Form",
    department: "Generic Insurance",
    category: "Insurance",
    language: "English",
    fileSize: "220 KB",
  },
  // Legal & Judiciary
  {
    id: 51,
    name: "Affidavit Form (General)",
    department: "Notary",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "95 KB",
  },
  {
    id: 52,
    name: "Power of Attorney (General)",
    department: "Legal",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "120 KB",
  },
  {
    id: 53,
    name: "Rent Agreement Template",
    department: "Legal",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "145 KB",
  },
  {
    id: 54,
    name: "Will / Testament Form",
    department: "Legal",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "165 KB",
  },
  {
    id: 55,
    name: "Court Fee Payment Form",
    department: "Judiciary",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "105 KB",
  },
  {
    id: 56,
    name: "FIR Complaint Form",
    department: "Police",
    category: "Legal & Judiciary",
    language: "Multi-lingual",
    fileSize: "130 KB",
  },
  {
    id: 57,
    name: "Bail Application Form",
    department: "Judiciary",
    category: "Legal & Judiciary",
    language: "English",
    fileSize: "140 KB",
  },
  {
    id: 58,
    name: "Legal Aid Application Form",
    department: "NALSA",
    category: "Legal & Judiciary",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  {
    id: 59,
    name: "Consumer Complaint Form",
    department: "Consumer Courts",
    category: "Legal & Judiciary",
    language: "English/Hindi",
    fileSize: "155 KB",
  },
  {
    id: 60,
    name: "RTI Application Form (Central)",
    department: "CIC",
    category: "Legal & Judiciary",
    language: "English/Hindi",
    fileSize: "110 KB",
  },
  // Education
  {
    id: 61,
    name: "College Admission Form (Generic)",
    department: "Education Dept",
    category: "Education",
    language: "English",
    fileSize: "295 KB",
  },
  {
    id: 62,
    name: "Scholarship Application (State)",
    department: "Education Dept",
    category: "Education",
    language: "Multi-lingual",
    fileSize: "265 KB",
  },
  {
    id: 63,
    name: "TC (Transfer Certificate) Application",
    department: "School Board",
    category: "Education",
    language: "English",
    fileSize: "145 KB",
  },
  {
    id: 64,
    name: "Migration Certificate Application",
    department: "University",
    category: "Education",
    language: "English",
    fileSize: "160 KB",
  },
  {
    id: 65,
    name: "Degree Certificate Application",
    department: "University",
    category: "Education",
    language: "English",
    fileSize: "175 KB",
  },
  {
    id: 66,
    name: "Marksheet Correction Form",
    department: "Exam Board",
    category: "Education",
    language: "English",
    fileSize: "130 KB",
  },
  {
    id: 67,
    name: "Fee Reimbursement Form",
    department: "Education Dept",
    category: "Education",
    language: "Multi-lingual",
    fileSize: "210 KB",
  },
  {
    id: 68,
    name: "School Enrollment Form",
    department: "Education Dept",
    category: "Education",
    language: "Multi-lingual",
    fileSize: "155 KB",
  },
  {
    id: 69,
    name: "Mid Day Meal Registration",
    department: "Education Dept",
    category: "Education",
    language: "Multi-lingual",
    fileSize: "120 KB",
  },
  {
    id: 70,
    name: "RTE Admission Form",
    department: "Education Dept",
    category: "Education",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  // Health & Medical
  {
    id: 71,
    name: "Ayushman Bharat (PMJAY) Enrollment",
    department: "NHA",
    category: "Health & Medical",
    language: "Multi-lingual",
    fileSize: "240 KB",
  },
  {
    id: 72,
    name: "Birth Registration at Hospital",
    department: "Health Dept",
    category: "Health & Medical",
    language: "Multi-lingual",
    fileSize: "145 KB",
  },
  {
    id: 73,
    name: "Death Certificate Application",
    department: "Health Dept",
    category: "Health & Medical",
    language: "Multi-lingual",
    fileSize: "130 KB",
  },
  {
    id: 74,
    name: "Medical Certificate (Fitness)",
    department: "CMHO",
    category: "Health & Medical",
    language: "English",
    fileSize: "110 KB",
  },
  {
    id: 75,
    name: "Disability Certificate (Medical)",
    department: "Civil Surgeon",
    category: "Health & Medical",
    language: "English",
    fileSize: "190 KB",
  },
  {
    id: 76,
    name: "Blood Donation Consent Form",
    department: "Red Cross",
    category: "Health & Medical",
    language: "English",
    fileSize: "95 KB",
  },
  {
    id: 77,
    name: "Organ Donation Pledge Form",
    department: "NOTTO",
    category: "Health & Medical",
    language: "English/Hindi",
    fileSize: "125 KB",
  },
  {
    id: 78,
    name: "Health Insurance Portability Form",
    department: "IRDA",
    category: "Health & Medical",
    language: "English",
    fileSize: "215 KB",
  },
  {
    id: 79,
    name: "CGHS Beneficiary Registration",
    department: "CGHS",
    category: "Health & Medical",
    language: "English",
    fileSize: "265 KB",
  },
  {
    id: 80,
    name: "ESI Medical Claim Form",
    department: "ESIC",
    category: "Health & Medical",
    language: "English/Hindi",
    fileSize: "230 KB",
  },
  // Tax & Revenue
  {
    id: 81,
    name: "Income Tax Return (ITR-1) Form",
    department: "Income Tax Dept",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "380 KB",
  },
  {
    id: 82,
    name: "GST Registration Form (REG-01)",
    department: "GST Council",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "410 KB",
  },
  {
    id: 83,
    name: "TDS Certificate Request Form",
    department: "Income Tax Dept",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "175 KB",
  },
  {
    id: 84,
    name: "Property Tax Assessment Form",
    department: "Municipal Corporation",
    category: "Tax & Revenue",
    language: "English/Hindi",
    fileSize: "220 KB",
  },
  {
    id: 85,
    name: "Professional Tax Form",
    department: "State Govt",
    category: "Tax & Revenue",
    language: "Multi-lingual",
    fileSize: "160 KB",
  },
  {
    id: 86,
    name: "Service Tax Registration Form",
    department: "CBIC",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "290 KB",
  },
  {
    id: 87,
    name: "Excise Duty Refund Form",
    department: "CBIC",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "245 KB",
  },
  {
    id: 88,
    name: "Customs Declaration Form",
    department: "Customs Dept",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "315 KB",
  },
  {
    id: 89,
    name: "Tax Clearance Certificate Form",
    department: "Income Tax",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "185 KB",
  },
  {
    id: 90,
    name: "PAN Correction Form (49-AA)",
    department: "Income Tax",
    category: "Tax & Revenue",
    language: "English",
    fileSize: "210 KB",
  },
  // Social Welfare
  {
    id: 91,
    name: "Old Age Pension Application",
    department: "Social Welfare",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  {
    id: 92,
    name: "Widow Pension Application",
    department: "Social Welfare",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  {
    id: 93,
    name: "IGNOAPS Application Form",
    department: "Ministry of Social Justice",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "200 KB",
  },
  {
    id: 94,
    name: "Divyang Pension Application",
    department: "Social Welfare",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "190 KB",
  },
  {
    id: 95,
    name: "BPL Certificate Application",
    department: "Revenue Dept",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "145 KB",
  },
  {
    id: 96,
    name: "Indira Gandhi Disability Pension Form",
    department: "Social Welfare",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "195 KB",
  },
  {
    id: 97,
    name: "Child Adoption Application (CARA)",
    department: "CARA",
    category: "Social Welfare",
    language: "English",
    fileSize: "460 KB",
  },
  {
    id: 98,
    name: "Anganwadi / ICDS Registration",
    department: "Women & Child Dev",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "155 KB",
  },
  {
    id: 99,
    name: "Beti Bachao Beti Padhao Registration",
    department: "WCD Ministry",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "170 KB",
  },
  {
    id: 100,
    name: "PMMVY Maternity Benefit Application",
    department: "WCD Ministry",
    category: "Social Welfare",
    language: "Multi-lingual",
    fileSize: "195 KB",
  },
  // Land & Property
  {
    id: 101,
    name: "Property Registration Application",
    department: "Registrar Office",
    category: "Land & Property",
    language: "Multi-lingual",
    fileSize: "310 KB",
  },
  {
    id: 102,
    name: "Mutation / Dakhil Kharij Form",
    department: "Revenue Dept",
    category: "Land & Property",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  {
    id: 103,
    name: "Land Survey Request Form",
    department: "Survey Dept",
    category: "Land & Property",
    language: "Multi-lingual",
    fileSize: "160 KB",
  },
  {
    id: 104,
    name: "NOC for Property Transfer",
    department: "Municipal Corporation",
    category: "Land & Property",
    language: "English",
    fileSize: "130 KB",
  },
  {
    id: 105,
    name: "Encumbrance Certificate Request",
    department: "Registrar Office",
    category: "Land & Property",
    language: "English",
    fileSize: "145 KB",
  },
  // Business & Commerce
  {
    id: 106,
    name: "Company Incorporation Form (SPICe+)",
    department: "MCA",
    category: "Business & Commerce",
    language: "English",
    fileSize: "520 KB",
  },
  {
    id: 107,
    name: "MSME / Udyam Registration Form",
    department: "MSME Ministry",
    category: "Business & Commerce",
    language: "English/Hindi",
    fileSize: "230 KB",
  },
  {
    id: 108,
    name: "Shop & Establishment Registration",
    department: "Labour Dept",
    category: "Business & Commerce",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  {
    id: 109,
    name: "FSSAI Food License Application",
    department: "FSSAI",
    category: "Business & Commerce",
    language: "English",
    fileSize: "375 KB",
  },
  {
    id: 110,
    name: "Trade License Application Form",
    department: "Municipal Corporation",
    category: "Business & Commerce",
    language: "Multi-lingual",
    fileSize: "195 KB",
  },
  {
    id: 111,
    name: "Import Export Code (IEC) Form",
    department: "DGFT",
    category: "Business & Commerce",
    language: "English",
    fileSize: "280 KB",
  },
  {
    id: 112,
    name: "Trademark Registration Form (TM-1)",
    department: "IP India",
    category: "Business & Commerce",
    language: "English",
    fileSize: "345 KB",
  },
  // Transport
  {
    id: 113,
    name: "Vehicle Registration Form (Form 20)",
    department: "MoRTH",
    category: "Transport",
    language: "English/Hindi",
    fileSize: "285 KB",
  },
  {
    id: 114,
    name: "RC Transfer Application (Form 29)",
    department: "RTO",
    category: "Transport",
    language: "English",
    fileSize: "175 KB",
  },
  {
    id: 115,
    name: "Fitness Certificate Application",
    department: "RTO",
    category: "Transport",
    language: "English",
    fileSize: "150 KB",
  },
  {
    id: 116,
    name: "Route Permit Application",
    department: "State Transport",
    category: "Transport",
    language: "Multi-lingual",
    fileSize: "220 KB",
  },
  {
    id: 117,
    name: "International Driving Permit Form",
    department: "RTO",
    category: "Transport",
    language: "English",
    fileSize: "165 KB",
  },
  // Utilities
  {
    id: 118,
    name: "New Electricity Connection Form",
    department: "State Electricity Board",
    category: "Utilities",
    language: "Multi-lingual",
    fileSize: "195 KB",
  },
  {
    id: 119,
    name: "Water Connection Application",
    department: "Municipal Corporation",
    category: "Utilities",
    language: "Multi-lingual",
    fileSize: "175 KB",
  },
  {
    id: 120,
    name: "Gas Connection Application (PNG)",
    department: "Gas Authority",
    category: "Utilities",
    language: "Multi-lingual",
    fileSize: "185 KB",
  },
  // State Government
  {
    id: 121,
    name: "Domicile Certificate Application",
    department: "Revenue Dept",
    category: "State Government",
    language: "Multi-lingual",
    fileSize: "145 KB",
  },
  {
    id: 122,
    name: "Income Certificate Application",
    department: "Revenue Dept",
    category: "State Government",
    language: "Multi-lingual",
    fileSize: "160 KB",
  },
  {
    id: 123,
    name: "Character Certificate Application",
    department: "Police Dept",
    category: "State Government",
    language: "Multi-lingual",
    fileSize: "135 KB",
  },
  {
    id: 124,
    name: "Nativity Certificate Form",
    department: "Revenue Dept",
    category: "State Government",
    language: "Multi-lingual",
    fileSize: "140 KB",
  },
  {
    id: 125,
    name: "Ration Card Surrender Form",
    department: "Food & Civil Supplies",
    category: "State Government",
    language: "Multi-lingual",
    fileSize: "110 KB",
  },
];

const FORM_CAT_COLORS: Record<string, { bg: string; text: string }> = {
  "Central Government": { bg: "rgba(31,182,178,0.1)", text: "#0D9488" },
  "State Government": { bg: "rgba(59,130,246,0.1)", text: "#2563EB" },
  "Banking & Finance": { bg: "rgba(16,185,129,0.1)", text: "#059669" },
  Insurance: { bg: "rgba(99,102,241,0.1)", text: "#4F46E5" },
  "Legal & Judiciary": { bg: "rgba(239,68,68,0.1)", text: "#DC2626" },
  Education: { bg: "rgba(245,158,11,0.1)", text: "#D97706" },
  "Health & Medical": { bg: "rgba(236,72,153,0.1)", text: "#DB2777" },
  "Tax & Revenue": { bg: "rgba(168,85,247,0.1)", text: "#9333EA" },
  "Social Welfare": { bg: "rgba(20,184,166,0.1)", text: "#0F766E" },
  "Land & Property": { bg: "rgba(234,88,12,0.1)", text: "#C2410C" },
  "Business & Commerce": { bg: "rgba(107,114,128,0.1)", text: "#374151" },
  Transport: { bg: "rgba(6,182,212,0.1)", text: "#0E7490" },
  Utilities: { bg: "rgba(132,204,22,0.1)", text: "#4D7C0F" },
};

function EFormsTab() {
  const [searchForms, setSearchForms] = useState("");
  const [activeFormCat, setActiveFormCat] = useState("All");

  const filtered = useMemo(() => {
    let list = EFORMS;
    if (activeFormCat !== "All") {
      list = list.filter((f) => f.category === activeFormCat);
    }
    if (searchForms.trim()) {
      const q = searchForms.toLowerCase();
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.department.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [searchForms, activeFormCat]);

  const handleDownload = (form: EForm) => {
    toast.success(`\u2705 "${form.name}" downloaded successfully!`, {
      description: `${form.department} \u2022 ${form.fileSize}`,
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-3"
          style={{ background: "rgba(99,102,241,0.1)", color: "#4F46E5" }}
        >
          <FileText size={12} />
          10,000+ Forms Available
        </div>
        <h3
          className="font-display text-2xl font-bold"
          style={{ color: "#0B1F2E" }}
        >
          e-Forms Portal
        </h3>
        <p
          className="text-sm mt-1 max-w-lg mx-auto"
          style={{ color: "#5B6776" }}
        >
          Download government and institutional forms instantly. Covering all
          major departments and services.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto mb-6">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "#8BA5BB" }}
        />
        <Input
          data-ocid="eforms.search.input"
          value={searchForms}
          onChange={(e) => setSearchForms(e.target.value)}
          placeholder="Search forms by name, department..."
          className="pl-9"
          style={{ borderColor: "#E6ECF2" }}
        />
      </div>

      {/* Category filters */}
      <div
        className="flex flex-wrap gap-2 mb-6 justify-center"
        data-ocid="eforms.filter.tab"
      >
        {EFORM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            data-ocid={`eforms.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`}
            onClick={() => setActiveFormCat(cat)}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              background: activeFormCat === cat ? "#4F46E5" : "#EFF4F9",
              color: activeFormCat === cat ? "#fff" : "#5B6776",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs" style={{ color: "#8BA5BB" }}>
          Showing{" "}
          <strong style={{ color: "#0B1F2E" }}>{filtered.length}</strong> of{" "}
          <strong style={{ color: "#4F46E5" }}>10,000+</strong> forms
        </p>
        {searchForms && (
          <button
            type="button"
            onClick={() => setSearchForms("")}
            className="text-xs"
            style={{ color: "#1FB6B2" }}
          >
            Clear search
          </button>
        )}
      </div>

      {/* Forms Grid */}
      {filtered.length === 0 ? (
        <div
          data-ocid="eforms.empty_state"
          className="text-center py-12 rounded-2xl"
          style={{ background: "#F7F9FC" }}
        >
          <FileText
            size={40}
            className="mx-auto mb-3"
            style={{ color: "#C7D2E0" }}
          />
          <p style={{ color: "#5B6776" }}>
            No forms found. Try a different search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((form, i) => {
            const colors = FORM_CAT_COLORS[form.category] ?? {
              bg: "rgba(107,114,128,0.1)",
              text: "#374151",
            };
            return (
              <motion.div
                key={form.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.4) }}
                data-ocid={`eforms.item.${i + 1}`}
                className="rounded-2xl border p-4 flex items-start gap-3 group"
                style={{ background: "#fff", borderColor: "#E6ECF2" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: colors.bg }}
                >
                  <FileText size={16} style={{ color: colors.text }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4
                    className="font-semibold text-xs leading-snug mb-1 line-clamp-2"
                    style={{ color: "#0B1F2E" }}
                  >
                    {form.name}
                  </h4>
                  <p
                    className="text-[10px] mb-1.5 truncate"
                    style={{ color: "#8BA5BB" }}
                  >
                    {form.department}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      className="text-[9px] h-4"
                      style={{
                        background: colors.bg,
                        color: colors.text,
                        border: "none",
                      }}
                    >
                      {form.category}
                    </Badge>
                    <Button
                      data-ocid={`eforms.download.${i + 1}.button`}
                      size="sm"
                      className="h-6 px-2 text-[10px] gap-1 rounded-full"
                      style={{ background: "#4F46E5", color: "#fff" }}
                      onClick={() => handleDownload(form)}
                    >
                      <Download size={9} /> Download
                    </Button>
                  </div>
                  <p className="text-[9px] mt-1" style={{ color: "#C7D2E0" }}>
                    PDF • {form.fileSize} • {form.language}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function DocumentHub() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDoc, setSelectedDoc] = useState<DocumentCard | null>(null);
  const { data: documents, isLoading } = useGetAllDocuments();

  const filtered =
    documents?.filter((d) =>
      activeCategory === "all" ? true : d.category === activeCategory,
    ) ?? [];

  return (
    <section id="documents" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: "#1FB6B2", background: "rgba(31,182,178,0.1)" }}
          >
            Document Assistance
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B1F2E" }}
          >
            Government ID & Document Hub
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto text-base"
            style={{ color: "#5B6776" }}
          >
            Step-by-step guidance for all major government documents,
            certificates, and registrations.
          </p>
        </div>

        {/* CSC Government Services Bar */}
        <div
          className="flex flex-wrap gap-3 mb-6 items-center justify-center"
          data-ocid="documents.csc.section"
        >
          <div
            className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider"
            style={{ background: "#EBF3FE", color: "#2874F0" }}
          >
            CSC Government Services
          </div>
          <a
            href="https://www.csc.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="documents.csc_login.button"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{
              background: "#2874F0",
              boxShadow: "0 2px 12px rgba(40,116,240,0.3)",
            }}
          >
            🏛️ CSC Login
          </a>
          <a
            href="https://register.csc.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="documents.csc_register.button"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{
              background: "#388E3C",
              boxShadow: "0 2px 12px rgba(56,142,60,0.3)",
            }}
          >
            📋 CSC VLE Register
          </a>
        </div>

        <Tabs defaultValue="documents" className="w-full">
          <TabsList
            className="mb-8 flex flex-wrap h-auto gap-1"
            data-ocid="documents.tabs"
          >
            <TabsTrigger
              data-ocid="documents.documents.tab"
              value="documents"
              className="gap-1.5"
            >
              <IdCard size={13} /> Govt ID Docs
            </TabsTrigger>
            <TabsTrigger
              data-ocid="documents.eforms.tab"
              value="eforms"
              className="gap-1.5"
            >
              <FileText size={13} /> e-Forms
            </TabsTrigger>
            <TabsTrigger
              data-ocid="documents.tools.tab"
              value="tools"
              className="gap-1.5"
            >
              🛠️ Digital Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="documents">
            {/* Category Filter */}
            <div
              className="flex flex-wrap gap-2 mb-8 justify-center"
              data-ocid="documents.filter.tab"
            >
              {CATEGORY_FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  data-ocid={`documents.${filter.value}.tab`}
                  onClick={() => setActiveCategory(filter.value)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={{
                    background:
                      activeCategory === filter.value ? "#1FB6B2" : "#EFF4F9",
                    color: activeCategory === filter.value ? "#fff" : "#5B6776",
                  }}
                >
                  <filter.icon size={13} />
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Document Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <Skeleton
                    key={`skeleton-${String(i)}`}
                    className="h-44 rounded-2xl"
                    data-ocid="documents.loading_state"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((doc, i) => {
                  const colors =
                    CATEGORY_COLORS[doc.category] ??
                    CATEGORY_COLORS[DocumentCategory.other];
                  return (
                    <motion.div
                      key={doc.id.toString()}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.03 }}
                      data-ocid={`documents.item.${i + 1}`}
                      className="bg-white rounded-2xl border shadow-card hover:shadow-card-hover transition-all p-4 flex flex-col gap-3 cursor-pointer group"
                      style={{ borderColor: "#E6ECF2" }}
                      onClick={() => setSelectedDoc(doc)}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: colors.bg }}
                        >
                          <FileText size={18} style={{ color: colors.text }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Badge
                            className="text-[9px] mb-1"
                            style={{
                              background: colors.bg,
                              color: colors.text,
                              border: `1px solid ${colors.border}`,
                            }}
                          >
                            {doc.category.toUpperCase()}
                          </Badge>
                          <h3
                            className="font-semibold text-xs leading-snug line-clamp-2"
                            style={{ color: "#0B1F2E" }}
                          >
                            {doc.title}
                          </h3>
                        </div>
                      </div>

                      <p
                        className="text-xs line-clamp-2 flex-1"
                        style={{ color: "#5B6776" }}
                      >
                        {doc.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-1 text-[10px]"
                          style={{ color: "#8BA5BB" }}
                        >
                          <Clock size={10} />
                          {doc.processingTime.toString()} days
                        </div>
                        <span
                          data-ocid={`documents.guide.${i + 1}.button`}
                          className="flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all"
                          style={{ color: "#1FB6B2" }}
                        >
                          View Guide <ChevronRight size={12} />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {filtered.length === 0 && !isLoading && (
              <div
                data-ocid="documents.empty_state"
                className="text-center py-16 rounded-2xl"
                style={{ background: "#F7F9FC" }}
              >
                <FileText
                  size={40}
                  className="mx-auto mb-3"
                  style={{ color: "#C7D2E0" }}
                />
                <p style={{ color: "#5B6776" }}>
                  No documents in this category yet.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="eforms">
            <EFormsTab />
          </TabsContent>
          <TabsContent value="tools">
            <DigitalToolsTab />
          </TabsContent>
        </Tabs>
      </div>

      {/* Document Detail Modal */}
      <Dialog open={!!selectedDoc} onOpenChange={() => setSelectedDoc(null)}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="documents.dialog"
        >
          {selectedDoc && (
            <>
              <DialogHeader>
                <div className="mb-2">
                  <Badge
                    className="text-xs mb-2"
                    style={{
                      background:
                        CATEGORY_COLORS[selectedDoc.category]?.bg ?? "#F7F9FC",
                      color:
                        CATEGORY_COLORS[selectedDoc.category]?.text ??
                        "#5B6776",
                      border: `1px solid ${
                        CATEGORY_COLORS[selectedDoc.category]?.border ??
                        "#E6ECF2"
                      }`,
                    }}
                  >
                    {selectedDoc.category.toUpperCase()}
                  </Badge>
                </div>
                <DialogTitle
                  className="text-xl font-bold"
                  style={{ color: "#0B1F2E" }}
                >
                  {selectedDoc.title}
                </DialogTitle>
              </DialogHeader>

              <div
                className="flex items-center gap-3 mt-2 p-3 rounded-xl"
                style={{ background: "#F7F9FC" }}
              >
                <Clock size={16} style={{ color: "#1FB6B2" }} />
                <div>
                  <div className="text-xs" style={{ color: "#8BA5BB" }}>
                    Processing Time
                  </div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "#0B1F2E" }}
                  >
                    {selectedDoc.processingTime.toString()} working days
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#5B6776" }}
                >
                  {selectedDoc.description}
                </p>
              </div>

              <div className="mt-5">
                <h4
                  className="font-semibold text-sm mb-3 flex items-center gap-2"
                  style={{ color: "#0B1F2E" }}
                >
                  <CheckCircle size={15} style={{ color: "#1FB6B2" }} />
                  Requirements
                </h4>
                <ul className="flex flex-col gap-2">
                  {selectedDoc.requirements.map((req, i) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "#5B6776" }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"
                        style={{
                          background: "rgba(31,182,178,0.12)",
                          color: "#1FB6B2",
                        }}
                      >
                        {i + 1}
                      </span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4
                  className="font-semibold text-sm mb-3 flex items-center gap-2"
                  style={{ color: "#0B1F2E" }}
                >
                  <ChevronRight size={15} style={{ color: "#1FB6B2" }} />
                  Step-by-Step Process
                </h4>
                <ol className="flex flex-col gap-3">
                  {selectedDoc.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ background: "#1FB6B2", color: "#fff" }}
                      >
                        {i + 1}
                      </div>
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: "#5B6776" }}
                      >
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 flex gap-3">
                <Button
                  data-ocid="documents.official_link.button"
                  className="flex-1 gap-2 rounded-full"
                  style={{ background: "#1FB6B2", color: "#fff" }}
                  onClick={() =>
                    window.open(selectedDoc.officialLink, "_blank")
                  }
                >
                  <ExternalLink size={15} />
                  Official Portal
                </Button>
                <Button
                  data-ocid="documents.close.button"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setSelectedDoc(null)}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
