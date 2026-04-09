import { useState } from "react";
import { useUserAuth } from "../contexts/UserAuthContext";
import type { UserRegistrationData } from "../types/userTypes";
import { DISTRICTS, INDIAN_STATES } from "../utils/billPaymentData";

interface UserAuthModalProps {
  open: boolean;
  defaultTab?: "login" | "signup";
  onClose: () => void;
}

type Step = 1 | 2;

interface RegForm {
  name: string;
  careOf: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  country: string;
  state: string;
  district: string;
  pincode: string;
}

const EMPTY_FORM: RegForm = {
  name: "",
  careOf: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  country: "India",
  state: "",
  district: "",
  pincode: "",
};

// ── Shared input style ──────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(95,37,159,0.45)",
  color: "#fff",
  borderRadius: "12px",
  padding: "10px 14px",
  fontSize: "14px",
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  marginBottom: "5px",
  color: "#8BA5BB",
  letterSpacing: "0.02em",
};

const btnGradient: React.CSSProperties = {
  background: "linear-gradient(135deg, #5f259f, #003087)",
  color: "#fff",
  border: "none",
  borderRadius: "12px",
  padding: "11px 20px",
  fontWeight: 700,
  fontSize: "14px",
  cursor: "pointer",
  width: "100%",
  transition: "filter 0.2s",
};

// ── Field component ─────────────────────────────────────────────────
function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  maxLength,
  pattern,
  children,
}: {
  id: string;
  label: string;
  type?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  pattern?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}
        {required && <span style={{ color: "#00d4ff" }}> *</span>}
      </label>
      {children ?? (
        <input
          id={id}
          data-ocid={`register.${id}.input`}
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          pattern={pattern}
          style={inputStyle}
          onFocus={(e) => {
            (e.target as HTMLInputElement).style.borderColor =
              "rgba(0,212,255,0.7)";
          }}
          onBlur={(e) => {
            (e.target as HTMLInputElement).style.borderColor =
              "rgba(95,37,159,0.45)";
          }}
        />
      )}
    </div>
  );
}

// ── Select wrapper ──────────────────────────────────────────────────
function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <Field id={id} label={label} required={required}>
      <select
        id={id}
        data-ocid={`register.${id}.select`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        style={{
          ...inputStyle,
          appearance: "none",
          WebkitAppearance: "none",
          cursor: "pointer",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238BA5BB' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          paddingRight: "36px",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "rgba(0,212,255,0.7)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "rgba(95,37,159,0.45)";
        }}
      >
        {placeholder && (
          <option value="" disabled style={{ background: "#0d1040" }}>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o} value={o} style={{ background: "#0d1040" }}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  );
}

// ── Step Indicator ──────────────────────────────────────────────────
function StepIndicator({ step }: { step: Step }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "20px",
        justifyContent: "center",
      }}
    >
      {([1, 2] as Step[]).map((s) => (
        <div
          key={s}
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "13px",
              background:
                step >= s
                  ? "linear-gradient(135deg, #5f259f, #003087)"
                  : "rgba(255,255,255,0.08)",
              color: step >= s ? "#fff" : "#8BA5BB",
              border:
                step === s ? "2px solid #00d4ff" : "2px solid transparent",
              transition: "all 0.3s",
            }}
          >
            {step > s ? "✓" : s}
          </div>
          {s === 1 && (
            <div
              style={{
                width: "48px",
                height: "2px",
                background:
                  step >= 2
                    ? "linear-gradient(90deg, #5f259f, #003087)"
                    : "rgba(255,255,255,0.1)",
                borderRadius: "2px",
                transition: "background 0.3s",
              }}
            />
          )}
        </div>
      ))}
      <span
        style={{
          fontSize: "11px",
          color: "#8BA5BB",
          marginLeft: "8px",
          fontWeight: 600,
        }}
      >
        Step {step} of 2
      </span>
    </div>
  );
}

// ── Sign Up form ─────────────────────────────────────────────────────
function SignUpForm({ onSuccess }: { onSuccess: (data: RegForm) => void }) {
  const { registerUser } = useUserAuth();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<RegForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<RegForm>>({});
  const [loading, setLoading] = useState(false);

  const set = (field: keyof RegForm) => (v: string) => {
    setForm((prev) => ({ ...prev, [field]: v }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep1 = (): boolean => {
    const errs: Partial<RegForm> = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!/^\d{10}$/.test(form.phone)) errs.phone = "10-digit number required";
    if (!/^\d{10}$/.test(form.whatsapp))
      errs.whatsapp = "10-digit number required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Valid email required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Partial<RegForm> = {};
    if (!form.address.trim()) errs.address = "Required";
    if (!form.state) errs.state = "Please select state";
    if (!form.district) errs.district = "Please select district";
    if (!/^\d{6}$/.test(form.pincode)) errs.pincode = "6-digit PIN required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setLoading(true);
    const payload: Omit<
      UserRegistrationData,
      "userId" | "status" | "adminUserId" | "adminPassword" | "createdAt"
    > = {
      name: form.name.trim(),
      careOf: form.careOf.trim(),
      phone: form.phone,
      whatsapp: form.whatsapp,
      email: form.email.trim().toLowerCase(),
      address: form.address.trim(),
      country: form.country,
      state: form.state,
      district: form.district,
      pincode: form.pincode,
    };
    const ok = await registerUser(payload);
    setLoading(false);
    if (ok) onSuccess(form);
  };

  const districts = form.state ? (DISTRICTS[form.state] ?? []) : [];

  return (
    <div>
      <StepIndicator step={step} />

      {step === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#00d4ff",
              marginBottom: "4px",
              letterSpacing: "0.02em",
            }}
          >
            👤 Personal Information
          </div>
          <Field
            id="reg-name"
            label="पूरा नाम / Full Name"
            value={form.name}
            onChange={set("name")}
            placeholder="Your full name"
            required
          />
          {errors.name && <ErrMsg msg={errors.name} />}

          <Field
            id="reg-careof"
            label="C/O (पिता/पति का नाम)"
            value={form.careOf}
            onChange={set("careOf")}
            placeholder="Father's / Husband's name"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div>
              <Field
                id="reg-phone"
                label="मोबाइल / Mobile"
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="10-digit mobile"
                required
                maxLength={10}
              />
              {errors.phone && <ErrMsg msg={errors.phone} />}
            </div>
            <div>
              <Field
                id="reg-whatsapp"
                label="WhatsApp नंबर (required)"
                type="tel"
                value={form.whatsapp}
                onChange={set("whatsapp")}
                placeholder="WhatsApp number"
                required
                maxLength={10}
              />
              {errors.whatsapp && <ErrMsg msg={errors.whatsapp} />}
            </div>
          </div>

          <Field
            id="reg-email"
            label="ई-मेल / Email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="your@email.com"
            required
          />
          {errors.email && <ErrMsg msg={errors.email} />}

          <button
            type="button"
            onClick={handleNext}
            data-ocid="register.step1.next.button"
            style={{ ...btnGradient, marginTop: "6px" }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.filter = "brightness(1.15)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.filter = "none";
            }}
          >
            Next Step →
          </button>
        </div>
      )}

      {step === 2 && (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "14px" }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#00d4ff",
              marginBottom: "4px",
            }}
          >
            📍 Address Information
          </div>

          <Field
            id="reg-address"
            label="पता / Address"
            value={form.address}
            onChange={set("address")}
            placeholder="House no., street, locality"
            required
          />
          {errors.address && <ErrMsg msg={errors.address} />}

          <SelectField
            id="reg-country"
            label="देश / Country"
            value={form.country}
            onChange={set("country")}
            options={["India"]}
            required
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div>
              <SelectField
                id="reg-state"
                label="राज्य / State"
                value={form.state}
                onChange={(v) => {
                  set("state")(v);
                  set("district")("");
                }}
                options={INDIAN_STATES}
                placeholder="Select state"
                required
              />
              {errors.state && <ErrMsg msg={errors.state} />}
            </div>
            <div>
              <SelectField
                id="reg-district"
                label="जिला / District"
                value={form.district}
                onChange={set("district")}
                options={districts}
                placeholder={
                  form.state ? "Select district" : "Select state first"
                }
                required
              />
              {errors.district && <ErrMsg msg={errors.district} />}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div>
              <Field
                id="reg-pincode"
                label="पिन कोड / PIN Code"
                type="text"
                value={form.pincode}
                onChange={set("pincode")}
                placeholder="6-digit PIN"
                required
                maxLength={6}
                pattern="\d{6}"
              />
              {errors.pincode && <ErrMsg msg={errors.pincode} />}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
            <button
              type="button"
              onClick={() => setStep(1)}
              data-ocid="register.step2.back.button"
              style={{
                ...btnGradient,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(95,37,159,0.4)",
              }}
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={loading}
              data-ocid="register.submit.button"
              style={{
                ...btnGradient,
                opacity: loading ? 0.65 : 1,
                cursor: loading ? "wait" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!loading)
                  (e.target as HTMLButtonElement).style.filter =
                    "brightness(1.15)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.filter = "none";
              }}
            >
              {loading ? "⏳ Submitting..." : "✅ Submit Profile"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// ── Small error message ──────────────────────────────────────────────
function ErrMsg({ msg }: { msg: string }) {
  return (
    <p
      style={{
        fontSize: "11px",
        color: "#ff6b6b",
        marginTop: "-8px",
        marginBottom: "2px",
      }}
    >
      ⚠ {msg}
    </p>
  );
}

// ── Success Screen ───────────────────────────────────────────────────
function SuccessScreen({ data }: { data: RegForm }) {
  return (
    <div
      data-ocid="register.success_state"
      style={{ display: "flex", flexDirection: "column", gap: "16px" }}
    >
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "52px", marginBottom: "10px" }}>🎉</div>
        <h3
          style={{
            color: "#00d4ff",
            fontWeight: 700,
            fontSize: "17px",
            marginBottom: "6px",
          }}
        >
          आपकी जानकारी सफलतापूर्वक जमा की गई!
        </h3>
        <p style={{ color: "#a0b4c8", fontSize: "13px", lineHeight: "1.5" }}>
          Your information has been submitted successfully!
        </p>
        <div
          style={{
            marginTop: "10px",
            padding: "10px 16px",
            borderRadius: "10px",
            background: "rgba(0,212,255,0.08)",
            border: "1px solid rgba(0,212,255,0.25)",
            fontSize: "12px",
            color: "#a0c4d8",
            lineHeight: "1.6",
          }}
        >
          <strong style={{ color: "#00d4ff" }}>
            Admin verification ke baad
          </strong>{" "}
          aapko <strong style={{ color: "#fff" }}>ID aur Password</strong>{" "}
          milega.
          <br />
          After admin verification, you will receive your ID and Password.
        </div>
      </div>

      {/* Data sheet */}
      <div
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(95,37,159,0.4)",
          borderRadius: "14px",
          padding: "14px 16px",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#8BA5BB",
            marginBottom: "12px",
          }}
        >
          📋 Submitted Data Sheet
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            fontSize: "12px",
          }}
        >
          {[
            ["Name / नाम", data.name],
            ["C/O", data.careOf || "—"],
            ["Mobile", data.phone],
            ["WhatsApp", data.whatsapp],
            ["Email", data.email],
            ["State / राज्य", data.state],
            ["District / जिला", data.district],
            ["PIN Code", data.pincode],
          ].map(([k, v]) => (
            <div key={k}>
              <span
                style={{ color: "#8BA5BB", display: "block", fontSize: "10px" }}
              >
                {k}
              </span>
              <span
                style={{
                  color: "#e2e8f0",
                  fontWeight: 600,
                  wordBreak: "break-all",
                }}
              >
                {v}
              </span>
            </div>
          ))}
          <div style={{ gridColumn: "1 / -1" }}>
            <span
              style={{ color: "#8BA5BB", display: "block", fontSize: "10px" }}
            >
              Address / पता
            </span>
            <span style={{ color: "#e2e8f0", fontWeight: 600 }}>
              {data.address}
            </span>
          </div>
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: "11px", color: "#8BA5BB" }}>
        Status:{" "}
        <span
          style={{
            background: "rgba(255,200,50,0.15)",
            color: "#fbbf24",
            padding: "2px 8px",
            borderRadius: "6px",
            fontWeight: 700,
          }}
        >
          ⏳ Pending Verification
        </span>
      </p>
    </div>
  );
}

// ── Login Form ───────────────────────────────────────────────────────
function LoginForm({ onClose }: { onClose: () => void }) {
  const { loginUser } = useUserAuth();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await loginUser(userId.trim(), password);
    setLoading(false);
    if (ok) {
      onClose();
    } else {
      setError(
        "Invalid credentials. Please use the ID & password provided by admin.",
      );
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      style={{ display: "flex", flexDirection: "column", gap: "14px" }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "14px",
          borderRadius: "12px",
          background: "rgba(0,212,255,0.06)",
          border: "1px solid rgba(0,212,255,0.2)",
          marginBottom: "4px",
        }}
      >
        <div style={{ fontSize: "36px", marginBottom: "6px" }}>🔑</div>
        <p style={{ fontSize: "12px", color: "#a0b4c8", lineHeight: "1.5" }}>
          Use the{" "}
          <strong style={{ color: "#00d4ff" }}>User ID & Password</strong>{" "}
          provided by <strong style={{ color: "#fff" }}>Admin</strong> after
          profile verification.
        </p>
      </div>

      <div>
        <Field
          id="login-userid"
          label="यूज़र आईडी / User ID"
          value={userId}
          onChange={setUserId}
          placeholder="e.g. NEXTGEN001"
          required
        />
      </div>

      <div>
        <Field
          id="login-password"
          label="पासवर्ड / Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Admin-provided password"
          required
        />
      </div>

      {error && (
        <div
          style={{
            background: "rgba(255,80,80,0.12)",
            border: "1px solid rgba(255,80,80,0.3)",
            borderRadius: "10px",
            padding: "10px 14px",
            fontSize: "12px",
            color: "#ff6b6b",
          }}
        >
          ⚠️ {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        data-ocid="login.submit.button"
        style={{
          ...btnGradient,
          opacity: loading ? 0.65 : 1,
          cursor: loading ? "wait" : "pointer",
        }}
        onMouseEnter={(e) => {
          if (!loading)
            (e.target as HTMLButtonElement).style.filter = "brightness(1.15)";
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLButtonElement).style.filter = "none";
        }}
      >
        {loading ? "⏳ Logging in..." : "🔑 Login"}
      </button>

      <p style={{ textAlign: "center", fontSize: "11px", color: "#8BA5BB" }}>
        Profile nahi bana? Admin verification required — submit your info via{" "}
        <strong style={{ color: "#00d4ff" }}>Sign Up</strong> tab.
      </p>
    </form>
  );
}

// ── Main Modal Export ────────────────────────────────────────────────
export default function UserAuthModal({
  open,
  defaultTab = "login",
  onClose,
}: UserAuthModalProps) {
  const [tab, setTab] = useState<"login" | "signup">(defaultTab);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<RegForm | null>(null);

  // Reset when modal opens/tab changes
  const handleTabChange = (t: "login" | "signup") => {
    setTab(t);
    setSignupSuccess(false);
    setSubmittedData(null);
  };

  const handleSignupSuccess = (data: RegForm) => {
    setSubmittedData(data);
    setSignupSuccess(true);
  };

  if (!open) return null;

  return (
    // Backdrop
    <div
      data-ocid="user.auth.modal.backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      tabIndex={-1}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      {/* Modal window */}
      <div
        data-ocid="user.auth.modal"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "460px",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "20px",
          background: "#0a0e27",
          border: "1px solid rgba(95,37,159,0.55)",
          boxShadow:
            "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,212,255,0.08)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #5f259f 0%, #003087 100%)",
            padding: "20px 24px 16px",
            borderRadius: "20px 20px 0 0",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
              }}
            >
              🏢
            </div>
            <div>
              <h2
                style={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "18px",
                  lineHeight: 1.2,
                }}
              >
                NextGen IT Hub
              </h2>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "11px" }}>
                User Profile Portal
              </p>
            </div>
          </div>
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            data-ocid="user.auth.modal.close.button"
            aria-label="Close"
            style={{
              position: "absolute",
              top: "14px",
              right: "16px",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.background =
                "rgba(255,255,255,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.background =
                "rgba(255,255,255,0.15)";
            }}
          >
            ✕
          </button>
        </div>

        {/* Tab switcher */}
        <div
          style={{
            display: "flex",
            margin: "0 20px",
            marginTop: "16px",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid rgba(95,37,159,0.45)",
          }}
        >
          {(["login", "signup"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleTabChange(t)}
              data-ocid={`user.auth.tab.${t}.button`}
              style={{
                flex: 1,
                padding: "10px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                border: "none",
                transition: "all 0.2s",
                background:
                  tab === t
                    ? "linear-gradient(135deg, #5f259f, #003087)"
                    : "transparent",
                color: tab === t ? "#fff" : "#8BA5BB",
              }}
            >
              {t === "login" ? "🔑 Login" : "✍️ Sign Up"}
            </button>
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: "20px 24px 24px" }}>
          {tab === "signup" ? (
            signupSuccess && submittedData ? (
              <SuccessScreen data={submittedData} />
            ) : (
              <SignUpForm onSuccess={handleSignupSuccess} />
            )
          ) : (
            <LoginForm onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
}
