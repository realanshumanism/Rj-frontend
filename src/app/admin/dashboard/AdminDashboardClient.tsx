"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Music,
  FileText,
  Image as ImageIcon,
  Video,
  Plus,
  Trash2,
  Edit,
  Eye,
  ArrowLeft,
  CheckCircle,
  LogOut,
  Calendar,
  Layers,
  Award,
  Briefcase,
  Search,
  X,
  ExternalLink,
  Server,
  Phone,
  Mail,
} from "lucide-react";

import {
  AchievementRecord,
  AdminUser,
  api,
  AudioRecord,
  BlogRecord,
  BookingItem,
  GalleryRecord,
  hasActiveSession,
  setUnauthorizedHandler,
  VideoRecord,
  WorkRecord,
} from "@/lib/api";

import { audioTracks as initialAudio } from "@/data/audioTracks";
import { blogPosts as initialBlogs } from "@/data/blogs";
import { galleryItems as initialGallery } from "@/data/gallery";
import { videoItems as initialVideos } from "@/data/videos";
import { achievementsData as initialAchievements } from "@/data/achievements";
import { workItemsData as initialWork } from "@/data/work";
import AdminImagePicker from "@/components/AdminImagePicker";

type AdminTab =
  | "overview"
  | "bookings"
  | "blogs"
  | "audio"
  | "gallery"
  | "videos"
  | "achievements"
  | "work";

export default function AdminDashboardClient({
  initialAdmin,
}: {
  initialAdmin: AdminUser;
}) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(initialAdmin);

  // Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Resource State
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [blogList, setBlogList] = useState<BlogRecord[]>(initialBlogs);
  const [audioList, setAudioList] = useState<AudioRecord[]>(initialAudio);
  const [galleryList, setGalleryList] = useState<GalleryRecord[]>(initialGallery);
  const [videoList, setVideoList] = useState<VideoRecord[]>(initialVideos);
  const [achievements, setAchievements] = useState<AchievementRecord[]>(initialAchievements);
  const [workList, setWorkList] = useState<WorkRecord[]>(initialWork);

  // Server Connection Status
  const [backendMode, setBackendMode] = useState<string>("Checking MongoDB connection...");
  const [isBackendOnline, setIsBackendOnline] = useState<boolean>(false);

  // Notification Toast
  const [notification, setNotification] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null);

  // Modals & Drawers
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);
  const [showBlogModal, setShowBlogModal] = useState<boolean>(false);
  const [editingBlog, setEditingBlog] = useState<BlogRecord | null>(null);
  const [blogImageFile, setBlogImageFile] = useState<File | null>(null);
  const [blogImageUrl, setBlogImageUrl] = useState<string>("");
  const [showAudioModal, setShowAudioModal] = useState<boolean>(false);
  const [editingAudio, setEditingAudio] = useState<AudioRecord | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrlInput, setAudioUrlInput] = useState<string>("");
  const [showGalleryModal, setShowGalleryModal] = useState<boolean>(false);
  const [editingGallery, setEditingGallery] = useState<GalleryRecord | null>(null);
  const [galleryImageFile, setGalleryImageFile] = useState<File | null>(null);
  const [galleryImageUrl, setGalleryImageUrl] = useState<string>("");
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);
  const [editingVideo, setEditingVideo] = useState<VideoRecord | null>(null);
  const [videoThumbFile, setVideoThumbFile] = useState<File | null>(null);
  const [videoThumbUrl, setVideoThumbUrl] = useState<string>("");
  const [showAchievementModal, setShowAchievementModal] = useState<boolean>(false);
  const [editingAchievement, setEditingAchievement] = useState<AchievementRecord | null>(null);
  const [showWorkModal, setShowWorkModal] = useState<boolean>(false);
  const [editingWork, setEditingWork] = useState<WorkRecord | null>(null);
  const [workImageFile, setWorkImageFile] = useState<File | null>(null);
  const [workImageUrl, setWorkImageUrl] = useState<string>("");

  // Filter States
  const [bookingFilter, setBookingFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const showNotice = (msg: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const extractAssetUrl = (asset: unknown, fallback: string, urlProp?: string): string => {
    if (typeof asset === "string" && asset.trim()) return asset;
    if (
      asset &&
      typeof asset === "object" &&
      "url" in asset &&
      typeof (asset as { url?: string }).url === "string" &&
      (asset as { url: string }).url.trim()
    ) {
      return (asset as { url: string }).url;
    }
    if (typeof urlProp === "string" && urlProp.trim()) return urlProp;
    return fallback;
  };

  const buildMultipartPayload = (
    fields: Record<string, string | boolean | undefined>,
    fileField: string,
    file: File
  ): FormData => {
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined) {
        formData.append(key, typeof value === "boolean" ? String(value) : value);
      }
    });
    formData.append(fileField, file);
    return formData;
  };

  const openBlogModal = (post: BlogRecord | null = null) => {
    setEditingBlog(post);
    setBlogImageFile(null);
    setBlogImageUrl(extractAssetUrl(post?.coverImage, "/rj.jpg", post?.coverImageUrl || post?.imageUrl));
    setShowBlogModal(true);
  };

  const openAudioModal = (track: AudioRecord | null = null) => {
    setEditingAudio(track);
    setAudioFile(null);
    setAudioUrlInput(track?.audioFile?.url || track?.audioUrl || track?.src || "");
    setShowAudioModal(true);
  };

  const openGalleryModal = (item: GalleryRecord | null = null) => {
    setEditingGallery(item);
    setGalleryImageFile(null);
    setGalleryImageUrl(
      item ? extractAssetUrl(item.image, "/images/gallery/radio/rj-studio.jpg", item.imageUrl) : ""
    );
    setShowGalleryModal(true);
  };

  const openVideoModal = (video: VideoRecord | null = null) => {
    setEditingVideo(video);
    setVideoThumbFile(null);
    setVideoThumbUrl(
      video ? extractAssetUrl(video.thumbnail, "/cultural.jpg", video.thumbnailUrl) : ""
    );
    setShowVideoModal(true);
  };

  const openAchievementModal = (ach: AchievementRecord | null = null) => {
    setEditingAchievement(ach);
    setShowAchievementModal(true);
  };

  const openWorkModal = (work: WorkRecord | null = null) => {
    setEditingWork(work);
    setWorkImageFile(null);
    setWorkImageUrl(extractAssetUrl(work?.image, "/images/gallery/radio/rj-studio.jpg", work?.imageUrl));
    setShowWorkModal(true);
  };

  const loadAdminCollections = useCallback(async () => {
    const [statsRes, bRes, blRes, aRes, gRes, vRes, acRes, wRes] = await Promise.all([
      api.dashboard.getStats(),
      api.bookings.getAll(),
      api.blogs.getAllAdmin(),
      api.audio.getAll(),
      api.gallery.getAll(),
      api.videos.getAll(),
      api.achievements.getAll(),
      api.work.getAll(),
    ]);

    if (statsRes.success && statsRes.data) {
      setIsBackendOnline(true);
      setBackendMode(statsRes.data.databaseMode || "MongoDB Connected");
    }
    if (bRes?.success && bRes.data) setBookings(bRes.data);
    if (blRes?.success && blRes.data) setBlogList(blRes.data);
    if (aRes?.success && aRes.data) setAudioList(aRes.data);
    if (gRes?.success && gRes.data) setGalleryList(gRes.data);
    if (vRes?.success && vRes.data) setVideoList(vRes.data);
    if (acRes?.success && acRes.data) setAchievements(acRes.data);
    if (wRes?.success && wRes.data) setWorkList(wRes.data);
  }, []);

  // 1. Verify active MongoDB admin session & load collections
  useEffect(() => {
    setUnauthorizedHandler(() => {
      router.replace("/admin");
    });

    const initializeDashboard = async () => {
      try {
        const [health, meRes] = await Promise.all([
          api.system.health(),
          api.auth.getMe(),
        ]);

        if (health?.database?.status === "connected") {
          setIsBackendOnline(true);
          setBackendMode(`MongoDB (${health.database.name || "Connected"})`);
        } else {
          setIsBackendOnline(false);
          setBackendMode("MongoDB / Backend Disconnected");
        }

        if (
          meRes.success &&
          meRes.data?.admin &&
          ["superadmin", "editor"].includes(meRes.data.admin.role)
        ) {
          setCurrentUser(meRes.data.admin);
          await loadAdminCollections();
        } else {
          router.replace("/admin");
        }
      } catch {
        setIsBackendOnline(false);
        setBackendMode("Backend Offline");
        router.replace("/admin");
      }
    };

    void initializeDashboard();

    const handleExternalUpdate = () => {
      if (hasActiveSession()) {
        void loadAdminCollections();
      }
    };
    window.addEventListener("rj_data_updated", handleExternalUpdate);
    return () => {
      setUnauthorizedHandler(null);
      window.removeEventListener("rj_data_updated", handleExternalUpdate);
    };
  }, [loadAdminCollections, router]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await api.auth.logout();
    } catch {
      // Ignore network errors during logout
    } finally {
      setCurrentUser(null);
      router.replace("/admin");
    }
  };

  // Handle Booking Status Change
  const handleUpdateBookingStatus = async (id: string, newStatus: string) => {
    try {
      const res = await api.bookings.updateStatus(id, newStatus);
      if (!res.success) {
        showNotice(res.message || "Failed to update status in MongoDB.", "error");
        return;
      }
      setBookings((prev) =>
        prev.map((b) => (b._id === id || b.id === id ? { ...b, status: newStatus } : b))
      );
      if (selectedBooking && (selectedBooking._id === id || selectedBooking.id === id)) {
        setSelectedBooking((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
      showNotice(`Booking status updated to "${newStatus}"`);
    } catch {
      showNotice("Failed to update status on server.", "error");
    }
  };

  // Handle Delete Booking
  const handleDeleteBooking = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this booking inquiry?")) return;
    try {
      const res = await api.bookings.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete booking.", "error");
        return;
      }
      setBookings((prev) => prev.filter((b) => b._id !== id && b.id !== id));
      if (selectedBooking && (selectedBooking._id === id || selectedBooking.id === id)) {
        setSelectedBooking(null);
      }
      showNotice("Booking inquiry deleted.");
    } catch {
      showNotice("Failed to delete booking.", "error");
    }
  };

  // Handle Delete Blog
  const handleDeleteBlog = async (id: string | number, title: string) => {
    if (!confirm(`Permanently delete blog "${title}"? This will remove it from MongoDB.`)) return;
    try {
      const res = await api.blogs.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete blog.", "error");
        return;
      }
      setBlogList((prev) => prev.filter((p) => String(p.id) !== String(id) && String(p._id) !== String(id)));
      showNotice(`Deleted post "${title}" from database.`);
    } catch {
      showNotice("Failed to delete blog.", "error");
    }
  };

  // Handle Delete Audio
  const handleDeleteAudio = async (id: string | number, title: string) => {
    if (!confirm(`Permanently remove track "${title}" from MongoDB?`)) return;
    try {
      const res = await api.audio.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete audio track.", "error");
        return;
      }
      setAudioList((prev) => prev.filter((t) => String(t.id) !== String(id) && String(t._id) !== String(id)));
      showNotice(`Removed track "${title}" from database.`);
    } catch {
      showNotice("Failed to delete audio track.", "error");
    }
  };

  // Handle Delete Gallery
  const handleDeleteGallery = async (id: string | number, title: string) => {
    if (!confirm(`Permanently delete photo "${title}" from MongoDB?`)) return;
    try {
      const res = await api.gallery.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete gallery photo.", "error");
        return;
      }
      setGalleryList((prev) => prev.filter((g) => String(g.id) !== String(id) && String(g._id) !== String(id)));
      showNotice(`Removed photo "${title}" from database.`);
    } catch {
      showNotice("Failed to delete gallery photo.", "error");
    }
  };

  // Handle Delete Video
  const handleDeleteVideo = async (id: string | number, title: string) => {
    if (!confirm(`Permanently remove video "${title}" from MongoDB?`)) return;
    try {
      const res = await api.videos.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete video.", "error");
        return;
      }
      setVideoList((prev) => prev.filter((v) => String(v.id) !== String(id) && String(v._id) !== String(id)));
      showNotice(`Removed video "${title}" from database.`);
    } catch {
      showNotice("Failed to delete video.", "error");
    }
  };

  // Handle Delete Achievement
  const handleDeleteAchievement = async (id: string | number, title: string) => {
    if (!confirm(`Permanently remove milestone "${title}" from MongoDB?`)) return;
    try {
      const res = await api.achievements.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete milestone.", "error");
        return;
      }
      setAchievements((prev) => prev.filter((a) => String(a.id) !== String(id) && String(a._id) !== String(id)));
      showNotice(`Removed milestone "${title}" from database.`);
    } catch {
      showNotice("Failed to delete milestone.", "error");
    }
  };

  // Handle Delete Work Item
  const handleDeleteWork = async (id: string | number, title: string) => {
    if (!confirm(`Permanently remove work item "${title}" from MongoDB?`)) return;
    try {
      const res = await api.work.delete(id);
      if (!res.success) {
        showNotice(res.message || "Failed to delete work item.", "error");
        return;
      }
      setWorkList((prev) => prev.filter((w) => String(w.id) !== String(id) && String(w._id) !== String(id)));
      showNotice(`Removed work item "${title}" from website.`);
    } catch {
      showNotice("Failed to delete work item.", "error");
    }
  };

  // Filtered Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchStatus = bookingFilter === "all" || b.status === bookingFilter;
    const matchSearch =
      searchQuery.trim() === "" ||
      b.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.service?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone?.includes(searchQuery);
    return matchStatus && matchSearch;
  });

  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ==========================================
  // RENDER: AUTHENTICATED DASHBOARD
  // ==========================================
  return (
    <div className="min-h-screen bg-[#171717] text-white flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-[#171717]/95 backdrop-blur-md text-white border-b border-[#2A2A2A] sticky top-0 z-30 px-4 sm:px-6 py-3 sm:py-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="p-2 rounded-xl bg-[#222222] sm:bg-transparent hover:bg-[#222222] text-[#D1D1D1] hover:text-white transition-colors shrink-0"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="text-base sm:text-lg font-black tracking-tight text-white truncate">
                  RJ ANSHUMAN
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-[#FF5A1F] text-white shrink-0">
                  Admin
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 border border-white/10 text-[#FF9F1C] shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isBackendOnline ? "bg-emerald-400 animate-pulse" : "bg-red-500"
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {isBackendOnline ? "MongoDB Connected" : "Backend Offline"}
                  </span>
                  <span className="sm:hidden">{isBackendOnline ? "Live" : "Offline"}</span>
                </span>
              </div>
              <p className="hidden sm:block text-xs text-[#D1D1D1]">
                Enterprise Content &amp; Inquiries Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex flex-col text-right mr-1">
              <span className="text-xs font-bold text-white">{currentUser?.name || "RJ Anshuman"}</span>
              <span className="text-[10px] text-[#888888] font-mono">{currentUser?.email || "Studio Management"}</span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full bg-[#222222] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              title="Open Public Website"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span className="hidden sm:inline">Live Site</span>
            </Link>

            <button
              onClick={handleLogout}
              className="px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl bg-red-950/30 hover:bg-red-950/60 border border-red-900/50 text-red-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Database Mode Status Banner */}
      <div className="bg-[#1F1F1F] border-b border-[#333333] px-4 sm:px-6 py-2 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-1.5 text-[#D1D1D1] min-w-0 truncate">
            <Server className="w-3.5 h-3.5 text-[#FF9F1C] shrink-0" />
            <span className="truncate">
              DB: <strong className="text-white">{backendMode}</strong>
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] text-[#888888] shrink-0">
            {currentUser?.username || "Admin Session"}
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* Toast Alert */}
        {notification && (
          <div
            className={`sticky top-16 sm:top-20 z-20 p-3.5 sm:p-4 rounded-2xl border text-xs font-bold flex items-center justify-between shadow-xl transition-all ${notification.type === "error"
              ? "bg-red-950/90 border-red-800 text-red-200"
              : notification.type === "info"
                ? "bg-blue-950/90 border-blue-800 text-blue-200"
                : "bg-emerald-950/90 border-emerald-800 text-emerald-200"
              }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="break-words">{notification.msg}</span>
            </div>
            <button onClick={() => setNotification(null)} className="cursor-pointer text-white/60 hover:text-white p-1 shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tab Navigation (Horizontally scrollable on mobile, wrapping on desktop) */}
        <div className="flex md:flex-wrap gap-2 overflow-x-auto pb-3 border-b border-[#333333] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => selectTab("overview")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "overview"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Layers className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => selectTab("bookings")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "bookings"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Bookings ({bookings.length})</span>
          </button>

          <button
            onClick={() => selectTab("work")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "work"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Work &amp; Stages ({workList.length})</span>
          </button>

          <button
            onClick={() => selectTab("gallery")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "gallery"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Gallery ({galleryList.length})</span>
          </button>

          <button
            onClick={() => selectTab("blogs")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "blogs"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <FileText className="w-4 h-4" />
            <span>Blogs ({blogList.length})</span>
          </button>

          <button
            onClick={() => selectTab("audio")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "audio"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Music className="w-4 h-4" />
            <span>Audio ({audioList.length})</span>
          </button>

          <button
            onClick={() => selectTab("videos")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "videos"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Video className="w-4 h-4" />
            <span>Videos ({videoList.length})</span>
          </button>

          <button
            onClick={() => selectTab("achievements")}
            className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "achievements"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Award className="w-4 h-4" />
            <span>Milestones ({achievements.length})</span>
          </button>
        </div>

        {/* ================================================== */}
        {/* TAB 1: OVERVIEW & KEY METRICS                      */}
        {/* ================================================== */}
        {activeTab === "overview" && (
          <div className="space-y-6 sm:space-y-8 animate-fade-in">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#222222] rounded-2xl p-4 sm:p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                  Total Inquiries
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">{bookings.length}</div>
                <div className="text-[11px] sm:text-xs text-[#888888]">
                  {pendingCount} pending response
                </div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-4 sm:p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9F1C]">
                  Confirmed Events
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {bookings.filter((b) => b.status === "confirmed").length}
                </div>
                <div className="text-[11px] sm:text-xs text-[#888888]">Stage &amp; radio shows</div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-4 sm:p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                  Published Articles
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">{blogList.length}</div>
                <div className="text-[11px] sm:text-xs text-[#888888]">Stories across 5 categories</div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-4 sm:p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9F1C]">
                  Portfolio &amp; Media
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {workList.length + audioList.length + galleryList.length + videoList.length}
                </div>
                <div className="text-[11px] sm:text-xs text-[#888888]">Work, audio, photos &amp; videos</div>
              </div>
            </div>

            {/* One-Tap Mobile & Desktop Quick Actions */}
            <div className="bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-black uppercase text-white">Quick Publish</h3>
                <span className="text-[11px] text-[#888888]">1-Tap Add</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                <button
                  onClick={() => openWorkModal(null)}
                  className="flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/20 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>+ Add Work</span>
                </button>
                <button
                  onClick={() => openGalleryModal()}
                  className="flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-[#171717] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                  <span>+ Add Photo</span>
                </button>
                <button
                  onClick={() => openBlogModal(null)}
                  className="flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-[#171717] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                  <span>+ Write Blog</span>
                </button>
                <button
                  onClick={() => openAudioModal(null)}
                  className="flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-[#171717] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <Music className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                  <span>+ Add Audio</span>
                </button>
                <button
                  onClick={() => openVideoModal()}
                  className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-3 py-3 rounded-2xl bg-[#171717] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <Video className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                  <span>+ Add Video</span>
                </button>
              </div>
            </div>

            {/* Recent Booking Inquiries Preview */}
            <div className="bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2 pb-3 sm:pb-4 border-b border-[#333333]">
                <div>
                  <h3 className="text-base sm:text-lg font-black uppercase text-white">Recent Event Inquiries</h3>
                  <p className="text-xs text-[#D1D1D1]">Latest booking requests from your website.</p>
                </div>
                <button
                  onClick={() => selectTab("bookings")}
                  className="text-xs text-[#FF5A1F] font-bold hover:underline cursor-pointer"
                >
                  View All ({bookings.length}) →
                </button>
              </div>

              {/* Mobile Cards (< md) */}
              <div className="space-y-3 md:hidden">
                {bookings.length === 0 ? (
                  <p className="text-xs text-[#888888] py-4 text-center">No inquiries received yet.</p>
                ) : (
                  bookings.slice(0, 4).map((b) => (
                    <div
                      key={b._id || b.id}
                      className="p-4 rounded-2xl bg-[#171717] border border-[#333333] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-white truncate">{b.fullName}</div>
                          <div className="text-xs text-[#D1D1D1]">{b.service}</div>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 ${b.status === "confirmed"
                            ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800"
                            : b.status === "contacted"
                              ? "bg-blue-950/60 text-blue-400 border border-blue-800"
                              : b.status === "declined"
                                ? "bg-red-950/60 text-red-400 border border-red-800"
                                : "bg-amber-950/60 text-amber-400 border border-amber-800"
                            }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#888888]">
                        <span className="font-mono text-[#FF9F1C]">{b.date}</span>
                        <span>{b.location}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <a
                          href={`tel:${b.phone}`}
                          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#222222] border border-[#333333] text-white text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#FF9F1C]" />
                          Call Client
                        </a>
                        <button
                          onClick={() => setSelectedBooking(b)}
                          className="py-2.5 rounded-xl bg-[#FF5A1F] text-white text-xs font-bold uppercase cursor-pointer"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Desktop Table (>= md) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#333333] text-[#888888] uppercase tracking-wider">
                      <th className="py-3 px-3">Client</th>
                      <th className="py-3 px-3">Service</th>
                      <th className="py-3 px-3">Target Date</th>
                      <th className="py-3 px-3">Location</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#333333]">
                    {bookings.slice(0, 4).map((b) => (
                      <tr key={b._id || b.id} className="hover:bg-[#1f1f1f] transition-colors">
                        <td className="py-3 px-3 font-bold text-white">
                          <div>{b.fullName}</div>
                          <div className="text-[11px] font-normal text-[#888888]">{b.phone}</div>
                        </td>
                        <td className="py-3 px-3 text-[#D1D1D1]">{b.service}</td>
                        <td className="py-3 px-3 text-white font-mono">{b.date}</td>
                        <td className="py-3 px-3 text-[#D1D1D1]">{b.location}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${b.status === "confirmed"
                              ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800"
                              : b.status === "contacted"
                                ? "bg-blue-950/60 text-blue-400 border border-blue-800"
                                : b.status === "declined"
                                  ? "bg-red-950/60 text-red-400 border border-red-800"
                                  : "bg-amber-950/60 text-amber-400 border border-amber-800"
                              }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedBooking(b);
                            }}
                            className="px-3 py-1 rounded-lg bg-[#171717] hover:bg-[#FF5A1F] text-white text-[11px] font-bold uppercase transition-colors cursor-pointer"
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 2: BOOKINGS & INQUIRIES MANAGEMENT             */}
        {/* ================================================== */}
        {activeTab === "bookings" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 sm:gap-4 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Event Inquiries &amp; Bookings</h3>
                <p className="text-xs text-[#D1D1D1]">Review, contact, confirm or decline incoming event requests.</p>
              </div>

              {/* Status Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {["all", "pending", "contacted", "confirmed", "declined"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setBookingFilter(st)}
                    className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${bookingFilter === st
                      ? "bg-[#FF5A1F] text-white"
                      : "bg-[#171717] text-[#D1D1D1] hover:text-white border border-[#333333]"
                      }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client, phone, location, or service..."
                className="w-full pl-10 pr-4 py-3 sm:py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs placeholder-stone-500 focus:outline-none focus:border-[#FF5A1F]"
              />
            </div>

            {/* Mobile Booking Cards (< md) */}
            <div className="space-y-3 md:hidden">
              {filteredBookings.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#888888]">
                  No booking inquiries found matching current filter.
                </div>
              ) : (
                filteredBookings.map((b) => (
                  <div key={b._id || b.id} className="p-4 rounded-2xl bg-[#171717] border border-[#333333] space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm text-white truncate">{b.fullName}</h4>
                        <p className="text-xs text-[#D1D1D1]">{b.service}</p>
                      </div>
                      <select
                        value={b.status}
                        onChange={(e) => handleUpdateBookingStatus(b._id || b.id || "", e.target.value)}
                        className="bg-[#222222] border border-[#333333] text-white text-xs font-bold rounded-xl px-2.5 py-2 focus:outline-none focus:border-[#FF5A1F]"
                      >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="declined">Declined</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>

                    <div className="text-xs text-[#A3A3A3] space-y-1">
                      <div>
                        Date: <span className="font-mono text-[#FF9F1C] font-bold">{b.date}</span> • {b.location}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${b.phone}`}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#222222] border border-[#333333] text-white text-xs font-bold truncate"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#FF9F1C] shrink-0" />
                        <span className="truncate">{b.phone}</span>
                      </a>
                      <a
                        href={`mailto:${b.email}`}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#222222] border border-[#333333] text-white text-xs font-bold truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" />
                        <span>Email</span>
                      </a>
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-[#2A2A2A]">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        className="flex-1 py-2.5 rounded-xl bg-[#FF5A1F] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> Review Message
                      </button>
                      <button
                        onClick={() => handleDeleteBooking(b._id || b.id || "")}
                        className="py-2.5 px-3.5 rounded-xl bg-red-950/40 text-red-400 border border-red-900/40 cursor-pointer"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Bookings Table (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#333333] text-[#888888] uppercase tracking-wider">
                    <th className="py-3 px-3">Client</th>
                    <th className="py-3 px-3">Contact</th>
                    <th className="py-3 px-3">Service Requested</th>
                    <th className="py-3 px-3">Target Date</th>
                    <th className="py-3 px-3">Location</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333333]">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-[#888888]">
                        No booking inquiries found matching current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <tr key={b._id || b.id} className="hover:bg-[#1f1f1f] transition-colors">
                        <td className="py-3 px-3 font-bold text-white">{b.fullName}</td>
                        <td className="py-3 px-3 text-[#D1D1D1]">
                          <div>{b.phone}</div>
                          <div className="text-[11px] text-[#888888]">{b.email}</div>
                        </td>
                        <td className="py-3 px-3 text-[#D1D1D1]">{b.service}</td>
                        <td className="py-3 px-3 text-white font-mono">{b.date}</td>
                        <td className="py-3 px-3 text-[#D1D1D1]">{b.location}</td>
                        <td className="py-3 px-3">
                          <select
                            value={b.status}
                            onChange={(e) => handleUpdateBookingStatus(b._id || b.id || "", e.target.value)}
                            className="bg-[#171717] border border-[#333333] text-white text-[11px] font-bold rounded-lg px-2 py-1 focus:outline-none focus:border-[#FF5A1F]"
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="declined">Declined</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedBooking(b)}
                              className="p-1.5 rounded-lg bg-[#171717] hover:bg-[#333333] text-[#D1D1D1] hover:text-white cursor-pointer"
                              title="View Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteBooking(b._id || b.id || "")}
                              className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-950 text-red-400 cursor-pointer"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 3: BLOG ARTICLES MANAGEMENT                    */}
        {/* ================================================== */}
        {activeTab === "blogs" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Blog Articles Management</h3>
                <p className="text-xs text-[#D1D1D1]">Publish and edit stories, radio insights, and travel logs.</p>
              </div>
              <button
                onClick={() => openBlogModal(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Write New Post
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {blogList.map((post) => (
                <div key={post.id || post._id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-white">{post.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {post.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] line-clamp-2 sm:truncate sm:max-w-xl">{post.excerpt}</p>
                    <span className="text-[11px] text-[#888888] block">
                      Date: {post.publishedDate || post.date} • {post.readTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-[#171717] sm:bg-transparent hover:bg-[#171717] text-[#D1D1D1] hover:text-white text-xs font-semibold"
                      title="Preview Live Blog"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="sm:hidden">Preview</span>
                    </Link>
                    <button
                      onClick={() => openBlogModal(post)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-[#171717] sm:bg-transparent hover:bg-[#171717] text-[#D1D1D1] hover:text-white text-xs font-semibold cursor-pointer"
                      title="Edit Post"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="sm:hidden">Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(post.id || post._id || "", post.title)}
                      className="inline-flex items-center justify-center px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-red-950/30 sm:bg-transparent hover:bg-red-950/40 text-red-400 cursor-pointer"
                      title="Delete Post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 4: AUDIO TRACKS MANAGEMENT                     */}
        {/* ================================================== */}
        {activeTab === "audio" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Audio Tracks Management</h3>
                <p className="text-xs text-[#D1D1D1]">Manage voice packs and morning radio highlight tracks.</p>
              </div>
              <button
                onClick={() => openAudioModal(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Audio Track
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {audioList.map((track) => (
                <div key={track.id || track._id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-white">{track.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {track.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] line-clamp-2 sm:truncate sm:max-w-lg">{track.description}</p>
                    <span className="text-[11px] font-mono text-[#888888] block">
                      Duration: {track.duration} • Station: {track.station || "92.7 BIG FM"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openAudioModal(track)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-[#171717] sm:bg-transparent hover:bg-[#171717] text-[#D1D1D1] hover:text-white text-xs font-semibold cursor-pointer"
                      title="Edit Track"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="sm:hidden">Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteAudio(track.id || track._id || "", track.title)}
                      className="inline-flex items-center justify-center px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-red-950/30 sm:bg-transparent hover:bg-red-950/40 text-red-400 cursor-pointer"
                      title="Delete Track"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 5: GALLERY MEDIA MANAGEMENT                    */}
        {/* ================================================== */}
        {activeTab === "gallery" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Gallery Media Management</h3>
                <p className="text-xs text-[#D1D1D1]">Organize images displayed on the visual archive grid.</p>
              </div>
              <button
                onClick={() => openGalleryModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Upload Image
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {galleryList.map((item) => {
                const thumbSrc = extractAssetUrl(item.image, "/images/gallery/radio/rj-studio.jpg", item.imageUrl);
                return (
                  <div key={item.id || item._id} className="p-3.5 sm:p-4 rounded-2xl border border-[#333333] bg-[#171717] flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbSrc}
                      alt={item.title}
                      className="w-16 h-16 rounded-xl object-cover bg-black border border-[#333333] shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="font-bold text-[#FF5A1F] uppercase text-[10px] block">{item.category}</span>
                      <h5 className="font-bold text-sm text-white truncate">{item.title}</h5>
                      <p className="text-xs text-[#D1D1D1] truncate">{item.location || "Udaipur"}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={() => openGalleryModal(item)}
                        className="p-2 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] text-[#D1D1D1] hover:text-white cursor-pointer"
                        title="Edit Photo"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteGallery(item.id || item._id || "", item.title)}
                        className="p-2 rounded-xl bg-red-950/30 hover:bg-red-950 text-red-400 cursor-pointer"
                        title="Delete Photo"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 6: VIDEOS MANAGEMENT                           */}
        {/* ================================================== */}
        {activeTab === "videos" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Video &amp; Reels Management</h3>
                <p className="text-xs text-[#D1D1D1]">Configure video streams and thumbnails for the website reel showcase.</p>
              </div>
              <button
                onClick={() => openVideoModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Video Link
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {videoList.map((video) => (
                <div key={video.id || video._id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-white">{video.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {video.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] line-clamp-2 sm:truncate sm:max-w-lg">{video.description}</p>
                    <span className="text-[11px] font-mono text-[#888888] block">
                      Duration: {video.duration} • Views: {video.views}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openVideoModal(video)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-[#171717] sm:bg-transparent hover:bg-[#171717] text-[#D1D1D1] hover:text-white text-xs font-semibold cursor-pointer"
                      title="Edit Video"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="sm:hidden">Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteVideo(video.id || video._id || "", video.title)}
                      className="inline-flex items-center justify-center px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-red-950/30 sm:bg-transparent hover:bg-red-950/40 text-red-400 cursor-pointer"
                      title="Delete Video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 7: ACHIEVEMENTS & MILESTONES                   */}
        {/* ================================================== */}
        {activeTab === "achievements" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Career Milestones &amp; Awards</h3>
                <p className="text-xs text-[#D1D1D1]">Document radio milestones, awards, and major anchorings.</p>
              </div>
              <button
                onClick={() => openAchievementModal(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Milestone
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {achievements.map((item) => (
                <div key={item.id || item._id} className="p-4 rounded-2xl bg-[#171717] border border-[#333333] space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#FF5A1F]">{item.year}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C]">
                      {item.badge}
                    </span>
                  </div>
                  <h5 className="font-bold text-sm text-white">{item.title}</h5>
                  <p className="text-xs text-[#888888] font-medium">{item.organization}</p>
                  <p className="text-xs text-[#D1D1D1]">{item.description}</p>
                  <div className="pt-2 flex justify-end gap-2 border-t border-[#333333]">
                    <button
                      onClick={() => openAchievementModal(item)}
                      className="px-3 py-1.5 rounded-lg bg-[#222222] hover:bg-[#2A2A2A] text-[#D1D1D1] hover:text-white text-xs cursor-pointer flex items-center gap-1 font-bold"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteAchievement(item.id || item._id || "", item.title)}
                      className="px-3 py-1.5 rounded-lg bg-red-950/30 hover:bg-red-950/50 text-red-400 text-xs cursor-pointer flex items-center gap-1 font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 8: WORK & PORTFOLIO MANAGEMENT                 */}
        {/* ================================================== */}
        {activeTab === "work" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-4 sm:p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white">Work &amp; Stages Management</h3>
                <p className="text-xs text-[#D1D1D1]">Add, edit, or remove portfolio items shown on /work.</p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Link
                  href="/work"
                  target="_blank"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>/work</span>
                </Link>
                <button
                  onClick={() => openWorkModal(null)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Work Item
                </button>
              </div>
            </div>

            {workList.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#888888] border border-dashed border-[#333333] rounded-2xl">
                No portfolio work items found. Click &ldquo;Add Work Item&rdquo; to publish one.
              </div>
            ) : (
              <div className="divide-y divide-[#333333]">
                {workList.map((work) => {
                  const thumbSrc = extractAssetUrl(work.image, "/images/gallery/radio/rj-studio.jpg", work.imageUrl);
                  return (
                    <div key={work.id || work._id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbSrc}
                          alt={work.title}
                          className="w-14 h-14 rounded-xl object-cover bg-black border border-[#333333] shrink-0"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-sm text-white">{work.title}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                              {work.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#D1D1D1] line-clamp-2 sm:truncate sm:max-w-xl">{work.description}</p>
                          <span className="text-[11px] text-[#888888] block">
                            Location: {work.location || "Udaipur, Rajasthan"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => openWorkModal(work)}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-[#171717] sm:bg-transparent hover:bg-[#171717] text-[#D1D1D1] hover:text-white text-xs font-semibold cursor-pointer"
                          title="Edit Work Item"
                        >
                          <Edit className="w-4 h-4" />
                          <span className="sm:hidden">Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteWork(work.id || work._id || "", work.title)}
                          className="inline-flex items-center justify-center px-3 py-2 sm:p-2 rounded-xl sm:rounded-lg bg-red-950/30 sm:bg-transparent hover:bg-red-950/40 text-red-400 cursor-pointer"
                          title="Delete Work Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================================================== */}
      {/* MODAL 1: BOOKING REVIEW MODAL                      */}
      {/* ================================================== */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-start border-b border-[#333333] pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#FF5A1F] uppercase tracking-wider">
                  Inquiry Details
                </span>
                <h4 className="text-lg font-black text-white">{selectedBooking.fullName}</h4>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#171717] rounded-xl border border-[#333333]">
                <div>
                  <span className="text-[#888888] block text-[10px] uppercase">Contact Phone:</span>
                  <a href={`tel:${selectedBooking.phone}`} className="font-bold text-white hover:text-[#FF5A1F]">
                    {selectedBooking.phone}
                  </a>
                </div>
                <div>
                  <span className="text-[#888888] block text-[10px] uppercase">Email:</span>
                  <a href={`mailto:${selectedBooking.email}`} className="font-bold text-white hover:text-[#FF5A1F] truncate block">
                    {selectedBooking.email}
                  </a>
                </div>
                <div>
                  <span className="text-[#888888] block text-[10px] uppercase">Service:</span>
                  <span className="font-bold text-white">{selectedBooking.service}</span>
                </div>
                <div>
                  <span className="text-[#888888] block text-[10px] uppercase">Event Date:</span>
                  <span className="font-bold text-[#FF9F1C] font-mono">{selectedBooking.date}</span>
                </div>
              </div>

              <div>
                <span className="text-[#888888] block text-[10px] uppercase mb-1">Location:</span>
                <p className="text-white font-medium">{selectedBooking.location}</p>
              </div>

              <div>
                <span className="text-[#888888] block text-[10px] uppercase mb-1">Message Details:</span>
                <div className="p-3 bg-[#171717] rounded-xl border border-[#333333] text-[#D1D1D1] leading-relaxed">
                  {selectedBooking.message}
                </div>
              </div>

              {/* Status Update Dropdown */}
              <div className="pt-2">
                <span className="text-[#888888] block text-[10px] uppercase mb-1.5">Update Status:</span>
                <div className="flex flex-wrap gap-2">
                  {["pending", "contacted", "confirmed", "declined"].map((st) => (
                    <button
                      key={st}
                      onClick={() => handleUpdateBookingStatus(selectedBooking._id || selectedBooking.id || "", st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${selectedBooking.status === st
                        ? "bg-[#FF5A1F] text-white"
                        : "bg-[#171717] text-[#D1D1D1] hover:bg-[#333333] border border-[#333333]"
                        }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white text-xs font-bold uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 2: WRITE / EDIT BLOG POST MODAL              */}
      {/* ================================================== */}
      {showBlogModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingBlog ? "Edit Blog Article" : "Write New Blog Article"}
              </h4>
              <button
                onClick={() => setShowBlogModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const excerpt = (form.elements.namedItem("excerpt") as HTMLTextAreaElement).value;
                const readTime = (form.elements.namedItem("readTime") as HTMLInputElement).value;
                const contentText = (form.elements.namedItem("content") as HTMLTextAreaElement).value;

                if (editingBlog) {
                  const contentArr = contentText.split("\n\n").filter(Boolean);
                  const payload = blogImageFile
                    ? buildMultipartPayload(
                        {
                          title,
                          category,
                          excerpt,
                          readTime: readTime || "4 min read",
                          content: JSON.stringify(contentArr),
                        },
                        "coverImage",
                        blogImageFile
                      )
                    : {
                        title,
                        category,
                        excerpt,
                        readTime: readTime || "4 min read",
                        coverImageUrl: blogImageUrl || "/rj.jpg",
                        content: contentArr,
                      };
                  const res = await api.blogs.update(editingBlog.id || editingBlog._id || "", payload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update blog post.", "error");
                    return;
                  }
                  setBlogList((prev) =>
                    prev.map((p) =>
                      p.id === editingBlog.id || p._id === editingBlog._id
                        ? (res.data ?? {
                            ...p,
                            title,
                            category,
                            excerpt,
                            readTime: readTime || "4 min read",
                            coverImageUrl: blogImageUrl || "/rj.jpg",
                            content: contentArr,
                          })
                        : p
                    )
                  );
                  showNotice(`Updated article "${title}"`);
                } else {
                  const today = new Date().toISOString().split("T")[0];
                  const slug = title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "");
                  const contentArr = contentText.split("\n\n").filter(Boolean);
                  const payload = blogImageFile
                    ? buildMultipartPayload(
                        {
                          title,
                          slug,
                          excerpt,
                          category,
                          readTime: readTime || "4 min read",
                          publishedDate: today,
                          author: "RJ Anshuman",
                          content: JSON.stringify(contentArr),
                        },
                        "coverImage",
                        blogImageFile
                      )
                    : {
                        title,
                        slug,
                        excerpt,
                        category,
                        readTime: readTime || "4 min read",
                        date: today,
                        publishedDate: today,
                        coverImage: "/rj.jpg",
                        coverImageUrl: blogImageUrl || "/rj.jpg",
                        author: "RJ Anshuman",
                        content: contentArr,
                      };
                  const res = await api.blogs.create(payload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to publish article.", "error");
                    return;
                  }
                  const createdPost = res.data;
                  setBlogList((prev) => [createdPost, ...prev]);
                  showNotice(`Published article "${title}"`);
                }
                setShowBlogModal(false);
              }}
              className="space-y-4 text-xs"
            >
              <AdminImagePicker
                key={`blog-img-${editingBlog?.id || editingBlog?._id || "new"}`}
                label="Cover Image"
                selectedFile={blogImageFile}
                onFileSelect={setBlogImageFile}
                urlValue={blogImageUrl}
                onUrlChange={setBlogImageUrl}
                defaultFallbackUrl="/rj.jpg"
                placeholderUrl="/rj.jpg or https://..."
              />

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Article Title *</label>
                <input
                  name="title"
                  defaultValue={editingBlog?.title || ""}
                  required
                  placeholder="e.g. Behind the Mic at 92.7 BIG FM"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingBlog?.category || "Radio Stories"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="Radio Stories">Radio Stories</option>
                    <option value="Travel">Travel</option>
                    <option value="Events">Events</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Behind The Scenes">Behind The Scenes</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Read Time</label>
                  <input
                    name="readTime"
                    defaultValue={editingBlog?.readTime || "4 min read"}
                    placeholder="e.g. 5 min read"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Excerpt / Summary *</label>
                <textarea
                  name="excerpt"
                  defaultValue={editingBlog?.excerpt || ""}
                  required
                  rows={2}
                  placeholder="Brief 1-2 sentence preview of the article..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Content (Paragraphs separated by blank line)</label>
                <textarea
                  name="content"
                  defaultValue={Array.isArray(editingBlog?.content) ? editingBlog.content.join("\n\n") : editingBlog?.content || ""}
                  required
                  rows={5}
                  placeholder="Type the full article content here..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBlogModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  {editingBlog ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 3: ADD / EDIT AUDIO TRACK MODAL              */}
      {/* ================================================== */}
      {showAudioModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingAudio ? "Edit Audio Track" : "Add Audio Track"}
              </h4>
              <button
                onClick={() => setShowAudioModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              key={`audio-form-${editingAudio?.id || editingAudio?._id || "new"}`}
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const duration = (form.elements.namedItem("duration") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;
                const cleanUrl = audioUrlInput.trim();

                if (audioFile && audioFile.size > 4 * 1024 * 1024) {
                  showNotice("Audio file exceeds 4 MB serverless limit. Use a smaller MP3 clip or paste an audio URL.", "error");
                  return;
                }

                if (editingAudio) {
                  const payload = audioFile
                    ? buildMultipartPayload(
                        {
                          title,
                          category,
                          duration: duration || "2:15",
                          description,
                        },
                        "audioFile",
                        audioFile
                      )
                    : {
                        title,
                        category,
                        duration: duration || "2:15",
                        description,
                        ...(cleanUrl ? { audioUrl: cleanUrl } : {}),
                      };
                  const res = await api.audio.update(editingAudio.id || editingAudio._id || "", payload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update audio track.", "error");
                    return;
                  }
                  setAudioList((prev) =>
                    prev.map((t) =>
                      t.id === editingAudio.id || t._id === editingAudio._id
                        ? (res.data ?? { ...t, title, category, duration: duration || "2:15", description })
                        : t
                    )
                  );
                  showNotice(`Updated audio track "${title}"`);
                } else {
                  const payload = audioFile
                    ? buildMultipartPayload(
                        {
                          title,
                          category,
                          duration: duration || "2:15",
                          description,
                          station: "92.7 BIG FM",
                          badge: "Radio Highlight",
                        },
                        "audioFile",
                        audioFile
                      )
                    : {
                        title,
                        category,
                        duration: duration || "2:15",
                        description,
                        audioUrl:
                          cleanUrl ||
                          "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                        station: "92.7 BIG FM",
                        badge: "Radio Highlight",
                      };
                  const res = await api.audio.create(payload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add audio track.", "error");
                    return;
                  }
                  const createdTrack = res.data;
                  setAudioList((prev) => [createdTrack, ...prev]);
                  showNotice(`Added audio track "${title}"`);
                }
                setShowAudioModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-2 p-3 bg-[#171717] border border-[#333333] rounded-2xl">
                <label className="block font-bold uppercase text-[#888888]">
                  Audio File (MP3 / WAV) or Link
                </label>
                <input
                  type="file"
                  accept="audio/mpeg,audio/mp3,audio/wav,audio/aac,audio/ogg,audio/*"
                  onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-[#D1D1D1] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#FF5A1F] file:text-white file:cursor-pointer"
                />
                <input
                  type="url"
                  value={audioUrlInput}
                  onChange={(e) => setAudioUrlInput(e.target.value)}
                  placeholder="Or paste MP3 URL (https://...)"
                  className="w-full px-3.5 py-2.5 bg-[#222222] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Track Title *</label>
                <input
                  name="title"
                  defaultValue={editingAudio?.title || ""}
                  required
                  placeholder="e.g. Big Chai with Anshuman - Promo"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingAudio?.category || "Morning Show Promo"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="Morning Show Promo">Morning Show Promo</option>
                    <option value="RJ Intro">RJ Intro</option>
                    <option value="Voice Pack">Voice Pack</option>
                    <option value="Radio Highlights">Radio Highlights</option>
                    <option value="Event Hosting Highlights">Event Hosting Highlights</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Duration (MM:SS)</label>
                  <input
                    name="duration"
                    defaultValue={editingAudio?.duration || "2:15"}
                    placeholder="e.g. 2:15"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Description *</label>
                <textarea
                  name="description"
                  defaultValue={editingAudio?.description || ""}
                  required
                  rows={2}
                  placeholder="Summary of this voiceover or radio highlight clip..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAudioModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  Save Track
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 4: UPLOAD GALLERY IMAGE MODAL                */}
      {/* ================================================== */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingGallery ? "Edit Gallery Photo" : "Upload Gallery Image"}
              </h4>
              <button
                onClick={() => setShowGalleryModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              key={`gallery-form-${editingGallery?.id || editingGallery?._id || "new"}`}
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const location = (form.elements.namedItem("location") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;
                const today = editingGallery?.date || new Date().toISOString().split("T")[0];

                const payload = galleryImageFile
                  ? buildMultipartPayload(
                      {
                        title,
                        category,
                        location: location || "Udaipur, Rajasthan",
                        description,
                        date: today,
                        featured: true,
                      },
                      "image",
                      galleryImageFile
                    )
                  : {
                      title,
                      category,
                      location: location || "Udaipur, Rajasthan",
                      description,
                      imageUrl: galleryImageUrl || "/images/gallery/radio/rj-studio.jpg",
                      date: today,
                      featured: true,
                    };

                if (editingGallery) {
                  const res = await api.gallery.update(editingGallery.id || editingGallery._id || "", payload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update gallery photo.", "error");
                    return;
                  }
                  setGalleryList((prev) =>
                    prev.map((item) =>
                      item.id === editingGallery.id || item._id === editingGallery._id
                        ? (res.data ?? {
                            ...item,
                            title,
                            category,
                            location: location || "Udaipur, Rajasthan",
                            description,
                            imageUrl: galleryImageUrl || "/images/gallery/radio/rj-studio.jpg",
                          })
                        : item
                    )
                  );
                  showNotice(`Updated photo "${title}"`);
                } else {
                  const res = await api.gallery.create(payload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add gallery photo.", "error");
                    return;
                  }
                  const createdItem = res.data;
                  setGalleryList((prev) => [createdItem, ...prev]);
                  showNotice(`Added photo "${title}" to gallery.`);
                }
                setShowGalleryModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <AdminImagePicker
                key={`gallery-img-${editingGallery?.id || editingGallery?._id || "new"}`}
                label="Gallery Photo"
                selectedFile={galleryImageFile}
                onFileSelect={setGalleryImageFile}
                urlValue={galleryImageUrl}
                onUrlChange={setGalleryImageUrl}
                defaultFallbackUrl="/images/gallery/radio/rj-studio.jpg"
              />

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Photo Title *</label>
                <input
                  name="title"
                  defaultValue={editingGallery?.title || ""}
                  required
                  placeholder="e.g. Udaipur Lakeside Festival Stage"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingGallery?.category || "Events"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="Radio Studio">Radio Studio</option>
                    <option value="Events">Events</option>
                    <option value="Celebrity Moments">Celebrity Moments</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="Travel">Travel</option>
                    <option value="Behind The Scenes (BTS)">Behind The Scenes (BTS)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Location</label>
                  <input
                    name="location"
                    defaultValue={editingGallery?.location || "Udaipur, Rajasthan"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Caption / Description</label>
                <textarea
                  name="description"
                  defaultValue={editingGallery?.description || ""}
                  rows={2}
                  placeholder="Context about this photograph..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGalleryModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  {editingGallery ? "Save Changes" : "Upload Photo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 5: ADD VIDEO LINK MODAL                      */}
      {/* ================================================== */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingVideo ? "Edit Video Reel" : "Add Video Reel Link"}
              </h4>
              <button
                onClick={() => setShowVideoModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              key={`video-form-${editingVideo?.id || editingVideo?._id || "new"}`}
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const videoUrl = (form.elements.namedItem("videoUrl") as HTMLInputElement).value;
                const duration = (form.elements.namedItem("duration") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

                const payload = videoThumbFile
                  ? buildMultipartPayload(
                      {
                        title,
                        category,
                        videoUrl,
                        duration: duration || "1:30",
                        description,
                        views: editingVideo?.views || "1.2K",
                        location: editingVideo?.location || "Udaipur",
                        badge: editingVideo?.badge || "New Video",
                      },
                      "thumbnail",
                      videoThumbFile
                    )
                  : {
                      title,
                      category,
                      videoUrl,
                      duration: duration || "1:30",
                      thumbnailUrl: videoThumbUrl || "/cultural.jpg",
                      description,
                      views: editingVideo?.views || "1.2K",
                      location: editingVideo?.location || "Udaipur",
                      badge: editingVideo?.badge || "New Video",
                    };

                if (editingVideo) {
                  const res = await api.videos.update(editingVideo.id || editingVideo._id || "", payload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update video reel.", "error");
                    return;
                  }
                  setVideoList((prev) =>
                    prev.map((v) =>
                      v.id === editingVideo.id || v._id === editingVideo._id
                        ? (res.data ?? {
                            ...v,
                            title,
                            category,
                            videoUrl,
                            duration: duration || "1:30",
                            thumbnailUrl: videoThumbUrl || "/cultural.jpg",
                            description,
                          })
                        : v
                    )
                  );
                  showNotice(`Updated video reel "${title}"`);
                } else {
                  const res = await api.videos.create(payload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add video reel.", "error");
                    return;
                  }
                  const createdVid = res.data;
                  setVideoList((prev) => [createdVid, ...prev]);
                  showNotice(`Added video reel "${title}"`);
                }
                setShowVideoModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <AdminImagePicker
                key={`video-thumb-${editingVideo?.id || editingVideo?._id || "new"}`}
                label="Thumbnail Image"
                selectedFile={videoThumbFile}
                onFileSelect={setVideoThumbFile}
                urlValue={videoThumbUrl}
                onUrlChange={setVideoThumbUrl}
                defaultFallbackUrl="/cultural.jpg"
                placeholderUrl="/cultural.jpg or https://..."
              />

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Video Title *</label>
                <input
                  name="title"
                  defaultValue={editingVideo?.title || ""}
                  required
                  placeholder="e.g. Grand Stage Opening at Lakeside Fest"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingVideo?.category || "Event Hosting"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="Radio Shows">Radio Shows</option>
                    <option value="Event Hosting">Event Hosting</option>
                    <option value="Celebrity Interactions">Celebrity Interactions</option>
                    <option value="Behind The Scenes">Behind The Scenes</option>
                    <option value="Travel Videos">Travel Videos</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Duration (MM:SS)</label>
                  <input
                    name="duration"
                    defaultValue={editingVideo?.duration || "2:00"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Video URL (MP4 / YouTube) *</label>
                <input
                  name="videoUrl"
                  required
                  placeholder="https://..."
                  defaultValue={
                    editingVideo?.videoUrl ||
                    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  }
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Description *</label>
                <textarea
                  name="description"
                  defaultValue={editingVideo?.description || ""}
                  required
                  rows={2}
                  placeholder="Video overview..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowVideoModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  {editingVideo ? "Save Changes" : "Add Video"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 6: ADD ACHIEVEMENT MILESTONE MODAL           */}
      {/* ================================================== */}
      {showAchievementModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingAchievement ? "Edit Career Milestone" : "Add Career Milestone"}
              </h4>
              <button
                onClick={() => setShowAchievementModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              key={`ach-form-${editingAchievement?.id || editingAchievement?._id || "new"}`}
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const year = (form.elements.namedItem("year") as HTMLInputElement).value;
                const organization = (form.elements.namedItem("organization") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const badge = (form.elements.namedItem("badge") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

                const achPayload = {
                  year: year || "2026",
                  title,
                  organization,
                  category,
                  badge: badge || "Excellence",
                  description,
                };

                if (editingAchievement) {
                  const res = await api.achievements.update(
                    editingAchievement.id || editingAchievement._id || "",
                    achPayload
                  );
                  if (!res.success) {
                    showNotice(res.message || "Failed to update milestone.", "error");
                    return;
                  }
                  setAchievements((prev) =>
                    prev.map((a) =>
                      a.id === editingAchievement.id || a._id === editingAchievement._id
                        ? (res.data ?? { ...a, ...achPayload })
                        : a
                    )
                  );
                  showNotice(`Updated milestone "${title}"`);
                } else {
                  const res = await api.achievements.create(achPayload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add milestone.", "error");
                    return;
                  }
                  const createdAch = res.data;
                  setAchievements((prev) => [createdAch, ...prev]);
                  showNotice(`Added milestone "${title}"`);
                }
                setShowAchievementModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Milestone Title *</label>
                <input
                  name="title"
                  defaultValue={editingAchievement?.title || ""}
                  required
                  placeholder="e.g. Lead Anchor - National Youth Summit"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Year / Timeline *</label>
                  <input
                    name="year"
                    defaultValue={editingAchievement?.year || "2026"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Badge Text *</label>
                  <input
                    name="badge"
                    defaultValue={editingAchievement?.badge || "Stage Anchor"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Organization *</label>
                  <input
                    name="organization"
                    defaultValue={editingAchievement?.organization || ""}
                    required
                    placeholder="e.g. Rajasthan Tourism"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingAchievement?.category || "Stage Host"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="Radio Milestone">Radio Milestone</option>
                    <option value="Stage Host">Stage Host</option>
                    <option value="Award">Award</option>
                    <option value="Brand Collaboration">Brand Collaboration</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Description *</label>
                <textarea
                  name="description"
                  defaultValue={editingAchievement?.description || ""}
                  required
                  rows={2}
                  placeholder="Details about this honor or milestone..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAchievementModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  {editingAchievement ? "Save Changes" : "Save Milestone"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MODAL 7: ADD / EDIT WORK ITEM MODAL                */}
      {/* ================================================== */}
      {showWorkModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#222222] border-t sm:border border-[#333333] rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">
                {editingWork ? "Edit Portfolio Work Item" : "Add Portfolio Work Item"}
              </h4>
              <button
                onClick={() => setShowWorkModal(false)}
                className="p-1 rounded-lg hover:bg-[#171717] text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const location = (form.elements.namedItem("location") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;
                const details = (form.elements.namedItem("details") as HTMLTextAreaElement).value;
                const hasVideo = (form.elements.namedItem("hasVideo") as HTMLInputElement).checked;

                const resolvedFallback = workImageUrl || "/images/gallery/radio/rj-studio.jpg";
                const payload = workImageFile
                  ? buildMultipartPayload(
                      {
                        title,
                        category,
                        location: location || "Udaipur, Rajasthan",
                        description,
                        details,
                        hasVideo,
                      },
                      "image",
                      workImageFile
                    )
                  : {
                      title,
                      category,
                      location: location || "Udaipur, Rajasthan",
                      imageUrl: resolvedFallback,
                      description,
                      details,
                      hasVideo,
                    };

                if (editingWork) {
                  const res = await api.work.update(editingWork.id || editingWork._id || "", payload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update work item.", "error");
                    return;
                  }
                  setWorkList((prev) =>
                    prev.map((w) =>
                      w.id === editingWork.id || w._id === editingWork._id
                        ? (res.data ?? {
                            ...w,
                            title,
                            category,
                            location: location || "Udaipur, Rajasthan",
                            imageUrl: resolvedFallback,
                            description,
                            details,
                            hasVideo,
                          })
                        : w
                    )
                  );
                  showNotice(`Updated work item "${title}"`);
                } else {
                  const res = await api.work.create(payload);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add work item.", "error");
                    return;
                  }
                  const createdWork = res.data;
                  setWorkList((prev) => [createdWork, ...prev]);
                  showNotice(`Added work item "${title}" to /work.`);
                }
                setShowWorkModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <AdminImagePicker
                key={`work-img-${editingWork?.id || editingWork?._id || "new"}`}
                label="Cover Image"
                selectedFile={workImageFile}
                onFileSelect={setWorkImageFile}
                urlValue={workImageUrl}
                onUrlChange={setWorkImageUrl}
                defaultFallbackUrl="/images/gallery/radio/rj-studio.jpg"
              />

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Work Title *</label>
                <input
                  name="title"
                  defaultValue={editingWork?.title || ""}
                  required
                  placeholder="e.g. Udaipur Heritage Stage Hosting"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingWork?.category || "EVENTS"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option value="RADIO">RADIO</option>
                    <option value="EVENTS">EVENTS</option>
                    <option value="CELEBRITY">CELEBRITY</option>
                    <option value="CONTENT">CONTENT</option>
                    <option value="TRAVEL">TRAVEL</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Location</label>
                  <input
                    name="location"
                    defaultValue={editingWork?.location || "Udaipur, Rajasthan"}
                    placeholder="e.g. Fateh Sagar, Udaipur"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Short Description *</label>
                <textarea
                  name="description"
                  defaultValue={editingWork?.description || ""}
                  required
                  rows={2}
                  placeholder="Brief 1-2 line summary shown on the work card..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Detailed Overview *</label>
                <textarea
                  name="details"
                  defaultValue={editingWork?.details || ""}
                  required
                  rows={3}
                  placeholder="Full event/project overview shown inside the details modal..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#D1D1D1] cursor-pointer py-1">
                <input
                  type="checkbox"
                  name="hasVideo"
                  defaultChecked={Boolean(editingWork?.hasVideo)}
                  className="accent-[#FF5A1F] w-4 h-4"
                />
                <span>Show video highlight badge on card</span>
              </label>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWorkModal(false)}
                  className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  {editingWork ? "Save Changes" : "Publish Work"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
