/**
 * RJ Anshuman Portfolio - Unified API Client
 * Interfaces directly with the Node.js Express + MongoDB Backend (/api/v1).
 */

import { blogPosts as defaultBlogs, BlogPost } from "@/data/blogs";
import { galleryItems as defaultGallery, GalleryItem } from "@/data/gallery";
import { audioTracks as defaultAudio, AudioTrack } from "@/data/audioTracks";
import { videoItems as defaultVideos, VideoItem } from "@/data/videos";
import { achievementsData as defaultAchievements, Achievement } from "@/data/achievements";
import { workItemsData as defaultWork, WorkItem } from "@/data/work";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, unknown>;
  errors?: string[];
}

export interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
  environment: string;
  database: {
    status: string;
    mode: string;
    name?: string | null;
  };
  media?: {
    storage: string;
  };
  version: string;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: string;
  name: string;
  lastLogin?: string;
}

export type BookingStatus = "pending" | "contacted" | "confirmed" | "declined" | "archived";

export interface BookingItem {
  _id?: string;
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message: string;
  status: BookingStatus | string;
  adminNotes?: string;
  createdAt?: string;
}

export interface BookingCreatePayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message: string;
}

export interface MediaAsset {
  url?: string;
  publicId?: string;
}

export interface BlogRecord extends Omit<BlogPost, "id" | "category" | "coverImage" | "tags" | "date"> {
  id?: string;
  _id?: string;
  category: string;
  date?: string;
  publishedDate?: string;
  createdAt?: string;
  coverImage?: string | MediaAsset;
  imageUrl?: string;
  coverImageUrl?: string;
  tags?: string[];
}

export interface BlogPayload {
  title: string;
  slug?: string;
  excerpt: string;
  content: string | string[];
  category?: string;
  readTime?: string;
  publishedDate?: string;
  coverImageUrl?: string;
  tags?: string[];
  author?: string;
  featured?: boolean;
}

export interface AudioRecord extends Omit<AudioTrack, "id" | "category" | "src" | "durationSeconds"> {
  id?: string;
  _id?: string;
  category: string;
  src?: string;
  audioUrl?: string;
  audioFile?: MediaAsset;
  durationSeconds?: number;
}

export interface AudioPayload {
  title: string;
  category: string;
  duration?: string;
  durationSeconds?: number;
  description: string;
  src?: string;
  audioUrl?: string;
  station?: string;
  badge?: string;
  isSample?: boolean;
}

export interface GalleryRecord extends Omit<GalleryItem, "id" | "image" | "category"> {
  id?: number | string;
  _id?: string;
  category: string;
  image?: string | MediaAsset;
  imageUrl?: string;
}

export interface GalleryPayload {
  title: string;
  category: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  location?: string;
  date?: string;
  featured?: boolean;
}

export interface VideoRecord extends Omit<VideoItem, "id" | "category" | "thumbnail" | "date"> {
  id?: string;
  _id?: string;
  category: string;
  thumbnail?: string | MediaAsset;
  thumbnailUrl?: string;
  date?: string;
}

export interface VideoPayload {
  title: string;
  category: string;
  duration?: string;
  thumbnail?: string;
  thumbnailUrl?: string;
  description?: string;
  videoUrl: string;
  views?: string;
  date?: string;
  location?: string;
  badge?: string;
}

export interface AchievementRecord extends Omit<Achievement, "id" | "category"> {
  id?: string;
  _id?: string;
  category: string;
}

export interface AchievementPayload {
  year?: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  badge?: string;
}

export interface WorkRecord extends Omit<WorkItem, "id" | "category" | "image"> {
  id?: string | number;
  _id?: string;
  category: string;
  image?: string | MediaAsset;
  imageUrl?: string;
}

export interface WorkPayload {
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
  location?: string;
  details: string;
  hasVideo?: boolean;
}

export interface DashboardStats {
  databaseMode?: string;
  counts?: {
    totalBookings?: number;
    pendingBookings?: number;
    confirmedBookings?: number;
    totalBlogs?: number;
    totalAudio?: number;
    totalGallery?: number;
    totalVideos?: number;
  };
  recentBookings?: BookingItem[];
}

// In-memory session token for active tab (restored on refresh via MongoDB-backed HttpOnly cookie)
let inMemoryAccessToken: string | null = null;
let onUnauthorizedHandler: (() => void) | null = null;

export const hasActiveSession = (): boolean => Boolean(inMemoryAccessToken);

export const setUnauthorizedHandler = (handler: (() => void) | null): void => {
  onUnauthorizedHandler = handler;
};

function getClientApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "/api/backend";
  }
  return API_BASE_URL;
}

function notifyDataUpdated(key: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("rj_data_updated", { detail: { key } }));
}

function buildQueryString(params?: Record<string, string | undefined>): string {
  if (!params) return "";
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string" && entry[1].length > 0
  );
  return new URLSearchParams(entries).toString();
}

function serializeBody(payload: unknown): BodyInit {
  return payload instanceof FormData ? payload : JSON.stringify(payload);
}

/**
 * Core Fetch Wrapper for Node.js Express API
 */
async function fetchClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (inMemoryAccessToken) {
    headers["Authorization"] = `Bearer ${inMemoryAccessToken}`;
  }

  try {
    const res = await fetch(`${getClientApiBaseUrl()}${endpoint}`, {
      ...options,
      credentials: "include",
      headers,
    });

    const data = (await res.json().catch(() => ({}))) as Partial<ApiResponse<T>>;

    if (!res.ok) {
      if (
        (res.status === 401 || res.status === 403) &&
        !endpoint.startsWith("/auth/login") &&
        !endpoint.startsWith("/auth/forgot-password") &&
        !endpoint.startsWith("/auth/reset-password") &&
        !endpoint.startsWith("/auth/me")
      ) {
        inMemoryAccessToken = null;
        onUnauthorizedHandler?.();
      }
      return {
        success: false,
        message: data.message || `Request failed with status ${res.status}`,
        errors: data.errors,
      };
    }

    return data as ApiResponse<T>;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to connect to backend server.";
    return {
      success: false,
      message,
    };
  }
}

// ==========================================
// API CLIENT METHODS (MONGODB BACKEND)
// ==========================================
export const api = {
  // System Health
  system: {
    health: async (): Promise<HealthResponse | null> => {
      try {
        const res = await fetch(`${getClientApiBaseUrl()}/health`, {
          credentials: "include",
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return null;
        return (await res.json()) as HealthResponse;
      } catch {
        return null;
      }
    },
  },

  // Authentication
  auth: {
    login: async (credentials: { username: string; password: string }) => {
      const res = await fetchClient<{ admin: AdminUser; accessToken: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      if (res.success && res.data?.accessToken) {
        inMemoryAccessToken = res.data.accessToken;
      }
      return res;
    },

    forgotPassword: async (email: string) => {
      return fetchClient<null>("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
    },

    resetPassword: async (payload: { email: string; otp: string; newPassword: string }) => {
      return fetchClient<null>("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },

    getMe: async () => {
      const res = await fetchClient<{ admin: AdminUser; accessToken?: string }>("/auth/me");
      if (res.success && res.data?.accessToken) {
        inMemoryAccessToken = res.data.accessToken;
      } else if (!res.success) {
        inMemoryAccessToken = null;
      }
      return res;
    },

    logout: async () => {
      const res = await fetchClient("/auth/logout", { method: "POST" });
      inMemoryAccessToken = null;
      return res;
    },
  },

  // Dashboard
  dashboard: {
    getStats: async () => {
      return fetchClient<DashboardStats>("/dashboard/stats");
    },
  },

  // Bookings / Inquiries
  bookings: {
    getAll: async (params?: { status?: string; service?: string }): Promise<ApiResponse<BookingItem[]>> => {
      const query = buildQueryString(params);
      return fetchClient<BookingItem[]>(`/bookings${query ? `?${query}` : ""}`);
    },

    create: async (payload: BookingCreatePayload): Promise<ApiResponse<BookingItem>> => {
      return fetchClient<BookingItem>("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },

    updateStatus: async (id: string, status: string, adminNotes?: string) => {
      return fetchClient<BookingItem>(`/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, adminNotes }),
      });
    },

    delete: async (id: string) => {
      return fetchClient(`/bookings/${id}`, { method: "DELETE" });
    },
  },

  // Blogs
  blogs: {
    getAllPublic: async (params?: { category?: string; search?: string }): Promise<ApiResponse<BlogRecord[]>> => {
      const query = buildQueryString(params);
      const res = await fetchClient<BlogRecord[]>(`/blogs${query ? `?${query}` : ""}`);
      if (res.success && Array.isArray(res.data)) {
        return res;
      }

      let list: BlogRecord[] = [...defaultBlogs];
      if (params?.category && params.category !== "All") {
        list = list.filter((b) => b.category.toLowerCase() === params.category!.toLowerCase());
      }
      if (params?.search) {
        const s = params.search.toLowerCase();
        list = list.filter(
          (b) =>
            b.title.toLowerCase().includes(s) ||
            b.excerpt.toLowerCase().includes(s) ||
            Boolean(b.tags && b.tags.some((t) => t.toLowerCase().includes(s)))
        );
      }
      return { success: true, data: list };
    },

    getBySlug: async (slug: string): Promise<ApiResponse<BlogRecord>> => {
      const res = await fetchClient<BlogRecord>(`/blogs/${slug}`);
      if (res.success && res.data) return res;
      const post = defaultBlogs.find((b) => b.slug === slug);
      if (post) return { success: true, data: post };
      return { success: false, message: res.message || "Blog not found." };
    },

    getAllAdmin: async (): Promise<ApiResponse<BlogRecord[]>> => {
      return fetchClient<BlogRecord[]>("/blogs/admin/all");
    },

    create: async (postData: BlogPayload | FormData): Promise<ApiResponse<BlogRecord>> => {
      const res = await fetchClient<BlogRecord>("/blogs", {
        method: "POST",
        body: serializeBody(postData),
      });
      if (res.success) notifyDataUpdated("blogs");
      return res;
    },

    update: async (id: string, postData: Partial<BlogPayload> | FormData): Promise<ApiResponse<BlogRecord>> => {
      const res = await fetchClient<BlogRecord>(`/blogs/${id}`, {
        method: "PUT",
        body: serializeBody(postData),
      });
      if (res.success) notifyDataUpdated("blogs");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/blogs/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("blogs");
      return res;
    },
  },

  // Audio Tracks
  audio: {
    getAll: async (category?: string): Promise<ApiResponse<AudioRecord[]>> => {
      const query = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<AudioRecord[]>(`/audio${query}`);
      if (res.success && Array.isArray(res.data)) {
        return res;
      }

      let list: AudioRecord[] = [...defaultAudio];
      if (category && category !== "All") {
        list = list.filter((a) => a.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (trackData: AudioPayload | FormData): Promise<ApiResponse<AudioRecord>> => {
      const res = await fetchClient<AudioRecord>("/audio", {
        method: "POST",
        body: serializeBody(trackData),
      });
      if (res.success) notifyDataUpdated("audio");
      return res;
    },

    update: async (id: string, trackData: Partial<AudioPayload> | FormData): Promise<ApiResponse<AudioRecord>> => {
      const res = await fetchClient<AudioRecord>(`/audio/${id}`, {
        method: "PUT",
        body: serializeBody(trackData),
      });
      if (res.success) notifyDataUpdated("audio");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/audio/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("audio");
      return res;
    },
  },

  // Gallery
  gallery: {
    getAll: async (category?: string): Promise<ApiResponse<GalleryRecord[]>> => {
      const query = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<GalleryRecord[]>(`/gallery${query}`);
      if (res.success && Array.isArray(res.data)) {
        return res;
      }

      let list: GalleryRecord[] = [...defaultGallery];
      if (category && category !== "All") {
        list = list.filter((g) => g.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (itemData: GalleryPayload | FormData): Promise<ApiResponse<GalleryRecord>> => {
      const res = await fetchClient<GalleryRecord>("/gallery", {
        method: "POST",
        body: serializeBody(itemData),
      });
      if (res.success) notifyDataUpdated("gallery");
      return res;
    },

    update: async (id: string | number, itemData: Partial<GalleryPayload> | FormData): Promise<ApiResponse<GalleryRecord>> => {
      const res = await fetchClient<GalleryRecord>(`/gallery/${id}`, {
        method: "PUT",
        body: serializeBody(itemData),
      });
      if (res.success) notifyDataUpdated("gallery");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/gallery/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("gallery");
      return res;
    },
  },

  // Videos
  videos: {
    getAll: async (category?: string): Promise<ApiResponse<VideoRecord[]>> => {
      const query = category && category !== "ALL" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<VideoRecord[]>(`/videos${query}`);
      if (res.success && Array.isArray(res.data)) {
        return res;
      }

      let list: VideoRecord[] = [...defaultVideos];
      if (category && category !== "ALL") {
        list = list.filter((v) => v.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (videoData: VideoPayload | FormData): Promise<ApiResponse<VideoRecord>> => {
      const res = await fetchClient<VideoRecord>("/videos", {
        method: "POST",
        body: serializeBody(videoData),
      });
      if (res.success) notifyDataUpdated("videos");
      return res;
    },

    update: async (id: string | number, videoData: Partial<VideoPayload> | FormData): Promise<ApiResponse<VideoRecord>> => {
      const res = await fetchClient<VideoRecord>(`/videos/${id}`, {
        method: "PUT",
        body: serializeBody(videoData),
      });
      if (res.success) notifyDataUpdated("videos");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/videos/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("videos");
      return res;
    },
  },

  // Achievements
  achievements: {
    getAll: async (): Promise<ApiResponse<AchievementRecord[]>> => {
      const res = await fetchClient<AchievementRecord[]>("/achievements");
      if (res.success && Array.isArray(res.data)) {
        return res;
      }
      return { success: true, data: [...defaultAchievements] };
    },

    create: async (achData: AchievementPayload): Promise<ApiResponse<AchievementRecord>> => {
      const res = await fetchClient<AchievementRecord>("/achievements", {
        method: "POST",
        body: JSON.stringify(achData),
      });
      if (res.success) notifyDataUpdated("achievements");
      return res;
    },

    update: async (id: string | number, achData: Partial<AchievementPayload>): Promise<ApiResponse<AchievementRecord>> => {
      const res = await fetchClient<AchievementRecord>(`/achievements/${id}`, {
        method: "PUT",
        body: JSON.stringify(achData),
      });
      if (res.success) notifyDataUpdated("achievements");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/achievements/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("achievements");
      return res;
    },
  },

  // Work / Portfolio
  work: {
    getAll: async (): Promise<ApiResponse<WorkRecord[]>> => {
      const res = await fetchClient<WorkRecord[]>("/work");
      if (res.success && Array.isArray(res.data)) {
        return res;
      }
      return { success: true, data: [...defaultWork] };
    },

    create: async (workData: WorkPayload | FormData): Promise<ApiResponse<WorkRecord>> => {
      const res = await fetchClient<WorkRecord>("/work", {
        method: "POST",
        body: serializeBody(workData),
      });
      if (res.success) notifyDataUpdated("work");
      return res;
    },

    update: async (id: string | number, workData: Partial<WorkPayload> | FormData): Promise<ApiResponse<WorkRecord>> => {
      const res = await fetchClient<WorkRecord>(`/work/${id}`, {
        method: "PUT",
        body: serializeBody(workData),
      });
      if (res.success) notifyDataUpdated("work");
      return res;
    },

    delete: async (id: string | number) => {
      const res = await fetchClient(`/work/${id}`, { method: "DELETE" });
      if (res.success) notifyDataUpdated("work");
      return res;
    },
  },
};
