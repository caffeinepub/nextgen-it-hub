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

// ---- Contact Page Data Types ----
export interface ContactCertificate {
  id: string;
  url: string;
  title: string;
}

export interface ContactSocialLinks {
  whatsapp: string;
  youtube: string;
  instagram: string;
  facebook: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

// ---- Contact Page localStorage helpers ----
const CONTACT_ADMIN_PHOTO_KEY = "contactAdminPhoto";
const CONTACT_HERO_PARAGRAPH_KEY = "contactHeroParagraph";
const CONTACT_ABOUT_PARAGRAPH_KEY = "contactAboutParagraph";
const CONTACT_CERTIFICATES_KEY = "contactCertificates";
const CONTACT_MAPS_EMBED_KEY = "contactMapsEmbed";
const CONTACT_SOCIAL_LINKS_KEY = "contactSocialLinks";
const CONTACT_SUBMISSIONS_KEY = "contactSubmissions";

export function getContactAdminPhoto(): string {
  try {
    return localStorage.getItem(CONTACT_ADMIN_PHOTO_KEY) || "";
  } catch {
    return "";
  }
}
export function setContactAdminPhoto(url: string): void {
  try {
    localStorage.setItem(CONTACT_ADMIN_PHOTO_KEY, url);
  } catch {
    /* ignore */
  }
}

export function getContactHeroParagraph(): string {
  try {
    return (
      localStorage.getItem(CONTACT_HERO_PARAGRAPH_KEY) ||
      "Welcome to Manash PC World — now NextGen IT Hub, your trusted digital partner in Nalbari, Assam. We provide computer sales, repair services, government document assistance, and much more."
    );
  } catch {
    return "";
  }
}
export function setContactHeroParagraph(text: string): void {
  try {
    localStorage.setItem(CONTACT_HERO_PARAGRAPH_KEY, text);
  } catch {
    /* ignore */
  }
}

export function getContactAboutParagraph(): string {
  try {
    return (
      localStorage.getItem(CONTACT_ABOUT_PARAGRAPH_KEY) ||
      "Manash PC World, located in the heart of Nalbari, Assam, has been serving the local community with premium IT services since its inception. Our offline store, now operating as NextGen IT Hub, offers a wide range of computer hardware, software solutions, networking services, and government document assistance. We are officially authorised by leading national institutions including SBI, Airtel Payment Bank, Protean PAN, CSC, and Aadhaar, making us the most trusted IT service centre in Nalbari. Our mission is to bring cutting-edge technology and digital services to every household in Assam."
    );
  } catch {
    return "";
  }
}
export function setContactAboutParagraph(text: string): void {
  try {
    localStorage.setItem(CONTACT_ABOUT_PARAGRAPH_KEY, text);
  } catch {
    /* ignore */
  }
}

export function getContactCertificates(): ContactCertificate[] {
  try {
    const saved = localStorage.getItem(CONTACT_CERTIFICATES_KEY);
    if (saved) return JSON.parse(saved) as ContactCertificate[];
  } catch {
    /* ignore */
  }
  return [];
}
export function setContactCertificates(certs: ContactCertificate[]): void {
  try {
    localStorage.setItem(CONTACT_CERTIFICATES_KEY, JSON.stringify(certs));
  } catch {
    /* ignore */
  }
}

export function getContactMapsEmbed(): string {
  try {
    return (
      localStorage.getItem(CONTACT_MAPS_EMBED_KEY) ||
      `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.1234567890!2d91.4390!3d26.4490!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a57f0f0f0f0f0%3A0x1234567890abcdef!2sNalbari%2C%20Assam!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
    );
  } catch {
    return "";
  }
}
export function setContactMapsEmbed(embed: string): void {
  try {
    localStorage.setItem(CONTACT_MAPS_EMBED_KEY, embed);
  } catch {
    /* ignore */
  }
}

const DEFAULT_SOCIAL_LINKS: ContactSocialLinks = {
  whatsapp: "",
  youtube: "",
  instagram: "",
  facebook: "",
};
export function getContactSocialLinks(): ContactSocialLinks {
  try {
    const saved = localStorage.getItem(CONTACT_SOCIAL_LINKS_KEY);
    if (saved)
      return {
        ...DEFAULT_SOCIAL_LINKS,
        ...(JSON.parse(saved) as ContactSocialLinks),
      };
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_SOCIAL_LINKS };
}
export function setContactSocialLinks(links: ContactSocialLinks): void {
  try {
    localStorage.setItem(CONTACT_SOCIAL_LINKS_KEY, JSON.stringify(links));
  } catch {
    /* ignore */
  }
}

export function getContactSubmissions(): ContactSubmission[] {
  try {
    const saved = localStorage.getItem(CONTACT_SUBMISSIONS_KEY);
    if (saved) return JSON.parse(saved) as ContactSubmission[];
  } catch {
    /* ignore */
  }
  return [];
}
export function addContactSubmission(
  sub: Omit<ContactSubmission, "id" | "date" | "isRead">,
): void {
  try {
    const all = getContactSubmissions();
    const newSub: ContactSubmission = {
      ...sub,
      id: `sub_${Date.now()}`,
      date: new Date().toISOString(),
      isRead: false,
    };
    all.unshift(newSub);
    localStorage.setItem(CONTACT_SUBMISSIONS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}
export function markContactSubmissionRead(id: string): void {
  try {
    const all = getContactSubmissions().map((s) =>
      s.id === id ? { ...s, isRead: true } : s,
    );
    localStorage.setItem(CONTACT_SUBMISSIONS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}
export function deleteContactSubmission(id: string): void {
  try {
    const all = getContactSubmissions().filter((s) => s.id !== id);
    localStorage.setItem(CONTACT_SUBMISSIONS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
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
