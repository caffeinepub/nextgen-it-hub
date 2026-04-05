import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddToCart,
  useClearCart,
  useGetAllProducts,
  useGetCart,
  useRemoveFromCart,
} from "../hooks/useQueries";
import { formatRupees } from "../utils/formatters";

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartPanel({ isOpen, onClose }: CartPanelProps) {
  const { data: cartItems } = useGetCart();
  const { data: products } = useGetAllProducts();
  const addToCart = useAddToCart();
  const removeFromCart = useRemoveFromCart();
  const clearCart = useClearCart();
  const [checkingOut, setCheckingOut] = useState(false);

  const cartWithProducts =
    cartItems
      ?.map((item) => {
        const product = products?.find((p) => p.id === item.productId);
        return { ...item, product };
      })
      .filter((item) => item.product) ?? [];

  const total = cartWithProducts.reduce((acc, item) => {
    return acc + Number(item.product!.price) * Number(item.quantity);
  }, 0);

  const handleIncrease = async (productId: bigint) => {
    try {
      await addToCart.mutateAsync({ productId, quantity: 1n });
    } catch {
      toast.error("Please sign in to manage your cart.");
    }
  };

  const handleRemove = async (productId: bigint) => {
    try {
      await removeFromCart.mutateAsync(productId);
    } catch {
      toast.error("Failed to remove item.");
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    await new Promise((r) => setTimeout(r, 1500));
    setCheckingOut(false);
    toast.success("Order placed successfully! We will contact you shortly.");
    await clearCart.mutateAsync();
    onClose();
  };

  const goToAdmin = () => {
    window.location.assign("/admin");
  };

  void goToAdmin;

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
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            data-ocid="cart.panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] z-50 flex flex-col"
            style={{ background: "#fff", borderLeft: "1px solid #E6ECF2" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
              style={{ borderColor: "#E6ECF2" }}
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} style={{ color: "#1FB6B2" }} />
                <h2
                  className="font-display font-bold text-lg"
                  style={{ color: "#0B1F2E" }}
                >
                  Your Cart
                </h2>
                {cartWithProducts.length > 0 && (
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(31,182,178,0.12)",
                      color: "#1FB6B2",
                    }}
                  >
                    {cartWithProducts.length} item
                    {cartWithProducts.length !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <button
                type="button"
                data-ocid="cart.close.button"
                onClick={onClose}
                className="p-2 rounded-lg transition-colors hover:bg-gray-100"
                style={{ color: "#5B6776" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            {cartWithProducts.length === 0 ? (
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
                  {cartWithProducts.map((item, i) => (
                    <div
                      key={item.productId.toString()}
                      data-ocid={`cart.item.${i + 1}`}
                      className="flex gap-3 p-3 rounded-xl border"
                      style={{ borderColor: "#E6ECF2", background: "#F7F9FC" }}
                    >
                      <img
                        src={`https://placehold.co/60x60/0E3A5A/1FB6B2?text=${item.product!.category[0].toUpperCase()}`}
                        alt={item.product!.title}
                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className="font-semibold text-sm leading-snug line-clamp-1"
                          style={{ color: "#0B1F2E" }}
                        >
                          {item.product!.title}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "#1FB6B2" }}
                        >
                          {formatRupees(item.product!.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            data-ocid={`cart.decrease.${i + 1}.button`}
                            onClick={() => handleRemove(item.productId)}
                            className="w-6 h-6 rounded-full border flex items-center justify-center transition-colors hover:bg-white"
                            style={{ borderColor: "#E6ECF2" }}
                          >
                            <Minus size={10} style={{ color: "#5B6776" }} />
                          </button>
                          <span
                            className="text-sm font-semibold w-6 text-center"
                            style={{ color: "#0B1F2E" }}
                          >
                            {item.quantity.toString()}
                          </span>
                          <button
                            type="button"
                            data-ocid={`cart.increase.${i + 1}.button`}
                            onClick={() => handleIncrease(item.productId)}
                            className="w-6 h-6 rounded-full border flex items-center justify-center transition-colors hover:bg-white"
                            style={{ borderColor: "#E6ECF2" }}
                          >
                            <Plus size={10} style={{ color: "#5B6776" }} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          type="button"
                          data-ocid={`cart.delete_button.${i + 1}`}
                          onClick={() => handleRemove(item.productId)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-red-50"
                          style={{ color: "#F87171" }}
                        >
                          <Trash2 size={14} />
                        </button>
                        <p
                          className="text-sm font-bold"
                          style={{ color: "#0B1F2E" }}
                        >
                          {formatRupees(
                            BigInt(
                              Number(item.product!.price) *
                                Number(item.quantity),
                            ),
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}

            {/* Footer */}
            {cartWithProducts.length > 0 && (
              <div
                className="p-4 border-t flex-shrink-0"
                style={{ borderColor: "#E6ECF2" }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold" style={{ color: "#5B6776" }}>
                    Total
                  </span>
                  <span
                    className="font-bold text-xl"
                    style={{ color: "#0B1F2E" }}
                  >
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
                <Button
                  data-ocid="cart.checkout.button"
                  className="w-full rounded-full font-semibold py-5"
                  style={{ background: "#1FB6B2", color: "#fff" }}
                  disabled={checkingOut}
                  onClick={handleCheckout}
                >
                  {checkingOut ? "Processing..." : "Proceed to Checkout"}
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
