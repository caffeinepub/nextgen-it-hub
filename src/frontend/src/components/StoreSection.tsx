import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, Package, ShoppingCart, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCategory } from "../backend";
import type { Product } from "../backend";
import { useAddToCart, useGetAllProducts } from "../hooks/useQueries";
import { formatRupees } from "../utils/formatters";

const CATEGORY_TABS = [
  { label: "All", value: "all" },
  { label: "Laptops", value: ProductCategory.laptops },
  { label: "Desktops", value: ProductCategory.desktops },
  { label: "Accessories", value: ProductCategory.accessories },
  { label: "Networking", value: ProductCategory.networking },
];

const PRODUCT_IMAGES: Record<string, string> = {
  laptops: "https://placehold.co/300x200/0E3A5A/1FB6B2?text=Laptop",
  desktops: "https://placehold.co/300x200/0E3A5A/1FB6B2?text=Desktop",
  accessories: "https://placehold.co/300x200/0E3A5A/1FB6B2?text=Accessory",
  networking: "https://placehold.co/300x200/0E3A5A/1FB6B2?text=Networking",
};

interface StoreSectionProps {
  onCartOpen: () => void;
}

export default function StoreSection({ onCartOpen }: StoreSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { data: products, isLoading } = useGetAllProducts();
  const addToCart = useAddToCart();

  const filtered =
    products?.filter((p) =>
      activeCategory === "all" ? true : p.category === activeCategory,
    ) ?? [];

  const handleAddToCart = async (product: Product) => {
    try {
      await addToCart.mutateAsync({ productId: product.id, quantity: 1n });
      toast.success(`${product.title} added to cart!`);
      onCartOpen();
    } catch {
      toast.error("Failed to add to cart. Please sign in first.");
    }
  };

  return (
    <section id="store" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: "#1FB6B2", background: "rgba(31,182,178,0.1)" }}
          >
            Shop Online
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B1F2E" }}
          >
            Electronics & Computer Store
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto text-base"
            style={{ color: "#5B6776" }}
          >
            Quality laptops, desktops, accessories and networking equipment at
            competitive prices.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8 justify-center"
          data-ocid="store.filter.tab"
        >
          {CATEGORY_TABS.map((tab) => (
            <button
              type="button"
              key={tab.value}
              data-ocid={`store.${tab.value}.tab`}
              onClick={() => setActiveCategory(tab.value)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background:
                  activeCategory === tab.value ? "#1FB6B2" : "#EFF4F9",
                color: activeCategory === tab.value ? "#fff" : "#5B6776",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton
                key={`skeleton-${String(i)}`}
                className="h-72 rounded-2xl"
                data-ocid="store.loading_state"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                data-ocid={`store.item.${i + 1}`}
                className="bg-white rounded-2xl border shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col"
                style={{ borderColor: "#E6ECF2" }}
              >
                {/* Product image */}
                <div className="relative">
                  <img
                    src={
                      PRODUCT_IMAGES[product.category] ??
                      "https://placehold.co/300x200/0E3A5A/1FB6B2?text=Product"
                    }
                    alt={product.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    {product.inStock ? (
                      <Badge
                        className="text-[10px] gap-1"
                        style={{
                          background: "rgba(31,182,178,0.15)",
                          color: "#0D9488",
                          border: "1px solid rgba(31,182,178,0.3)",
                        }}
                      >
                        <CheckCircle size={10} /> In Stock
                      </Badge>
                    ) : (
                      <Badge
                        variant="destructive"
                        className="text-[10px] gap-1"
                      >
                        <XCircle size={10} /> Out of Stock
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Product info */}
                <div className="flex flex-col flex-1 p-4">
                  <div
                    className="text-[10px] font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#1FB6B2" }}
                  >
                    {product.category}
                  </div>
                  <h3
                    className="font-semibold text-sm mb-2 leading-snug"
                    style={{ color: "#0B1F2E" }}
                  >
                    {product.title}
                  </h3>

                  {/* Specs */}
                  <ul className="flex flex-col gap-0.5 mb-3 flex-1">
                    {product.specs.slice(0, 3).map((spec) => (
                      <li
                        key={spec}
                        className="text-xs flex items-start gap-1.5"
                        style={{ color: "#5B6776" }}
                      >
                        <span style={{ color: "#1FB6B2", marginTop: "2px" }}>
                          •
                        </span>
                        {spec}
                      </li>
                    ))}
                  </ul>

                  {/* Price + Add to Cart */}
                  <div
                    className="flex items-center justify-between mt-auto pt-3 border-t"
                    style={{ borderColor: "#E6ECF2" }}
                  >
                    <span
                      className="font-bold text-base"
                      style={{ color: "#0B1F2E" }}
                    >
                      {formatRupees(product.price)}
                    </span>
                    <Button
                      data-ocid={`store.add_to_cart.${i + 1}.button`}
                      size="sm"
                      disabled={!product.inStock || addToCart.isPending}
                      onClick={() => handleAddToCart(product)}
                      className="gap-1.5 text-xs rounded-full"
                      style={{ background: "#1FB6B2", color: "#fff" }}
                    >
                      <ShoppingCart size={12} />
                      Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {filtered.length === 0 && !isLoading && (
          <div
            data-ocid="store.empty_state"
            className="text-center py-16 rounded-2xl"
            style={{ background: "#F7F9FC" }}
          >
            <Package
              size={40}
              className="mx-auto mb-3"
              style={{ color: "#C7D2E0" }}
            />
            <p style={{ color: "#5B6776" }}>
              No products in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
