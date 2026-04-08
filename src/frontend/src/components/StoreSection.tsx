import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Search, ShoppingCart, Star, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { useGetAllProducts } from "../hooks/useQueries";
import type { Product } from "../types/appTypes";
import { ProductCategory } from "../types/appTypes";
import { formatRupees } from "../utils/formatters";

void Badge;

// 20 UI categories
const UI_CATEGORIES = [
  { label: "All", emoji: "🏷️", value: "all" },
  { label: "Laptops", emoji: "💻", value: ProductCategory.laptops },
  { label: "Desktops", emoji: "🖥️", value: ProductCategory.desktops },
  { label: "Mobiles", emoji: "📱", value: "mobiles" },
  { label: "Tablets", emoji: "📑", value: "tablets" },
  { label: "Cameras", emoji: "📷", value: "cameras" },
  { label: "Printers", emoji: "🖨️", value: "printers" },
  { label: "Networking", emoji: "🔌", value: ProductCategory.networking },
  { label: "Accessories", emoji: "⌨️", value: ProductCategory.accessories },
  { label: "Smart Home", emoji: "🏠", value: "smarthome" },
  { label: "Gaming", emoji: "🎮", value: "gaming" },
  { label: "Audio", emoji: "🎧", value: "audio" },
  { label: "TV & Display", emoji: "📺", value: "tv" },
  { label: "Storage", emoji: "💾", value: "storage" },
  { label: "Software", emoji: "💿", value: "software" },
  { label: "Security", emoji: "🔐", value: "security" },
  { label: "UPS & Power", emoji: "🔋", value: "ups" },
  { label: "Cables", emoji: "🔗", value: "cables" },
  { label: "Office", emoji: "📁", value: "office" },
  { label: "Components", emoji: "⚙️", value: "components" },
  { label: "Servers", emoji: "🖥️", value: "servers" },
];

const PRODUCT_IMAGES: Record<string, string> = {
  [ProductCategory.laptops]:
    "https://placehold.co/300x220/EBF3FE/2874F0?text=Laptop",
  [ProductCategory.desktops]:
    "https://placehold.co/300x220/EBF3FE/2874F0?text=Desktop",
  [ProductCategory.accessories]:
    "https://placehold.co/300x220/FFF3E8/FB641B?text=Accessory",
  [ProductCategory.networking]:
    "https://placehold.co/300x220/E8F5E9/388E3C?text=Networking",
  mobiles: "https://placehold.co/300x220/F3E8FF/7B1FA2?text=Mobile",
  tablets: "https://placehold.co/300x220/E8F4FD/0288D1?text=Tablet",
  cameras: "https://placehold.co/300x220/FFF8E1/F57C00?text=Camera",
  printers: "https://placehold.co/300x220/E8F5E9/388E3C?text=Printer",
  smarthome: "https://placehold.co/300x220/E0F7FA/0097A7?text=SmartHome",
  gaming: "https://placehold.co/300x220/FCE4EC/C62828?text=Gaming",
  audio: "https://placehold.co/300x220/EDE7F6/512DA8?text=Audio",
  tv: "https://placehold.co/300x220/E3F2FD/1565C0?text=TV",
  storage: "https://placehold.co/300x220/F1F8E9/558B2F?text=Storage",
  software: "https://placehold.co/300x220/FFF8E1/F9A825?text=Software",
  security: "https://placehold.co/300x220/FFEBEE/B71C1C?text=Security",
  ups: "https://placehold.co/300x220/E8EAF6/3949AB?text=UPS",
  cables: "https://placehold.co/300x220/EFEBE9/4E342E?text=Cables",
  office: "https://placehold.co/300x220/FFF3E0/E65100?text=Office",
  components: "https://placehold.co/300x220/E0F2F1/00695C?text=Components",
  servers: "https://placehold.co/300x220/ECEFF1/37474F?text=Server",
};

const BACKEND_CATS = new Set([
  ProductCategory.laptops,
  ProductCategory.desktops,
  ProductCategory.accessories,
  ProductCategory.networking,
]);

const PRODUCT_BADGES = [
  "BEST SELLER",
  "NEW",
  "FEATURED",
  "TOP RATED",
  "HOT DEAL",
];

function getProductImage(category: string): string {
  return (
    PRODUCT_IMAGES[category] ??
    "https://placehold.co/300x220/EBF3FE/2874F0?text=Product"
  );
}

function getRating(id: bigint): string {
  const n = Number(id % 9n);
  return (3.8 + n * 0.08).toFixed(1);
}

function getReviewCount(id: bigint): string {
  const n = Number(id % 7n) + 1;
  const base = n * 347;
  if (base > 1000) return `${(base / 1000).toFixed(1)}k`;
  return String(base);
}

function getBadge(id: bigint): string {
  return PRODUCT_BADGES[Number(id % BigInt(PRODUCT_BADGES.length))];
}

function getBadgeColor(badge: string): { bg: string; text: string } {
  const map: Record<string, { bg: string; text: string }> = {
    "BEST SELLER": { bg: "#FF9900", text: "#fff" },
    NEW: { bg: "#388E3C", text: "#fff" },
    FEATURED: { bg: "#2874F0", text: "#fff" },
    "TOP RATED": { bg: "#C62828", text: "#fff" },
    "HOT DEAL": { bg: "#FB641B", text: "#fff" },
  };
  return map[badge] ?? { bg: "#2874F0", text: "#fff" };
}

interface StoreSectionProps {
  onCartOpen: () => void;
}

export default function StoreSection({ onCartOpen }: StoreSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [inStockOnly, setInStockOnly] = useState(false);
  const { data: products, isLoading } = useGetAllProducts();
  const { addItem } = useCart();

  // Read hero from localStorage
  const storeHeroTitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteStoreHeroTitle")) ||
    "Electronics & Computer Store";
  const storeHeroSubtitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteStoreHeroSubtitle")) ||
    "50,000+ products across 20+ categories";

  const filtered = useMemo(() => {
    let list = products ?? [];
    if (activeCategory !== "all") {
      if (BACKEND_CATS.has(activeCategory as ProductCategory)) {
        list = list.filter((p) => p.category === activeCategory);
      } else {
        list = [];
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }
    if (sortBy === "price-asc")
      list = [...list].sort((a, b) => Number(a.price - b.price));
    if (sortBy === "price-desc")
      list = [...list].sort((a, b) => Number(b.price - a.price));
    if (sortBy === "rating")
      list = [...list].sort((a, b) => Number(b.id % 9n) - Number(a.id % 9n));
    return list;
  }, [products, activeCategory, searchQuery, inStockOnly, sortBy]);

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id.toString(),
      productTitle: product.title,
      price: product.price.toString(),
      category: product.category,
    });
    toast.success(`${product.title} added to cart!`);
    onCartOpen();
  };

  const handleBuyNow = (product: Product) => {
    addItem({
      productId: product.id.toString(),
      productTitle: product.title,
      price: product.price.toString(),
      category: product.category,
    });
    onCartOpen();
  };

  return (
    <section
      id="store"
      className="min-h-screen"
      style={{ background: "#F5F7FA" }}
    >
      {/* Offer Banner Strip */}
      <div className="overflow-hidden py-2.5" style={{ background: "#2874F0" }}>
        <div className="flex">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[
              "🚚 Free Shipping on orders above ₹999",
              "🎉 Use code NEXTGEN10 for 10% off",
              "⚡ Best Deals on Electronics",
              "🔥 Limited Time Offers Every Day",
              "💳 EMI Available on all products",
              "✅ 100% Genuine Products Guaranteed",
              "🌟 50,000+ Products Available",
              "🚚 Free Shipping on orders above ₹999",
              "🎉 Use code NEXTGEN10 for 10% off",
              "⚡ Best Deals on Electronics",
              "🔥 Limited Time Offers Every Day",
              "💳 EMI Available on all products",
              "✅ 100% Genuine Products Guaranteed",
              "🌟 50,000+ Products Available",
            ].map((text, i) => (
              <span
                key={`${text}-${String(i)}`}
                className="text-white text-xs font-medium flex-shrink-0"
              >
                {text}
                <span className="mx-4 opacity-40">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header — reads from localStorage */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1
              className="font-display text-2xl sm:text-3xl font-bold"
              style={{ color: "#212121" }}
            >
              {storeHeroTitle}
            </h1>
            <p className="text-sm mt-1" style={{ color: "#666" }}>
              {storeHeroSubtitle}
            </p>
          </div>
          <div
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: "#EBF3FE", color: "#2874F0" }}
          >
            <Zap size={13} />
            Best Prices
          </div>
        </div>

        {/* Category Grid */}
        <div
          className="bg-white rounded-2xl p-5 mb-6 shadow-sm"
          style={{ border: "1px solid #E0E0E0" }}
        >
          <h2
            className="text-sm font-bold mb-4 uppercase tracking-wider"
            style={{ color: "#212121" }}
          >
            Shop by Category
          </h2>
          <div
            className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-10 xl:grid-cols-11 gap-2"
            data-ocid="store.filter.tab"
          >
            {UI_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                data-ocid={`store.cat.${cat.value}.tab`}
                onClick={() => setActiveCategory(cat.value)}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-150 group"
                style={{
                  background:
                    activeCategory === cat.value ? "#EBF3FE" : "transparent",
                  border:
                    activeCategory === cat.value
                      ? "2px solid #2874F0"
                      : "2px solid transparent",
                }}
              >
                <span className="text-2xl leading-none">{cat.emoji}</span>
                <span
                  className="text-[10px] text-center leading-tight font-medium"
                  style={{
                    color: activeCategory === cat.value ? "#2874F0" : "#444",
                  }}
                >
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div
          className="bg-white rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap gap-3 items-center"
          style={{ border: "1px solid #E0E0E0" }}
        >
          <div className="flex-1 min-w-[200px] relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "#999" }}
            />
            <Input
              data-ocid="store.search_input"
              type="search"
              placeholder="Search laptops, phones, accessories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-gray-50 border-gray-200 text-sm"
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <select
              data-ocid="store.sort.select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border rounded-lg px-3 py-2 bg-white"
              style={{ borderColor: "#E0E0E0", color: "#212121" }}
            >
              <option value="default">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
            <label
              className="flex items-center gap-2 text-sm cursor-pointer"
              style={{ color: "#444" }}
            >
              <input
                data-ocid="store.instock.checkbox"
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-blue-600"
              />
              In Stock Only
            </label>
            <span className="text-xs font-medium" style={{ color: "#888" }}>
              {filtered.length} products
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton
                key={`skeleton-${String(i)}`}
                className="h-80 rounded-2xl"
                data-ocid="store.loading_state"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="store.empty_state"
            className="text-center py-20 rounded-2xl bg-white"
            style={{ border: "1px solid #E0E0E0" }}
          >
            <Package
              size={48}
              className="mx-auto mb-4"
              style={{ color: "#CCC" }}
            />
            <p className="font-semibold text-lg mb-2" style={{ color: "#444" }}>
              No products found
            </p>
            <p className="text-sm" style={{ color: "#888" }}>
              {activeCategory !== "all" &&
              !BACKEND_CATS.has(activeCategory as ProductCategory)
                ? "Products in this category are coming soon!"
                : "Try a different search or filter"}
            </p>
            {activeCategory !== "all" && (
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="mt-4 px-5 py-2 rounded-full text-sm font-medium text-white"
                style={{ background: "#2874F0" }}
              >
                Show All Products
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((product, i) => {
              const badge = getBadge(product.id);
              const badgeColors = getBadgeColor(badge);
              const rating = getRating(product.id);
              const reviewCount = getReviewCount(product.id);
              const originalPrice = Number(product.price) * 1.15;
              const discount = 13 + Number(product.id % 7n);

              return (
                <motion.div
                  key={product.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
                  data-ocid={`store.item.${i + 1}`}
                  className="bg-white rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    border: "1px solid #E0E0E0",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 8px 24px rgba(40,116,240,0.12), 0 2px 8px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 2px 8px rgba(0,0,0,0.06)";
                  }}
                >
                  {/* Product Image */}
                  <div className="relative">
                    <img
                      src={getProductImage(product.category)}
                      alt={product.title}
                      className="w-full h-44 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2">
                      <span
                        className="text-[9px] font-bold px-2 py-0.5 rounded"
                        style={{
                          background: badgeColors.bg,
                          color: badgeColors.text,
                        }}
                      >
                        {badge}
                      </span>
                    </div>
                    {!product.inStock && (
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.4)" }}
                      >
                        <span className="text-white font-bold text-sm bg-red-600 px-3 py-1 rounded">
                          OUT OF STOCK
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col flex-1 p-3">
                    <h3
                      className="text-sm font-medium leading-snug mb-2 line-clamp-2"
                      style={{ color: "#212121" }}
                    >
                      {product.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mb-2">
                      <div
                        className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-bold"
                        style={{ background: "#388E3C", color: "#fff" }}
                      >
                        <span>{rating}</span>
                        <Star size={9} fill="white" />
                      </div>
                      <span className="text-xs" style={{ color: "#888" }}>
                        ({reviewCount})
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2 mb-3">
                      <span
                        className="font-bold text-base"
                        style={{ color: "#212121" }}
                      >
                        {formatRupees(product.price)}
                      </span>
                      <span
                        className="text-xs line-through"
                        style={{ color: "#999" }}
                      >
                        ₹{Math.round(originalPrice).toLocaleString("en-IN")}
                      </span>
                      <span
                        className="text-xs font-bold"
                        style={{ color: "#388E3C" }}
                      >
                        {discount}% off
                      </span>
                    </div>

                    <div className="flex gap-2 mt-auto">
                      <Button
                        data-ocid={`store.add_to_cart.${i + 1}.button`}
                        size="sm"
                        disabled={!product.inStock}
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 gap-1 text-xs rounded-sm"
                        style={{
                          background: "#2874F0",
                          color: "#fff",
                          fontSize: "11px",
                        }}
                      >
                        <ShoppingCart size={11} />
                        Add to Cart
                      </Button>
                      <Button
                        data-ocid={`store.buynow.${i + 1}.button`}
                        size="sm"
                        disabled={!product.inStock}
                        onClick={() => handleBuyNow(product)}
                        className="flex-1 text-xs rounded-sm"
                        style={{
                          background: "#FB641B",
                          color: "#fff",
                          fontSize: "11px",
                        }}
                      >
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom info strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: "🚚",
              title: "Free Delivery",
              desc: "On orders above ₹999",
            },
            {
              icon: "🔄",
              title: "Easy Returns",
              desc: "7-day hassle-free returns",
            },
            {
              icon: "💳",
              title: "EMI Available",
              desc: "0% EMI on select cards",
            },
            {
              icon: "🛡️",
              title: "Secure Payment",
              desc: "100% safe transactions",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl p-4 flex items-center gap-3"
              style={{ border: "1px solid #E0E0E0" }}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-bold text-xs" style={{ color: "#212121" }}>
                  {item.title}
                </div>
                <div className="text-xs" style={{ color: "#888" }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
