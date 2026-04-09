import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type {
  BillPaymentPromo,
  UserWallet,
  WalletTransaction,
} from "../types/userTypes";
import {
  getBillHubPromos,
  getUserWallet,
  saveUserWallet,
} from "../utils/localData";
import { useUserAuth } from "./UserAuthContext";

interface WalletContextValue {
  wallet: UserWallet | null;
  isLoading: boolean;
  addMoney: (amount: number) => void;
  deductMoney: (
    amount: number,
    description: string,
    billType?: string,
    provider?: string,
    promoCode?: string,
  ) => { success: boolean; cashback: number; newBalance: number };
  applyPromoCode: (code: string, amount: number) => BillPaymentPromo | null;
  refreshWallet: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

function createEmptyWallet(userId: string): UserWallet {
  return {
    userId,
    balance: 0,
    transactions: [],
    createdAt: Date.now(),
    lastUpdated: Date.now(),
  };
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useUserAuth();
  const [wallet, setWallet] = useState<UserWallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadWallet = useCallback((userId: string) => {
    setIsLoading(true);
    const stored = getUserWallet(userId);
    setWallet(stored ?? createEmptyWallet(userId));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (currentUser?.isLoggedIn && currentUser.userId) {
      loadWallet(currentUser.userId);
    } else {
      setWallet(null);
    }
  }, [currentUser, loadWallet]);

  const refreshWallet = useCallback(() => {
    if (currentUser?.userId) loadWallet(currentUser.userId);
  }, [currentUser, loadWallet]);

  const addMoney = useCallback(
    (amount: number) => {
      if (!currentUser?.userId) return;
      setWallet((prev) => {
        const base = prev ?? createEmptyWallet(currentUser.userId);
        const tx: WalletTransaction = {
          id: `tx_${Date.now()}`,
          type: "credit",
          amount,
          description: "Money added via UPI (Demo)",
          timestamp: Date.now(),
          status: "success",
          reference: `REF${Date.now()}`,
        };
        const updated: UserWallet = {
          ...base,
          balance: base.balance + amount,
          transactions: [tx, ...base.transactions],
          lastUpdated: Date.now(),
        };
        saveUserWallet(currentUser.userId, updated);
        return updated;
      });
    },
    [currentUser],
  );

  const applyPromoCode = useCallback(
    (code: string, amount: number): BillPaymentPromo | null => {
      const promos = getBillHubPromos();
      const promo = promos.find(
        (p) =>
          p.code.toUpperCase() === code.toUpperCase() &&
          p.isActive &&
          amount >= p.minAmount &&
          (p.maxUses === 0 || p.usedCount < p.maxUses),
      );
      if (!promo) return null;
      // Check expiry
      if (promo.expiryDate && new Date(promo.expiryDate) < new Date())
        return null;
      return promo;
    },
    [],
  );

  const deductMoney = useCallback(
    (
      amount: number,
      description: string,
      billType?: string,
      provider?: string,
      promoCode?: string,
    ): { success: boolean; cashback: number; newBalance: number } => {
      if (!currentUser?.userId || !wallet) {
        return { success: false, cashback: 0, newBalance: 0 };
      }

      let cashback = 0;
      if (promoCode) {
        const promo = applyPromoCode(promoCode, amount);
        if (promo) {
          cashback =
            promo.type === "percentage"
              ? Math.min((amount * promo.value) / 100, 50)
              : promo.value;
        }
      }

      const finalAmount = Math.max(0, amount - cashback);
      if (wallet.balance < finalAmount) {
        return { success: false, cashback: 0, newBalance: wallet.balance };
      }

      const txns: WalletTransaction[] = [];
      const debitTx: WalletTransaction = {
        id: `tx_${Date.now()}`,
        type: "debit",
        amount: finalAmount,
        description,
        promoCode,
        cashback: cashback > 0 ? cashback : undefined,
        timestamp: Date.now(),
        status: "success",
        billType,
        provider,
        reference: `S${Date.now()}`,
      };
      txns.push(debitTx);

      const newBalance = wallet.balance - finalAmount;

      const updated: UserWallet = {
        ...wallet,
        balance: newBalance,
        transactions: [...txns, ...wallet.transactions],
        lastUpdated: Date.now(),
      };
      setWallet(updated);
      saveUserWallet(currentUser.userId, updated);

      return { success: true, cashback, newBalance };
    },
    [currentUser, wallet, applyPromoCode],
  );

  return (
    <WalletContext.Provider
      value={{
        wallet,
        isLoading,
        addMoney,
        deductMoney,
        applyPromoCode,
        refreshWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet(): WalletContextValue {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used inside WalletProvider");
  return ctx;
}
