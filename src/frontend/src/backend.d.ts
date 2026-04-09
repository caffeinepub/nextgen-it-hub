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
export interface ContactSubmission {
    id: bigint;
    subject: string;
    name: string;
    isRead: boolean;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface OrderItem {
    productTitle: string;
    productId: bigint;
    quantity: bigint;
    price: bigint;
}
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
export interface UserRegistrationRequest {
    country: string;
    name: string;
    whatsapp: string;
    email: string;
    district: string;
    state: string;
    address: string;
    careOf: string;
    phone: string;
    pincode: string;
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
export interface UserLoginProfile {
    status: UserStatus;
    userId: string;
    name: string;
    email: string;
    phone: string;
}
export interface Song {
    id: bigint;
    movie: string;
    title: string;
    duration: string;
    album: string;
    lyrics?: string;
    year: bigint;
    language: SongLanguage;
    youtubeId: string;
    style: SongStyle;
}
export interface UserRegistrationData {
    status: UserStatus;
    country: string;
    userId: string;
    name: string;
    createdAt: bigint;
    whatsapp: string;
    email: string;
    district: string;
    state: string;
    adminUserId: string;
    address: string;
    adminPassword: string;
    careOf: string;
    phone: string;
    pincode: string;
}
export interface Order {
    id: bigint;
    customerName: string;
    status: OrderStatus;
    paymentStatus: string;
    paymentMethod: string;
    customerPhone: string;
    trackingId: string;
    orderDate: Time;
    addressCity: string;
    totalAmount: bigint;
    addressState: string;
    notes: string;
    items: Array<OrderItem>;
    customerEmail: string;
    addressStreet: string;
    addressPincode: string;
}
export interface AppSettings {
    razorpayKeyId: string;
    razorpayKeySecret: string;
    shipmentProvider: string;
    shipmentApiKey: string;
    shipmentApiUrl: string;
    adsenseCode: string;
    adsensePublisherId: string;
}
export interface SongComment {
    id: string;
    userName: string;
    likeCount: bigint;
    songId: string;
    parentCommentId?: string;
    userId: string;
    createdAt: bigint;
    text: string;
}
export interface SiteSettings {
    socialYouTube: string;
    socialWhatsApp: string;
    socialInstagram: string;
    tagline: string;
    socialFacebook: string;
    heroSubtitle: string;
    siteName: string;
    googleMapsEmbed: string;
    contactEmail: string;
    announcementBanner: string;
    adminPhotoUrl: string;
    heroTitle: string;
    certificateUrls: string;
    contactAddress: string;
    contactPhone: string;
    adminParagraph: string;
    adminAchievements: string;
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
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed"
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
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum UserStatus {
    verified = "verified",
    pending = "pending"
}
export interface backendInterface {
    addDocumentCard(docCard: DocumentCard): Promise<bigint>;
    addJob(job: Job): Promise<bigint>;
    addProduct(product: Product): Promise<bigint>;
    addSong(song: Song): Promise<bigint>;
    addSongComment(songId: string, userName: string, text: string, parentCommentId: string | null): Promise<{
        __kind__: "ok";
        ok: SongComment;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    deleteContactSubmission(id: bigint): Promise<void>;
    deleteDocumentCard(docCardId: bigint): Promise<void>;
    deleteJob(jobId: bigint): Promise<void>;
    deleteOrder(orderId: bigint): Promise<void>;
    deleteProduct(productId: bigint): Promise<void>;
    deleteSong(songId: bigint): Promise<void>;
    deleteSongComment(commentId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllDocumentCards(): Promise<Array<DocumentCard>>;
    getAllJobs(): Promise<Array<Job>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getAllSongs(): Promise<Array<Song>>;
    getAllUserRegistrations(): Promise<Array<UserRegistrationData>>;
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
    getSongComments(songId: string): Promise<Array<SongComment>>;
    getSongLikes(songId: string): Promise<{
        count: bigint;
        likedByUser: boolean;
    }>;
    getSongsByStyle(style: SongStyle): Promise<Array<Song>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    likeSongComment(commentId: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    loginWithCredentials(adminUserId: string, adminPassword: string): Promise<{
        __kind__: "ok";
        ok: UserLoginProfile;
    } | {
        __kind__: "err";
        err: string;
    }>;
    markContactSubmissionRead(id: bigint): Promise<void>;
    placeOrder(order: Order): Promise<bigint>;
    registerUserPublic(req: UserRegistrationRequest): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeFromCart(productId: bigint): Promise<void>;
    saveAppSettings(settings: AppSettings): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveContactSubmission(sub: ContactSubmission): Promise<bigint>;
    saveSiteSettings(settings: SiteSettings): Promise<void>;
    toggleSongLike(songId: string): Promise<{
        count: bigint;
        liked: boolean;
    }>;
    updateDocumentCard(docCard: DocumentCard): Promise<void>;
    updateJob(job: Job): Promise<void>;
    updateOrderStatus(orderId: bigint, status: OrderStatus, trackingId: string): Promise<void>;
    updateProduct(product: Product): Promise<void>;
    updateSong(song: Song): Promise<void>;
    verifyAndSetCredentials(userId: string, newAdminUserId: string, newAdminPassword: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
