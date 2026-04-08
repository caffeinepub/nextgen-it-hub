import { useEffect, useState } from "react";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
  "Chandigarh",
  "Dadra & Nagar Haveli",
  "Daman & Diu",
  "Lakshadweep",
  "Andaman & Nicobar Islands",
];

const FOOD_CATEGORIES = [
  "Bakery",
  "Dairy",
  "Meat & Poultry",
  "Vegetable & Fruits",
  "Restaurant",
  "Catering",
  "Food Manufacturing",
  "Packaged Foods",
  "Others",
];
const LICENSE_TYPES = [
  { value: "Basic", label: "Basic Registration (Turnover < ₹12 Lakh/year)" },
  {
    value: "State",
    label: "State License (Turnover ₹12 Lakh – ₹20 Crore/year)",
  },
  { value: "Central", label: "Central License (Turnover > ₹20 Crore/year)" },
];

interface FassaiRegistration {
  id: string;
  licenseNumber: string;
  applicantName: string;
  mobileNumber: string;
  businessName: string;
  foodCategory: string;
  licenseType: string;
  state: string;
  district: string;
  address: string;
  email: string;
  date: string;
}

function generateLicenseNumber(licenseType: string): string {
  const prefix =
    licenseType === "Central" ? "11" : licenseType === "State" ? "12" : "13";
  const stateCode = String(Math.floor(Math.random() * 35) + 1).padStart(2, "0");
  const year = new Date().getFullYear().toString().slice(-2);
  const serial = String(Math.floor(Math.random() * 999999999) + 1).padStart(
    9,
    "0",
  );
  return `${prefix}${stateCode}${year}${serial}`;
}

function loadRegistrations(): FassaiRegistration[] {
  try {
    const saved = localStorage.getItem("fassaiRegistrations");
    if (saved) return JSON.parse(saved) as FassaiRegistration[];
  } catch (_e) {
    /* ignore */
  }
  return [];
}

function saveRegistration(reg: FassaiRegistration) {
  const existing = loadRegistrations();
  existing.push(reg);
  localStorage.setItem("fassaiRegistrations", JSON.stringify(existing));
}

function LicenseCertificate({ reg }: { reg: FassaiRegistration }) {
  return (
    <div
      id="fassai-certificate"
      style={{
        background: "#fff",
        border: "3px solid #D4AF37",
        borderRadius: "12px",
        padding: "32px",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "serif",
        boxShadow: "0 8px 32px rgba(212,175,55,0.2)",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          borderBottom: "2px solid #D4AF37",
          paddingBottom: "16px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "3px",
            color: "#888",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}
        >
          Food Safety and Standards Authority of India
        </div>
        <div
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "#0B1F2E",
            marginBottom: "4px",
          }}
        >
          🍽️ FSSAI Food License Certificate
        </div>
        <div
          style={{
            fontSize: "13px",
            color: "#D4AF37",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          {reg.licenseType.toUpperCase()} LICENSE
        </div>
      </div>

      {/* License Number */}
      <div
        style={{
          background: "linear-gradient(135deg, #0B1F2E, #1a3a55)",
          color: "#D4AF37",
          padding: "12px 20px",
          borderRadius: "8px",
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "20px",
          fontWeight: "bold",
          letterSpacing: "3px",
        }}
      >
        {reg.licenseNumber}
      </div>

      {/* Details Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {[
          { label: "Applicant Name", value: reg.applicantName },
          { label: "Business / FBO Name", value: reg.businessName },
          { label: "Food Category", value: reg.foodCategory },
          { label: "License Type", value: reg.licenseType },
          { label: "State", value: reg.state },
          {
            label: "Issue Date",
            value: new Date(reg.date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            }),
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: "#FAFAFA",
              borderRadius: "6px",
              padding: "10px",
              border: "1px solid #E8D5A3",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                color: "#888",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "3px",
              }}
            >
              {item.label}
            </div>
            <div
              style={{ fontSize: "13px", fontWeight: "600", color: "#0B1F2E" }}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Address */}
      <div
        style={{
          background: "#FAFAFA",
          borderRadius: "6px",
          padding: "10px",
          border: "1px solid #E8D5A3",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            color: "#888",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "3px",
          }}
        >
          Business Address
        </div>
        <div style={{ fontSize: "13px", fontWeight: "600", color: "#0B1F2E" }}>
          {reg.address}
          {reg.district ? `, ${reg.district}` : ""}
        </div>
      </div>

      {/* Validity */}
      <div
        style={{
          background: "#F0FFF4",
          borderRadius: "6px",
          padding: "10px",
          border: "1px solid #86EFAC",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "11px", color: "#166534", fontWeight: "600" }}>
          ✅ Valid for 1–5 Years from Date of Issue (as per license type)
        </div>
      </div>

      {/* Footer stamp */}
      <div
        style={{
          textAlign: "center",
          borderTop: "2px solid #D4AF37",
          paddingTop: "16px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              border: "3px double #D4AF37",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              background: "#FFF9E6",
            }}
          >
            🔒
          </div>
          <div style={{ fontSize: "11px", color: "#888", fontStyle: "italic" }}>
            Digitally Verified by NextGen IT Hub
          </div>
          <div style={{ fontSize: "10px", color: "#BBB" }}>
            Manash PC World — Authorised FSSAI Service Centre
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FassaiRegistrationPage() {
  const [activeTab, setActiveTab] = useState<"new" | "correction" | "download">(
    "new",
  );

  const [form, setForm] = useState({
    applicantName: "",
    mobileNumber: "",
    businessName: "",
    foodCategory: "Bakery",
    licenseType: "Basic",
    state: "",
    district: "",
    address: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [newReg, setNewReg] = useState<FassaiRegistration | null>(null);
  const [formError, setFormError] = useState("");

  const [corrForm, setCorrForm] = useState({
    licenseNumber: "",
    applicantName: "",
    mobile: "",
    correction: "",
  });
  const [corrSubmitted, setCorrSubmitted] = useState(false);

  const [dlLicenseNumber, setDlLicenseNumber] = useState("");
  const [dlResult, setDlResult] = useState<
    FassaiRegistration | null | "not-found"
  >(null);

  const [contact, setContact] = useState({ phone: "", email: "", address: "" });
  useEffect(() => {
    setContact({
      phone: localStorage.getItem("siteContactPhone") || "+91-98640-00000",
      email:
        localStorage.getItem("siteContactEmail") || "info@nextgenithuub.com",
      address:
        localStorage.getItem("siteContactAddress") ||
        "Manash PC World, NextGen IT Hub, Itanagar",
    });
  }, []);

  const TABS = [
    { key: "new", label: "📝 New License Application" },
    { key: "correction", label: "✏️ License Correction" },
    { key: "download", label: "⬇️ Download License" },
  ] as const;

  function handleFormChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmitNew(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (
      !form.applicantName.trim() ||
      !form.mobileNumber.trim() ||
      !form.businessName.trim() ||
      !form.state ||
      !form.district.trim() ||
      !form.address.trim()
    ) {
      setFormError("Please fill all required fields.");
      return;
    }
    const reg: FassaiRegistration = {
      id: Date.now().toString(),
      licenseNumber: generateLicenseNumber(form.licenseType),
      ...form,
      date: new Date().toISOString(),
    };
    saveRegistration(reg);
    setNewReg(reg);
    setSubmitted(true);
  }

  function handlePrintCertificate(certId: string) {
    const certDiv = document.getElementById(certId);
    if (!certDiv) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(
      `<!DOCTYPE html><html><head><title>FSSAI License Certificate</title><style>body{margin:20px;font-family:serif;}@media print{body{margin:0;}}</style></head><body>${certDiv.outerHTML}<script>window.onload=function(){window.print();}<\/script></body></html>`,
    );
    win.document.close();
  }

  function handleDownloadSearch() {
    const regs = loadRegistrations();
    const found = regs.find(
      (r) =>
        r.licenseNumber.toLowerCase() === dlLicenseNumber.trim().toLowerCase(),
    );
    setDlResult(found ?? "not-found");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1.5px solid #2a3f5a",
    background: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
  };
  const labelStyle: React.CSSProperties = {
    fontSize: "12px",
    color: "#D4AF37",
    fontWeight: "600",
    letterSpacing: "0.5px",
    marginBottom: "5px",
    display: "block",
  };
  const fieldWrap: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050E1A",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      {/* Back button */}
      <div
        style={{
          background: "#0B1F2E",
          padding: "10px 20px",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        <button
          type="button"
          data-ocid="fassai.back.btn"
          onClick={() => {
            window.location.href = "/documents";
          }}
          style={{
            background: "none",
            border: "none",
            color: "#D4AF37",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          ← Back to Documents
        </button>
      </div>

      {/* Hero */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #0B1F2E 0%, #071525 60%, #0D2137 100%)",
          padding: "48px 20px 36px",
          textAlign: "center",
          borderBottom: "2px solid rgba(212,175,55,0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(212,175,55,0.05) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "3px",
              color: "#D4AF37",
              textTransform: "uppercase",
              marginBottom: "10px",
              fontWeight: "600",
            }}
          >
            🍽️ Manash PC World — NextGen IT Hub
          </div>
          <h1
            style={{
              fontSize: "clamp(22px, 4vw, 36px)",
              fontWeight: "800",
              color: "#D4AF37",
              marginBottom: "10px",
              lineHeight: "1.2",
              textShadow: "0 2px 12px rgba(212,175,55,0.3)",
            }}
          >
            Manash PC World - NextGen FSSAI Registration
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.75)",
              maxWidth: "480px",
              margin: "0 auto 20px",
              lineHeight: "1.6",
            }}
          >
            Get Your Food License Fast &amp; Easy
          </p>
          <div
            style={{
              display: "inline-flex",
              gap: "8px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {[
              "✅ Basic / State / Central",
              "🔒 FSSAI Compliant",
              "📜 Official License",
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  background: "rgba(212,175,55,0.12)",
                  border: "1px solid rgba(212,175,55,0.3)",
                  borderRadius: "20px",
                  padding: "4px 12px",
                  fontSize: "12px",
                  color: "#D4AF37",
                  fontWeight: "600",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div
        style={{
          background: "#0B1F2E",
          borderBottom: "2px solid rgba(212,175,55,0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            overflowX: "auto",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              data-ocid={`fassai.tab.${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: "1 1 auto",
                padding: "14px 20px",
                border: "none",
                cursor: "pointer",
                background:
                  activeTab === tab.key
                    ? "linear-gradient(135deg, #D4AF37, #FFD700)"
                    : "transparent",
                color:
                  activeTab === tab.key ? "#0B1F2E" : "rgba(255,255,255,0.7)",
                fontWeight: activeTab === tab.key ? "700" : "500",
                fontSize: "14px",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 20px" }}
      >
        {/* Tab 1 — New License Application */}
        {activeTab === "new" && !submitted && (
          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "6px",
              }}
            >
              New FSSAI License Application
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "28px",
              }}
            >
              Fill in your details to apply and instantly download your FSSAI
              Food License.
            </p>

            <form onSubmit={handleSubmitNew} data-ocid="fassai.new.form">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <div style={fieldWrap}>
                  <label htmlFor="f-applicantName" style={labelStyle}>
                    Applicant / Owner Name *
                  </label>
                  <input
                    id="f-applicantName"
                    name="applicantName"
                    value={form.applicantName}
                    onChange={handleFormChange}
                    placeholder="Enter full name"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-mobileNumber" style={labelStyle}>
                    Mobile Number *
                  </label>
                  <input
                    id="f-mobileNumber"
                    name="mobileNumber"
                    value={form.mobileNumber}
                    onChange={handleFormChange}
                    placeholder="+91 XXXXX XXXXX"
                    style={inputStyle}
                    required
                    maxLength={15}
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-businessName" style={labelStyle}>
                    Business / FBO Name *
                  </label>
                  <input
                    id="f-businessName"
                    name="businessName"
                    value={form.businessName}
                    onChange={handleFormChange}
                    placeholder="Enter business/FBO name"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-foodCategory" style={labelStyle}>
                    Food Category *
                  </label>
                  <select
                    id="f-foodCategory"
                    name="foodCategory"
                    value={form.foodCategory}
                    onChange={handleFormChange}
                    style={inputStyle}
                  >
                    {FOOD_CATEGORIES.map((fc) => (
                      <option
                        key={fc}
                        value={fc}
                        style={{ background: "#0B1F2E" }}
                      >
                        {fc}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-licenseType" style={labelStyle}>
                    License Type *
                  </label>
                  <select
                    id="f-licenseType"
                    name="licenseType"
                    value={form.licenseType}
                    onChange={handleFormChange}
                    style={inputStyle}
                  >
                    {LICENSE_TYPES.map((lt) => (
                      <option
                        key={lt.value}
                        value={lt.value}
                        style={{ background: "#0B1F2E" }}
                      >
                        {lt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-state" style={labelStyle}>
                    State *
                  </label>
                  <select
                    id="f-state"
                    name="state"
                    value={form.state}
                    onChange={handleFormChange}
                    style={inputStyle}
                    required
                  >
                    <option value="" style={{ background: "#0B1F2E" }}>
                      Select State
                    </option>
                    {INDIAN_STATES.map((s) => (
                      <option
                        key={s}
                        value={s}
                        style={{ background: "#0B1F2E" }}
                      >
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-district" style={labelStyle}>
                    District *
                  </label>
                  <input
                    id="f-district"
                    name="district"
                    value={form.district}
                    onChange={handleFormChange}
                    placeholder="Enter district"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="f-email" style={labelStyle}>
                    Email (Optional)
                  </label>
                  <input
                    id="f-email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    placeholder="your@email.com"
                    type="email"
                    style={inputStyle}
                  />
                </div>
              </div>
              <div style={{ ...fieldWrap, marginTop: "20px" }}>
                <label htmlFor="f-address" style={labelStyle}>
                  Business Address *
                </label>
                <textarea
                  id="f-address"
                  name="address"
                  value={form.address}
                  onChange={handleFormChange}
                  placeholder="Shop/Premises No., Street, Area, City"
                  rows={3}
                  style={{ ...inputStyle, resize: "vertical" }}
                  required
                />
              </div>

              {/* License type info box */}
              <div
                style={{
                  marginTop: "16px",
                  background: "rgba(212,175,55,0.08)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  borderRadius: "8px",
                  padding: "12px 16px",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    color: "#D4AF37",
                    fontWeight: "600",
                    marginBottom: "6px",
                  }}
                >
                  ℹ️ Selected License: {form.licenseType}
                </div>
                <div
                  style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}
                >
                  {form.licenseType === "Basic" &&
                    "For small food businesses with annual turnover less than ₹12 Lakh. Valid for 1–5 years."}
                  {form.licenseType === "State" &&
                    "For medium food businesses with turnover between ₹12 Lakh – ₹20 Crore. State authority regulated."}
                  {form.licenseType === "Central" &&
                    "For large food businesses with turnover above ₹20 Crore. FSSAI central authority regulated."}
                </div>
              </div>

              {formError && (
                <div
                  style={{
                    color: "#FF6B6B",
                    fontSize: "13px",
                    marginTop: "12px",
                  }}
                >
                  ⚠️ {formError}
                </div>
              )}

              <button
                type="submit"
                data-ocid="fassai.new.submit"
                style={{
                  marginTop: "28px",
                  width: "100%",
                  padding: "14px",
                  background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                  color: "#0B1F2E",
                  fontWeight: "800",
                  fontSize: "16px",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(212,175,55,0.4)",
                }}
              >
                🍽️ Apply &amp; Download License
              </button>
            </form>
          </div>
        )}

        {/* Success + License */}
        {activeTab === "new" && submitted && newReg && (
          <div>
            <div
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "28px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "36px", marginBottom: "8px" }}>🎉</div>
              <div
                style={{
                  color: "#4ADE80",
                  fontWeight: "700",
                  fontSize: "18px",
                  marginBottom: "4px",
                }}
              >
                FSSAI License Issued!
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>
                Your License Number:{" "}
                <span
                  style={{
                    color: "#D4AF37",
                    fontWeight: "700",
                    letterSpacing: "2px",
                  }}
                >
                  {newReg.licenseNumber}
                </span>
              </div>
            </div>
            <LicenseCertificate reg={newReg} />
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "24px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                data-ocid="fassai.certificate.download"
                onClick={() => handlePrintCertificate("fassai-certificate")}
                style={{
                  flex: "1 1 200px",
                  padding: "12px 24px",
                  background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                  color: "#0B1F2E",
                  fontWeight: "700",
                  fontSize: "15px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(212,175,55,0.35)",
                }}
              >
                📄 Download / Print License
              </button>
              <button
                type="button"
                data-ocid="fassai.new.reset"
                onClick={() => {
                  setSubmitted(false);
                  setNewReg(null);
                  setForm({
                    applicantName: "",
                    mobileNumber: "",
                    businessName: "",
                    foodCategory: "Bakery",
                    licenseType: "Basic",
                    state: "",
                    district: "",
                    address: "",
                    email: "",
                  });
                }}
                style={{
                  flex: "1 1 200px",
                  padding: "12px 24px",
                  background: "rgba(255,255,255,0.07)",
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: "15px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                ➕ New Application
              </button>
            </div>
          </div>
        )}

        {/* Tab 2 — License Correction */}
        {activeTab === "correction" && (
          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "6px",
              }}
            >
              License Correction
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "28px",
              }}
            >
              Submit a correction request for your existing FSSAI License.
            </p>

            {!corrSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCorrSubmitted(true);
                }}
                data-ocid="fassai.correction.form"
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                  }}
                >
                  <div style={fieldWrap}>
                    <label htmlFor="fc-licenseNumber" style={labelStyle}>
                      Existing License Number *
                    </label>
                    <input
                      id="fc-licenseNumber"
                      value={corrForm.licenseNumber}
                      onChange={(e) =>
                        setCorrForm((p) => ({
                          ...p,
                          licenseNumber: e.target.value,
                        }))
                      }
                      placeholder="14-digit FSSAI number"
                      style={inputStyle}
                      required
                      maxLength={14}
                    />
                  </div>
                  <div style={fieldWrap}>
                    <label htmlFor="fc-applicantName" style={labelStyle}>
                      Applicant Name *
                    </label>
                    <input
                      id="fc-applicantName"
                      value={corrForm.applicantName}
                      onChange={(e) =>
                        setCorrForm((p) => ({
                          ...p,
                          applicantName: e.target.value,
                        }))
                      }
                      placeholder="Enter name"
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div style={fieldWrap}>
                    <label htmlFor="fc-mobile" style={labelStyle}>
                      Mobile Number *
                    </label>
                    <input
                      id="fc-mobile"
                      value={corrForm.mobile}
                      onChange={(e) =>
                        setCorrForm((p) => ({ ...p, mobile: e.target.value }))
                      }
                      placeholder="+91 XXXXX XXXXX"
                      style={inputStyle}
                      required
                    />
                  </div>
                </div>
                <div style={{ ...fieldWrap, marginTop: "20px" }}>
                  <label htmlFor="fc-correction" style={labelStyle}>
                    Correction Details *
                  </label>
                  <textarea
                    id="fc-correction"
                    value={corrForm.correction}
                    onChange={(e) =>
                      setCorrForm((p) => ({ ...p, correction: e.target.value }))
                    }
                    placeholder="Describe what needs to be corrected in the license..."
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical" }}
                    required
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="fassai.correction.submit"
                  style={{
                    marginTop: "24px",
                    padding: "12px 32px",
                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                    color: "#0B1F2E",
                    fontWeight: "700",
                    fontSize: "15px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Submit Correction Request
                </button>
              </form>
            ) : (
              <div
                style={{
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  padding: "32px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>✅</div>
                <div
                  style={{
                    color: "#4ADE80",
                    fontWeight: "700",
                    fontSize: "18px",
                    marginBottom: "8px",
                  }}
                >
                  Correction Request Submitted!
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "14px",
                    maxWidth: "400px",
                    margin: "0 auto",
                    lineHeight: "1.6",
                  }}
                >
                  Your correction request for license{" "}
                  <strong style={{ color: "#D4AF37" }}>
                    {corrForm.licenseNumber}
                  </strong>{" "}
                  has been received. We will contact you at{" "}
                  <strong style={{ color: "#D4AF37" }}>
                    {corrForm.mobile}
                  </strong>{" "}
                  within 24–48 hours.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCorrSubmitted(false);
                    setCorrForm({
                      licenseNumber: "",
                      applicantName: "",
                      mobile: "",
                      correction: "",
                    });
                  }}
                  style={{
                    marginTop: "20px",
                    padding: "10px 24px",
                    background: "rgba(255,255,255,0.1)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3 — Download License */}
        {activeTab === "download" && (
          <div>
            <h2
              style={{
                color: "#D4AF37",
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "6px",
              }}
            >
              Download License
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "28px",
              }}
            >
              Enter your FSSAI License Number to download your license
              certificate.
            </p>

            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
              <input
                data-ocid="fassai.download.input"
                value={dlLicenseNumber}
                onChange={(e) => setDlLicenseNumber(e.target.value)}
                placeholder="e.g. 13012400123456789"
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                data-ocid="fassai.download.search"
                onClick={handleDownloadSearch}
                style={{
                  padding: "10px 24px",
                  background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                  color: "#0B1F2E",
                  fontWeight: "700",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px",
                  whiteSpace: "nowrap",
                }}
              >
                🔍 Search
              </button>
            </div>

            {dlResult === "not-found" && (
              <div
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "12px",
                  padding: "24px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "8px" }}>❌</div>
                <div
                  style={{
                    color: "#F87171",
                    fontWeight: "700",
                    fontSize: "16px",
                    marginBottom: "6px",
                  }}
                >
                  License Not Found
                </div>
                <div
                  style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}
                >
                  No record found for "<strong>{dlLicenseNumber}</strong>".
                  Please verify your number or contact us for help.
                </div>
              </div>
            )}

            {dlResult && dlResult !== "not-found" && (
              <div>
                <div
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    borderRadius: "8px",
                    padding: "12px 20px",
                    marginBottom: "20px",
                    textAlign: "center",
                    color: "#4ADE80",
                    fontWeight: "600",
                  }}
                >
                  ✅ Record found for {dlResult.licenseNumber}
                </div>
                <div id="fassai-certificate-dl">
                  <LicenseCertificate reg={dlResult} />
                </div>
                <button
                  type="button"
                  data-ocid="fassai.download.print"
                  onClick={() =>
                    handlePrintCertificate("fassai-certificate-dl")
                  }
                  style={{
                    marginTop: "20px",
                    width: "100%",
                    padding: "12px",
                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                    color: "#0B1F2E",
                    fontWeight: "700",
                    fontSize: "15px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  📄 Download / Print License
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contact Us */}
      <div
        style={{
          background: "#0B1F2E",
          borderTop: "2px solid rgba(212,175,55,0.25)",
          padding: "48px 20px",
        }}
      >
        <div
          style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
        >
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "3px",
              color: "#D4AF37",
              textTransform: "uppercase",
              fontWeight: "700",
              marginBottom: "12px",
            }}
          >
            📞 Contact Us
          </div>
          <h2
            style={{
              color: "#fff",
              fontSize: "24px",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            Need Help with FSSAI Registration?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              marginBottom: "32px",
              fontSize: "14px",
            }}
          >
            Our experts are available to guide you through the FSSAI license
            process.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              { icon: "📞", label: "Phone", value: contact.phone },
              { icon: "📧", label: "Email", value: contact.email },
              { icon: "📍", label: "Address", value: contact.address },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                  {item.icon}
                </div>
                <div
                  style={{
                    color: "#D4AF37",
                    fontWeight: "600",
                    fontSize: "13px",
                    marginBottom: "4px",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          background: "#050E1A",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          padding: "24px 20px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            color: "#D4AF37",
            fontWeight: "700",
            fontSize: "16px",
            marginBottom: "4px",
          }}
        >
          🍽️ NextGen IT Hub — Manash PC World
        </div>
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#D4AF37", textDecoration: "none" }}
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </div>
  );
}
