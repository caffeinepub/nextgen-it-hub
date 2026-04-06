import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface DocumentCard {
    id: bigint;
    title: string;
    officialLink: string;
    description: string;
    processingTime: bigint;
    steps: Array<string>;
    category: DocumentCategory;
    requirements: Array<string>;
}
export interface SiteSettings {
    tagline: string;
    heroSubtitle: string;
    siteName: string;
    contactEmail: string;
    announcementBanner: string;
    heroTitle: string;
    contactAddress: string;
    contactPhone: string;
}
export interface Job {
    id: bigint;
    applicationDeadline: Time;
    title: string;
    salary: bigint;
    applyLink: string;
    postedDate: Time;
    description: string;
    sector: JobSector;
    eligibility: string;
    organization: string;
    location: string;
}
export interface Song {
    id: bigint;
    movie: string;
    title: string;
    duration: string;
    album: string;
    year: bigint;
    language: SongLanguage;
    youtubeId: string;
    style: SongStyle;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Product {
    id: bigint;
    title: string;
    inStock: boolean;
    imageBlob?: ExternalBlob;
    description: string;
    specs: Array<string>;
    category: ProductCategory;
    price: bigint;
}
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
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
export enum DocumentCategory {
    pan = "pan",
    other = "other",
    voter = "voter",
    passport = "passport",
    aadhaar = "aadhaar",
    driving = "driving"
}
export enum JobSector {
    privateSector = "privateSector",
    government = "government"
}
export enum ProductCategory {
    laptops = "laptops",
    accessories = "accessories",
    networking = "networking",
    desktops = "desktops"
}
export enum SongLanguage {
    mixed = "mixed",
    hindi = "hindi",
    bodo = "bodo",
    nepali = "nepali",
    assamese = "assamese",
    bengali = "bengali"
}
export enum SongStyle {
    sad = "sad",
    patriotic = "patriotic",
    romantic = "romantic",
    bihu = "bihu",
    folk = "folk",
    children = "children",
    modern = "modern",
    dance = "dance",
    devotional = "devotional",
    classical = "classical"
}
export enum OrderStatus {
    pending = "pending",
    confirmed = "confirmed",
    shipped = "shipped",
    delivered = "delivered",
    cancelled = "cancelled"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addDocumentCard(docCard: DocumentCard): Promise<bigint>;
    addJob(job: Job): Promise<bigint>;
    addProduct(product: Product): Promise<bigint>;
    addSong(song: Song): Promise<bigint>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    deleteDocumentCard(docCardId: bigint): Promise<void>;
    deleteJob(jobId: bigint): Promise<void>;
    deleteOrder(orderId: bigint): Promise<void>;
    deleteProduct(productId: bigint): Promise<void>;
    deleteSong(songId: bigint): Promise<void>;
    getAllDocumentCards(): Promise<Array<DocumentCard>>;
    getAllJobs(): Promise<Array<Job>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getAllSongs(): Promise<Array<Song>>;
    getAppSettings(): Promise<AppSettings | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Array<CartItem>>;
    getDocumentCard(docCardId: bigint): Promise<DocumentCard>;
    getDocumentCardsByCategory(category: DocumentCategory): Promise<Array<DocumentCard>>;
    getJob(jobId: bigint): Promise<Job>;
    getJobsBySector(sector: JobSector): Promise<Array<Job>>;
    getOrder(orderId: bigint): Promise<Order>;
    getProduct(productId: bigint): Promise<Product>;
    getProductByTextId(id: string): Promise<Product>;
    getProductsByCategory(category: ProductCategory): Promise<Array<Product>>;
    getSiteSettings(): Promise<SiteSettings | null>;
    getSong(songId: bigint): Promise<Song>;
    getSongsByStyle(style: SongStyle): Promise<Array<Song>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(order: Order): Promise<bigint>;
    removeFromCart(productId: bigint): Promise<void>;
    saveAppSettings(settings: AppSettings): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveSiteSettings(settings: SiteSettings): Promise<void>;
    updateDocumentCard(docCard: DocumentCard): Promise<void>;
    updateJob(job: Job): Promise<void>;
    updateOrderStatus(orderId: bigint, status: OrderStatus, trackingId: string): Promise<void>;
    updateProduct(product: Product): Promise<void>;
    updateSong(song: Song): Promise<void>;
}
