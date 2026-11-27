"use client";

import React, { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkGrid from "@/components/WorkGrid";
import { Sparkles } from "lucide-react";

export default function Work() {
  return (
    <>
      <Navbar />

      <main
        className="flex-1 text-white min-h-screen"
        style={{ backgroundColor: "#171717", color: "#FFFFFF" }}
      >
        {/* ================================================== */}
        {/* WORK HERO (DARK CHARCOAL)                          */}
        {/* ================================================== */}
        <section
          className="text-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b relative overflow-hidden"
          style={{ backgroundColor: "#171717", borderColor: "#2A2A2A" }}
        >
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <div className="w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4 relative z-10">
            <span
              style={{ backgroundColor: "#222222", borderColor: "#333333", color: "#FF9F1C" }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
              Selected Portfolio & Highlights
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              Work & Stages
            </h1>
            <p
              style={{ color: "#D1D1D1" }}
              className="text-sm md:text-lg max-w-2xl mx-auto leading-relaxed"
            >
              &ldquo;A showcase of morning radio broadcasts, high-energy stage anchorings, celebrity interactions, and heritage travel diaries.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <span className="w-8 h-1 bg-[#FF5A1F] rounded-full" />
              <span className="w-3 h-1 bg-[#FF9F1C] rounded-full" />
              <span className="w-1.5 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* WORK GRID WITH SUSPENSE (DEEP CHARCOAL)            */}
        {/* ================================================== */}
        <section
          className="max-w-7xl mx-auto px-6 md:px-12 py-20"
          style={{ backgroundColor: "#171717" }}
        >
          <Suspense
            fallback={
              <div
                style={{ color: "#B5B5B5" }}
                className="flex items-center justify-center py-20 text-xs tracking-widest uppercase font-bold"
              >
                Loading Portfolio Items...
              </div>
            }
          >
            <WorkGrid />
          </Suspense>
        </section>
      </main>

      <Footer />
    </>
  );
}
