import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import {
  useGetAppSettings,
  usePlaceOrder,
  useValidatePromoCode,
} from "../hooks/useQueries";
import type { Order, PromoCode } from "../utils/localData";
import { OrderStatus } from "../utils/localData";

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
  "Chandigarh",
  "Puducherry",
  "Andaman & Nicobar Islands",
  "Dadra & Nagar Haveli",
  "Daman & Diu",
  "Lakshadweep",
];

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = "cart" | "checkout" | "success";

interface CheckoutForm {
  name: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: "cod" | "online";
}

const DEFAULT_FORM: CheckoutForm = {
  name: "",
  phone: "",
  email: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
  paymentMethod: "cod",
};

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CartPanel({ isOpen, onClose }: CartPanelProps) {
  const { items, removeItem, updateQuantity, clearCart, itemCount } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState<CheckoutForm>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<CheckoutForm>>({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<bigint | null>(null);

  // Promo code state
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);

  const placeOrder = usePlaceOrder();
  const { data: appSettings } = useGetAppSettings();
  const validatePromo = useValidatePromoCode();

  const subtotal = items.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0,
  );

  const promoDiscount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0;
  const discountedSubtotal = subtotal - promoDiscount;
  const gst = Math.round(discountedSubtotal * 0.18);
  const grandTotal = discountedSubtotal + gst;

  const razorpayKeyId = appSettings?.razorpayKeyId ?? "";
  const hasRazorpay = razorpayKeyId.startsWith("rzp_");

  const validate = (): boolean => {
    const errs: Partial<CheckoutForm> = {};
    if (!form.name.trim()) errs.name = "Full name required";
    if (!/^[0-9]{10}$/.test(form.phone))
      errs.phone = "Valid 10-digit phone required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email required";
    if (!form.street.trim()) errs.street = "Street address required";
    if (!form.city.trim()) errs.city = "City required";
    if (!form.state) errs.state = "State required";
    if (!/^[0-9]{6}$/.test(form.pincode))
      errs.pincode = "Valid 6-digit PIN required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildOrder = (paymentMethod: string, paymentStatus: string): Order => {
    const promoNotes = appliedPromo
      ? `Promo: ${appliedPromo.code}, Discount: \u20b9${promoDiscount}`
      : "";
    return {
      id: 0n,
      customerName: form.name,
      customerPhone: form.phone,
      customerEmail: form.email,
      addressStreet: form.street,
      addressCity: form.city,
      addressState: form.state,
      addressPincode: form.pincode,
      items: items.map((item) => ({
        productId: BigInt(item.productId),
        productTitle: item.productTitle,
        quantity: BigInt(item.quantity),
        price: BigInt(item.price),
      })),
      totalAmount: BigInt(grandTotal),
      status: OrderStatus.pending,
      paymentMethod,
      paymentStatus,
      orderDate: BigInt(Date.now()) * 1_000_000n,
      trackingId: "",
      notes: promoNotes,
    };
  };

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setPromoLoading(true);
    setPromoError("");
    try {
      const result = await validatePromo.mutateAsync({
        code: promoInput.trim(),
        orderTotal: subtotal,
      });
      if (result) {
        setAppliedPromo(result);
        setPromoError("");
        toast.success(
          `${result.code} applied — ${result.discountPercent}% off!`,
        );
      } else {
        setAppliedPromo(null);
        setPromoError("Invalid or expired promo code");
      }
    } catch {
      setPromoError("Could not validate promo code");
    } finally {
      setPromoLoading(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput("");
    setPromoError("");
  };

  const handleCodOrder = async () => {
    setPlacingOrder(true);
    try {
      const order = buildOrder("Cash on Delivery", "pending");
      const orderId = await placeOrder.mutateAsync(order);
      setPlacedOrderId(orderId);
      clearCart();
      setStep("success");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Order place karne mein error. Please try again.",
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleRazorpayOrder = async () => {
    setPlacingOrder(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error(
          "Razorpay load nahi ho paya. Internet connection check karein.",
        );
        setPlacingOrder(false);
        return;
      }
      const options = {
        key: razorpayKeyId,
        amount: grandTotal * 100,
        currency: "INR",
        name: "NextGen IT Hub",
        description: `Order for ${itemCount} item(s)`,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#1FB6B2" },
        handler: async (_response: any) => {
          try {
            const order = buildOrder("Online Payment (Razorpay)", "paid");
            const orderId = await placeOrder.mutateAsync(order);
            setPlacedOrderId(orderId);
            clearCart();
            setStep("success");
            toast.success(`Payment successful! Order ID: ${orderId}`);
          } catch {
            toast.error(
              "Payment received but order save mein error. Admin se contact karein.",
            );
          }
        },
        modal: {
          ondismiss: () => setPlacingOrder(false),
        },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Payment mein error.");
      setPlacingOrder(false);
    }
  };

  const handleCheckout = async () => {
    if (!validate()) return;
    if (form.paymentMethod === "online") {
      if (!hasRazorpay) {
        toast.error("Payment gateway configured nahi hai. COD select karein.");
        return;
      }
      await handleRazorpayOrder();
    } else {
      await handleCodOrder();
    }
  };

  const handleClose = () => {
    if (step === "success") {
      setStep("cart");
      setForm(DEFAULT_FORM);
      setErrors({});
      setPlacedOrderId(null);
      setAppliedPromo(null);
      setPromoInput("");
      setPromoError("");
    }
    onClose();
  };

  const fieldStyle = (err?: string) => ({
    borderColor: err ? "#EF4444" : undefined,
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            data-ocid="cart.panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[440px] z-50 flex flex-col"
            style={{ background: "#fff", borderLeft: "1px solid #E6ECF2" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
              style={{ borderColor: "#E6ECF2" }}
            >
              <div className="flex items-center gap-2.5">
                {step === "checkout" && (
                  <button
                    type="button"
                    data-ocid="cart.back.button"
                    onClick={() => setStep("cart")}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors mr-1"
                    style={{ color: "#5B6776" }}
                  >
                    <ArrowLeft size={16} />
                  </button>
                )}
                <ShoppingBag size={20} style={{ color: "#1FB6B2" }} />
                <h2 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
                  {step === "cart"
                    ? "Your Cart"
                    : step === "checkout"
                      ? "Checkout"
                      : "Order Placed! 🎉"}
                </h2>
                {step === "cart" && itemCount > 0 && (
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(31,182,178,0.12)",
                      color: "#1FB6B2",
                    }}
                  >
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <button
                type="button"
                data-ocid="cart.close_button"
                onClick={handleClose}
                className="p-2 rounded-lg transition-colors hover:bg-gray-100"
                style={{ color: "#5B6776" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Step: Cart */}
            {step === "cart" && (
              <>
                {items.length === 0 ? (
                  <div
                    data-ocid="cart.empty_state"
                    className="flex-1 flex flex-col items-center justify-center gap-4"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: "#F7F9FC" }}
                    >
                      <ShoppingBag size={28} style={{ color: "#C7D2E0" }} />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold" style={{ color: "#0B1F2E" }}>
                        Your cart is empty
                      </p>
                      <p className="text-sm mt-1" style={{ color: "#5B6776" }}>
                        Browse our store and add products
                      </p>
                    </div>
                  </div>
                ) : (
                  <ScrollArea className="flex-1">
                    <div className="p-4 flex flex-col gap-3">
                      {items.map((item, i) => (
                        <div
                          key={item.productId}
                          data-ocid={`cart.item.${i + 1}`}
                          className="flex gap-3 p-3 rounded-xl border"
                          style={{
                            borderColor: "#E6ECF2",
                            background: "#F7F9FC",
                          }}
                        >
                          <div
                            className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: "#E6ECF2" }}
                          >
                            <Package size={22} style={{ color: "#94A3B8" }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className="font-semibold text-sm leading-snug line-clamp-2"
                              style={{ color: "#0B1F2E" }}
                            >
                              {item.productTitle}
                            </p>
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: "#1FB6B2" }}
                            >
                              ₹{Number(item.price).toLocaleString("en-IN")}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                type="button"
                                data-ocid={`cart.decrease.${i + 1}.button`}
                                onClick={() => removeItem(item.productId)}
                                className="w-7 h-7 rounded-full border flex items-center justify-center transition-colors hover:bg-white"
                                style={{ borderColor: "#E6ECF2" }}
                              >
                                <Minus size={11} style={{ color: "#5B6776" }} />
                              </button>
                              <span
                                className="text-sm font-semibold w-6 text-center"
                                style={{ color: "#0B1F2E" }}
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                data-ocid={`cart.increase.${i + 1}.button`}
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity + 1,
                                  )
                                }
                                className="w-7 h-7 rounded-full border flex items-center justify-center transition-colors hover:bg-white"
                                style={{ borderColor: "#E6ECF2" }}
                              >
                                <Plus size={11} style={{ color: "#5B6776" }} />
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-col items-end justify-between">
                            <button
                              type="button"
                              data-ocid={`cart.delete_button.${i + 1}`}
                              onClick={() => updateQuantity(item.productId, 0)}
                              className="p-1.5 rounded-lg transition-colors hover:bg-red-50"
                              style={{ color: "#F87171" }}
                            >
                              <Trash2 size={14} />
                            </button>
                            <p
                              className="text-sm font-bold"
                              style={{ color: "#0B1F2E" }}
                            >
                              ₹
                              {(
                                Number(item.price) * item.quantity
                              ).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}

                {items.length > 0 && (
                  <div
                    className="p-4 border-t flex-shrink-0"
                    style={{ borderColor: "#E6ECF2" }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span
                        className="font-semibold"
                        style={{ color: "#5B6776" }}
                      >
                        Subtotal
                      </span>
                      <span className="font-bold" style={{ color: "#0B1F2E" }}>
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs" style={{ color: "#94A3B8" }}>
                        GST (18%)
                      </span>
                      <span className="text-xs" style={{ color: "#94A3B8" }}>
                        ₹{Math.round(subtotal * 0.18).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div
                      className="flex justify-between items-center mb-4 pt-3 border-t"
                      style={{ borderColor: "#E6ECF2" }}
                    >
                      <span className="font-bold" style={{ color: "#5B6776" }}>
                        Total
                      </span>
                      <span
                        className="font-bold text-xl"
                        style={{ color: "#0B1F2E" }}
                      >
                        ₹{Math.round(subtotal * 1.18).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <Button
                      data-ocid="cart.checkout.button"
                      className="w-full rounded-full font-semibold py-5"
                      style={{ background: "#1FB6B2", color: "#fff" }}
                      onClick={() => setStep("checkout")}
                    >
                      Proceed to Checkout →
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Step: Checkout */}
            {step === "checkout" && (
              <ScrollArea className="flex-1">
                <div className="p-5 space-y-4">
                  {/* Delivery Address */}
                  <div>
                    <h3
                      className="font-bold text-sm mb-3 flex items-center gap-2"
                      style={{ color: "#0B1F2E" }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white font-bold"
                        style={{ background: "#1FB6B2" }}
                      >
                        1
                      </span>
                      Delivery Details
                    </h3>

                    <div className="space-y-3">
                      <div>
                        <Label
                          htmlFor="co-name"
                          className="text-xs font-medium mb-1 block"
                          style={{ color: "#5B6776" }}
                        >
                          Full Name *
                        </Label>
                        <Input
                          id="co-name"
                          data-ocid="cart.name.input"
                          value={form.name}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, name: e.target.value }))
                          }
                          placeholder="Rajan Sharma"
                          style={fieldStyle(errors.name)}
                        />
                        {errors.name && (
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#EF4444" }}
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label
                            htmlFor="co-phone"
                            className="text-xs font-medium mb-1 block"
                            style={{ color: "#5B6776" }}
                          >
                            Phone (10-digit) *
                          </Label>
                          <Input
                            id="co-phone"
                            data-ocid="cart.phone.input"
                            type="tel"
                            maxLength={10}
                            value={form.phone}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                phone: e.target.value.replace(/\D/g, ""),
                              }))
                            }
                            placeholder="9876543210"
                            style={fieldStyle(errors.phone)}
                          />
                          {errors.phone && (
                            <p
                              className="text-xs mt-1"
                              style={{ color: "#EF4444" }}
                            >
                              {errors.phone}
                            </p>
                          )}
                        </div>
                        <div>
                          <Label
                            htmlFor="co-email"
                            className="text-xs font-medium mb-1 block"
                            style={{ color: "#5B6776" }}
                          >
                            Email *
                          </Label>
                          <Input
                            id="co-email"
                            data-ocid="cart.email.input"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm((f) => ({ ...f, email: e.target.value }))
                            }
                            placeholder="rajan@email.com"
                            style={fieldStyle(errors.email)}
                          />
                          {errors.email && (
                            <p
                              className="text-xs mt-1"
                              style={{ color: "#EF4444" }}
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label
                          htmlFor="co-street"
                          className="text-xs font-medium mb-1 block"
                          style={{ color: "#5B6776" }}
                        >
                          Street Address *
                        </Label>
                        <Textarea
                          id="co-street"
                          data-ocid="cart.street.textarea"
                          rows={2}
                          value={form.street}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, street: e.target.value }))
                          }
                          placeholder="House no. / Street / Area / Colony..."
                          style={fieldStyle(errors.street)}
                        />
                        {errors.street && (
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#EF4444" }}
                          >
                            {errors.street}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label
                            htmlFor="co-city"
                            className="text-xs font-medium mb-1 block"
                            style={{ color: "#5B6776" }}
                          >
                            City *
                          </Label>
                          <Input
                            id="co-city"
                            data-ocid="cart.city.input"
                            value={form.city}
                            onChange={(e) =>
                              setForm((f) => ({ ...f, city: e.target.value }))
                            }
                            placeholder="Itanagar"
                            style={fieldStyle(errors.city)}
                          />
                          {errors.city && (
                            <p
                              className="text-xs mt-1"
                              style={{ color: "#EF4444" }}
                            >
                              {errors.city}
                            </p>
                          )}
                        </div>
                        <div>
                          <Label
                            htmlFor="co-pin"
                            className="text-xs font-medium mb-1 block"
                            style={{ color: "#5B6776" }}
                          >
                            PIN Code *
                          </Label>
                          <Input
                            id="co-pin"
                            data-ocid="cart.pincode.input"
                            maxLength={6}
                            value={form.pincode}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                pincode: e.target.value.replace(/\D/g, ""),
                              }))
                            }
                            placeholder="791111"
                            style={fieldStyle(errors.pincode)}
                          />
                          {errors.pincode && (
                            <p
                              className="text-xs mt-1"
                              style={{ color: "#EF4444" }}
                            >
                              {errors.pincode}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label
                          htmlFor="co-state"
                          className="text-xs font-medium mb-1 block"
                          style={{ color: "#5B6776" }}
                        >
                          State *
                        </Label>
                        <Select
                          value={form.state}
                          onValueChange={(v) =>
                            setForm((f) => ({ ...f, state: v }))
                          }
                        >
                          <SelectTrigger
                            data-ocid="cart.state.select"
                            id="co-state"
                            style={fieldStyle(errors.state)}
                          >
                            <SelectValue placeholder="Select state..." />
                          </SelectTrigger>
                          <SelectContent>
                            {INDIAN_STATES.map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.state && (
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#EF4444" }}
                          >
                            {errors.state}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div>
                    <h3
                      className="font-bold text-sm mb-3 flex items-center gap-2"
                      style={{ color: "#0B1F2E" }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white font-bold"
                        style={{ background: "#D97706" }}
                      >
                        2
                      </span>
                      Promo Code
                      <span
                        className="text-xs font-normal"
                        style={{ color: "#94A3B8" }}
                      >
                        (Optional)
                      </span>
                    </h3>

                    {appliedPromo ? (
                      <div
                        data-ocid="cart.promo.success_state"
                        className="flex items-center justify-between p-3 rounded-xl border"
                        style={{
                          background: "rgba(16,185,129,0.06)",
                          borderColor: "#10B981",
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <Tag size={14} style={{ color: "#10B981" }} />
                          <div>
                            <p
                              className="text-xs font-bold"
                              style={{ color: "#065F46" }}
                            >
                              ✅ {appliedPromo.code} applied
                            </p>
                            <p className="text-xs" style={{ color: "#059669" }}>
                              {appliedPromo.discountPercent}% off — save ₹
                              {promoDiscount.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          data-ocid="cart.promo.remove.button"
                          onClick={handleRemovePromo}
                          className="p-1 rounded-full hover:bg-red-50 transition-colors"
                          style={{ color: "#EF4444" }}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            data-ocid="cart.promo.input"
                            value={promoInput}
                            onChange={(e) =>
                              setPromoInput(e.target.value.toUpperCase())
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleApplyPromo();
                            }}
                            placeholder="Enter promo code..."
                            className="flex-1"
                            style={{
                              borderColor: promoError ? "#EF4444" : undefined,
                              fontFamily: "monospace",
                              letterSpacing: "0.08em",
                            }}
                          />
                          <Button
                            type="button"
                            data-ocid="cart.promo.apply.button"
                            onClick={handleApplyPromo}
                            disabled={promoLoading || !promoInput.trim()}
                            className="px-4 rounded-lg flex-shrink-0"
                            style={{ background: "#D97706", color: "#fff" }}
                          >
                            {promoLoading ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              "Apply"
                            )}
                          </Button>
                        </div>
                        {promoError && (
                          <p
                            data-ocid="cart.promo.error_state"
                            className="text-xs flex items-center gap-1"
                            style={{ color: "#EF4444" }}
                          >
                            ❌ {promoError}
                          </p>
                        )}
                        <p className="text-xs" style={{ color: "#94A3B8" }}>
                          Try: NEXTGEN10, SAVE20, WELCOME5
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3
                      className="font-bold text-sm mb-3 flex items-center gap-2"
                      style={{ color: "#0B1F2E" }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white font-bold"
                        style={{ background: "#1FB6B2" }}
                      >
                        3
                      </span>
                      Payment Method
                    </h3>

                    <RadioGroup
                      value={form.paymentMethod}
                      onValueChange={(v) =>
                        setForm((f) => ({
                          ...f,
                          paymentMethod: v as "cod" | "online",
                        }))
                      }
                      className="space-y-2"
                    >
                      <label
                        htmlFor="pm-cod"
                        className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all"
                        style={{
                          borderColor:
                            form.paymentMethod === "cod"
                              ? "#1FB6B2"
                              : "#E6ECF2",
                          background:
                            form.paymentMethod === "cod"
                              ? "rgba(31,182,178,0.06)"
                              : "#F7F9FC",
                        }}
                      >
                        <RadioGroupItem
                          value="cod"
                          id="pm-cod"
                          data-ocid="cart.cod.radio"
                        />
                        <div>
                          <p
                            className="font-semibold text-sm"
                            style={{ color: "#0B1F2E" }}
                          >
                            🚚 Cash on Delivery
                          </p>
                          <p className="text-xs" style={{ color: "#94A3B8" }}>
                            Pay when your order arrives
                          </p>
                        </div>
                      </label>

                      <label
                        htmlFor="pm-online"
                        className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all"
                        style={{
                          borderColor:
                            form.paymentMethod === "online"
                              ? "#1FB6B2"
                              : "#E6ECF2",
                          background:
                            form.paymentMethod === "online"
                              ? "rgba(31,182,178,0.06)"
                              : "#F7F9FC",
                        }}
                      >
                        <RadioGroupItem
                          value="online"
                          id="pm-online"
                          data-ocid="cart.online.radio"
                        />
                        <div className="flex-1">
                          <p
                            className="font-semibold text-sm"
                            style={{ color: "#0B1F2E" }}
                          >
                            💳 Online Payment (Razorpay)
                          </p>
                          {hasRazorpay ? (
                            <p className="text-xs" style={{ color: "#94A3B8" }}>
                              Secure payment via Razorpay
                            </p>
                          ) : (
                            <p className="text-xs" style={{ color: "#F87171" }}>
                              Payment gateway not configured. Contact admin.
                            </p>
                          )}
                        </div>
                      </label>
                    </RadioGroup>
                  </div>

                  {/* Order Summary */}
                  <div
                    className="p-3 rounded-xl"
                    style={{
                      background: "#F7F9FC",
                      border: "1px solid #E6ECF2",
                    }}
                  >
                    <p
                      className="text-xs font-bold mb-2 uppercase tracking-wider"
                      style={{ color: "#8BA5BB" }}
                    >
                      Order Summary ({itemCount} item
                      {itemCount !== 1 ? "s" : ""})
                    </p>
                    {items.map((item) => (
                      <div
                        key={item.productId}
                        className="flex justify-between text-xs py-1"
                        style={{ color: "#5B6776" }}
                      >
                        <span className="truncate flex-1 mr-2">
                          {item.productTitle} × {item.quantity}
                        </span>
                        <span className="font-semibold whitespace-nowrap">
                          ₹
                          {(Number(item.price) * item.quantity).toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    ))}

                    <div
                      className="flex justify-between text-xs py-1 mt-1 pt-2 border-t"
                      style={{ borderColor: "#E6ECF2", color: "#5B6776" }}
                    >
                      <span>Subtotal</span>
                      <span className="font-semibold">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {appliedPromo && (
                      <div
                        className="flex justify-between text-xs py-1"
                        style={{ color: "#059669" }}
                      >
                        <span>
                          Promo Discount ({appliedPromo.discountPercent}%)
                        </span>
                        <span className="font-semibold">
                          - ₹{promoDiscount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    )}

                    <div
                      className="flex justify-between text-xs py-1"
                      style={{ color: "#94A3B8" }}
                    >
                      <span>GST (18%)</span>
                      <span>₹{gst.toLocaleString("en-IN")}</span>
                    </div>

                    <div
                      className="flex justify-between font-bold pt-1 mt-1 border-t"
                      style={{ borderColor: "#E6ECF2", color: "#0B1F2E" }}
                    >
                      <span>Grand Total</span>
                      <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  <Button
                    data-ocid="cart.place_order.button"
                    className="w-full rounded-full font-semibold py-5"
                    style={{ background: "#1FB6B2", color: "#fff" }}
                    disabled={placingOrder}
                    onClick={handleCheckout}
                  >
                    {placingOrder ? (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : form.paymentMethod === "online" && hasRazorpay ? (
                      `Pay ₹${grandTotal.toLocaleString("en-IN")} Online →`
                    ) : (
                      `Place Order (COD) — ₹${grandTotal.toLocaleString("en-IN")} →`
                    )}
                  </Button>
                </div>
              </ScrollArea>
            )}

            {/* Step: Success */}
            {step === "success" && (
              <div
                data-ocid="cart.success_state"
                className="flex-1 flex flex-col items-center justify-center gap-5 p-8 text-center"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(31,182,178,0.12)" }}
                >
                  <CheckCircle2 size={40} style={{ color: "#1FB6B2" }} />
                </div>
                <div>
                  <h3
                    className="font-bold text-xl mb-2"
                    style={{ color: "#0B1F2E" }}
                  >
                    Order Placed Successfully!
                  </h3>
                  <p className="text-sm" style={{ color: "#5B6776" }}>
                    Order ID:{" "}
                    <span className="font-bold" style={{ color: "#1FB6B2" }}>
                      #{placedOrderId?.toString() ?? "--"}
                    </span>
                  </p>
                  {appliedPromo && (
                    <p className="text-xs mt-1" style={{ color: "#059669" }}>
                      ✅ {appliedPromo.code} applied — ₹
                      {promoDiscount.toLocaleString("en-IN")} saved!
                    </p>
                  )}
                  <p className="text-sm mt-2" style={{ color: "#5B6776" }}>
                    Humara team aapko confirm karne ke liye call karega.
                  </p>
                </div>
                <Badge
                  className="text-xs px-3 py-1"
                  style={{
                    background: "rgba(31,182,178,0.12)",
                    color: "#0D9488",
                    border: "none",
                  }}
                >
                  ✅{" "}
                  {form.paymentMethod === "online"
                    ? "Payment Received"
                    : "Cash on Delivery"}
                </Badge>
                <Button
                  data-ocid="cart.continue_shopping.button"
                  variant="outline"
                  onClick={handleClose}
                  className="rounded-full mt-2"
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
