"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Music,
  FileText,
  Image as ImageIcon,
  Video,
  Plus,
  Trash2,
  Edit,
  Eye,
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Radio,
  Lock,
  User,
  LogOut,
  Calendar,
  Layers,
  Award,
  Search,
  X,
  ExternalLink,
  ShieldCheck,
  Server,
  Sparkles,
} from "lucide-react";

import {
  AchievementRecord,
  AdminUser,
  api,
  AudioRecord,
  BlogRecord,
  BookingItem,
  GalleryRecord,
  getStoredAdmin,
  getStoredToken,
  removeStoredToken,
  VideoRecord,
} from "@/lib/api";

import { audioTracks as initialAudio } from "@/data/audioTracks";
import { blogPosts as initialBlogs } from "@/data/blogs";
import { galleryItems as initialGallery } from "@/data/gallery";
import { videoItems as initialVideos } from "@/data/videos";
import { achievementsData as initialAchievements } from "@/data/achievements";

type AdminTab =
  | "overview"
  | "bookings"
  | "blogs"
  | "audio"
  | "gallery"
  | "videos"
  | "achievements";

export default function AdminPage() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Login & Password Reset State
  const [authView, setAuthView] = useState<"login" | "forgot-email" | "forgot-otp">("login");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Forgot Password OTP State
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Resource State
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [blogList, setBlogList] = useState<BlogRecord[]>(initialBlogs);
  const [audioList, setAudioList] = useState<AudioRecord[]>(initialAudio);
  const [galleryList, setGalleryList] = useState<GalleryRecord[]>(initialGallery);
  const [videoList, setVideoList] = useState<VideoRecord[]>(initialVideos);
  const [achievements, setAchievements] = useState<AchievementRecord[]>(initialAchievements);

  // Server Connection Status
  const [backendMode, setBackendMode] = useState<string>("Checking MongoDB connection...");
  const [isBackendOnline, setIsBackendOnline] = useState<boolean>(false);

  // Notification Toast
  const [notification, setNotification] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null);

  // Modals & Drawers
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);
  const [showBlogModal, setShowBlogModal] = useState<boolean>(false);
  const [editingBlog, setEditingBlog] = useState<BlogRecord | null>(null);
  const [showAudioModal, setShowAudioModal] = useState<boolean>(false);
  const [editingAudio, setEditingAudio] = useState<AudioRecord | null>(null);
  const [showGalleryModal, setShowGalleryModal] = useState<boolean>(false);
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);
  const [showAchievementModal, setShowAchievementModal] = useState<boolean>(false);

  // Filter States
  const [bookingFilter, setBookingFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const showNotice = (msg: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const loadAdminCollections = useCallback(async () => {
    const [statsRes, bRes, blRes, aRes, gRes, vRes, acRes] = await Promise.all([
      api.dashboard.getStats(),
      api.bookings.getAll(),
      api.blogs.getAllAdmin(),
      api.audio.getAll(),
      api.gallery.getAll(),
      api.videos.getAll(),
      api.achievements.getAll(),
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
  }, []);

  // 1. Initial Authentication & MongoDB Backend Check
  useEffect(() => {
    const checkAuthAndBackend = async () => {
      setAuthLoading(true);

      try {
        const health = await api.system.health();
        if (health?.database?.status === "connected") {
          setIsBackendOnline(true);
          setBackendMode(
            `MongoDB (${health.database.name || "Connected"})`
          );
        } else {
          setIsBackendOnline(false);
          setBackendMode("MongoDB / Backend Disconnected");
        }

        const token = getStoredToken();
        const admin = getStoredAdmin();

        if (token && admin) {
          const meRes = await api.auth.getMe();
          if (meRes.success && meRes.data?.admin) {
            setIsAuthenticated(true);
            setCurrentUser(meRes.data.admin);
            await loadAdminCollections();
          } else {
            removeStoredToken();
            setIsAuthenticated(false);
            setCurrentUser(null);
          }
        }
      } catch {
        setIsBackendOnline(false);
        setBackendMode("Backend Offline");
      } finally {
        setAuthLoading(false);
      }
    };

    void checkAuthAndBackend();

    const handleExternalUpdate = () => {
      if (getStoredToken()) {
        void loadAdminCollections();
      }
    };
    window.addEventListener("rj_data_updated", handleExternalUpdate);
    return () => window.removeEventListener("rj_data_updated", handleExternalUpdate);
  }, [loadAdminCollections]);

  // Handle Login Submit
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSuccess(null);
    setIsLoggingIn(true);

    try {
      const res = await api.auth.login({
        username: loginUsername.trim(),
        password: loginPassword,
      });

      if (res.success && res.data) {
        setIsAuthenticated(true);
        setCurrentUser(res.data.admin);
        setLoginPassword("");
        await loadAdminCollections();
        showNotice(`Welcome, ${res.data.admin.name || res.data.admin.username}!`);
      } else {
        setLoginError(res.message || "Invalid credentials. Please verify username and password.");
      }
    } catch {
      setLoginError("Could not reach backend authentication server. Verify the server is running and check your credentials.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Forgot Password OTP Request
  const handleSendResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSuccess(null);

    const targetEmail = resetEmail.trim();
    if (!targetEmail) {
      setLoginError("Please enter your admin Gmail address.");
      return;
    }

    setIsResettingPassword(true);
    try {
      const res = await api.auth.forgotPassword(targetEmail);
      if (res.success) {
        setAuthView("forgot-otp");
        setLoginSuccess(
          res.message || "Verification code sent. Check your admin Gmail inbox."
        );
      } else {
        setLoginError(res.message || "Unable to send verification code.");
      }
    } catch {
      setLoginError("Failed to contact server for password reset.");
    } finally {
      setIsResettingPassword(false);
    }
  };

  // Handle OTP Verification & Password Reset
  const handleConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSuccess(null);

    const cleanOtp = resetOtp.trim();
    if (!/^\d{6}$/.test(cleanOtp)) {
      setLoginError("Please enter the 6-digit verification code sent to your Gmail.");
      return;
    }

    if (resetNewPassword.length < 8) {
      setLoginError("New password must be at least 8 characters long.");
      return;
    }

    if (resetNewPassword !== resetConfirmPassword) {
      setLoginError("New password and confirm password do not match.");
      return;
    }

    setIsResettingPassword(true);
    try {
      const res = await api.auth.resetPassword({
        email: resetEmail.trim(),
        otp: cleanOtp,
        newPassword: resetNewPassword,
      });

      if (res.success) {
        setLoginUsername(resetEmail.trim());
        setLoginPassword("");
        setResetOtp("");
        setResetNewPassword("");
        setResetConfirmPassword("");
        setAuthView("login");
        setLoginSuccess(
          res.message || "Password reset successful. Sign in with your new password."
        );
      } else {
        setLoginError(res.message || "Invalid or expired verification code.");
      }
    } catch {
      setLoginError("Failed to reset password. Please try again.");
    } finally {
      setIsResettingPassword(false);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await api.auth.logout();
    } catch {
      // Ignore
    } finally {
      removeStoredToken();
      setIsAuthenticated(false);
      setCurrentUser(null);
      showNotice("Logged out successfully.", "info");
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

  // ==========================================
  // RENDER: LOGIN PORTAL (UNAUTHENTICATED)
  // ==========================================
  if (!isAuthenticated && !authLoading) {
    return (
      <div className="min-h-screen bg-[#171717] text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
        {/* Subtle Background Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)] opacity-10 pointer-events-none" />

        <div className="w-full max-w-md space-y-8 relative z-10">
          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-11 h-11 rounded-2xl bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg shadow-[#FF5A1F]/30 group-hover:scale-105 transition-transform">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-2xl font-black tracking-wider text-white">
                RJ ANSHUMAN
              </span>
            </Link>

            <div>
              <h2 className="text-xl font-black uppercase text-white tracking-wide">
                Studio Management Portal
              </h2>
              <p className="text-xs text-[#D1D1D1] mt-1">
                Restricted access for RJ Anshuman administration &amp; booking management.
              </p>
            </div>
          </div>

          {/* Login & Password Recovery Card */}
          <div className="bg-[#222222] border border-[#333333] rounded-3xl p-7 sm:p-8 shadow-2xl space-y-6">
            {loginError && (
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-900/60 text-red-300 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            {loginSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{loginSuccess}</span>
              </div>
            )}

            {authView === "login" && (
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Username Field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white">
                    Admin Username or Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      required
                      placeholder="Enter admin username or email"
                      className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold uppercase tracking-wider text-white">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[11px] text-[#FF5A1F] hover:underline cursor-pointer"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                      placeholder="Enter password"
                      className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                    />
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginError(null);
                        setLoginSuccess(null);
                        if (loginUsername.includes("@")) {
                          setResetEmail(loginUsername.trim());
                        }
                        setAuthView("forgot-email");
                      }}
                      className="text-[11px] font-bold text-[#FF9F1C] hover:text-[#FF5A1F] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>

                {/* Protected Access Notice */}
                <div className="p-3 bg-[#171717] rounded-xl border border-[#333333] flex items-center gap-2 text-[11px] text-[#B5B5B5]">
                  <ShieldCheck className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                  <span>Protected access — sign in with your configured backend admin credentials.</span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#FF5A1F]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoggingIn ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Authenticating Session...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Sign In to Admin Studio
                    </>
                  )}
                </button>
              </form>
            )}

            {authView === "forgot-email" && (
              <form onSubmit={handleSendResetOtp} className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">
                    Reset Admin Password
                  </h3>
                  <p className="text-xs text-[#B5B5B5] leading-relaxed">
                    Enter your registered admin Gmail address. We will send a 6-digit verification code.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white">
                    Admin Gmail Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                      placeholder="Enter registered admin email"
                      className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isResettingPassword}
                  className="w-full py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#FF5A1F]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isResettingPassword ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Sending Code...
                    </>
                  ) : (
                    <span>Send Verification Code</span>
                  )}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError(null);
                      setLoginSuccess(null);
                      setAuthView("login");
                    }}
                    className="text-xs text-[#B5B5B5] hover:text-white hover:underline cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </div>
              </form>
            )}

            {authView === "forgot-otp" && (
              <form onSubmit={handleConfirmPasswordReset} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">
                    Verify Code &amp; Set New Password
                  </h3>
                  <p className="text-xs text-[#B5B5B5]">
                    Enter the 6-digit code sent to <strong className="text-white">{resetEmail}</strong>.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white">
                    6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    required
                    placeholder="Enter 6-digit OTP"
                    className="w-full px-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-sm font-mono tracking-[0.35em] text-center focus:outline-none focus:border-[#FF5A1F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold uppercase tracking-wider text-white">
                      New Password (min 8 chars)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowResetPassword(!showResetPassword)}
                      className="text-[11px] text-[#FF5A1F] hover:underline cursor-pointer"
                    >
                      {showResetPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    type={showResetPassword ? "text" : "password"}
                    value={resetNewPassword}
                    onChange={(e) => setResetNewPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Enter new password"
                    className="w-full px-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white">
                    Confirm New Password
                  </label>
                  <input
                    type={showResetPassword ? "text" : "password"}
                    value={resetConfirmPassword}
                    onChange={(e) => setResetConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Re-enter new password"
                    className="w-full px-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isResettingPassword}
                  className="w-full py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#FF5A1F]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isResettingPassword ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Updating Password...
                    </>
                  ) : (
                    <span>Reset Password</span>
                  )}
                </button>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => setAuthView("forgot-email")}
                    className="text-[#FF9F1C] hover:underline cursor-pointer"
                  >
                    Resend / Change Email
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError(null);
                      setLoginSuccess(null);
                      setAuthView("login");
                    }}
                    className="text-[#B5B5B5] hover:text-white hover:underline cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </div>
              </form>
            )}

            <div className="text-center pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return to Public Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loading spinner during initial session check
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#171717] flex items-center justify-center text-white">
        <div className="flex items-center gap-3 text-xs tracking-widest uppercase font-bold text-[#FF5A1F]">
          <span className="w-4 h-4 border-2 border-[#FF5A1F]/20 border-t-[#FF5A1F] rounded-full animate-spin" />
          Verifying Admin Studio Session...
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER: AUTHENTICATED DASHBOARD
  // ==========================================
  return (
    <div className="min-h-screen bg-[#171717] text-white flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-[#171717] text-white border-b border-[#2A2A2A] sticky top-0 z-30 px-6 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-lg hover:bg-[#222222] text-[#D1D1D1] hover:text-white transition-colors"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-tight text-white">RJ ANSHUMAN</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-[#FF5A1F] text-white">
                  Studio Admin
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 border border-white/10 text-[#FF9F1C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                  {isBackendOnline ? "MongoDB Connected" : "Backend Offline"}
                </span>
              </div>
              <p className="text-xs text-[#D1D1D1]">Enterprise Content &amp; Inquiries Management</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-white">{currentUser?.name || "RJ Anshuman"}</span>
              <span className="text-[10px] text-[#888888] font-mono">{currentUser?.email || "Studio Management"}</span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#222222] hover:bg-[#2A2A2A] border border-[#333333] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#FF5A1F]" />
              Live Site
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-red-950/30 hover:bg-red-950/60 border border-red-900/50 text-red-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Database Mode Status Banner */}
      <div className="bg-[#1F1F1F] border-b border-[#333333] px-6 py-2.5 text-white">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#D1D1D1]">
            <Server className="w-3.5 h-3.5 text-[#FF9F1C]" />
            <span>
              Database Layer: <strong className="text-white">{backendMode}</strong>
            </span>
          </div>
          <span className="text-[11px] text-[#888888]">
            MongoDB + Express REST API Active
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 space-y-6">
        {/* Toast Alert */}
        {notification && (
          <div
            className={`p-4 rounded-xl border text-xs font-bold flex items-center justify-between shadow-lg transition-all ${notification.type === "error"
              ? "bg-red-950/60 border-red-800 text-red-200"
              : notification.type === "info"
                ? "bg-blue-950/60 border-blue-800 text-blue-200"
                : "bg-emerald-950/60 border-emerald-800 text-emerald-200"
              }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{notification.msg}</span>
            </div>
            <button onClick={() => setNotification(null)} className="cursor-pointer text-white/60 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#333333] pb-4">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "overview"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Layers className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "bookings"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Bookings &amp; Inquiries ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("blogs")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "blogs"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <FileText className="w-4 h-4" />
            <span>Blog Articles ({blogList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("audio")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "audio"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Music className="w-4 h-4" />
            <span>Audio Tracks ({audioList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "gallery"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Gallery Media ({galleryList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("videos")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "videos"
              ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
              : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
          >
            <Video className="w-4 h-4" />
            <span>Video Links ({videoList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("achievements")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeTab === "achievements"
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
          <div className="space-y-8 animate-fade-in">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#222222] rounded-2xl p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                  Total Inquiries
                </div>
                <div className="text-3xl font-black text-white">{bookings.length}</div>
                <div className="text-xs text-[#888888]">
                  {bookings.filter((b) => b.status === "pending").length} pending response
                </div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9F1C]">
                  Confirmed Events
                </div>
                <div className="text-3xl font-black text-white">
                  {bookings.filter((b) => b.status === "confirmed").length}
                </div>
                <div className="text-xs text-[#888888]">Stage &amp; radio shows</div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                  Published Articles
                </div>
                <div className="text-3xl font-black text-white">{blogList.length}</div>
                <div className="text-xs text-[#888888]">Stories across 5 categories</div>
              </div>

              <div className="bg-[#222222] rounded-2xl p-5 border border-[#333333] space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9F1C]">
                  Media Assets
                </div>
                <div className="text-3xl font-black text-white">
                  {audioList.length + galleryList.length + videoList.length}
                </div>
                <div className="text-xs text-[#888888]">Tracks, photos &amp; video reels</div>
              </div>
            </div>

            {/* Recent Booking Inquiries Table Preview */}
            <div className="bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
                <div>
                  <h3 className="text-lg font-black uppercase text-white">Recent Event Inquiries</h3>
                  <p className="text-xs text-[#D1D1D1]">Latest client booking inquiries submitted via the public contact form.</p>
                </div>
                <button
                  onClick={() => setActiveTab("bookings")}
                  className="text-xs text-[#FF5A1F] font-bold hover:underline cursor-pointer"
                >
                  View All ({bookings.length}) →
                </button>
              </div>

              <div className="overflow-x-auto">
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
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Event Inquiries &amp; Bookings</h3>
                <p className="text-xs text-[#D1D1D1]">Review, contact, confirm or decline incoming event hosting requests.</p>
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {["all", "pending", "contacted", "confirmed", "declined"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setBookingFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${bookingFilter === st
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
                placeholder="Search by client name, phone number, location, or service..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-xs placeholder-stone-500 focus:outline-none focus:border-[#FF5A1F]"
              />
            </div>

            {/* Bookings Table */}
            <div className="overflow-x-auto">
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
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Blog Articles Management</h3>
                <p className="text-xs text-[#D1D1D1]">Publish and edit stories, radio insights, and travel logs.</p>
              </div>
              <button
                onClick={() => {
                  setEditingBlog(null);
                  setShowBlogModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Write New Post
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {blogList.map((post) => (
                <div key={post.id || post._id} className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">{post.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {post.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] truncate max-w-xl">{post.excerpt}</p>
                    <span className="text-[11px] text-[#888888]">
                      Date: {post.publishedDate || post.date} • {post.readTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="p-2 rounded-lg hover:bg-[#171717] text-[#D1D1D1] hover:text-white"
                      title="Preview Live Blog"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => {
                        setEditingBlog(post);
                        setShowBlogModal(true);
                      }}
                      className="p-2 rounded-lg hover:bg-[#171717] text-[#D1D1D1] hover:text-white cursor-pointer"
                      title="Edit Post"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(post.id || post._id || "", post.title)}
                      className="p-2 rounded-lg hover:bg-red-950/40 text-red-400 cursor-pointer"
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
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Audio Tracks Management</h3>
                <p className="text-xs text-[#D1D1D1]">Manage audio voice packs and morning radio highlight player tracks.</p>
              </div>
              <button
                onClick={() => {
                  setEditingAudio(null);
                  setShowAudioModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Audio Track
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {audioList.map((track) => (
                <div key={track.id || track._id} className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">{track.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {track.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] truncate max-w-lg">{track.description}</p>
                    <span className="text-[11px] font-mono text-[#888888]">
                      Duration: {track.duration} • Station: {track.station || "92.7 BIG FM"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingAudio(track);
                        setShowAudioModal(true);
                      }}
                      className="p-2 rounded-lg hover:bg-[#171717] text-[#D1D1D1] hover:text-white cursor-pointer"
                      title="Edit Track"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteAudio(track.id || track._id || "", track.title)}
                      className="p-2 rounded-lg hover:bg-red-950/40 text-red-400 cursor-pointer"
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
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Gallery Media Management</h3>
                <p className="text-xs text-[#D1D1D1]">Organize images displayed on the visual archive grid.</p>
              </div>
              <button
                onClick={() => setShowGalleryModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Upload Image
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryList.map((item) => (
                <div key={item.id || item._id} className="p-4 rounded-2xl border border-[#333333] bg-[#171717] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#FF5A1F] uppercase text-[10px]">{item.category}</span>
                    <span className="text-[#888888] text-[10px]">ID: {item.id || item._id}</span>
                  </div>
                  <h5 className="font-bold text-sm text-white truncate">{item.title}</h5>
                  <p className="text-xs text-[#D1D1D1] truncate">{item.location || "Udaipur"}</p>

                  <div className="pt-2 flex justify-end gap-2 border-t border-[#333333]">
                    <button
                      onClick={() => handleDeleteGallery(item.id || item._id || "", item.title)}
                      className="p-1.5 rounded hover:bg-red-950/40 text-red-400 text-xs cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* TAB 6: VIDEOS MANAGEMENT                           */}
        {/* ================================================== */}
        {activeTab === "videos" && (
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Video &amp; Reels Management</h3>
                <p className="text-xs text-[#D1D1D1]">Configure video streams and thumbnails for the website reel showcase.</p>
              </div>
              <button
                onClick={() => setShowVideoModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Video Link
              </button>
            </div>

            <div className="divide-y divide-[#333333]">
              {videoList.map((video) => (
                <div key={video.id || video._id} className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">{video.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FF5A1F]/20 text-[#FF9F1C] border border-[#FF5A1F]/30">
                        {video.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#D1D1D1] truncate max-w-lg">{video.description}</p>
                    <span className="text-[11px] font-mono text-[#888888]">
                      Duration: {video.duration} • Views: {video.views}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDeleteVideo(video.id || video._id || "", video.title)}
                      className="p-2 rounded-lg hover:bg-red-950/40 text-red-400 cursor-pointer"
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
          <div className="space-y-4 bg-[#222222] rounded-3xl p-6 border border-[#333333] shadow-lg animate-fade-in">
            <div className="flex justify-between items-center pb-4 border-b border-[#333333]">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Career Milestones &amp; Awards</h3>
                <p className="text-xs text-[#D1D1D1]">Document radio broadcasting milestones, awards, and major festival anchorings.</p>
              </div>
              <button
                onClick={() => setShowAchievementModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Milestone
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <div className="pt-2 flex justify-end border-t border-[#333333]">
                    <button
                      onClick={() => handleDeleteAchievement(item.id || item._id || "", item.title)}
                      className="p-1 rounded hover:bg-red-950/40 text-red-400 text-xs cursor-pointer flex items-center gap-1 font-bold"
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
      </main>

      {/* ================================================== */}
      {/* MODAL 1: BOOKING REVIEW MODAL                      */}
      {/* ================================================== */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative text-white animate-fade-in">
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
              <div className="grid grid-cols-2 gap-2 p-3 bg-[#171717] rounded-xl border border-[#333333]">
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl relative text-white my-8 animate-fade-in">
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
                  const updatedPayload = { title, category, excerpt, readTime, content: contentText.split("\n\n") };
                  const res = await api.blogs.update(editingBlog.id || editingBlog._id || "", updatedPayload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update blog post.", "error");
                    return;
                  }
                  setBlogList((prev) =>
                    prev.map((p) =>
                      p.id === editingBlog.id || p._id === editingBlog._id
                        ? (res.data ?? { ...p, ...updatedPayload })
                        : p
                    )
                  );
                  showNotice(`Updated article "${title}"`);
                } else {
                  const today = new Date().toISOString().split("T")[0];
                  const newPost = {
                    title,
                    slug: title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)/g, ""),
                    excerpt,
                    category,
                    readTime: readTime || "4 min read",
                    date: today,
                    publishedDate: today,
                    coverImage: "/rj.jpg",
                    coverImageUrl: "/rj.jpg",
                    author: "RJ Anshuman",
                    content: contentText.split("\n\n"),
                  };
                  const res = await api.blogs.create(newPost);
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
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Article Title *</label>
                <input
                  name="title"
                  defaultValue={editingBlog?.title || ""}
                  required
                  placeholder="e.g. Behind the Mic at 92.7 BIG FM"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingBlog?.category || "Radio Stories"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBlogModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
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
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const title = (form.elements.namedItem("title") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const duration = (form.elements.namedItem("duration") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

                if (editingAudio) {
                  const updatedPayload = { title, category, duration, description };
                  const res = await api.audio.update(editingAudio.id || editingAudio._id || "", updatedPayload);
                  if (!res.success) {
                    showNotice(res.message || "Failed to update audio track.", "error");
                    return;
                  }
                  setAudioList((prev) =>
                    prev.map((t) =>
                      t.id === editingAudio.id || t._id === editingAudio._id
                        ? (res.data ?? { ...t, ...updatedPayload })
                        : t
                    )
                  );
                  showNotice(`Updated audio track "${title}"`);
                } else {
                  const newTrack = {
                    title,
                    category,
                    duration: duration || "2:15",
                    description,
                    station: "92.7 BIG FM",
                    badge: "Radio Highlight",
                  };
                  const res = await api.audio.create(newTrack);
                  if (!res.success || !res.data) {
                    showNotice(res.message || "Failed to add audio track.", "error");
                    return;
                  }
                  const createdTrack = res.data;
                  setAudioList((prev) => [...prev, createdTrack]);
                  showNotice(`Added audio track "${title}"`);
                }
                setShowAudioModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Track Title *</label>
                <input
                  name="title"
                  defaultValue={editingAudio?.title || ""}
                  required
                  placeholder="e.g. Big Chai with Anshuman - Promo"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue={editingAudio?.category || "Morning Show Promo"}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAudioModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">Upload Gallery Image</h4>
              <button
                onClick={() => setShowGalleryModal(false)}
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

                const newItem = {
                  title,
                  category,
                  location: location || "Udaipur, Rajasthan",
                  description,
                  imageUrl: "/images/gallery/radio/rj-studio.jpg",
                  date: new Date().toISOString().split("T")[0],
                  featured: true,
                };
                const res = await api.gallery.create(newItem);
                if (!res.success || !res.data) {
                  showNotice(res.message || "Failed to add gallery photo.", "error");
                  return;
                }
                const createdItem = res.data;
                setGalleryList((prev) => [createdItem, ...prev]);
                showNotice(`Added photo "${title}" to gallery.`);
                setShowGalleryModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Photo Title *</label>
                <input
                  name="title"
                  required
                  placeholder="e.g. Udaipur Lakeside Festival Stage"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue="Events"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                    defaultValue="Udaipur, Rajasthan"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Caption / Description</label>
                <textarea
                  name="description"
                  rows={2}
                  placeholder="Context about this photograph..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="p-3 bg-[#171717] rounded-xl border border-[#333333] text-[11px] text-[#B5B5B5] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                <span>Image is automatically optimized via Cloudinary media pipeline.</span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGalleryModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  Upload Photo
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">Add Video Reel Link</h4>
              <button
                onClick={() => setShowVideoModal(false)}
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
                const videoUrl = (form.elements.namedItem("videoUrl") as HTMLInputElement).value;
                const duration = (form.elements.namedItem("duration") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

                const newVid = {
                  title,
                  category,
                  videoUrl,
                  duration: duration || "1:30",
                  thumbnailUrl: "/cultural.jpg",
                  description,
                  views: "1.2K",
                  location: "Udaipur",
                  badge: "New Video",
                };
                const res = await api.videos.create(newVid);
                if (!res.success || !res.data) {
                  showNotice(res.message || "Failed to add video reel.", "error");
                  return;
                }
                const createdVid = res.data;
                setVideoList((prev) => [createdVid, ...prev]);
                showNotice(`Added video reel "${title}"`);
                setShowVideoModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Video Title *</label>
                <input
                  name="title"
                  required
                  placeholder="e.g. Grand Stage Opening at Lakeside Fest"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue="Event Hosting"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                    defaultValue="2:00"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Video URL (MP4 / YouTube) *</label>
                <input
                  name="videoUrl"
                  required
                  placeholder="https://..."
                  defaultValue="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Description *</label>
                <textarea
                  name="description"
                  required
                  rows={2}
                  placeholder="Video overview..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowVideoModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  Add Video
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#222222] border border-[#333333] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-white animate-fade-in">
            <div className="flex justify-between items-center border-b border-[#333333] pb-3">
              <h4 className="text-base font-black uppercase text-white">Add Career Milestone</h4>
              <button
                onClick={() => setShowAchievementModal(false)}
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
                const year = (form.elements.namedItem("year") as HTMLInputElement).value;
                const organization = (form.elements.namedItem("organization") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
                const badge = (form.elements.namedItem("badge") as HTMLInputElement).value;
                const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;

                const newAch = {
                  year: year || "2026",
                  title,
                  organization,
                  category,
                  badge: badge || "Excellence",
                  description,
                };
                const res = await api.achievements.create(newAch);
                if (!res.success || !res.data) {
                  showNotice(res.message || "Failed to add milestone.", "error");
                  return;
                }
                const createdAch = res.data;
                setAchievements((prev) => [createdAch, ...prev]);
                showNotice(`Added milestone "${title}"`);
                setShowAchievementModal(false);
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="block font-bold uppercase text-[#888888]">Milestone Title *</label>
                <input
                  name="title"
                  required
                  placeholder="e.g. Lead Anchor - National Youth Summit"
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Year / Timeline *</label>
                  <input
                    name="year"
                    defaultValue="2026"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Badge Text *</label>
                  <input
                    name="badge"
                    defaultValue="Stage Anchor"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Organization *</label>
                  <input
                    name="organization"
                    required
                    placeholder="e.g. Rajasthan Tourism"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-bold uppercase text-[#888888]">Category *</label>
                  <select
                    name="category"
                    defaultValue="Stage Host"
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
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
                  required
                  rows={2}
                  placeholder="Details about this honor or milestone..."
                  className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white focus:outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAchievementModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 cursor-pointer"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
