import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUserAuth } from "../contexts/UserAuthContext";
import type { UserRegistrationData } from "../types/userTypes";
import {
  getAllUserRegistrationsLocal,
  saveUserRegistrationLocal,
  updateUserRegistrationLocal,
} from "../utils/localData";

export { useUserAuth };

/**
 * Hook to register a new user (stores in localStorage; admin must verify later)
 */
export function useRegister() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      data: Omit<
        UserRegistrationData,
        "userId" | "status" | "adminUserId" | "adminPassword" | "createdAt"
      >,
    ): Promise<boolean> => {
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
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["userRegistrations"] }),
  });
}

/**
 * Hook to login with admin-provided credentials
 */
export function useLogin() {
  return useMutation({
    mutationFn: async ({
      adminUserId,
      adminPassword,
    }: {
      adminUserId: string;
      adminPassword: string;
    }): Promise<{ success: boolean; name?: string }> => {
      const registrations = getAllUserRegistrationsLocal();
      const user = registrations.find(
        (r) =>
          r.adminUserId === adminUserId &&
          r.adminPassword === adminPassword &&
          r.status === "verified",
      );
      if (user) {
        return { success: true, name: user.name };
      }
      return { success: false };
    },
  });
}

/**
 * Admin hook — get all user registrations
 */
export function useUserRegistrations() {
  return useQuery<UserRegistrationData[]>({
    queryKey: ["userRegistrations"],
    queryFn: async () => getAllUserRegistrationsLocal(),
    staleTime: 0,
  });
}

/**
 * Admin hook — verify a user and set their credentials
 */
export function useVerifyUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      adminUserId,
      adminPassword,
    }: {
      userId: string;
      adminUserId: string;
      adminPassword: string;
    }) => {
      updateUserRegistrationLocal(userId, {
        status: "verified",
        adminUserId,
        adminPassword,
      });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["userRegistrations"] }),
  });
}
