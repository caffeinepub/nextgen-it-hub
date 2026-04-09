import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { UserRegistrationData, UserSession } from "../types/userTypes";
import {
  clearUserSession,
  getAllUserRegistrationsLocal,
  getUserSession,
  saveUserRegistrationLocal,
  saveUserSession,
  updateUserRegistrationLocal,
} from "../utils/localData";

interface UserAuthContextValue {
  currentUser: UserSession | null;
  isLoggedIn: boolean;
  loginUser: (adminUserId: string, adminPassword: string) => Promise<boolean>;
  logoutUser: () => void;
  registerUser: (
    data: Omit<
      UserRegistrationData,
      "userId" | "status" | "adminUserId" | "adminPassword" | "createdAt"
    >,
  ) => Promise<boolean>;
}

const UserAuthContext = createContext<UserAuthContextValue | null>(null);

export function UserAuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(() =>
    getUserSession(),
  );

  useEffect(() => {
    const session = getUserSession();
    if (session?.isLoggedIn) {
      setCurrentUser(session);
    }
  }, []);

  const loginUser = useCallback(
    async (adminUserId: string, adminPassword: string): Promise<boolean> => {
      try {
        // Check localStorage registrations for matching verified user
        const registrations = getAllUserRegistrationsLocal();
        const user = registrations.find(
          (r) =>
            r.adminUserId === adminUserId &&
            r.adminPassword === adminPassword &&
            r.status === "verified",
        );

        if (user) {
          const session: UserSession = {
            userId: user.userId,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isLoggedIn: true,
            loginTime: Date.now(),
          };
          saveUserSession(session);
          setCurrentUser(session);
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    [],
  );

  const logoutUser = useCallback(() => {
    clearUserSession();
    setCurrentUser(null);
  }, []);

  const registerUser = useCallback(
    async (
      data: Omit<
        UserRegistrationData,
        "userId" | "status" | "adminUserId" | "adminPassword" | "createdAt"
      >,
    ): Promise<boolean> => {
      try {
        const newRegistration: UserRegistrationData = {
          ...data,
          userId: `user_${Date.now()}`,
          status: "pending",
          adminUserId: "",
          adminPassword: "",
          createdAt: Date.now(),
        };
        saveUserRegistrationLocal(newRegistration);
        return true;
      } catch {
        return false;
      }
    },
    [],
  );

  return (
    <UserAuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser?.isLoggedIn,
        loginUser,
        logoutUser,
        registerUser,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth(): UserAuthContextValue {
  const ctx = useContext(UserAuthContext);
  if (!ctx) throw new Error("useUserAuth must be used inside UserAuthProvider");
  return ctx;
}

// Export updateUserRegistrationLocal for admin use
export { updateUserRegistrationLocal };
