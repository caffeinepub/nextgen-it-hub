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

// ---- User Auth & Session (localStorage) ----
import type {
  BillPaymentPromo,
  UserRegistrationData,
  UserSession,
  UserWallet,
} from "../types/userTypes";
import { DEFAULT_BILL_PROMOS } from "./billPaymentData";

const USER_SESSION_KEY = "userSession";
const USER_REGISTRATIONS_KEY = "nextgen_user_registrations";
const BILL_HUB_PROMOS_KEY = "billHubPromos";

export function getUserSession(): UserSession | null {
  try {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserSession;
  } catch {
    return null;
  }
}

export function saveUserSession(session: UserSession): void {
  try {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
  } catch {
    /* ignore */
  }
}

export function clearUserSession(): void {
  try {
    localStorage.removeItem(USER_SESSION_KEY);
  } catch {
    /* ignore */
  }
}

export function getUserWallet(userId: string): UserWallet | null {
  try {
    const raw = localStorage.getItem(`userWallet_${userId}`);
    if (!raw) return null;
    return JSON.parse(raw) as UserWallet;
  } catch {
    return null;
  }
}

export function saveUserWallet(userId: string, wallet: UserWallet): void {
  try {
    localStorage.setItem(`userWallet_${userId}`, JSON.stringify(wallet));
  } catch {
    /* ignore */
  }
}

export function getAllUserRegistrationsLocal(): UserRegistrationData[] {
  try {
    const raw = localStorage.getItem(USER_REGISTRATIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as UserRegistrationData[];
  } catch {
    return [];
  }
}

export function saveUserRegistrationLocal(data: UserRegistrationData): void {
  try {
    const all = getAllUserRegistrationsLocal();
    const idx = all.findIndex((r) => r.userId === data.userId);
    if (idx >= 0) {
      all[idx] = data;
    } else {
      all.push(data);
    }
    localStorage.setItem(USER_REGISTRATIONS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

export function updateUserRegistrationLocal(
  userId: string,
  updates: Partial<UserRegistrationData>,
): void {
  try {
    const all = getAllUserRegistrationsLocal();
    const idx = all.findIndex((r) => r.userId === userId);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...updates };
      localStorage.setItem(USER_REGISTRATIONS_KEY, JSON.stringify(all));
    }
  } catch {
    /* ignore */
  }
}

export function getBillHubPromos(): BillPaymentPromo[] {
  try {
    const raw = localStorage.getItem(BILL_HUB_PROMOS_KEY);
    if (!raw) return DEFAULT_BILL_PROMOS;
    const parsed = JSON.parse(raw) as BillPaymentPromo[];
    return parsed.length > 0 ? parsed : DEFAULT_BILL_PROMOS;
  } catch {
    return DEFAULT_BILL_PROMOS;
  }
}

export function saveBillHubPromos(promos: BillPaymentPromo[]): void {
  try {
    localStorage.setItem(BILL_HUB_PROMOS_KEY, JSON.stringify(promos));
  } catch {
    /* ignore */
  }
}

export function addBillHubPromo(promo: BillPaymentPromo): void {
  try {
    const all = getBillHubPromos();
    const idx = all.findIndex(
      (p) => p.code.toUpperCase() === promo.code.toUpperCase(),
    );
    if (idx >= 0) {
      all[idx] = promo;
    } else {
      all.push(promo);
    }
    localStorage.setItem(BILL_HUB_PROMOS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

export function deleteBillHubPromo(code: string): void {
  try {
    const all = getBillHubPromos().filter(
      (p) => p.code.toUpperCase() !== code.toUpperCase(),
    );
    localStorage.setItem(BILL_HUB_PROMOS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

// ---- Zubeen Garg Books ----
export interface ZubeenBook {
  id: string;
  title: string;
  author: string;
  priceBuy: string;
  priceRent: string;
  buyLink: string;
  rentLink: string;
  coverImageUrl: string;
}

const ZUBEEN_BOOKS_KEY = "zubeenBooks";

const DEFAULT_ZUBEEN_BOOKS: ZubeenBook[] = [
  {
    id: "zb_1",
    title: "Zubeen Garg: The Golden Voice of Assam",
    author: "Bhupen Mahanta",
    priceBuy: "₹350",
    priceRent: "₹50/month",
    buyLink: "https://www.amazon.in/s?k=zubeen+garg+book",
    rentLink: "https://www.amazon.in/kindle-dbs/storefront",
    coverImageUrl: "https://placehold.co/200x280/1A1206/D4AF37?text=📖+Zubeen",
  },
  {
    id: "zb_2",
    title: "Bihu to Bollywood: Journey of Zubeen",
    author: "Ananya Sharma",
    priceBuy: "₹299",
    priceRent: "₹40/month",
    buyLink: "https://www.flipkart.com/search?q=zubeen+garg",
    rentLink: "https://www.flipkart.com/search?q=zubeen+garg+book",
    coverImageUrl: "https://placehold.co/200x280/1A1206/D4AF37?text=🎵+Bihu",
  },
  {
    id: "zb_3",
    title: "Assamese Cinema and Its Golden Era",
    author: "Dr. Nilufar Bora",
    priceBuy: "₹450",
    priceRent: "₹60/month",
    buyLink: "https://www.amazon.in/s?k=assamese+cinema",
    rentLink: "https://www.amazon.in/kindle-dbs/storefront",
    coverImageUrl: "https://placehold.co/200x280/1A1206/D4AF37?text=🎬+Cinema",
  },
];

export function getZubeenBooks(): ZubeenBook[] {
  try {
    const saved = localStorage.getItem(ZUBEEN_BOOKS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ZubeenBook[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_ZUBEEN_BOOKS;
}

export function saveZubeenBooks(books: ZubeenBook[]): void {
  try {
    localStorage.setItem(ZUBEEN_BOOKS_KEY, JSON.stringify(books));
  } catch {
    /* ignore */
  }
}

// ---- Zubeen Garg Photos ----
export interface ZubeenPhoto {
  id: string;
  url: string;
  caption: string;
}

const ZUBEEN_PHOTOS_KEY = "zubeenPhotos";

const DEFAULT_ZUBEEN_PHOTOS: ZubeenPhoto[] = [
  {
    id: "zp_1",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Zubeen_Garg.jpg/400px-Zubeen_Garg.jpg",
    caption: "Zubeen Garg at a live concert",
  },
  {
    id: "zp_2",
    url: "https://placehold.co/400x400/1A1206/D4AF37?text=🎤+Zubeen",
    caption: "Performing at Bihu Festival",
  },
  {
    id: "zp_3",
    url: "https://placehold.co/400x400/0B0E14/D4AF37?text=🏆+Award",
    caption: "Receiving National Award",
  },
  {
    id: "zp_4",
    url: "https://placehold.co/400x400/1A1206/B8860B?text=🎵+Studio",
    caption: "In the recording studio",
  },
  {
    id: "zp_5",
    url: "https://placehold.co/400x400/0F0B00/D4AF37?text=🎬+Bollywood",
    caption: "Bollywood journey",
  },
];

export function getZubeenPhotos(): ZubeenPhoto[] {
  try {
    const saved = localStorage.getItem(ZUBEEN_PHOTOS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ZubeenPhoto[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_ZUBEEN_PHOTOS;
}

export function saveZubeenPhotos(photos: ZubeenPhoto[]): void {
  try {
    localStorage.setItem(ZUBEEN_PHOTOS_KEY, JSON.stringify(photos));
  } catch {
    /* ignore */
  }
}

// ---- Zubeen Garg Achievements ----
export interface ZubeenAchievement {
  id: string;
  title: string;
  description: string;
  year: string;
  category: "Bollywood" | "Regional" | "Award" | "Other";
}

const ZUBEEN_ACHIEVEMENTS_KEY = "zubeenAchievements";

const DEFAULT_ZUBEEN_ACHIEVEMENTS: ZubeenAchievement[] = [
  {
    id: "za_1",
    title: "National Film Award Nomination",
    description:
      "Nominated for Best Playback Singer for the film 'Daman' (2001), marking his entry into national recognition.",
    year: "2001",
    category: "Award",
  },
  {
    id: "za_2",
    title: "Filmfare Award East — Best Singer",
    description:
      "Won the prestigious Filmfare Award (East) for his outstanding playback singing in Assamese cinema.",
    year: "2004",
    category: "Award",
  },
  {
    id: "za_3",
    title: "Bollywood Debut — 'Dil Dosti Etc'",
    description:
      "Successfully debuted as a Bollywood playback singer, lending his golden voice to Hindi film soundtracks.",
    year: "2007",
    category: "Bollywood",
  },
  {
    id: "za_4",
    title: "40,000+ Songs Recorded",
    description:
      "Created a world record by recording over 40,000 songs across Assamese, Hindi, Bengali, Bodo, and Nepali languages.",
    year: "2020",
    category: "Regional",
  },
  {
    id: "za_5",
    title: "Sangeet Natak Akademi Award",
    description:
      "Received the prestigious Sangeet Natak Akademi Award, India's highest recognition in performing arts.",
    year: "2019",
    category: "Award",
  },
  {
    id: "za_6",
    title: "Boro Academy Award",
    description:
      "Honored with the Boro Academy Award for his immense contributions to Bodo music and culture.",
    year: "2015",
    category: "Regional",
  },
  {
    id: "za_7",
    title: "Padma Shri Nominee",
    description:
      "Widely regarded and nominated for Padma Shri, India's fourth highest civilian honor, for his contributions to music.",
    year: "2022",
    category: "Award",
  },
  {
    id: "za_8",
    title: "Voice of North-East India",
    description:
      "Officially recognized as the 'Voice of Assam' and 'Voice of North-East India' by media and cultural organizations.",
    year: "2010",
    category: "Regional",
  },
];

export function getZubeenAchievements(): ZubeenAchievement[] {
  try {
    const saved = localStorage.getItem(ZUBEEN_ACHIEVEMENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ZubeenAchievement[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_ZUBEEN_ACHIEVEMENTS;
}

export function saveZubeenAchievements(
  achievements: ZubeenAchievement[],
): void {
  try {
    localStorage.setItem(ZUBEEN_ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  } catch {
    /* ignore */
  }
}

// ---- Zubeen Garg Page Hero & Biography ----
const ZUBEEN_HERO_TITLE_KEY = "zubeenHeroTitle";
const ZUBEEN_HERO_SUBTITLE_KEY = "zubeenHeroSubtitle";
const ZUBEEN_BIOGRAPHY_TEXT_KEY = "zubeenBiographyText";

export function getZubeenHeroTitle(): string {
  try {
    return localStorage.getItem(ZUBEEN_HERO_TITLE_KEY) || "Zubeen Garg";
  } catch {
    return "Zubeen Garg";
  }
}

export function saveZubeenHeroTitle(title: string): void {
  try {
    localStorage.setItem(ZUBEEN_HERO_TITLE_KEY, title);
  } catch {
    /* ignore */
  }
}

export function getZubeenHeroSubtitle(): string {
  try {
    return (
      localStorage.getItem(ZUBEEN_HERO_SUBTITLE_KEY) || "The Voice of Assam"
    );
  } catch {
    return "The Voice of Assam";
  }
}

export function saveZubeenHeroSubtitle(subtitle: string): void {
  try {
    localStorage.setItem(ZUBEEN_HERO_SUBTITLE_KEY, subtitle);
  } catch {
    /* ignore */
  }
}

export function getZubeenBiographyText(): string {
  try {
    return (
      localStorage.getItem(ZUBEEN_BIOGRAPHY_TEXT_KEY) ||
      "Zubeen Garg (born 15 December 1972) is an Indian singer, composer, and actor from Assam. Known as the 'Voice of Assam', he has recorded over 40,000 songs across Assamese, Hindi, Bengali, Bodo, and Nepali languages. His journey from the banks of the Brahmaputra to Bollywood is a testament to his extraordinary talent and dedication. He has won numerous awards including the Filmfare Award East and is a recipient of the prestigious Sangeet Natak Akademi Award. His music transcends language barriers and continues to inspire millions across North-East India and beyond."
    );
  } catch {
    return "";
  }
}

export function saveZubeenBiographyText(text: string): void {
  try {
    localStorage.setItem(ZUBEEN_BIOGRAPHY_TEXT_KEY, text);
  } catch {
    /* ignore */
  }
}
