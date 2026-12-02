"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Lock,
  Radio,
  ShieldCheck,
  User,
} from "lucide-react";
import { api } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [checkingSession, setCheckingSession] = useState(true);

  const [authView, setAuthView] = useState<"login" | "forgot-email" | "forgot-otp">("login");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  useEffect(() => {
    let active = true;
    const checkExistingSession = async () => {
      try {
        const res = await api.auth.getMe();
        if (
          active &&
          res.success &&
          res.data?.admin &&
          ["superadmin", "editor"].includes(res.data.admin.role)
        ) {
          router.replace("/admin/dashboard");
          return;
        }
      } catch {
        // Stay on login page
      } finally {
        if (active) setCheckingSession(false);
      }
    };
    void checkExistingSession();
    return () => {
      active = false;
    };
  }, [router]);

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

      if (res.success && res.data?.admin) {
        if (!["superadmin", "editor"].includes(res.data.admin.role)) {
          setLoginError("Forbidden: Admin privileges required.");
          return;
        }
        setLoginPassword("");
        router.replace("/admin/dashboard");
      } else {
        setLoginError(res.message || "Invalid credentials. Please verify username and password.");
      }
    } catch {
      setLoginError(
        "Could not reach backend authentication server. Verify the server is running and check your credentials."
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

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

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#171717] flex items-center justify-center text-white">
        <div className="flex items-center gap-3 text-xs tracking-widest uppercase font-bold text-[#FF5A1F]">
          <span className="w-4 h-4 border-2 border-[#FF5A1F]/20 border-t-[#FF5A1F] rounded-full animate-spin" />
          Verifying Admin Studio Session...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#171717] text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)] opacity-10 pointer-events-none" />

      <div className="w-full max-w-md space-y-8 relative z-10">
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
                    className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
                  />
                </div>
              </div>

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
                    className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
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

              <div className="p-3 bg-[#171717] rounded-xl border border-[#333333] flex items-center gap-2 text-[11px] text-[#B5B5B5]">
                <ShieldCheck className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                <span>Protected access — sign in with your configured backend admin credentials.</span>
              </div>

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
                    className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors"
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
