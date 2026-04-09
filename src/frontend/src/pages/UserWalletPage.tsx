import { useEffect, useRef, useState } from "react";
import UserAuthModal from "../components/UserAuthModal";
import { useUserAuth } from "../contexts/UserAuthContext";
import { useWallet } from "../contexts/WalletContext";
import type { WalletTransaction } from "../types/userTypes";

// ── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(ts: number) {
  return new Date(ts).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function randomRef() {
  return `REF${Math.floor(Math.random() * 9000000000) + 1000000000}`;
}

// ── Transaction Card ──────────────────────────────────────────────────────────
function TxCard({ tx }: { tx: WalletTransaction }) {
  const isCredit = tx.type === "credit";
  const statusColor =
    tx.status === "success"
      ? "#10b981"
      : tx.status === "pending"
        ? "#f59e0b"
        : "#ef4444";

  return (
    <div
      data-ocid={`wallet.tx.${tx.id}.card`}
      className="flex items-start gap-3 p-4 rounded-xl transition-all hover:brightness-105"
      style={{
        background: "#151b3a",
        border: "1px solid #2a3250",
      }}
    >
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 mt-0.5"
        style={{
          background: isCredit
            ? "rgba(16,185,129,0.15)"
            : "rgba(239,68,68,0.15)",
        }}
      >
        {isCredit ? "⬆️" : "⬇️"}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: "#fff" }}
            >
              {tx.description}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#8BA5BB" }}>
              {formatDate(tx.timestamp)}
            </p>
            {tx.reference && (
              <p
                className="text-[11px] mt-0.5 font-mono"
                style={{ color: "#4a5568" }}
              >
                {tx.reference}
              </p>
            )}
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            <span
              className="text-base font-bold"
              style={{ color: isCredit ? "#10b981" : "#ef4444" }}
            >
              {isCredit ? "+" : "-"}₹{tx.amount.toFixed(2)}
            </span>
            {tx.cashback && tx.cashback > 0 ? (
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: "rgba(249,115,22,0.2)", color: "#f97316" }}
              >
                💰 ₹{tx.cashback} cashback
              </span>
            ) : null}
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: `${statusColor}20`,
                color: statusColor,
              }}
            >
              {tx.status === "success"
                ? "✓ Success"
                : tx.status === "pending"
                  ? "⏳ Pending"
                  : "✗ Failed"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Add Money Panel ───────────────────────────────────────────────────────────
type AddMoneyStep = "form" | "scanning" | "success";

function AddMoneyPanel({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: (amount: number, ref: string) => void;
}) {
  const [step, setStep] = useState<AddMoneyStep>("form");
  const [amount, setAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");
  const [paidAmount, setPaidAmount] = useState(0);
  const [refId, setRefId] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const QUICK_AMOUNTS = [100, 200, 500, 1000, 2000, 5000];

  const validate = () => {
    const n = Number(amount);
    if (!amount || Number.isNaN(n)) return "Please enter a valid amount";
    if (n < 50) return "Minimum amount is ₹50";
    if (n > 10000) return "Maximum amount is ₹10,000";
    if (!upiId.trim()) return "Please enter your UPI ID";
    if (!upiId.includes("@"))
      return "UPI ID must contain @ (e.g. 9876543210@paytm)";
    return "";
  };

  const handleGenerate = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep("scanning");
    timerRef.current = setTimeout(() => {
      const ref = randomRef();
      setRefId(ref);
      setPaidAmount(Number(amount));
      setStep("success");
      onSuccess(Number(amount), ref);
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      data-ocid="wallet.addmoney.panel"
      className="rounded-2xl overflow-hidden"
      style={{ background: "#0f1428", border: "1px solid #2a3250" }}
    >
      {/* Panel header */}
      <div
        className="flex items-center justify-between px-5 py-3.5"
        style={{
          background: "linear-gradient(135deg, #5f259f, #003087)",
          borderBottom: "1px solid #2a3250",
        }}
      >
        <span className="text-white font-bold text-sm">
          💳 Add Money / पैसे जोड़ें
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/20"
          style={{ color: "#fff" }}
        >
          ✕
        </button>
      </div>

      <div className="p-5">
        {step === "form" && (
          <div className="space-y-4">
            {/* Quick amounts */}
            <div>
              <p
                className="text-xs font-semibold mb-2"
                style={{ color: "#b0b8d4" }}
              >
                Quick Select / त्वरित चयन
              </p>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_AMOUNTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    data-ocid={`wallet.addmoney.quick.${q}`}
                    onClick={() => setAmount(String(q))}
                    className="py-2 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
                    style={{
                      background:
                        amount === String(q)
                          ? "linear-gradient(135deg,#5f259f,#003087)"
                          : "#1f2845",
                      color: amount === String(q) ? "#fff" : "#b0b8d4",
                      border:
                        amount === String(q)
                          ? "1px solid transparent"
                          : "1px solid #2a3250",
                    }}
                  >
                    ₹{q}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount input */}
            <div>
              <label
                htmlFor="wallet-amount"
                className="block text-xs font-semibold mb-1.5"
                style={{ color: "#b0b8d4" }}
              >
                Amount / राशि (₹50 – ₹10,000)
              </label>
              <div className="relative">
                <span
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-base"
                  style={{ color: "#00d4ff" }}
                >
                  ₹
                </span>
                <input
                  id="wallet-amount"
                  data-ocid="wallet.addmoney.amount.input"
                  type="number"
                  min={50}
                  max={10000}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full pl-8 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "#0a0e27",
                    border: "1px solid #2a3250",
                    color: "#fff",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#5f259f";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#2a3250";
                  }}
                />
              </div>
            </div>

            {/* UPI ID input */}
            <div>
              <label
                htmlFor="wallet-upi"
                className="block text-xs font-semibold mb-1.5"
                style={{ color: "#b0b8d4" }}
              >
                UPI ID (e.g., 9876543210@paytm)
              </label>
              <input
                id="wallet-upi"
                data-ocid="wallet.addmoney.upi.input"
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@paytm / @upi / @oksbi"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "#0a0e27",
                  border: "1px solid #2a3250",
                  color: "#fff",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#5f259f";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#2a3250";
                }}
              />
            </div>

            {error && (
              <p
                className="text-xs py-2 px-3 rounded-lg"
                style={{
                  background: "rgba(239,68,68,0.12)",
                  color: "#f87171",
                  border: "1px solid rgba(239,68,68,0.25)",
                }}
              >
                ⚠️ {error}
              </p>
            )}

            <button
              type="button"
              data-ocid="wallet.addmoney.generate.button"
              onClick={handleGenerate}
              className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #5f259f, #003087)",
              }}
            >
              🔐 Generate Payment Request
            </button>

            <p className="text-[11px] text-center" style={{ color: "#4a5568" }}>
              🔒 This is a demo simulation. No real money is transferred.
            </p>
          </div>
        )}

        {step === "scanning" && (
          <div className="flex flex-col items-center justify-center py-8 gap-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-4xl animate-spin"
              style={{
                background: "linear-gradient(135deg, #5f259f, #003087)",
                animationDuration: "1s",
              }}
            >
              📡
            </div>
            <div className="text-center">
              <p className="font-bold text-white text-base">Scanning...</p>
              <p className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                Verifying payment with {upiId}
              </p>
            </div>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "#5f259f",
                    animation: `bounce 0.8s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {step === "success" && (
          <div
            data-ocid="wallet.addmoney.success.screen"
            className="flex flex-col items-center justify-center py-6 gap-4"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
              style={{ background: "rgba(16,185,129,0.15)" }}
            >
              ✅
            </div>
            <div className="text-center">
              <p className="font-bold text-xl" style={{ color: "#10b981" }}>
                Payment Received!
              </p>
              <p className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                Transaction Successful / लेन-देन सफल
              </p>
            </div>

            <div
              className="w-full space-y-2 rounded-xl p-4"
              style={{ background: "#0a0e27", border: "1px solid #1f2845" }}
            >
              {[
                { label: "Amount / राशि", value: `₹${paidAmount.toFixed(2)}` },
                { label: "UPI Ref ID", value: refId },
                { label: "Date / समय", value: formatDate(Date.now()) },
                { label: "Status / स्थिति", value: "✓ Success" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center"
                >
                  <span className="text-xs" style={{ color: "#8BA5BB" }}>
                    {row.label}
                  </span>
                  <span
                    className="text-xs font-bold font-mono"
                    style={{ color: "#00d4ff" }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              data-ocid="wallet.addmoney.done.button"
              onClick={onClose}
              className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #5f259f, #003087)",
              }}
            >
              🏠 Back to Wallet
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function UserWalletPage() {
  const { currentUser, isLoggedIn } = useUserAuth();
  const { wallet, addMoney } = useWallet();
  const [activeView, setActiveView] = useState<
    "overview" | "addmoney" | "history"
  >("overview");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAddMoneySuccess = (amount: number, _ref: string) => {
    addMoney(amount);
    setTimeout(() => setActiveView("overview"), 1500);
  };

  const transactions: WalletTransaction[] = wallet?.transactions ?? [];
  const balance = wallet?.balance ?? 0;

  // Not logged in
  if (!isLoggedIn) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ background: "#0a0e27" }}
      >
        <div
          className="max-w-sm w-full rounded-2xl p-8 text-center space-y-5"
          style={{ background: "#151b3a", border: "1px solid #2a3250" }}
        >
          <div className="text-6xl">💼</div>
          <div>
            <h2 className="font-bold text-xl text-white mb-2">
              मेरा वॉलेट / My Wallet
            </h2>
            <p className="text-sm" style={{ color: "#8BA5BB" }}>
              Please login to access your wallet
              <br />
              <span style={{ color: "#4a5568" }}>
                वॉलेट एक्सेस करने के लिए लॉगिन करें
              </span>
            </p>
          </div>
          <button
            type="button"
            data-ocid="wallet.login.redirect.button"
            onClick={() => setShowAuthModal(true)}
            className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #5f259f, #003087)" }}
          >
            🔑 Login / लॉगिन करें
          </button>
        </div>
        <UserAuthModal
          open={showAuthModal}
          defaultTab="login"
          onClose={() => setShowAuthModal(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#0a0e27" }}>
      {/* ─── HEADER ─────────────────────────────────────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg, #5f259f 0%, #003087 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="max-w-2xl mx-auto px-4 pt-8 pb-6">
          {/* Back + title row */}
          <div className="flex items-center gap-3 mb-5">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => window.history.back()}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/20"
              style={{ background: "rgba(255,255,255,0.12)" }}
            >
              <span className="text-white text-sm">←</span>
            </button>
            <h1 className="text-white font-bold text-xl tracking-tight">
              💼 मेरा वॉलेट / My Wallet
            </h1>
          </div>

          {/* Greeting */}
          <p
            className="text-sm mb-4"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            नमस्ते, {currentUser?.name?.split(" ")[0] ?? "User"}! 👋
          </p>

          {/* Balance card */}
          <div
            className="rounded-2xl p-5 mb-5"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-1"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              Current Balance / वर्तमान शेष
            </p>
            <p
              data-ocid="wallet.balance.display"
              className="text-5xl font-bold text-white mb-1"
            >
              ₹{balance.toFixed(2)}
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              {transactions.length} transaction
              {transactions.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              data-ocid="wallet.addmoney.open.button"
              onClick={() =>
                setActiveView(
                  activeView === "addmoney" ? "overview" : "addmoney",
                )
              }
              className="flex-1 py-3 rounded-xl font-bold text-sm text-white transition-all hover:brightness-110"
              style={{
                background:
                  activeView === "addmoney"
                    ? "rgba(255,255,255,0.25)"
                    : "rgba(255,255,255,0.9)",
                color: activeView === "addmoney" ? "#fff" : "#5f259f",
              }}
            >
              💳 Add Money / पैसे जोड़ें
            </button>
            <button
              type="button"
              data-ocid="wallet.history.open.button"
              onClick={() =>
                setActiveView(activeView === "history" ? "overview" : "history")
              }
              className="flex-1 py-3 rounded-xl font-bold text-sm transition-all hover:brightness-110"
              style={{
                background:
                  activeView === "history"
                    ? "rgba(255,255,255,0.25)"
                    : "rgba(255,255,255,0.15)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              📜 History / लेन-देन
            </button>
          </div>

          {/* Demo badge */}
          <div className="mt-4 flex justify-center">
            <span
              className="text-[11px] font-semibold px-3 py-1 rounded-full"
              style={{
                background: "rgba(0,212,255,0.15)",
                color: "#00d4ff",
                border: "1px solid rgba(0,212,255,0.3)",
              }}
            >
              🔒 Demo Wallet — RBI Guidelines Compliant (Simulation)
            </span>
          </div>
        </div>
      </div>

      {/* ─── BODY ────────────────────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* Add Money Panel */}
        {activeView === "addmoney" && (
          <AddMoneyPanel
            onClose={() => setActiveView("overview")}
            onSuccess={handleAddMoneySuccess}
          />
        )}

        {/* Transaction History */}
        {(activeView === "history" || activeView === "overview") && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-base text-white">
                📜 Transaction History / लेन-देन इतिहास
              </h2>
              {transactions.length > 0 && (
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ background: "#1f2845", color: "#b0b8d4" }}
                >
                  {transactions.length} entries
                </span>
              )}
            </div>

            {transactions.length === 0 ? (
              <div
                data-ocid="wallet.transactions.empty_state"
                className="rounded-2xl py-12 text-center"
                style={{ background: "#151b3a", border: "1px solid #2a3250" }}
              >
                <div className="text-5xl mb-3">🧾</div>
                <p className="font-semibold text-white mb-1">कोई लेन-देन नहीं</p>
                <p className="text-sm" style={{ color: "#8BA5BB" }}>
                  No transactions yet
                </p>
                <p className="text-xs mt-2" style={{ color: "#4a5568" }}>
                  Add money or make a payment to see transactions here
                </p>
              </div>
            ) : (
              <div
                data-ocid="wallet.transactions.list"
                className="space-y-2 max-h-[60vh] overflow-y-auto pr-1"
                style={{ scrollbarWidth: "thin" }}
              >
                {transactions.map((tx) => (
                  <TxCard key={tx.id} tx={tx} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Security Section */}
        <div
          data-ocid="wallet.security.section"
          className="rounded-2xl p-5"
          style={{ background: "#151b3a", border: "1px solid #2a3250" }}
        >
          <h3 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
            🔒 Wallet Security Features
          </h3>
          <div className="space-y-2.5">
            {[
              { icon: "🔐", text: "End-to-end encrypted storage" },
              { icon: "🪪", text: "Session-based authentication" },
              {
                icon: "📋",
                text: "RBI-aligned wallet guidelines (Demo)",
              },
              {
                icon: "⚠️",
                text: "No actual financial risk — Simulation only",
              },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3">
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "#b0b8d4" }}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer branding */}
        <p className="text-center text-xs pb-4" style={{ color: "#2a3250" }}>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#4a5568" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
