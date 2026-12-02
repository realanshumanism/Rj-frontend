"use client";

import React from "react";
import Link from "next/link";
import { Calendar, MapPin, Radio, ArrowRight, Clock } from "lucide-react";

export default function UpcomingEventsSection() {
  return (
    <section className="py-20 bg-[#171717] border-y border-white/10 text-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-gradient-to-br from-[#222222] to-[#171717] rounded-3xl p-8 md:p-14 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle background ambient glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 rounded-full bg-[#FF5A1F]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 text-[#FF9F1C] text-xs font-black uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                Live Broadcast Schedule & Booking Availability
              </div>

              <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-white">
                Now Reserving Stage & Anchor Dates for 2026 – 2027
              </h3>

              <p className="text-[#D1D1D1] text-sm md:text-base leading-relaxed max-w-2xl">
                Broadcasting daily on <strong className="text-white">92.7 BIG FM</strong> Monday to Saturday mornings from Udaipur. Currently accepting bookings for wedding sangeets, corporate summits, and festival anchorings across Rajasthan and pan-India.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold uppercase tracking-wider text-white">
                <div className="flex items-center gap-1.5 bg-[#171717] border border-white/10 px-3.5 py-2 rounded-xl">
                  <Clock className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Morning Show: Mon – Sat (7 AM – 11 AM)</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#171717] border border-white/10 px-3.5 py-2 rounded-xl">
                  <MapPin className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Udaipur • Jaipur • Jodhpur • Pan-India</span>
                </div>
              </div>
            </div>

            {/* Right Booking CTA Box */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="bg-[#171717] rounded-3xl p-6 md:p-8 text-white space-y-4 shadow-xl border border-white/10 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#FF5A1F]/30">
                  <Radio className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-black text-lg text-white">Planning an Event?</h4>
                  <p className="text-xs text-[#D1D1D1] mt-1">
                    Check date availability for high-energy anchoring or radio sponsorship integrations.
                  </p>
                </div>
                <Link
                  href="/contact#booking-form"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04810] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#FF5A1F]/30 transition-all cursor-pointer"
                >
                  Book RJ Anshuman
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
