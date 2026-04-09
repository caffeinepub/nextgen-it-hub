// User Auth & Bill Payment Hub types (localStorage-backed)

export interface UserRegistrationData {
  userId: string;
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  careOf: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  country: string;
  status: "pending" | "verified";
  adminUserId: string;
  adminPassword: string;
  createdAt: number;
}

export interface UserLoginProfile {
  userId: string;
  name: string;
  email: string;
  phone: string;
  status: "pending" | "verified";
}

export interface UserSession {
  userId: string;
  name: string;
  email: string;
  phone: string;
  isLoggedIn: boolean;
  loginTime: number;
}

export interface WalletTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  promoCode?: string;
  cashback?: number;
  timestamp: number;
  status: "success" | "pending" | "failed";
  billType?: string;
  provider?: string;
  reference?: string;
}

export interface UserWallet {
  userId: string;
  balance: number;
  transactions: WalletTransaction[];
  createdAt: number;
  lastUpdated: number;
}

export interface BillPaymentPromo {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minAmount: number;
  maxUses: number;
  usedCount: number;
  expiryDate: string;
  isActive: boolean;
}

export interface RechargePlan {
  id: string;
  amount: number;
  validity: string;
  data: string;
  talktime: string;
  description: string;
  category: "popular" | "topup" | "fulltt" | "data";
}

export interface RechargeProvider {
  id: string;
  name: string;
  logo: string;
  plans: RechargePlan[];
}

export interface DTHProvider {
  id: string;
  name: string;
  logo: string;
  description: string;
}

export interface ServiceProviderCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}
