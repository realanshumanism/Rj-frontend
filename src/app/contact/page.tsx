"use client";

import React, { Suspense, useEffect } from "react";
import { Mail, MapPin, Sparkles, Radio } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export default function Contact() {
  useEffect(() => {
    if (!window.location.hash && !window.location.search.includes("ref=")) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);
  const contactDetails = {
    email: "real.anshumanism@gmail.com",
    instagram: "@rj.anshuman",
    instagramUrl: "https://www.instagram.com/rj.anshuman/",
    location: "Udaipur, Rajasthan, India",
    station: "92.7 BIG FM Udaipur",
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        {/* ================================================== */}
        {/* CONTACT HERO (DARK CHARCOAL)                       */}
        {/* ================================================== */}
        <section className="bg-[#171717] text-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#2A2A2A] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <div className="w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4 relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-[#333333] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9F1C]" />
              Booking & Inquiries
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              Let&apos;s Work Together
            </h1>
            <p className="text-[#D1D1D1] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
              &ldquo;Planning an event, wedding sangeet, corporate summit, or radio campaign? Reach out directly or submit your inquiry below.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <span className="w-8 h-1 bg-[#FF5A1F] rounded-full" />
              <span className="w-3 h-1 bg-[#FF9F1C] rounded-full" />
              <span className="w-1.5 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* CONTACT INFO AND FORM (DARK STUDIO THEME)          */}
        {/* ================================================== */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Details & Quick Links Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                Direct Channels
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                Direct Contact Information
              </h3>
              <p className="text-xs md:text-sm text-[#D1D1D1] leading-relaxed">
                Connect directly for show integrations, festival stage hosting, wedding anchoring dates, or content collaborations in Udaipur and across Rajasthan.
              </p>
            </div>

            {/* Quick action cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email */}
              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#222222] border border-[#333333] shadow-md hover:border-[#FF5A1F] hover:shadow-xl transition-all group sm:col-span-2"
              >
                <div className="w-12 h-12 rounded-xl bg-[#171717] text-[#FF5A1F] flex items-center justify-center border border-[#333333] group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider">Official Email</span>
                  <span className="block text-sm font-black text-white truncate">{contactDetails.email}</span>
                </div>
              </a>

              {/* Instagram */}
              <a
                href={contactDetails.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#222222] border border-[#333333] shadow-md hover:border-[#FF5A1F] hover:shadow-xl transition-all group sm:col-span-2"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-950/40 text-[#FF5A1F] flex items-center justify-center border border-pink-900/60 group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider">Instagram Handle</span>
                  <span className="block text-sm font-black text-white truncate">{contactDetails.instagram}</span>
                </div>
              </a>
            </div>

            {/* Location & Station Card */}
            <div className="p-6 rounded-2xl bg-[#222222] border border-[#333333] shadow-md space-y-4">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-[#171717] text-[#FF5A1F] flex items-center justify-center shrink-0 border border-[#333333]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#888888] uppercase tracking-wider">Location Base</h4>
                  <p className="text-sm font-black text-white">{contactDetails.location}</p>
                </div>
              </div>

              <div className="flex gap-4 items-center border-t border-[#333333] pt-3">
                <div className="w-10 h-10 rounded-xl bg-[#171717] text-[#FF5A1F] flex items-center justify-center shrink-0 border border-[#333333]">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#888888] uppercase tracking-wider">Broadcasting Station</h4>
                  <p className="text-sm font-black text-white">{contactDetails.station}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Booking Inquiry Form Column */}
          <div id="booking-form" className="lg:col-span-7 scroll-mt-24 sm:scroll-mt-28">
            <Suspense fallback={<div className="text-[#888888] text-center py-10">Loading inquiry form...</div>}>
              <BookingForm />
            </Suspense>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}
