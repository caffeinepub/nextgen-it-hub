import { useCallback, useEffect, useRef, useState } from "react";
import { useUserAuth } from "../contexts/UserAuthContext";
import { useWallet } from "../contexts/WalletContext";
import type {
  DTHProvider,
  RechargePlan,
  RechargeProvider,
} from "../types/userTypes";
import {
  CIRCLES,
  DEFAULT_BILL_PROMOS,
  DTH_PROVIDERS,
  ELECTRICITY_BOARDS,
  INDIAN_STATES,
  MOBILE_PROVIDERS,
  WIFI_PROVIDERS,
  type WifiProvider,
} from "../utils/billPaymentData";

// ─── Constants ────────────────────────────────────────────────────────────────

const GRAD = "linear-gradient(135deg, #5f259f 0%, #003087 100%)";
const GRAD_BTN = "linear-gradient(135deg, #7b2fbe 0%, #0050c8 100%)";
const BG_CARD = "#13193a";
const BG_CARD2 = "#1a2248";
const CYAN = "#00d4ff";
const TEXT_DIM = "rgba(255,255,255,0.55)";
const BORDER = "rgba(255,255,255,0.1)";

type Panel = "home" | "mobile" | "dth" | "wifi" | "electricity" | "success";
type HubTab = "recharge" | "utility";

interface SuccessInfo {
  type: string;
  amount: number;
  cashback: number;
  ref: string;
  detail: string;
  provider: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

function validatePromo(code: string, amount: number) {
  const promos = (() => {
    try {
      const s = localStorage.getItem("billHubPromos");
      if (s) return JSON.parse(s) as typeof DEFAULT_BILL_PROMOS;
    } catch (_) {
      /* ignore */
    }
    return DEFAULT_BILL_PROMOS;
  })();
  const p = promos.find(
    (x) =>
      x.code.toUpperCase() === code.toUpperCase() &&
      x.isActive &&
      amount >= x.minAmount &&
      (x.maxUses === 0 || x.usedCount < x.maxUses) &&
      new Date(x.expiryDate) >= new Date(),
  );
  if (!p) return null;
  const cashback =
    p.type === "percentage" ? Math.min((amount * p.value) / 100, 50) : p.value;
  return { promo: p, cashback };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function DemoBadge() {
  return (
    <div
      className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold"
      style={{
        background: "rgba(255,200,0,0.12)",
        border: "1px solid rgba(255,200,0,0.3)",
        color: "#FFD700",
      }}
    >
      ⚡ Demo Mode — Simulation Only. No real transaction.
    </div>
  );
}

function SectionTitle({
  onBack,
  title,
}: {
  onBack: () => void;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: "rgba(255,255,255,0.1)", color: "#fff" }}
      >
        ←
      </button>
      <h2 className="font-bold text-base text-white">{title}</h2>
    </div>
  );
}

function PromoPayBlock({
  amount,
  billType,
  provider,
  onSuccess,
}: {
  amount: number;
  billType: string;
  provider: string;
  onSuccess: (info: SuccessInfo) => void;
}) {
  const [promoCode, setPromoCode] = useState("");
  const [cashback, setCashback] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");
  const { wallet, deductMoney } = useWallet();
  const { isLoggedIn } = useUserAuth();

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const result = validatePromo(promoCode.trim(), amount);
    if (result) {
      setCashback(result.cashback);
      setPromoMsg(`✅ Cashback ₹${result.cashback} applied!`);
    } else {
      setCashback(0);
      setPromoMsg("❌ Invalid or expired promo code.");
    }
  };

  const net = Math.max(0, amount - cashback);
  const balance = wallet?.balance ?? 0;

  const handlePay = () => {
    if (!isLoggedIn) return;
    const result = deductMoney(
      net,
      `${billType} - ${provider}`,
      billType,
      provider,
      cashback > 0 ? promoCode : undefined,
    );
    if (result.success) {
      onSuccess({
        type: billType,
        amount,
        cashback,
        ref: `S${Date.now()}`,
        detail: provider,
        provider,
      });
    } else {
      setPromoMsg("❌ Insufficient wallet balance.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div
        className="rounded-xl p-4 text-center"
        style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
      >
        <div className="text-3xl mb-2">🔒</div>
        <p className="text-sm font-semibold text-white mb-1">Login Required</p>
        <p className="text-xs mb-3" style={{ color: TEXT_DIM }}>
          Please login to use Bill Payment Hub
        </p>
        <a
          href="#profile"
          className="px-5 py-2 rounded-lg text-xs font-bold text-white inline-block"
          style={{ background: GRAD_BTN }}
        >
          Login / Sign Up
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Promo Code */}
      <div
        className="rounded-xl p-3"
        style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
      >
        <p className="text-xs font-bold mb-2" style={{ color: CYAN }}>
          🎁 Promo Code / Cashback
        </p>
        <div className="flex gap-2">
          <input
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            placeholder="RECHARGE10, SAVE20..."
            className="flex-1 px-3 py-2 rounded-lg text-xs text-white outline-none"
            style={{ background: BG_CARD2, border: `1px solid ${BORDER}` }}
            data-ocid="billhub.promo.input"
          />
          <button
            type="button"
            onClick={handleApplyPromo}
            className="px-3 py-2 rounded-lg text-xs font-bold text-white"
            style={{ background: GRAD_BTN }}
            data-ocid="billhub.promo.apply.button"
          >
            Apply
          </button>
        </div>
        {promoMsg && (
          <p className="text-xs mt-1.5 font-medium" style={{ color: CYAN }}>
            {promoMsg}
          </p>
        )}
        <p className="text-xs mt-2" style={{ color: TEXT_DIM }}>
          Try: RECHARGE10 · SAVE20 · CASHBACK15
        </p>
      </div>

      {/* Summary */}
      <div
        className="rounded-xl p-3 space-y-2"
        style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
      >
        <p className="text-xs font-bold mb-1" style={{ color: CYAN }}>
          Payment Summary
        </p>
        <div className="flex justify-between text-xs">
          <span style={{ color: TEXT_DIM }}>Plan Amount</span>
          <span className="text-white font-semibold">{fmt(amount)}</span>
        </div>
        {cashback > 0 && (
          <div className="flex justify-between text-xs">
            <span style={{ color: "#4ade80" }}>Cashback</span>
            <span style={{ color: "#4ade80" }} className="font-semibold">
              -{fmt(cashback)}
            </span>
          </div>
        )}
        <div
          className="flex justify-between text-sm font-bold pt-1"
          style={{ borderTop: `1px solid ${BORDER}` }}
        >
          <span className="text-white">Net Amount</span>
          <span style={{ color: CYAN }}>{fmt(net)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span style={{ color: TEXT_DIM }}>Wallet Balance</span>
          <span
            style={{ color: balance >= net ? "#4ade80" : "#f87171" }}
            className="font-semibold"
          >
            {fmt(balance)}
          </span>
        </div>
      </div>

      {balance < net ? (
        <div
          className="rounded-xl p-3 text-center"
          style={{
            background: "rgba(248,113,113,0.1)",
            border: "1px solid rgba(248,113,113,0.3)",
          }}
        >
          <p className="text-xs font-bold" style={{ color: "#f87171" }}>
            ⚠️ Insufficient Balance
          </p>
          <p className="text-xs mt-1" style={{ color: TEXT_DIM }}>
            Please add money to your wallet first.
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={handlePay}
          className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
          style={{ background: GRAD_BTN }}
          data-ocid="billhub.pay.button"
        >
          💳 Pay from Wallet ({fmt(balance)})
        </button>
      )}
      <DemoBadge />
    </div>
  );
}

// ─── Mobile Recharge Panel ────────────────────────────────────────────────────

function MobilePanel({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: (info: SuccessInfo) => void;
}) {
  const [mobile, setMobile] = useState("");
  const [provider, setProvider] = useState<RechargeProvider | null>(null);
  const [circle, setCircle] = useState("");
  const [plan, setPlan] = useState<RechargePlan | null>(null);
  const [catFilter, setCatFilter] = useState<string>("popular");

  const plans = provider?.plans ?? [];
  const filtered = plans.filter(
    (p) => catFilter === "all" || p.category === catFilter,
  );

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle onBack={onBack} title="📱 Mobile Recharge" />
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {/* Mobile Number */}
        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <label
            htmlFor="mobile-number"
            className="text-xs font-bold mb-2 block"
            style={{ color: CYAN }}
          >
            Mobile Number
          </label>
          <input
            id="mobile-number"
            value={mobile}
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            placeholder="Enter 10-digit mobile number"
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
            style={{ background: BG_CARD2, border: `1px solid ${BORDER}` }}
            data-ocid="billhub.mobile.input"
          />
        </div>

        {/* Operator Selection */}
        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <p className="text-xs font-bold mb-3" style={{ color: CYAN }}>
            Select Operator
          </p>
          <div className="grid grid-cols-5 gap-2">
            {MOBILE_PROVIDERS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProvider(p);
                  setPlan(null);
                }}
                className="flex flex-col items-center gap-1 py-2 rounded-xl transition-all"
                style={{
                  background:
                    provider?.id === p.id ? "rgba(0,212,255,0.15)" : BG_CARD2,
                  border:
                    provider?.id === p.id
                      ? `1.5px solid ${CYAN}`
                      : `1px solid ${BORDER}`,
                }}
                data-ocid={`billhub.operator.${p.id}.button`}
              >
                <span className="text-xl leading-none">{p.logo}</span>
                <span
                  className="text-[10px] font-semibold"
                  style={{
                    color: provider?.id === p.id ? CYAN : TEXT_DIM,
                  }}
                >
                  {p.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Circle */}
        {provider && (
          <div
            className="rounded-xl p-3"
            style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
          >
            <label
              htmlFor="circle-select"
              className="text-xs font-bold mb-2 block"
              style={{ color: CYAN }}
            >
              Select Circle / State
            </label>
            <select
              id="circle-select"
              value={circle}
              onChange={(e) => setCircle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
              style={{
                background: BG_CARD2,
                border: `1px solid ${BORDER}`,
                color: circle ? "#fff" : TEXT_DIM,
              }}
              data-ocid="billhub.circle.select"
            >
              <option value="">— Select Circle —</option>
              {CIRCLES.map((c) => (
                <option key={c} value={c} style={{ background: "#1a2248" }}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Plans */}
        {provider && circle && (
          <div
            className="rounded-xl p-3"
            style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
          >
            <p className="text-xs font-bold mb-2" style={{ color: CYAN }}>
              Available Plans — {provider.name}
            </p>
            {/* Filter tabs */}
            <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
              {["popular", "topup", "fulltt", "data", "all"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap"
                  style={{
                    background:
                      catFilter === cat ? GRAD_BTN : "rgba(255,255,255,0.08)",
                    color: catFilter === cat ? "#fff" : TEXT_DIM,
                    border: catFilter === cat ? "none" : `1px solid ${BORDER}`,
                  }}
                >
                  {cat === "fulltt"
                    ? "Full TT"
                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlan(p)}
                  className="w-full text-left rounded-xl p-3 transition-all"
                  style={{
                    background:
                      plan?.id === p.id ? "rgba(0,212,255,0.1)" : BG_CARD2,
                    border:
                      plan?.id === p.id
                        ? `1.5px solid ${CYAN}`
                        : `1px solid ${BORDER}`,
                  }}
                  data-ocid={`billhub.plan.${p.id}.button`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-xl font-black"
                      style={{ color: CYAN }}
                    >
                      ₹{p.amount}
                    </span>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(0,212,255,0.12)",
                        color: CYAN,
                      }}
                    >
                      Cashback Available
                    </span>
                  </div>
                  <div className="flex gap-3 text-[10px]">
                    <span style={{ color: TEXT_DIM }}>📊 {p.data}</span>
                    <span style={{ color: TEXT_DIM }}>⏱ {p.validity}</span>
                    <span style={{ color: TEXT_DIM }}>📞 {p.talktime}</span>
                  </div>
                  <p className="text-[10px] mt-1" style={{ color: TEXT_DIM }}>
                    {p.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Payment */}
        {plan && mobile.length === 10 && (
          <PromoPayBlock
            amount={plan.amount}
            billType="Mobile Recharge"
            provider={`${provider!.name} – ${mobile}`}
            onSuccess={onSuccess}
          />
        )}
      </div>
    </div>
  );
}

// ─── DTH Panel ────────────────────────────────────────────────────────────────

const DTH_PLANS: Record<string, number> = {
  dishtv: 249,
  tataplay: 299,
  sundirect: 269,
  videocon: 219,
};

function DTHPanel({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: (info: SuccessInfo) => void;
}) {
  const [customerId, setCustomerId] = useState("");
  const [provider, setProvider] = useState<DTHProvider | null>(null);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle onBack={onBack} title="📡 DTH Bill Payment" />
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <label
            htmlFor="dth-customerid"
            className="text-xs font-bold mb-2 block"
            style={{ color: CYAN }}
          >
            Customer ID / Account Number
          </label>
          <input
            id="dth-customerid"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            placeholder="Enter your customer/account ID"
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
            style={{ background: BG_CARD2, border: `1px solid ${BORDER}` }}
            data-ocid="billhub.dth.customerid.input"
          />
        </div>

        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <p className="text-xs font-bold mb-3" style={{ color: CYAN }}>
            Select DTH Provider
          </p>
          <div className="grid grid-cols-2 gap-2">
            {DTH_PROVIDERS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProvider(p)}
                className="flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                style={{
                  background:
                    provider?.id === p.id ? "rgba(0,212,255,0.1)" : BG_CARD2,
                  border:
                    provider?.id === p.id
                      ? `1.5px solid ${CYAN}`
                      : `1px solid ${BORDER}`,
                }}
                data-ocid={`billhub.dth.${p.id}.button`}
              >
                <span className="text-2xl">{p.logo}</span>
                <div>
                  <p
                    className="text-xs font-bold"
                    style={{
                      color: provider?.id === p.id ? CYAN : "#fff",
                    }}
                  >
                    {p.name}
                  </p>
                  <p
                    className="text-[10px] leading-tight"
                    style={{ color: TEXT_DIM }}
                  >
                    {DTH_PLANS[p.id] ? `${fmt(DTH_PLANS[p.id])}/month` : ""}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {provider && customerId.trim() && (
          <>
            <div
              className="rounded-xl p-3 flex items-center justify-between"
              style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
            >
              <div>
                <p className="text-xs font-bold text-white">{provider.name}</p>
                <p className="text-xs" style={{ color: TEXT_DIM }}>
                  Monthly Pack
                </p>
              </div>
              <span className="text-xl font-black" style={{ color: CYAN }}>
                {fmt(DTH_PLANS[provider.id] ?? 299)}
              </span>
            </div>
            <PromoPayBlock
              amount={DTH_PLANS[provider.id] ?? 299}
              billType="DTH Bill"
              provider={provider.name}
              onSuccess={onSuccess}
            />
          </>
        )}
      </div>
    </div>
  );
}

// ─── WiFi Panel ───────────────────────────────────────────────────────────────

function WiFiPanel({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: (info: SuccessInfo) => void;
}) {
  const [accountNo, setAccountNo] = useState("");
  const [provider, setProvider] = useState<WifiProvider | null>(null);
  const [planId, setPlanId] = useState("");

  const selectedPlan = provider?.plans.find((p) => p.id === planId) ?? null;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle onBack={onBack} title="🌐 WiFi Bill Payment" />
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <label
            htmlFor="wifi-accountno"
            className="text-xs font-bold mb-2 block"
            style={{ color: CYAN }}
          >
            Account / Contract Number
          </label>
          <input
            id="wifi-accountno"
            value={accountNo}
            onChange={(e) => setAccountNo(e.target.value)}
            placeholder="Enter your account number"
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
            style={{ background: BG_CARD2, border: `1px solid ${BORDER}` }}
            data-ocid="billhub.wifi.account.input"
          />
        </div>

        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <p className="text-xs font-bold mb-3" style={{ color: CYAN }}>
            Select Internet Service Provider
          </p>
          <div className="grid grid-cols-2 gap-2">
            {WIFI_PROVIDERS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProvider(p);
                  setPlanId("");
                }}
                className="flex items-center gap-2 p-2.5 rounded-xl text-left transition-all"
                style={{
                  background:
                    provider?.id === p.id ? "rgba(0,212,255,0.1)" : BG_CARD2,
                  border:
                    provider?.id === p.id
                      ? `1.5px solid ${CYAN}`
                      : `1px solid ${BORDER}`,
                }}
                data-ocid={`billhub.wifi.${p.id}.button`}
              >
                <span className="text-xl">{p.logo}</span>
                <span
                  className="text-xs font-bold"
                  style={{
                    color: provider?.id === p.id ? CYAN : "#fff",
                  }}
                >
                  {p.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {provider && accountNo.trim() && (
          <div
            className="rounded-xl p-3"
            style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
          >
            <p className="text-xs font-bold mb-2" style={{ color: CYAN }}>
              Select Plan — {provider.name}
            </p>
            <div className="space-y-2">
              {provider.plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlanId(p.id)}
                  className="w-full text-left rounded-xl p-3 transition-all"
                  style={{
                    background:
                      planId === p.id ? "rgba(0,212,255,0.1)" : BG_CARD2,
                    border:
                      planId === p.id
                        ? `1.5px solid ${CYAN}`
                        : `1px solid ${BORDER}`,
                  }}
                  data-ocid={`billhub.wifi.plan.${p.id}.button`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span
                      className="text-lg font-black"
                      style={{ color: CYAN }}
                    >
                      ₹{p.amount}
                    </span>
                    <span
                      className="text-[10px] font-bold"
                      style={{ color: TEXT_DIM }}
                    >
                      {p.validity}
                    </span>
                  </div>
                  <div
                    className="flex gap-3 text-[10px]"
                    style={{ color: TEXT_DIM }}
                  >
                    <span>🚀 {p.speed}</span>
                    <span>{p.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedPlan && (
          <PromoPayBlock
            amount={selectedPlan.amount}
            billType="WiFi Bill"
            provider={provider!.name}
            onSuccess={onSuccess}
          />
        )}
      </div>
    </div>
  );
}

// ─── Electricity Panel ────────────────────────────────────────────────────────

function ElectricityPanel({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: (info: SuccessInfo) => void;
}) {
  const [consumerNo, setConsumerNo] = useState("");
  const [state, setState] = useState("");
  const [boardIdx, setBoardIdx] = useState(0);

  const boards = state ? (ELECTRICITY_BOARDS[state] ?? []) : [];
  const board = boards[boardIdx] ?? "";
  const mockAmount = 850 + ((consumerNo.length * 13) % 400);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <SectionTitle onBack={onBack} title="⚡ Electricity Bill" />
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <label
            htmlFor="elec-consumer"
            className="text-xs font-bold mb-2 block"
            style={{ color: CYAN }}
          >
            Consumer Number
          </label>
          <input
            id="elec-consumer"
            value={consumerNo}
            onChange={(e) => setConsumerNo(e.target.value)}
            placeholder="Enter consumer / account number"
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none"
            style={{ background: BG_CARD2, border: `1px solid ${BORDER}` }}
            data-ocid="billhub.electricity.consumer.input"
          />
        </div>

        <div
          className="rounded-xl p-3"
          style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
        >
          <label
            htmlFor="elec-state"
            className="text-xs font-bold mb-2 block"
            style={{ color: CYAN }}
          >
            Select State
          </label>
          <select
            id="elec-state"
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setBoardIdx(0);
            }}
            className="w-full px-3 py-2 rounded-lg text-sm outline-none"
            style={{
              background: BG_CARD2,
              border: `1px solid ${BORDER}`,
              color: state ? "#fff" : TEXT_DIM,
            }}
            data-ocid="billhub.electricity.state.select"
          >
            <option value="">— Select State —</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s} style={{ background: "#1a2248" }}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {state && boards.length > 0 && (
          <div
            className="rounded-xl p-3"
            style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
          >
            <p className="text-xs font-bold mb-2" style={{ color: CYAN }}>
              Electricity Board
            </p>
            <div className="flex flex-wrap gap-2">
              {boards.map((b, i) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBoardIdx(i)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={{
                    background:
                      boardIdx === i ? "rgba(0,212,255,0.15)" : BG_CARD2,
                    border:
                      boardIdx === i
                        ? `1.5px solid ${CYAN}`
                        : `1px solid ${BORDER}`,
                    color: boardIdx === i ? CYAN : TEXT_DIM,
                  }}
                  data-ocid={`billhub.electricity.board.${i}.button`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        )}

        {state && board && consumerNo.trim() && (
          <>
            <div
              className="rounded-xl p-3 flex items-center justify-between"
              style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}
            >
              <div>
                <p className="text-xs font-bold text-white">{board}</p>
                <p className="text-xs" style={{ color: TEXT_DIM }}>
                  Current Bill Amount
                </p>
              </div>
              <span className="text-2xl font-black" style={{ color: CYAN }}>
                {fmt(mockAmount)}
              </span>
            </div>
            <PromoPayBlock
              amount={mockAmount}
              billType="Electricity Bill"
              provider={board}
              onSuccess={onSuccess}
            />
          </>
        )}
      </div>
    </div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────

function SuccessScreen({
  info,
  onHome,
}: {
  info: SuccessInfo;
  onHome: () => void;
}) {
  return (
    <div
      className="h-full flex flex-col items-center justify-center px-4 py-6 text-center rounded-xl"
      style={{
        background: "linear-gradient(135deg, #064e3b 0%, #0a3d2f 100%)",
      }}
    >
      {/* Checkmark */}
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-5 text-4xl"
        style={{
          background: "linear-gradient(135deg, #10b981, #059669)",
          boxShadow: "0 0 30px rgba(16,185,129,0.4)",
        }}
      >
        ✓
      </div>

      <h2 className="font-black text-xl text-white mb-1">
        {info.type} Successful!
      </h2>
      <p className="text-sm font-semibold mb-4" style={{ color: "#6ee7b7" }}>
        (Demo) — Simulated Transaction
      </p>

      <div
        className="w-full max-w-xs rounded-2xl p-4 space-y-3 text-left mb-6"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="flex justify-between text-sm">
          <span style={{ color: TEXT_DIM }}>Amount Paid</span>
          <span className="text-white font-bold">
            {fmt(info.amount - info.cashback)}
          </span>
        </div>
        {info.cashback > 0 && (
          <div className="flex justify-between text-sm">
            <span style={{ color: "#6ee7b7" }}>Cashback Earned 🎉</span>
            <span style={{ color: "#6ee7b7" }} className="font-bold">
              {fmt(info.cashback)}
            </span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span style={{ color: TEXT_DIM }}>Provider</span>
          <span className="text-white font-semibold">{info.provider}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span style={{ color: TEXT_DIM }}>Transaction ID</span>
          <span className="font-mono text-white">{info.ref}</span>
        </div>
      </div>

      <div className="flex gap-3 w-full max-w-xs">
        <button
          type="button"
          onClick={onHome}
          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{ background: GRAD_BTN }}
          data-ocid="billhub.success.home.button"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

// ─── Main BillPaymentHub Component ───────────────────────────────────────────

interface BillPaymentHubProps {
  onClose: () => void;
}

export default function BillPaymentHub({ onClose }: BillPaymentHubProps) {
  const [minimized, setMinimized] = useState(false);
  const [activeHubTab, setActiveHubTab] = useState<HubTab>("recharge");
  const [panel, setPanel] = useState<Panel>("home");
  const [successInfo, setSuccessInfo] = useState<SuccessInfo | null>(null);

  // Drag state
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ mx: 0, my: 0, px: 0, py: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  // Center on mount
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setPos({
      x: Math.max(0, (w - 440) / 2),
      y: Math.max(0, (h - 560) / 2),
    });
  }, []);

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setDragging(true);
      dragStart.current = {
        mx: e.clientX,
        my: e.clientY,
        px: pos.x,
        py: pos.y,
      };
    },
    [pos],
  );

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - dragStart.current.mx;
      const dy = e.clientY - dragStart.current.my;
      setPos({
        x: Math.max(0, dragStart.current.px + dx),
        y: Math.max(0, dragStart.current.py + dy),
      });
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [dragging]);

  const handleSuccess = (info: SuccessInfo) => {
    setSuccessInfo(info);
    setPanel("success");
  };

  const handleHome = () => {
    setPanel("home");
    setSuccessInfo(null);
  };

  // ── Minimized bar ──
  if (minimized) {
    return (
      <button
        type="button"
        className="fixed flex items-center gap-3 px-4 py-2.5 rounded-2xl cursor-pointer select-none"
        style={{
          background: GRAD,
          boxShadow: "0 4px 24px rgba(95,37,159,0.5)",
          zIndex: 9999,
          bottom: 24,
          right: 24,
        }}
        onClick={() => setMinimized(false)}
        data-ocid="billhub.minimized.bar"
      >
        <span className="text-lg">💳</span>
        <span className="text-sm font-bold text-white">Bill Hub</span>
        <span className="text-white text-xs">▲</span>
      </button>
    );
  }

  // ── Floating window ──
  return (
    <div
      ref={windowRef}
      data-ocid="billhub.window"
      className="fixed select-none"
      style={{
        left: pos.x,
        top: pos.y,
        zIndex: 9999,
        resize: "both",
        overflow: "auto",
        minWidth: "320px",
        maxWidth: "90vw",
        minHeight: "400px",
        maxHeight: "90vh",
        width: 440,
        filter: "drop-shadow(0 8px 40px rgba(0,0,0,0.6))",
      }}
    >
      <div
        className="rounded-2xl overflow-hidden flex flex-col h-full"
        style={{
          background: "#0a0e27",
          border: "1px solid rgba(95,37,159,0.4)",
        }}
      >
        {/* ── Header (drag handle) ── */}
        <div
          className="flex items-center justify-between px-4 py-3 cursor-move flex-shrink-0"
          style={{ background: GRAD }}
          onMouseDown={onMouseDown}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-sm font-black text-white leading-none">
                All in One Bill Payment Hub
              </p>
              <p
                className="text-[10px] font-medium"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                by NextGen IT Hub
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize"
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all hover:scale-110"
              style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
              data-ocid="billhub.minimize.button"
            >
              ─
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:scale-110"
              style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
              data-ocid="billhub.close.button"
            >
              ✕
            </button>
          </div>
        </div>

        {/* ── Tab bar ── */}
        {panel === "home" && (
          <div
            className="flex flex-shrink-0"
            style={{ borderBottom: `1px solid ${BORDER}` }}
          >
            {(["recharge", "utility"] as HubTab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveHubTab(t)}
                className="flex-1 py-2.5 text-sm font-bold transition-all"
                style={{
                  background: "transparent",
                  color: activeHubTab === t ? CYAN : TEXT_DIM,
                  borderBottom:
                    activeHubTab === t
                      ? `2px solid ${CYAN}`
                      : "2px solid transparent",
                }}
                data-ocid={`billhub.tab.${t}`}
              >
                {t === "recharge" ? "🔁 Recharge" : "💡 Utility Bills"}
              </button>
            ))}
          </div>
        )}

        {/* ── Body ── */}
        <div
          className="flex-1 overflow-hidden p-4"
          style={{ minHeight: 0, maxHeight: "calc(88vh - 100px)" }}
        >
          {panel === "success" && successInfo && (
            <SuccessScreen info={successInfo} onHome={handleHome} />
          )}

          {panel === "home" && activeHubTab === "recharge" && (
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  id: "mobile" as Panel,
                  icon: "📱",
                  label: "Mobile Recharge",
                  desc: "All operators • Instant",
                },
                {
                  id: "dth" as Panel,
                  icon: "📡",
                  label: "DTH Recharge",
                  desc: "Tata Play, Dish TV & more",
                },
                {
                  id: "wifi" as Panel,
                  icon: "🌐",
                  label: "WiFi Recharge",
                  desc: "Airtel, Jio, ACT & more",
                },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setPanel(card.id)}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl text-center transition-all hover:-translate-y-1"
                  style={{
                    background: BG_CARD,
                    border: `1px solid ${BORDER}`,
                  }}
                  data-ocid={`billhub.card.${card.id}.button`}
                >
                  <span className="text-3xl">{card.icon}</span>
                  <p className="text-xs font-bold text-white leading-tight">
                    {card.label}
                  </p>
                  <p className="text-[10px]" style={{ color: TEXT_DIM }}>
                    {card.desc}
                  </p>
                </button>
              ))}
            </div>
          )}

          {panel === "home" && activeHubTab === "utility" && (
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  {
                    id: "electricity" as Panel,
                    icon: "⚡",
                    label: "Electricity Bill",
                    desc: "BSES, BESCOM & more",
                    active: true,
                  },
                  {
                    id: "home" as Panel,
                    icon: "💧",
                    label: "Water Bill",
                    desc: "Coming Soon",
                    active: false,
                  },
                  {
                    id: "home" as Panel,
                    icon: "🔥",
                    label: "Gas Bill",
                    desc: "Coming Soon",
                    active: false,
                  },
                ] as const
              ).map((card) => (
                <div
                  key={card.label}
                  className="relative flex flex-col items-center gap-2 p-4 rounded-2xl text-center"
                  style={{
                    background: BG_CARD,
                    border: `1px solid ${BORDER}`,
                    cursor: card.active ? "pointer" : "default",
                    opacity: card.active ? 1 : 0.55,
                  }}
                  onClick={() => {
                    if (card.active) setPanel(card.id);
                  }}
                  onKeyDown={(e) => {
                    if (card.active && (e.key === "Enter" || e.key === " "))
                      setPanel(card.id);
                  }}
                  role={card.active ? "button" : undefined}
                  tabIndex={card.active ? 0 : undefined}
                  data-ocid={`billhub.utility.${card.label.toLowerCase().replace(" ", "")}.card`}
                >
                  {!card.active && (
                    <span
                      className="absolute top-1.5 right-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{
                        background: "rgba(255,200,0,0.15)",
                        color: "#FFD700",
                        border: "1px solid rgba(255,200,0,0.3)",
                      }}
                    >
                      Soon
                    </span>
                  )}
                  <span className="text-3xl">{card.icon}</span>
                  <p className="text-xs font-bold text-white">{card.label}</p>
                  <p className="text-[10px]" style={{ color: TEXT_DIM }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          )}

          {panel === "mobile" && (
            <MobilePanel
              onBack={() => setPanel("home")}
              onSuccess={handleSuccess}
            />
          )}
          {panel === "dth" && (
            <DTHPanel
              onBack={() => setPanel("home")}
              onSuccess={handleSuccess}
            />
          )}
          {panel === "wifi" && (
            <WiFiPanel
              onBack={() => setPanel("home")}
              onSuccess={handleSuccess}
            />
          )}
          {panel === "electricity" && (
            <ElectricityPanel
              onBack={() => setPanel("home")}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
}
