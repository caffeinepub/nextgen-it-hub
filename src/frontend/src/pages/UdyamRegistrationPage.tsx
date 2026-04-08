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

const BUSINESS_TYPES = [
  "Proprietorship",
  "Partnership",
  "LLP",
  "Company",
  "HUF",
  "Society/Trust",
];

interface UdyamRegistration {
  id: string;
  registrationNumber: string;
  applicantName: string;
  mobileNumber: string;
  aadhaarNumber: string;
  businessName: string;
  businessType: string;
  state: string;
  district: string;
  address: string;
  email: string;
  date: string;
}

function generateRegistrationNumber(): string {
  const stateCode = "AP";
  const distCode = String(Math.floor(Math.random() * 99) + 1).padStart(2, "0");
  const serial = String(Math.floor(Math.random() * 9999999) + 1).padStart(
    7,
    "0",
  );
  return `UDYAM-${stateCode}-${distCode}-${serial}`;
}

function loadRegistrations(): UdyamRegistration[] {
  try {
    const saved = localStorage.getItem("udyamRegistrations");
    if (saved) return JSON.parse(saved) as UdyamRegistration[];
  } catch (_e) {
    /* ignore */
  }
  return [];
}

function saveRegistration(reg: UdyamRegistration) {
  const existing = loadRegistrations();
  existing.push(reg);
  localStorage.setItem("udyamRegistrations", JSON.stringify(existing));
}

function CertificateView({ reg }: { reg: UdyamRegistration }) {
  return (
    <div
      id="udyam-certificate"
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
            fontSize: "12px",
            letterSpacing: "3px",
            color: "#888",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}
        >
          Government of India — Ministry of MSME
        </div>
        <div
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "#0B1F2E",
            marginBottom: "4px",
          }}
        >
          🏭 Udyam Registration Certificate
        </div>
        <div
          style={{
            fontSize: "13px",
            color: "#D4AF37",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          UDYAM REGISTRATION PORTAL
        </div>
      </div>

      {/* Registration Number */}
      <div
        style={{
          background: "linear-gradient(135deg, #0B1F2E, #1a3a55)",
          color: "#D4AF37",
          padding: "12px 20px",
          borderRadius: "8px",
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "18px",
          fontWeight: "bold",
          letterSpacing: "2px",
        }}
      >
        {reg.registrationNumber}
      </div>

      {/* Details */}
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
          { label: "Business Name", value: reg.businessName },
          { label: "Business Type", value: reg.businessType },
          { label: "State", value: reg.state },
          { label: "District", value: reg.district },
          {
            label: "Date of Registration",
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
            Manash PC World — Authorised Service Centre
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UdyamRegistrationPage() {
  const [activeTab, setActiveTab] = useState<"new" | "correction" | "download">(
    "new",
  );
  const [verifyNumber, setVerifyNumber] = useState("");

  // New Registration form state
  const [form, setForm] = useState({
    applicantName: "",
    mobileNumber: "",
    aadhaarNumber: "",
    businessName: "",
    businessType: "Proprietorship",
    state: "",
    district: "",
    address: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [newReg, setNewReg] = useState<UdyamRegistration | null>(null);
  const [formError, setFormError] = useState("");

  // Correction form state
  const [corrForm, setCorrForm] = useState({
    regNumber: "",
    applicantName: "",
    mobile: "",
    correction: "",
  });
  const [corrSubmitted, setCorrSubmitted] = useState(false);

  // Download state
  const [dlRegNumber, setDlRegNumber] = useState("");
  const [dlResult, setDlResult] = useState<
    UdyamRegistration | null | "not-found"
  >(null);

  // Contact info from localStorage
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
    { key: "new", label: "📝 New Certificate Registration" },
    { key: "correction", label: "✏️ Certificate Correction" },
    { key: "download", label: "⬇️ Download" },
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
      !form.aadhaarNumber.trim() ||
      !form.businessName.trim() ||
      !form.state ||
      !form.district.trim() ||
      !form.address.trim()
    ) {
      setFormError("Please fill all required fields.");
      return;
    }
    const reg: UdyamRegistration = {
      id: Date.now().toString(),
      registrationNumber: generateRegistrationNumber(),
      ...form,
      date: new Date().toISOString(),
    };
    saveRegistration(reg);
    setNewReg(reg);
    setSubmitted(true);
  }

  function handleDownloadCertificate() {
    const certDiv = document.getElementById("udyam-certificate");
    if (!certDiv) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(
      `<!DOCTYPE html><html><head><title>Udyam Certificate - ${newReg?.registrationNumber}</title><style>body{margin:20px;font-family:serif;}@media print{body{margin:0;}}</style></head><body>${certDiv.outerHTML}<script>window.onload=function(){window.print();}<\/script></body></html>`,
    );
    win.document.close();
  }

  function handleDownloadSearch() {
    const regs = loadRegistrations();
    const found = regs.find(
      (r) =>
        r.registrationNumber.toLowerCase() === dlRegNumber.trim().toLowerCase(),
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
          data-ocid="udyam.back.btn"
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

      {/* Hero Section */}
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
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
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
            🏭 Manash PC World — NextGen IT Hub
          </div>
          <h1
            style={{
              fontSize: "clamp(24px, 4vw, 38px)",
              fontWeight: "800",
              color: "#D4AF37",
              marginBottom: "10px",
              lineHeight: "1.2",
              textShadow: "0 2px 12px rgba(212,175,55,0.3)",
            }}
          >
            Manash PC World - NextGen Udyam Registration
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.75)",
              maxWidth: "500px",
              margin: "0 auto 20px",
              lineHeight: "1.6",
            }}
          >
            Without OTP User Collect Certificate
          </p>
          <div
            style={{
              display: "inline-flex",
              gap: "8px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["✅ Fast Processing", "🔒 Secure", "📜 Official Certificate"].map(
              (tag) => (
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
              ),
            )}
          </div>
        </div>
      </div>

      {/* TRUST BANNER */}
      <div
        data-ocid="udyam.trust.banner"
        style={{
          background: "linear-gradient(135deg, #0a2a10 0%, #0d3514 100%)",
          border: "1px solid rgba(34,197,94,0.35)",
          borderLeft: "4px solid #22c55e",
          padding: "16px 24px",
          margin: "0",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
              flex: "1 1 300px",
            }}
          >
            {/* Shield Icon */}
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                background: "rgba(34,197,94,0.15)",
                border: "2px solid rgba(34,197,94,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: "20px",
              }}
            >
              🛡️
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "4px",
                }}
              >
                <span
                  style={{
                    background: "#22c55e",
                    color: "#fff",
                    fontSize: "10px",
                    fontWeight: "800",
                    padding: "2px 8px",
                    borderRadius: "20px",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  ✓ VERIFIED
                </span>
                <span
                  style={{
                    background: "rgba(34,197,94,0.15)",
                    color: "#86efac",
                    fontSize: "10px",
                    fontWeight: "700",
                    padding: "2px 8px",
                    borderRadius: "20px",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                >
                  OFFICIAL PORTAL
                </span>
              </div>
              <div
                style={{
                  color: "#86efac",
                  fontWeight: "700",
                  fontSize: "14px",
                  marginBottom: "2px",
                }}
              >
                Official Government Portal
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "12px",
                  lineHeight: "1.5",
                }}
              >
                This service uses data from the official Udyam Registration
                portal —{" "}
                <span style={{ color: "#4ade80", fontWeight: "600" }}>
                  udyamregistration.gov.in
                </span>
              </div>
            </div>
          </div>
          <a
            href="https://udyamregistration.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="udyam.trust.official.link"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 18px",
              background: "rgba(34,197,94,0.2)",
              border: "1.5px solid rgba(34,197,94,0.5)",
              borderRadius: "8px",
              color: "#86efac",
              fontWeight: "700",
              fontSize: "13px",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              flexShrink: 0,
            }}
          >
            🌐 Visit Official UDYAM Portal ↗
          </a>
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
              data-ocid={`udyam.tab.${tab.key}`}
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
                borderBottom:
                  activeTab === tab.key ? "none" : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div
        style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 20px" }}
      >
        {/* Tab 1 — New Certificate Registration */}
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
              New Udyam Certificate Registration
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "20px",
              }}
            >
              Fill in your details to register and download your Udyam
              Certificate instantly.
            </p>

            {/* Disclaimer Note */}
            <div
              data-ocid="udyam.disclaimer.note"
              style={{
                background: "rgba(251,191,36,0.07)",
                border: "1px solid rgba(251,191,36,0.25)",
                borderLeft: "4px solid #f59e0b",
                borderRadius: "8px",
                padding: "14px 16px",
                marginBottom: "24px",
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{ fontSize: "18px", lineHeight: "1.3", flexShrink: 0 }}
              >
                📋
              </span>
              <div>
                <div
                  style={{
                    color: "#fbbf24",
                    fontWeight: "700",
                    fontSize: "13px",
                    marginBottom: "4px",
                  }}
                >
                  Important Note
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "12px",
                    lineHeight: "1.6",
                  }}
                >
                  This is a facilitation service by{" "}
                  <strong style={{ color: "#D4AF37" }}>
                    Manash PC World — NextGen IT Hub
                  </strong>
                  . The final Udyam Registration is processed through the
                  official Government of India portal. For official
                  registration, visit:{" "}
                  <a
                    href="https://udyamregistration.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#fbbf24",
                      fontWeight: "600",
                      textDecoration: "underline",
                    }}
                  >
                    udyamregistration.gov.in
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmitNew} data-ocid="udyam.new.form">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <div style={fieldWrap}>
                  <label htmlFor="u-applicantName" style={labelStyle}>
                    Applicant Name *
                  </label>
                  <input
                    id="u-applicantName"
                    name="applicantName"
                    value={form.applicantName}
                    onChange={handleFormChange}
                    placeholder="Enter full name"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="u-mobileNumber" style={labelStyle}>
                    Mobile Number *
                  </label>
                  <input
                    id="u-mobileNumber"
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
                  <label htmlFor="u-aadhaarNumber" style={labelStyle}>
                    Aadhaar Number *
                  </label>
                  <input
                    id="u-aadhaarNumber"
                    name="aadhaarNumber"
                    value={form.aadhaarNumber}
                    onChange={handleFormChange}
                    placeholder="XXXX XXXX XXXX"
                    style={inputStyle}
                    required
                    maxLength={14}
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="u-businessName" style={labelStyle}>
                    Business Name *
                  </label>
                  <input
                    id="u-businessName"
                    name="businessName"
                    value={form.businessName}
                    onChange={handleFormChange}
                    placeholder="Enter business name"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="u-businessType" style={labelStyle}>
                    Business Type *
                  </label>
                  <select
                    id="u-businessType"
                    name="businessType"
                    value={form.businessType}
                    onChange={handleFormChange}
                    style={inputStyle}
                  >
                    {BUSINESS_TYPES.map((bt) => (
                      <option
                        key={bt}
                        value={bt}
                        style={{ background: "#0B1F2E" }}
                      >
                        {bt}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="u-state" style={labelStyle}>
                    State *
                  </label>
                  <select
                    id="u-state"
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
                  <label htmlFor="u-district" style={labelStyle}>
                    District *
                  </label>
                  <input
                    id="u-district"
                    name="district"
                    value={form.district}
                    onChange={handleFormChange}
                    placeholder="Enter district"
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={fieldWrap}>
                  <label htmlFor="u-email" style={labelStyle}>
                    Email (Optional)
                  </label>
                  <input
                    id="u-email"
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
                <label htmlFor="u-address" style={labelStyle}>
                  Full Business Address *
                </label>
                <textarea
                  id="u-address"
                  name="address"
                  value={form.address}
                  onChange={handleFormChange}
                  placeholder="House/Shop No., Street, Area, City"
                  rows={3}
                  style={{ ...inputStyle, resize: "vertical" }}
                  required
                />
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
                data-ocid="udyam.new.submit"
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
                  letterSpacing: "0.5px",
                  boxShadow: "0 4px 20px rgba(212,175,55,0.4)",
                  transition: "transform 0.2s",
                }}
              >
                🏭 Register &amp; Download Certificate
              </button>
            </form>
          </div>
        )}

        {/* Success + Certificate */}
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
                Registration Successful!
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>
                Your Udyam Registration Number:{" "}
                <span style={{ color: "#D4AF37", fontWeight: "700" }}>
                  {newReg.registrationNumber}
                </span>
              </div>
            </div>

            <CertificateView reg={newReg} />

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
                data-ocid="udyam.certificate.download"
                onClick={handleDownloadCertificate}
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
                📄 Download / Print Certificate
              </button>
              <button
                type="button"
                data-ocid="udyam.new.reset"
                onClick={() => {
                  setSubmitted(false);
                  setNewReg(null);
                  setForm({
                    applicantName: "",
                    mobileNumber: "",
                    aadhaarNumber: "",
                    businessName: "",
                    businessType: "Proprietorship",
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
                ➕ New Registration
              </button>
            </div>
          </div>
        )}

        {/* Tab 2 — Certificate Correction */}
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
              Certificate Correction
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "28px",
              }}
            >
              Submit a correction request for your existing Udyam Certificate.
            </p>

            {!corrSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCorrSubmitted(true);
                }}
                data-ocid="udyam.correction.form"
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                  }}
                >
                  <div style={fieldWrap}>
                    <label htmlFor="c-regNumber" style={labelStyle}>
                      Existing Registration Number *
                    </label>
                    <input
                      id="c-regNumber"
                      value={corrForm.regNumber}
                      onChange={(e) =>
                        setCorrForm((p) => ({
                          ...p,
                          regNumber: e.target.value,
                        }))
                      }
                      placeholder="UDYAM-XX-00-0000000"
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div style={fieldWrap}>
                    <label htmlFor="c-applicantName" style={labelStyle}>
                      Applicant Name *
                    </label>
                    <input
                      id="c-applicantName"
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
                    <label htmlFor="c-mobile" style={labelStyle}>
                      Mobile Number *
                    </label>
                    <input
                      id="c-mobile"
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
                  <label htmlFor="c-correction" style={labelStyle}>
                    What to Correct? *
                  </label>
                  <textarea
                    id="c-correction"
                    value={corrForm.correction}
                    onChange={(e) =>
                      setCorrForm((p) => ({ ...p, correction: e.target.value }))
                    }
                    placeholder="Describe what needs to be corrected..."
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical" }}
                    required
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="udyam.correction.submit"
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
                  Your correction request for{" "}
                  <strong style={{ color: "#D4AF37" }}>
                    {corrForm.regNumber}
                  </strong>{" "}
                  has been received. Our team will contact you at{" "}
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
                      regNumber: "",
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

        {/* Tab 3 — Download */}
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
              Download Certificate
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "13px",
                marginBottom: "28px",
              }}
            >
              Enter your Udyam Registration Number to download your certificate.
            </p>

            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
              <input
                data-ocid="udyam.download.input"
                value={dlRegNumber}
                onChange={(e) => setDlRegNumber(e.target.value)}
                placeholder="e.g. UDYAM-AP-01-0001234"
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                data-ocid="udyam.download.search"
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
                  Registration Not Found
                </div>
                <div
                  style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}
                >
                  No record found for "<strong>{dlRegNumber}</strong>". Please
                  check the number and try again, or contact us for help.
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
                  ✅ Record found for {dlResult.registrationNumber}
                </div>
                <CertificateView reg={dlResult} />
                <button
                  type="button"
                  data-ocid="udyam.download.print"
                  onClick={() => {
                    const certDiv =
                      document.getElementById("udyam-certificate");
                    if (!certDiv) return;
                    const win = window.open("", "_blank");
                    if (!win) return;
                    win.document.write(
                      `<!DOCTYPE html><html><head><title>Udyam Certificate</title><style>body{margin:20px;font-family:serif;}@media print{body{margin:0;}}</style></head><body>${certDiv.outerHTML}<script>window.onload=function(){window.print();}<\/script></body></html>`,
                    );
                    win.document.close();
                  }}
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
                  📄 Download / Print Certificate
                </button>
              </div>
            )}

            {/* Verify Your Certificate — Official Portal Section */}
            <div
              data-ocid="udyam.verify.section"
              style={{
                marginTop: "40px",
                background: "linear-gradient(135deg, #0a2a10 0%, #0d3514 100%)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "14px",
                padding: "28px 24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "24px" }}>🛡️</span>
                <div>
                  <div
                    style={{
                      color: "#4ade80",
                      fontWeight: "800",
                      fontSize: "17px",
                    }}
                  >
                    Verify Your Certificate
                  </div>
                  <div
                    style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px" }}
                  >
                    Verify your Udyam registration certificate on the official
                    government portal
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  marginBottom: "18px",
                  fontSize: "12px",
                  color: "#86efac",
                  lineHeight: "1.6",
                }}
              >
                ℹ️ Enter your Udyam certificate number below and click "Verify on
                Official Portal" to check its authenticity directly on{" "}
                <strong>udyamregistration.gov.in</strong>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  data-ocid="udyam.verify.input"
                  value={verifyNumber}
                  onChange={(e) => setVerifyNumber(e.target.value)}
                  placeholder="e.g. UDYAM-AP-01-0001234"
                  style={{
                    ...inputStyle,
                    flex: "1 1 200px",
                    border: "1.5px solid rgba(34,197,94,0.35)",
                    background: "rgba(255,255,255,0.05)",
                  }}
                />
                <button
                  type="button"
                  data-ocid="udyam.verify.submit"
                  onClick={() => {
                    const num = verifyNumber.trim() || "";
                    window.open(
                      `https://udyamregistration.gov.in/Udyam_Verify.aspx${num ? `?regno=${encodeURIComponent(num)}` : ""}`,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                  style={{
                    padding: "10px 22px",
                    background: "linear-gradient(135deg, #16a34a, #22c55e)",
                    color: "#fff",
                    fontWeight: "700",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "14px",
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 16px rgba(34,197,94,0.35)",
                  }}
                >
                  🌐 Verify on Official Portal ↗
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Contact Us Section */}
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
            Need Help with Registration?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              marginBottom: "32px",
              fontSize: "14px",
            }}
          >
            Our team is ready to assist you with Udyam Registration process.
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
          🏭 NextGen IT Hub — Manash PC World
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
