"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send, AlertCircle, Info } from "lucide-react";
import { api } from "@/lib/api";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message: string;
}

export default function BookingForm() {
  const searchParams = useSearchParams();
  const formContainerRef = useRef<HTMLDivElement | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    service: "Event Anchoring (Public/Stage)",
    date: "",
    location: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string>("CONFIRMED");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = [
    "Radio Hosting (92.7 BIG FM)",
    "Event Anchoring (Public/Stage)",
    "Content Creation & Reels",
    "Brand Collaboration & Ads",
    "Blogging & Travel Stories",
    "Other Inquiries",
  ];

  const scrollAndFocusBookingForm = useCallback(() => {
    const targetEl =
      document.getElementById("booking-form") || formContainerRef.current;
    if (!targetEl) return;

    const headerOffset = window.innerWidth < 768 ? 84 : 96;
    const targetTop = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - headerOffset
    );

    window.scrollTo({ top: targetTop, behavior: "smooth" });
    window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  }, []);

  useEffect(() => {
    const refParam = searchParams.get("ref");
    const shouldScrollToForm =
      window.location.hash === "#booking-form" || Boolean(refParam);

    if (shouldScrollToForm) {
      const timer = window.setTimeout(scrollAndFocusBookingForm, 120);
      return () => window.clearTimeout(timer);
    }
  }, [searchParams, scrollAndFocusBookingForm]);

  useEffect(() => {
    const handleHashOrBookingFocus = () => {
      if (window.location.hash === "#booking-form") {
        scrollAndFocusBookingForm();
      }
    };
    const handleCustomBookingScroll = () => {
      scrollAndFocusBookingForm();
    };

    window.addEventListener("hashchange", handleHashOrBookingFocus);
    window.addEventListener("rj_scroll_to_booking", handleCustomBookingScroll);
    return () => {
      window.removeEventListener("hashchange", handleHashOrBookingFocus);
      window.removeEventListener("rj_scroll_to_booking", handleCustomBookingScroll);
    };
  }, [scrollAndFocusBookingForm]);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+ ]{10,15}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number (10+ digits)";
    }

    if (!formData.location.trim()) newErrors.location = "Event Location is required";
    if (!formData.date) newErrors.date = "Event Date is required";
    if (!formData.message.trim()) newErrors.message = "Message details are required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await api.bookings.create(formData);
      if (res.success && res.data) {
        const refSuffix = res.data._id ? res.data._id.slice(-6).toUpperCase() : "CONFIRMED";
        setReferenceId(`RJ-${refSuffix}`);
        setIsSuccess(true);
      } else {
        setSubmitError(res.message || "Unable to submit booking inquiry. Please try again.");
      }
    } catch {
      setSubmitError("Unable to reach booking server. Please verify connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      service: "Event Anchoring (Public/Stage)",
      date: "",
      location: "",
      message: "",
    });
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <div className="bg-[#222222] rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-2xl border border-[#333333] animate-fade-in text-white">
        <div className="w-16 h-16 rounded-2xl bg-[#FF5A1F]/20 text-[#FF5A1F] flex items-center justify-center mx-auto shadow-inner border border-[#FF5A1F]/30">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Booking Inquiry Submitted!
          </h3>
          <p className="text-sm text-[#D1D1D1] max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-white">{formData.fullName}</strong>. Your request for <strong className="text-[#FF5A1F]">{formData.service}</strong> has been saved for RJ Anshuman&apos;s team.
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-[#171717] rounded-2xl p-5 text-left text-xs font-mono space-y-2 border border-[#333333] max-w-sm mx-auto shadow-md">
          <div className="text-[#B5B5B5] uppercase tracking-wider text-[10px] font-bold border-b border-[#333333] pb-1.5 flex justify-between">
            <span>Inquiry Summary</span>
            <span className="text-[#FF5A1F] font-bold">RECORDED</span>
          </div>
          <div><span className="text-[#888888]">Service:</span> {formData.service}</div>
          <div><span className="text-[#888888]">Date:</span> {formData.date}</div>
          <div><span className="text-[#888888]">Location:</span> {formData.location}</div>
          <div><span className="text-[#888888]">Contact:</span> {formData.phone}</div>
          <div><span className="text-[#888888]">Reference:</span> {referenceId}</div>
        </div>

        <div className="p-3 bg-[#FF5A1F]/10 rounded-xl border border-[#FF5A1F]/30 text-xs text-[#FF9F1C] flex items-center justify-center gap-1.5 max-w-sm mx-auto font-medium">
          <Info className="w-4 h-4 shrink-0 text-[#FF5A1F]" />
          <span>Your inquiry has been saved to the studio database.</span>
        </div>

        <button
          onClick={resetForm}
          className="px-6 py-2.5 rounded-full border border-[#333333] hover:border-[#FF5A1F] text-white hover:text-[#FF5A1F] transition-colors text-xs font-bold tracking-wider uppercase cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div ref={formContainerRef}>
      <form onSubmit={handleSubmit} className="bg-[#222222] rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-10 space-y-5 sm:space-y-6 shadow-2xl border border-[#333333] relative text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold tracking-wider text-white uppercase">
              Full Name *
            </label>
            <input
              ref={fullNameInputRef}
              type="text"
              name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Vikram Sharma"
            className={`w-full bg-[#171717] border rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all min-h-[44px] ${errors.fullName ? "border-red-400 bg-red-950/20" : "border-[#333333]"
              }`}
          />
          {errors.fullName && (
            <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.fullName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold tracking-wider text-white uppercase">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. vikram@example.com"
            className={`w-full bg-[#171717] border rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all min-h-[44px] ${errors.email ? "border-red-400 bg-red-950/20" : "border-[#333333]"
              }`}
          />
          {errors.email && (
            <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold tracking-wider text-white uppercase">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`w-full bg-[#171717] border rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all min-h-[44px] ${errors.phone ? "border-red-400 bg-red-950/20" : "border-[#333333]"
              }`}
          />
          {errors.phone && (
            <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
        </div>

        {/* Service Type Selection */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold tracking-wider text-white uppercase">
            Service Required *
          </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full bg-[#171717] border border-[#333333] rounded-xl px-4 py-3 text-base sm:text-sm text-white focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all cursor-pointer min-h-[44px]"
          >
            {services.map((svc) => (
              <option key={svc} value={svc} className="bg-[#171717] text-white">
                {svc}
              </option>
            ))}
          </select>
        </div>

        {/* Event Date */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold tracking-wider text-white uppercase">
            Event Date *
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`w-full bg-[#171717] border rounded-xl px-4 py-3 text-base sm:text-sm text-white focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all min-h-[44px] ${errors.date ? "border-red-400 bg-red-950/20" : "border-[#333333]"
              }`}
          />
          {errors.date && (
            <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.date}
            </p>
          )}
        </div>

        {/* Event Location */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold tracking-wider text-white uppercase">
            Event City / Venue *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Udaipur, Radisson Blu"
            className={`w-full bg-[#171717] border rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all min-h-[44px] ${errors.location ? "border-red-400 bg-red-950/20" : "border-[#333333]"
              }`}
          />
          {errors.location && (
            <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.location}
            </p>
          )}
        </div>
      </div>

      {/* Message & Requirements */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold tracking-wider text-white uppercase">
          Event Overview / Message *
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Brief details about the event, audience profile, flow of events, timings, etc."
          className={`w-full bg-[#171717] border rounded-xl p-4 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:bg-[#1a1a1a] transition-all resize-none ${errors.message ? "border-red-400 bg-red-950/20" : "border-[#333333]"
            }`}
        />
        {errors.message && (
          <p className="text-[11px] text-red-400 font-medium flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      {submitError && (
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-900/60 text-red-300 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-xl bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#FF5A1F]/30 hover:shadow-[#FF5A1F]/40 cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Transmitting Request...</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Booking Request</span>
            </>
          )}
        </button>
      </div>
    </form>
    </div>
  );
}
