import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  SEED_DOCUMENTS,
  SEED_JOBS,
  SEED_PRODUCTS,
  SEED_SONGS,
} from "../data/seedData";
import type {
  CartItem,
  DocumentCard,
  Job,
  Product,
  SiteSettings,
  Song,
  UserProfile,
} from "../types/appTypes";
import {
  DocumentCategory,
  JobSector,
  ProductCategory,
  SongLanguage,
  SongStyle,
  UserRole,
} from "../types/appTypes";
import type { AppSettings, Order, PromoCode } from "../utils/localData";
import {
  OrderStatus,
  deleteOrderLocal,
  deletePromoCodeLocal,
  getAllOrdersLocal,
  getAllPromoCodesLocal,
  getAppSettingsLocal,
  placeOrderLocal,
  saveAppSettingsLocal,
  savePromoCodeLocal,
  updateOrderStatusLocal,
  validatePromoCodeLocal,
} from "../utils/localData";
import { useActor } from "./useActor";

export {
  DocumentCategory,
  JobSector,
  OrderStatus,
  ProductCategory,
  UserRole,
  SongLanguage,
  SongStyle,
};
export type { Song, SiteSettings, Order, AppSettings, PromoCode };

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return SEED_PRODUCTS;
      try {
        const result = await actor.getAllProducts();
        if (result.length > 0) {
          sessionStorage.setItem("products_seeded", "1");
          return result;
        }
        return sessionStorage.getItem("products_seeded")
          ? result
          : SEED_PRODUCTS;
      } catch (e) {
        console.error("Failed to fetch products:", e);
        return SEED_PRODUCTS;
      }
    },
    enabled: !isFetching,
    placeholderData: SEED_PRODUCTS,
  });
}

export function useGetAllJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["jobs"],
    queryFn: async () => {
      if (!actor) return SEED_JOBS;
      try {
        const result = await actor.getAllJobs();
        if (result.length > 0) {
          sessionStorage.setItem("jobs_seeded", "1");
          return result;
        }
        return sessionStorage.getItem("jobs_seeded") ? result : SEED_JOBS;
      } catch (e) {
        console.error("Failed to fetch jobs:", e);
        return SEED_JOBS;
      }
    },
    enabled: !isFetching,
    placeholderData: SEED_JOBS,
  });
}

export function useGetAllDocuments() {
  const { actor, isFetching } = useActor();
  return useQuery<DocumentCard[]>({
    queryKey: ["documents"],
    queryFn: async () => {
      if (!actor) return SEED_DOCUMENTS;
      try {
        const result = await actor.getAllDocumentCards();
        if (result.length > 0) {
          sessionStorage.setItem("docs_seeded", "1");
          return result;
        }
        return sessionStorage.getItem("docs_seeded") ? result : SEED_DOCUMENTS;
      } catch (e) {
        console.error("Failed to fetch documents:", e);
        return SEED_DOCUMENTS;
      }
    },
    enabled: !isFetching,
    placeholderData: SEED_DOCUMENTS,
  });
}

export function useGetAllSongs() {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["songs"],
    queryFn: async () => {
      if (!actor) return SEED_SONGS;
      try {
        const result = await actor.getAllSongs();
        if (result.length > 0) {
          sessionStorage.setItem("songs_seeded", "1");
          return result;
        }
        return sessionStorage.getItem("songs_seeded") ? result : SEED_SONGS;
      } catch (e) {
        console.error("Failed to fetch songs:", e);
        return SEED_SONGS;
      }
    },
    enabled: !isFetching,
    placeholderData: SEED_SONGS,
  });
}

export function useGetCart() {
  const { actor, isFetching } = useActor();
  return useQuery<CartItem[]>({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCart();
    },
    enabled: !isFetching,
  });
}

export function useAddToCart() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addToCart(productId, quantity);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useRemoveFromCart() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeFromCart(productId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useClearCart() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.clearCart();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        return false;
      }
    },
    enabled: !isFetching,
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getCallerUserProfile();
      } catch {
        return null;
      }
    },
    enabled: !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.addProduct(product);
    },
    onSuccess: () => {
      sessionStorage.setItem("products_seeded", "1");
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.updateProduct(product);
    },
    onSuccess: () => {
      sessionStorage.setItem("products_seeded", "1");
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: bigint) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.deleteProduct(productId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useAddJob() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (job: Job) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.addJob(job);
    },
    onSuccess: () => {
      sessionStorage.setItem("jobs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export function useUpdateJob() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (job: Job) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.updateJob(job);
    },
    onSuccess: () => {
      sessionStorage.setItem("jobs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export function useDeleteJob() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.deleteJob(jobId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });
}

export function useAddDocument() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (doc: DocumentCard) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.addDocumentCard(doc);
    },
    onSuccess: () => {
      sessionStorage.setItem("docs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useUpdateDocument() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (doc: DocumentCard) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.updateDocumentCard(doc);
    },
    onSuccess: () => {
      sessionStorage.setItem("docs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useDeleteDocument() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (docCardId: bigint) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.deleteDocumentCard(docCardId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useAddSong() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (song: Song) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.addSong(song);
    },
    onSuccess: () => {
      sessionStorage.setItem("songs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["songs"] });
    },
  });
}

export function useUpdateSong() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (song: Song) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.updateSong(song);
    },
    onSuccess: () => {
      sessionStorage.setItem("songs_seeded", "1");
      qc.invalidateQueries({ queryKey: ["songs"] });
    },
  });
}

export function useDeleteSong() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (songId: bigint) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.deleteSong(songId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["songs"] }),
  });
}

export function useGetSiteSettings() {
  const { actor, isFetching } = useActor();
  return useQuery<SiteSettings | null>({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getSiteSettings();
      } catch {
        return null;
      }
    },
    enabled: !isFetching,
  });
}

export function useSaveSiteSettings() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (settings: SiteSettings) => {
      if (!actor)
        throw new Error("Backend se connection nahi hai. Page reload karein.");
      return actor.saveSiteSettings(settings);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["siteSettings"] }),
  });
}

// ---- Orders (localStorage-based) ----

export function usePlaceOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (order: Order): Promise<bigint> => {
      return placeOrderLocal(order);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useGetAllOrders() {
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => getAllOrdersLocal(),
    staleTime: 0,
  });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orderId,
      status,
      trackingId,
    }: { orderId: bigint; status: OrderStatus; trackingId: string }) => {
      updateOrderStatusLocal(orderId, status, trackingId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useDeleteOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: bigint) => {
      deleteOrderLocal(orderId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

// ---- App Settings (localStorage-based) ----

export function useGetAppSettings() {
  return useQuery<AppSettings | null>({
    queryKey: ["appSettings"],
    queryFn: async () => getAppSettingsLocal(),
    staleTime: 0,
  });
}

export function useSaveAppSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (settings: AppSettings) => {
      saveAppSettingsLocal(settings);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appSettings"] }),
  });
}

// ---- Promo Codes (localStorage-based) ----

export function useGetAllPromoCodes() {
  return useQuery<PromoCode[]>({
    queryKey: ["promoCodes"],
    queryFn: async () => getAllPromoCodesLocal(),
    staleTime: 0,
  });
}

export function useSavePromoCode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (code: PromoCode) => {
      savePromoCodeLocal(code);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promoCodes"] }),
  });
}

export function useDeletePromoCode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      deletePromoCodeLocal(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promoCodes"] }),
  });
}

export function useValidatePromoCode() {
  return useMutation({
    mutationFn: async ({
      code,
      orderTotal,
    }: { code: string; orderTotal: number }): Promise<PromoCode | null> => {
      return validatePromoCodeLocal(code, orderTotal);
    },
  });
}

// ---- Song Likes & Comments (localStorage-based, keyed by userId) ----

export interface SongComment {
  id: string;
  songId: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
  parentId?: string;
  likes: string[]; // userIds who liked this comment
}

function getSongLikesLocal(songId: string): string[] {
  try {
    const data = localStorage.getItem(`song_likes_${songId}`);
    return data ? (JSON.parse(data) as string[]) : [];
  } catch {
    return [];
  }
}

function setSongLikesLocal(songId: string, userIds: string[]): void {
  try {
    localStorage.setItem(`song_likes_${songId}`, JSON.stringify(userIds));
  } catch {
    /* ignore */
  }
}

function getSongCommentsLocal(songId: string): SongComment[] {
  try {
    const data = localStorage.getItem(`song_comments_${songId}`);
    return data ? (JSON.parse(data) as SongComment[]) : [];
  } catch {
    return [];
  }
}

function setSongCommentsLocal(songId: string, comments: SongComment[]): void {
  try {
    localStorage.setItem(`song_comments_${songId}`, JSON.stringify(comments));
  } catch {
    /* ignore */
  }
}

export function useGetSongLikes(songId: string) {
  return useQuery<string[]>({
    queryKey: ["songLikes", songId],
    queryFn: () => getSongLikesLocal(songId),
    staleTime: 0,
  });
}

export function useToggleSongLike() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      songId,
      userId,
    }: { songId: string; userId: string }) => {
      const likes = getSongLikesLocal(songId);
      const idx = likes.indexOf(userId);
      const updated =
        idx >= 0 ? likes.filter((id) => id !== userId) : [...likes, userId];
      setSongLikesLocal(songId, updated);
      return updated;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["songLikes", vars.songId] });
    },
  });
}

export function useGetSongComments(songId: string) {
  return useQuery<SongComment[]>({
    queryKey: ["songComments", songId],
    queryFn: () => getSongCommentsLocal(songId),
    staleTime: 0,
  });
}

export function useAddSongComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      comment: Omit<SongComment, "id" | "timestamp" | "likes">,
    ) => {
      const comments = getSongCommentsLocal(comment.songId);
      const newComment: SongComment = {
        ...comment,
        id: `c_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        timestamp: Date.now(),
        likes: [],
      };
      setSongCommentsLocal(comment.songId, [...comments, newComment]);
      return newComment;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["songComments", vars.songId] });
    },
  });
}

export function useDeleteSongComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      songId,
      commentId,
    }: { songId: string; commentId: string }) => {
      const comments = getSongCommentsLocal(songId).filter(
        (c) => c.id !== commentId && c.parentId !== commentId,
      );
      setSongCommentsLocal(songId, comments);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["songComments", vars.songId] });
    },
  });
}

export function useLikeSongComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      songId,
      commentId,
      userId,
    }: { songId: string; commentId: string; userId: string }) => {
      const comments = getSongCommentsLocal(songId).map((c) => {
        if (c.id !== commentId) return c;
        const idx = c.likes.indexOf(userId);
        return {
          ...c,
          likes:
            idx >= 0
              ? c.likes.filter((id) => id !== userId)
              : [...c.likes, userId],
        };
      });
      setSongCommentsLocal(songId, comments);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["songComments", vars.songId] });
    },
  });
}
