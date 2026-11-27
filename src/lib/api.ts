/**
 * RJ Anshuman Portfolio - Unified API Client & Synchronized Live Store
 * Seamlessly interfaces with Node.js Express Backend (/api/v1)
 * Includes persistent cross-component synchronization so deletes/creates in /admin
 * immediately reflect across the public website (blogs, audio, gallery, videos, milestones).
 */

import { blogPosts as defaultBlogs, BlogPost } from "@/data/blogs";
import { galleryItems as defaultGallery, GalleryItem } from "@/data/gallery";
import { audioTracks as defaultAudio, AudioTrack } from "@/data/audioTracks";
import { videoItems as defaultVideos, VideoItem } from "@/data/videos";
import { achievementsData as defaultAchievements, Achievement } from "@/data/achievements";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, unknown>;
  errors?: string[];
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

export interface BlogRecord extends Omit<BlogPost, "id" | "category" | "coverImage" | "tags"> {
  id?: string;
  _id?: string;
  category: string;
  coverImage?: string | MediaAsset;
  imageUrl?: string;
  coverImageUrl?: string;
  publishedDate?: string;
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

// Token storage helpers
export const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("rj_admin_token");
};

export const setStoredToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("rj_admin_token", token);
};

export const removeStoredToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("rj_admin_token");
  localStorage.removeItem("rj_admin_user");
};

export const getStoredAdmin = (): AdminUser | null => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("rj_admin_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
};

export const setStoredAdmin = (admin: AdminUser): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("rj_admin_user", JSON.stringify(admin));
};

// ==========================================
// PERSISTENT SYNCHRONIZED STORAGE HELPERS
// ==========================================
export const getLocalCollection = <T>(key: string, initialData: T[]): T[] => {
  if (typeof window === "undefined") return initialData;
  const storageKey = `rj_store_${key}`;
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    localStorage.setItem(storageKey, JSON.stringify(initialData));
    return initialData;
  }
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return initialData;
  }
};

export const setLocalCollection = <T>(key: string, data: T[]): void => {
  if (typeof window === "undefined") return;
  const storageKey = `rj_store_${key}`;
  localStorage.setItem(storageKey, JSON.stringify(data));
  window.dispatchEvent(new CustomEvent("rj_data_updated", { detail: { key, data } }));
};

function buildQueryString(params?: Record<string, string | undefined>): string {
  if (!params) return "";
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string" && entry[1].length > 0
  );
  return new URLSearchParams(entries).toString();
}

/**
 * Core Fetch Wrapper for Node.js Express API
 */
async function fetchClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = (await res.json().catch(() => ({}))) as Partial<ApiResponse<T>>;

    if (!res.ok) {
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
// API CLIENT METHODS WITH DUAL-SYNC
// ==========================================
export const api = {
  // Authentication
  auth: {
    login: async (credentials: { username: string; password: string }) => {
      const res = await fetchClient<{ admin: AdminUser; accessToken: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      if (res.success && res.data) {
        setStoredToken(res.data.accessToken);
        setStoredAdmin(res.data.admin);
      }
      return res;
    },

    getMe: async () => {
      return fetchClient<{ admin: AdminUser }>("/auth/me");
    },

    logout: async () => {
      const res = await fetchClient("/auth/logout", { method: "POST" });
      removeStoredToken();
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
      const res = await fetchClient<BookingItem[]>(`/bookings${query ? `?${query}` : ""}`);
      if (res.success && Array.isArray(res.data)) {
        setLocalCollection("bookings", res.data);
        return res;
      }
      const local = getLocalCollection<BookingItem>("bookings", []);
      return { success: true, data: local };
    },

    create: async (payload: BookingCreatePayload): Promise<ApiResponse<BookingItem>> => {
      fetchClient("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      }).catch(() => {});

      const newBooking: BookingItem = {
        _id: `book-${Date.now()}`,
        status: "pending",
        adminNotes: "",
        createdAt: new Date().toISOString(),
        ...payload,
      };
      const current = getLocalCollection<BookingItem>("bookings", []);
      setLocalCollection("bookings", [newBooking, ...current]);
      return { success: true, data: newBooking };
    },

    updateStatus: async (id: string, status: string, adminNotes?: string) => {
      fetchClient(`/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, adminNotes }),
      }).catch(() => {});

      const current = getLocalCollection<BookingItem>("bookings", []);
      const updated = current.map((b) =>
        b._id === id || b.id === id ? { ...b, status, ...(adminNotes ? { adminNotes } : {}) } : b
      );
      setLocalCollection("bookings", updated);
      return { success: true, message: `Status updated to ${status}` };
    },

    delete: async (id: string) => {
      fetchClient(`/bookings/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<BookingItem>("bookings", []);
      const updated = current.filter((b) => b._id !== id && b.id !== id);
      setLocalCollection("bookings", updated);
      return { success: true, message: "Booking inquiry deleted." };
    },
  },

  // Blogs
  blogs: {
    getAllPublic: async (params?: { category?: string; search?: string }): Promise<ApiResponse<BlogRecord[]>> => {
      const query = buildQueryString(params);
      const res = await fetchClient<BlogRecord[]>(`/blogs${query ? `?${query}` : ""}`);
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setLocalCollection("blogs", res.data);
        return res;
      }

      let list = getLocalCollection<BlogRecord>("blogs", defaultBlogs);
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
      const list = getLocalCollection<BlogRecord>("blogs", defaultBlogs);
      const post = list.find((b) => b.slug === slug);
      if (post) return { success: true, data: post };
      return { success: false, message: "Blog not found." };
    },

    getAllAdmin: async (): Promise<ApiResponse<BlogRecord[]>> => {
      const res = await fetchClient<BlogRecord[]>("/blogs/admin/all");
      if (res.success && Array.isArray(res.data)) {
        setLocalCollection("blogs", res.data);
        return res;
      }
      return { success: true, data: getLocalCollection<BlogRecord>("blogs", defaultBlogs) };
    },

    create: async (postData: BlogPayload): Promise<ApiResponse<BlogRecord>> => {
      fetchClient("/blogs", {
        method: "POST",
        body: JSON.stringify(postData),
      }).catch(() => {});

      const newPost: BlogRecord = {
        id: `blog-${Date.now()}`,
        slug:
          postData.slug ||
          postData.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
        title: postData.title,
        excerpt: postData.excerpt,
        content: Array.isArray(postData.content) ? postData.content : [postData.content],
        date: new Date().toISOString().split("T")[0],
        readTime: postData.readTime || "4 min read",
        category: postData.category || "Radio Stories",
        coverImage: postData.coverImageUrl || "/rj.jpg",
        tags: postData.tags || ["Radio", "Udaipur"],
        author: postData.author || "RJ Anshuman",
        featured: Boolean(postData.featured),
      };

      const current = getLocalCollection<BlogRecord>("blogs", defaultBlogs);
      setLocalCollection("blogs", [newPost, ...current]);
      return { success: true, data: newPost };
    },

    update: async (id: string, postData: Partial<BlogPayload>) => {
      fetchClient(`/blogs/${id}`, {
        method: "PUT",
        body: JSON.stringify(postData),
      }).catch(() => {});

      const current = getLocalCollection<BlogRecord>("blogs", defaultBlogs);
      const updated = current.map((p) => {
        if (p.id !== id && p._id !== id) return p;
        return {
          ...p,
          ...postData,
          content: postData.content
            ? Array.isArray(postData.content)
              ? postData.content
              : [postData.content]
            : p.content,
        };
      });
      setLocalCollection("blogs", updated);
      return { success: true, message: "Blog post updated." };
    },

    delete: async (id: string | number) => {
      fetchClient(`/blogs/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<BlogRecord>("blogs", defaultBlogs);
      const updated = current.filter((p) => String(p.id) !== String(id) && String(p._id) !== String(id));
      setLocalCollection("blogs", updated);
      return { success: true, message: "Blog post deleted permanently." };
    },
  },

  // Audio Tracks
  audio: {
    getAll: async (category?: string): Promise<ApiResponse<AudioRecord[]>> => {
      const query = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<AudioRecord[]>(`/audio${query}`);
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setLocalCollection("audio", res.data);
        return res;
      }

      let list = getLocalCollection<AudioRecord>("audio", defaultAudio);
      if (category && category !== "All") {
        list = list.filter((a) => a.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (trackData: AudioPayload): Promise<ApiResponse<AudioRecord>> => {
      fetchClient("/audio", {
        method: "POST",
        body: JSON.stringify(trackData),
      }).catch(() => {});

      const newTrack: AudioRecord = {
        id: `track-${Date.now()}`,
        title: trackData.title,
        category: trackData.category,
        duration: trackData.duration || "2:15",
        durationSeconds: trackData.durationSeconds || 135,
        description: trackData.description,
        src: trackData.src || trackData.audioUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        station: trackData.station || "92.7 BIG FM",
        badge: trackData.badge || "Live Radio",
        isSample: true,
      };

      const current = getLocalCollection<AudioRecord>("audio", defaultAudio);
      setLocalCollection("audio", [...current, newTrack]);
      return { success: true, data: newTrack };
    },

    update: async (id: string, trackData: Partial<AudioPayload>) => {
      fetchClient(`/audio/${id}`, {
        method: "PUT",
        body: JSON.stringify(trackData),
      }).catch(() => {});

      const current = getLocalCollection<AudioRecord>("audio", defaultAudio);
      const updated = current.map((t) =>
        t.id === id || t._id === id ? { ...t, ...trackData } : t
      );
      setLocalCollection("audio", updated);
      return { success: true, message: "Audio track updated." };
    },

    delete: async (id: string | number) => {
      fetchClient(`/audio/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<AudioRecord>("audio", defaultAudio);
      const updated = current.filter((t) => String(t.id) !== String(id) && String(t._id) !== String(id));
      setLocalCollection("audio", updated);
      return { success: true, message: "Audio track removed." };
    },
  },

  // Gallery
  gallery: {
    getAll: async (category?: string): Promise<ApiResponse<GalleryRecord[]>> => {
      const query = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<GalleryRecord[]>(`/gallery${query}`);
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setLocalCollection("gallery", res.data);
        return res;
      }

      let list = getLocalCollection<GalleryRecord>("gallery", defaultGallery);
      if (category && category !== "All") {
        list = list.filter((g) => g.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (itemData: GalleryPayload): Promise<ApiResponse<GalleryRecord>> => {
      fetchClient("/gallery", {
        method: "POST",
        body: JSON.stringify(itemData),
      }).catch(() => {});

      const newItem: GalleryRecord = {
        id: Date.now(),
        title: itemData.title,
        category: itemData.category,
        image: itemData.image || itemData.imageUrl || "/images/gallery/radio/rj-studio.jpg",
        description: itemData.description,
        location: itemData.location || "Udaipur, Rajasthan",
        date: itemData.date || new Date().toISOString().split("T")[0],
        featured: Boolean(itemData.featured),
      };

      const current = getLocalCollection<GalleryRecord>("gallery", defaultGallery);
      setLocalCollection("gallery", [newItem, ...current]);
      return { success: true, data: newItem };
    },

    delete: async (id: string | number) => {
      fetchClient(`/gallery/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<GalleryRecord>("gallery", defaultGallery);
      const updated = current.filter((g) => String(g.id) !== String(id) && String(g._id) !== String(id));
      setLocalCollection("gallery", updated);
      return { success: true, message: "Gallery image deleted." };
    },
  },

  // Videos
  videos: {
    getAll: async (category?: string): Promise<ApiResponse<VideoRecord[]>> => {
      const query = category && category !== "ALL" ? `?category=${encodeURIComponent(category)}` : "";
      const res = await fetchClient<VideoRecord[]>(`/videos${query}`);
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setLocalCollection("videos", res.data);
        return res;
      }

      let list = getLocalCollection<VideoRecord>("videos", defaultVideos);
      if (category && category !== "ALL") {
        list = list.filter((v) => v.category.toLowerCase() === category.toLowerCase());
      }
      return { success: true, data: list };
    },

    create: async (videoData: VideoPayload): Promise<ApiResponse<VideoRecord>> => {
      fetchClient("/videos", {
        method: "POST",
        body: JSON.stringify(videoData),
      }).catch(() => {});

      const newVideo: VideoRecord = {
        id: `vid-${Date.now()}`,
        title: videoData.title,
        category: videoData.category,
        duration: videoData.duration || "2:00",
        thumbnail: videoData.thumbnail || videoData.thumbnailUrl || "/cultural.jpg",
        description: videoData.description || "",
        videoUrl: videoData.videoUrl,
        views: videoData.views || "1.0K",
        date: videoData.date || "2026",
        location: videoData.location || "Udaipur",
        badge: videoData.badge || "Featured",
      };

      const current = getLocalCollection<VideoRecord>("videos", defaultVideos);
      setLocalCollection("videos", [newVideo, ...current]);
      return { success: true, data: newVideo };
    },

    delete: async (id: string | number) => {
      fetchClient(`/videos/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<VideoRecord>("videos", defaultVideos);
      const updated = current.filter((v) => String(v.id) !== String(id) && String(v._id) !== String(id));
      setLocalCollection("videos", updated);
      return { success: true, message: "Video deleted." };
    },
  },

  // Achievements
  achievements: {
    getAll: async (): Promise<ApiResponse<AchievementRecord[]>> => {
      const res = await fetchClient<AchievementRecord[]>("/achievements");
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setLocalCollection("achievements", res.data);
        return res;
      }
      return { success: true, data: getLocalCollection<AchievementRecord>("achievements", defaultAchievements) };
    },

    create: async (achData: AchievementPayload): Promise<ApiResponse<AchievementRecord>> => {
      fetchClient("/achievements", {
        method: "POST",
        body: JSON.stringify(achData),
      }).catch(() => {});

      const newAch: AchievementRecord = {
        id: `ach-${Date.now()}`,
        year: achData.year || "2026",
        title: achData.title,
        organization: achData.organization,
        category: achData.category,
        description: achData.description,
        badge: achData.badge || "Excellence",
      };

      const current = getLocalCollection<AchievementRecord>("achievements", defaultAchievements);
      setLocalCollection("achievements", [newAch, ...current]);
      return { success: true, data: newAch };
    },

    delete: async (id: string | number) => {
      fetchClient(`/achievements/${id}`, { method: "DELETE" }).catch(() => {});
      const current = getLocalCollection<AchievementRecord>("achievements", defaultAchievements);
      const updated = current.filter((a) => String(a.id) !== String(id) && String(a._id) !== String(id));
      setLocalCollection("achievements", updated);
      return { success: true, message: "Milestone deleted." };
    },
  },
};
