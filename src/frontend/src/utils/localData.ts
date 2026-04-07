// Local types for features not yet in backend (stored in localStorage)
export type Time = bigint;

export interface OrderItem {
  productId: bigint;
  productTitle: string;
  quantity: bigint;
  price: bigint;
}

export interface Order {
  id: bigint;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  addressStreet: string;
  addressCity: string;
  addressState: string;
  addressPincode: string;
  items: Array<OrderItem>;
  totalAmount: bigint;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: string;
  orderDate: Time;
  trackingId: string;
  notes: string;
}

export interface AppSettings {
  razorpayKeyId: string;
  razorpayKeySecret: string;
  adsensePublisherId: string;
  adsenseCode: string;
  shipmentApiKey: string;
  shipmentProvider: string;
  shipmentApiUrl: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discountPercent: number;
  description: string;
  isActive: boolean;
  minOrderAmount: number;
}

export enum OrderStatus {
  pending = "pending",
  confirmed = "confirmed",
  shipped = "shipped",
  delivered = "delivered",
  cancelled = "cancelled",
}

// ---- localStorage persistence for orders ----
const ORDERS_KEY = "nextgen_orders";
const APP_SETTINGS_KEY = "nextgen_app_settings";
const PROMO_CODES_KEY = "nextgen_promo_codes";
let orderIdCounter = 1;

const DEFAULT_PROMO_CODES: PromoCode[] = [
  {
    id: "pc_1",
    code: "NEXTGEN10",
    discountPercent: 10,
    description: "10% off on all orders",
    isActive: true,
    minOrderAmount: 0,
  },
  {
    id: "pc_2",
    code: "SAVE20",
    discountPercent: 20,
    description: "20% off on orders above ₹500",
    isActive: true,
    minOrderAmount: 500,
  },
  {
    id: "pc_3",
    code: "WELCOME5",
    discountPercent: 5,
    description: "Welcome discount for new customers",
    isActive: true,
    minOrderAmount: 0,
  },
];

function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{
      id: string;
      customerName: string;
      customerPhone: string;
      customerEmail: string;
      addressStreet: string;
      addressCity: string;
      addressState: string;
      addressPincode: string;
      items: Array<{
        productId: string;
        productTitle: string;
        quantity: string;
        price: string;
      }>;
      totalAmount: string;
      status: string;
      paymentMethod: string;
      paymentStatus: string;
      orderDate: string;
      trackingId: string;
      notes: string;
    }>;
    return parsed.map((o) => ({
      ...o,
      id: BigInt(o.id),
      items: o.items.map((i) => ({
        ...i,
        productId: BigInt(i.productId),
        quantity: BigInt(i.quantity),
        price: BigInt(i.price),
      })),
      totalAmount: BigInt(o.totalAmount),
      status: o.status as OrderStatus,
      orderDate: BigInt(o.orderDate),
    }));
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]): void {
  try {
    const serializable = orders.map((o) => ({
      ...o,
      id: o.id.toString(),
      items: o.items.map((i) => ({
        ...i,
        productId: i.productId.toString(),
        quantity: i.quantity.toString(),
        price: i.price.toString(),
      })),
      totalAmount: o.totalAmount.toString(),
      orderDate: o.orderDate.toString(),
    }));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(serializable));
  } catch {
    // ignore
  }
}

export function placeOrderLocal(order: Order): bigint {
  const orders = loadOrders();
  // Find max ID
  const maxId = orders.reduce((max, o) => (o.id > max ? o.id : max), 0n);
  const newId = maxId + BigInt(orderIdCounter++);
  const newOrder = { ...order, id: newId };
  orders.push(newOrder);
  saveOrders(orders);
  return newId;
}

export function getAllOrdersLocal(): Order[] {
  return loadOrders();
}

export function updateOrderStatusLocal(
  orderId: bigint,
  status: OrderStatus,
  trackingId: string,
): void {
  const orders = loadOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx >= 0) {
    orders[idx] = { ...orders[idx], status, trackingId };
    saveOrders(orders);
  }
}

export function deleteOrderLocal(orderId: bigint): void {
  const orders = loadOrders().filter((o) => o.id !== orderId);
  saveOrders(orders);
}

// ---- App Settings (localStorage) ----

export function getAppSettingsLocal(): AppSettings | null {
  try {
    const raw = localStorage.getItem(APP_SETTINGS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AppSettings;
  } catch {
    return null;
  }
}

export function saveAppSettingsLocal(settings: AppSettings): void {
  try {
    localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

// ---- Promo Codes (localStorage) ----

export function getAllPromoCodesLocal(): PromoCode[] {
  try {
    const raw = localStorage.getItem(PROMO_CODES_KEY);
    if (!raw) return DEFAULT_PROMO_CODES;
    const parsed = JSON.parse(raw) as PromoCode[];
    return parsed.length > 0 ? parsed : DEFAULT_PROMO_CODES;
  } catch {
    return DEFAULT_PROMO_CODES;
  }
}

export function savePromoCodeLocal(code: PromoCode): void {
  try {
    const all = getAllPromoCodesLocal();
    const idx = all.findIndex((p) => p.id === code.id);
    if (idx >= 0) {
      all[idx] = code;
    } else {
      all.push(code);
    }
    localStorage.setItem(PROMO_CODES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function deletePromoCodeLocal(id: string): void {
  try {
    const all = getAllPromoCodesLocal().filter((p) => p.id !== id);
    localStorage.setItem(PROMO_CODES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function validatePromoCodeLocal(
  code: string,
  orderTotal: number,
): PromoCode | null {
  const all = getAllPromoCodesLocal();
  const found = all.find(
    (p) => p.code.toUpperCase() === code.toUpperCase() && p.isActive,
  );
  if (!found) return null;
  if (orderTotal < found.minOrderAmount) return null;
  return found;
}
